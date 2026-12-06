<?php
declare(strict_types=1);
require __DIR__ . '/_common.php';
start_secure_session();
$config = load_config();
$method = $_SERVER['REQUEST_METHOD'] ?? '';

if ($method === 'GET') {
    require_admin();
    $row = admin_security_row($config);
    $pendingActive = (bool)database()->query('SELECT (totp_pending_expires > UTC_TIMESTAMP()) FROM admin_security WHERE id = 1')->fetchColumn();
    send_json(200, [
        'twoFactorEnabled' => !empty($row['totp_secret_encrypted']),
        'setupPending' => !empty($row['totp_pending_encrypted']) && $pendingActive,
        'csrfToken' => (string)($_SESSION['csrf_token'] ?? ''),
    ]);
}

if ($method !== 'POST') {
    header('Allow: GET, POST');
    send_json(405, ['error' => 'Method not allowed.']);
}
require_admin();
require_csrf();
$data = read_json();
$action = clean_text($data['action'] ?? null, 40);
$db = database();
$row = admin_security_row($config);

if ($action === 'change_password') {
    $current = is_string($data['currentPassword'] ?? null) ? $data['currentPassword'] : '';
    $new = is_string($data['newPassword'] ?? null) ? $data['newPassword'] : '';
    $confirm = is_string($data['confirmPassword'] ?? null) ? $data['confirmPassword'] : '';
    if (!password_verify($current, (string)$row['password_hash'])) send_json(401, ['error' => 'Current password is not correct.']);
    if (strlen($new) > 72 || !preg_match('/^.{14,}$/us', $new)) send_json(400, ['error' => 'Use a new password with at least 14 characters and no more than 72 bytes.']);
    if (!hash_equals($new, $confirm)) send_json(400, ['error' => 'The new passwords do not match.']);
    $update = $db->prepare('UPDATE admin_security SET password_hash = ?, auth_version = auth_version + 1 WHERE id = 1');
    $update->execute([password_hash($new, PASSWORD_DEFAULT)]);
    $_SESSION['auth_version'] = (int)$row['auth_version'] + 1;
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    send_json(200, ['ok' => true, 'csrfToken' => $_SESSION['csrf_token']]);
}

if ($action === 'begin_2fa') {
    if (!empty($row['totp_secret_encrypted'])) send_json(409, ['error' => 'Two-factor authentication is already enabled.']);
    $current = is_string($data['currentPassword'] ?? null) ? $data['currentPassword'] : '';
    if (!password_verify($current, (string)$row['password_hash'])) send_json(401, ['error' => 'Current password is not correct.']);
    $secret = base32_encode_secret(random_bytes(20));
    $encrypted = encrypt_admin_secret($secret, $config);
    $update = $db->prepare('UPDATE admin_security SET totp_pending_encrypted = ?, totp_pending_expires = DATE_ADD(UTC_TIMESTAMP(), INTERVAL 10 MINUTE) WHERE id = 1');
    $update->execute([$encrypted]);
    $label = rawurlencode('Motocare:' . (string)$config['admin']['username']);
    $uri = 'otpauth://totp/' . $label . '?secret=' . $secret . '&issuer=Motocare&algorithm=SHA1&digits=6&period=30';
    send_json(200, ['secret' => $secret, 'otpauthUri' => $uri, 'expiresInSeconds' => 600]);
}

if ($action === 'confirm_2fa') {
    if (!empty($row['totp_secret_encrypted'])) send_json(409, ['error' => 'Two-factor authentication is already enabled.']);
    $pendingActive = (bool)$db->query('SELECT (totp_pending_expires > UTC_TIMESTAMP()) FROM admin_security WHERE id = 1')->fetchColumn();
    if (empty($row['totp_pending_encrypted']) || !$pendingActive) send_json(400, ['error' => 'Start setup again; the temporary setup code expired.']);
    $secret = decrypt_admin_secret($row['totp_pending_encrypted'], $config);
    $code = trim((string)($data['code'] ?? ''));
    $matchedStep = $secret !== null ? matching_totp_step($secret, $code) : null;
    if ($matchedStep === null) send_json(400, ['error' => 'That code is not valid. Check your authenticator app and try again.']);
    $recoveryCodes = [];
    $recoveryHashes = [];
    for ($i = 0; $i < 10; $i++) {
        $raw = strtoupper(bin2hex(random_bytes(6)));
        $display = implode('-', str_split($raw, 4));
        $recoveryCodes[] = $display;
        $recoveryHashes[] = password_hash($raw, PASSWORD_DEFAULT);
    }
    $update = $db->prepare('UPDATE admin_security SET totp_secret_encrypted = ?, totp_last_step = ?, totp_pending_encrypted = NULL, totp_pending_expires = NULL, recovery_hashes = ?, auth_version = auth_version + 1 WHERE id = 1');
    $update->execute([$row['totp_pending_encrypted'], $matchedStep, json_encode($recoveryHashes)]);
    $_SESSION['auth_version'] = (int)$row['auth_version'] + 1;
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    send_json(200, ['ok' => true, 'recoveryCodes' => $recoveryCodes, 'csrfToken' => $_SESSION['csrf_token']]);
}

if ($action === 'disable_2fa') {
    $current = is_string($data['currentPassword'] ?? null) ? $data['currentPassword'] : '';
    $code = trim((string)($data['code'] ?? ''));
    $secret = decrypt_admin_secret($row['totp_secret_encrypted'] ?? null, $config);
    $matchedStep = $secret !== null ? matching_totp_step($secret, $code) : null;
    if (!password_verify($current, (string)$row['password_hash']) || $secret === null || $matchedStep === null || ($row['totp_last_step'] !== null && $matchedStep <= (int)$row['totp_last_step'])) {
        send_json(401, ['error' => 'Password or authenticator code is not correct.']);
    }
    $update = $db->prepare('UPDATE admin_security SET totp_secret_encrypted = NULL, totp_last_step = NULL, totp_pending_encrypted = NULL, totp_pending_expires = NULL, recovery_hashes = NULL, auth_version = auth_version + 1 WHERE id = 1');
    $update->execute();
    $_SESSION['auth_version'] = (int)$row['auth_version'] + 1;
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    send_json(200, ['ok' => true, 'csrfToken' => $_SESSION['csrf_token']]);
}

send_json(400, ['error' => 'Unknown security action.']);
