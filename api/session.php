<?php
declare(strict_types=1);
require __DIR__ . '/_common.php';
start_secure_session();
$method = $_SERVER['REQUEST_METHOD'] ?? '';

if ($method === 'GET') {
    if (empty($_SESSION['csrf_token'])) $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    send_json(200, ['authenticated' => !empty($_SESSION['admin_user']), 'csrfToken' => $_SESSION['csrf_token']]);
}

if ($method === 'POST') {
    require_csrf();
    $data = read_json();
    $now = time();
    if (!isset($_SESSION['login_window']) || $now - (int)$_SESSION['login_window'] > 600) {
        $_SESSION['login_window'] = $now;
        $_SESSION['login_attempts'] = 0;
    }
    if ((int)($_SESSION['login_attempts'] ?? 0) >= 8) send_json(429, ['error' => 'Too many attempts. Wait a few minutes and retry.']);
    $_SESSION['login_attempts'] = (int)($_SESSION['login_attempts'] ?? 0) + 1;
    $config = load_config();
    $rateSecret = (string)($config['csrf_secret'] ?? '');
    if (strlen($rateSecret) < 32) send_json(503, ['error' => 'The request service is not configured yet.']);
    $ipHash = hash_hmac('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'), $rateSecret);
    $rate = database()->prepare('INSERT INTO admin_login_rate_limit (ip_hash, window_started_at, attempt_count) VALUES (?, CURRENT_TIMESTAMP, 1) ON DUPLICATE KEY UPDATE attempt_count = IF(window_started_at <= CURRENT_TIMESTAMP - INTERVAL 15 MINUTE, 1, attempt_count + 1), window_started_at = IF(window_started_at <= CURRENT_TIMESTAMP - INTERVAL 15 MINUTE, CURRENT_TIMESTAMP, window_started_at)');
    $rate->execute([$ipHash]);
    $count = database()->prepare('SELECT attempt_count FROM admin_login_rate_limit WHERE ip_hash = ?');
    $count->execute([$ipHash]);
    if ((int)$count->fetchColumn() > 8) send_json(429, ['error' => 'Too many attempts. Wait a few minutes and retry.']);
    $username = clean_text($data['username'] ?? null, 100);
    $password = is_string($data['password'] ?? null) ? $data['password'] : '';
    if (!hash_equals((string)$config['admin']['username'], $username) || !password_verify($password, (string)$config['admin']['password_hash'])) {
        usleep(random_int(120000, 360000));
        send_json(401, ['error' => 'That user ID or password is not correct.']);
    }
    session_regenerate_id(true);
    $_SESSION['admin_user'] = $username;
    $_SESSION['login_attempts'] = 0;
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    send_json(200, ['authenticated' => true, 'csrfToken' => $_SESSION['csrf_token']]);
}

if ($method === 'DELETE') {
    require_admin();
    require_csrf();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', ['expires' => time() - 42000, 'path' => $params['path'], 'secure' => $params['secure'], 'httponly' => true, 'samesite' => 'Strict']);
    }
    session_destroy();
    send_json(200, ['authenticated' => false]);
}

header('Allow: GET, POST, DELETE');
send_json(405, ['error' => 'Method not allowed.']);
