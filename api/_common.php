<?php
declare(strict_types=1);

function send_json(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function load_config(): array
{
    $file = __DIR__ . '/config.php';
    if (!is_file($file)) {
        send_json(503, ['error' => 'The request service is not configured yet.']);
    }
    $config = require $file;
    if (!is_array($config) || empty($config['db']['dsn']) || empty($config['admin']['username']) || empty($config['admin']['password_hash'])) {
        send_json(503, ['error' => 'The request service is not configured yet.']);
    }
    return $config;
}

function start_secure_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $https = !empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off';
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $https,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    session_start();
}

function database(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $config = load_config();
    try {
        $pdo = new PDO($config['db']['dsn'], $config['db']['username'], $config['db']['password'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
    } catch (Throwable $error) {
        error_log('Motocare database connection failed: ' . $error->getMessage());
        send_json(503, ['error' => 'The request service is temporarily unavailable.']);
    }
    return $pdo;
}

function read_json(): array
{
    $input = file_get_contents('php://input');
    if ($input === false || strlen($input) > 12000) send_json(413, ['error' => 'Request is too large.']);
    $data = json_decode($input, true);
    if (!is_array($data)) send_json(400, ['error' => 'Invalid request data.']);
    return $data;
}

function require_method(string $method): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== $method) {
        header('Allow: ' . $method);
        send_json(405, ['error' => 'Method not allowed.']);
    }
}

function require_admin(): void
{
    start_secure_session();
    if (empty($_SESSION['admin_user'])) send_json(401, ['error' => 'Sign in required.']);
}

function require_csrf(): void
{
    $given = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    $stored = (string)($_SESSION['csrf_token'] ?? '');
    if ($given === '' || $stored === '' || !hash_equals($stored, $given)) {
        send_json(403, ['error' => 'Security token expired. Refresh the admin page and try again.']);
    }
}

function clean_text(mixed $value, int $maxLength): string
{
    if (!is_string($value)) return '';
    $text = trim(preg_replace('/[\x00-\x1F\x7F]/u', '', $value) ?? '');
    if (!preg_match('/^.{0,' . $maxLength . '}/us', $text, $match)) return '';
    return $match[0];
}
