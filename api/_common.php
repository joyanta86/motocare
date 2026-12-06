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
    $version = database()->query('SELECT auth_version FROM admin_security WHERE id = 1')->fetchColumn();
    if ($version === false || (int)$version !== (int)($_SESSION['auth_version'] ?? 0)) {
        $_SESSION = [];
        send_json(401, ['error' => 'Your session expired. Sign in again.']);
    }
}

function admin_security_row(array $config): array
{
    $db = database();
    $select = $db->prepare('SELECT * FROM admin_security WHERE id = 1');
    $select->execute();
    $row = $select->fetch();
    if ($row) return $row;
    $insert = $db->prepare('INSERT IGNORE INTO admin_security (id, password_hash, auth_version) VALUES (1, ?, 1)');
    $insert->execute([(string)$config['admin']['password_hash']]);
    $select->execute();
    $row = $select->fetch();
    if (!$row) send_json(503, ['error' => 'Admin security storage is unavailable.']);
    return $row;
}

function encrypt_admin_secret(string $secret, array $config): string
{
    $key = (string)($config['security_secret'] ?? '');
    if (strlen($key) < 32 || !function_exists('openssl_encrypt')) send_json(503, ['error' => 'Admin security encryption is not configured.']);
    $nonce = random_bytes(12);
    $tag = '';
    $cipher = openssl_encrypt($secret, 'aes-256-gcm', hash('sha256', $key, true), OPENSSL_RAW_DATA, $nonce, $tag);
    if ($cipher === false) send_json(503, ['error' => 'Could not protect the authenticator secret.']);
    return base64_encode($nonce . $tag . $cipher);
}

function decrypt_admin_secret(?string $encoded, array $config): ?string
{
    if (!$encoded) return null;
    $raw = base64_decode($encoded, true);
    $key = (string)($config['security_secret'] ?? '');
    if ($raw === false || strlen($raw) < 29 || strlen($key) < 32 || !function_exists('openssl_decrypt')) return null;
    $secret = openssl_decrypt(substr($raw, 28), 'aes-256-gcm', hash('sha256', $key, true), OPENSSL_RAW_DATA, substr($raw, 0, 12), substr($raw, 12, 16));
    return $secret === false ? null : $secret;
}

function base32_encode_secret(string $input): string
{
    $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $bits = '';
    foreach (str_split($input) as $char) $bits .= str_pad(decbin(ord($char)), 8, '0', STR_PAD_LEFT);
    $output = '';
    foreach (str_split($bits, 5) as $chunk) $output .= $alphabet[bindec(str_pad($chunk, 5, '0'))];
    return $output;
}

function base32_decode_secret(string $input): string
{
    $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $bits = '';
    foreach (str_split(strtoupper(rtrim($input, '='))) as $char) {
        $value = strpos($alphabet, $char);
        if ($value === false) return '';
        $bits .= str_pad(decbin($value), 5, '0', STR_PAD_LEFT);
    }
    $output = '';
    foreach (str_split($bits, 8) as $chunk) if (strlen($chunk) === 8) $output .= chr(bindec($chunk));
    return $output;
}

function matching_totp_step(string $secret, string $code, ?int $now = null): ?int
{
    if (!preg_match('/^\d{6}$/', $code)) return null;
    $key = base32_decode_secret($secret);
    if ($key === '') return null;
    $counter = intdiv($now ?? time(), 30);
    for ($offset = -1; $offset <= 1; $offset++) {
        $step = $counter + $offset;
        $message = pack('N2', intdiv($step, 4294967296), $step % 4294967296);
        $hash = hash_hmac('sha1', $message, $key, true);
        $position = ord($hash[19]) & 0x0f;
        $binary = ((ord($hash[$position]) & 0x7f) << 24) | ((ord($hash[$position + 1]) & 0xff) << 16) | ((ord($hash[$position + 2]) & 0xff) << 8) | (ord($hash[$position + 3]) & 0xff);
        if (hash_equals(str_pad((string)($binary % 1000000), 6, '0', STR_PAD_LEFT), $code)) return $step;
    }
    return null;
}

function verify_totp(string $secret, string $code, ?int $now = null): bool
{
    return matching_totp_step($secret, $code, $now) !== null;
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
