<?php
declare(strict_types=1);
require __DIR__ . '/_common.php';
$method = $_SERVER['REQUEST_METHOD'] ?? '';

if ($method === 'POST') {
    $data = read_json();
    if (clean_text($data['website'] ?? null, 200) !== '') send_json(200, ['ok' => true, 'id' => null]); // Honeypot.
    $name = clean_text($data['name'] ?? null, 100);
    $phoneInput = clean_text($data['phone'] ?? null, 32);
    $phone = preg_replace('/\D+/', '', $phoneInput) ?? '';
    if (str_starts_with($phone, '0')) $phone = '358' . substr($phone, 1);
    $service = clean_text($data['service'] ?? null, 140);
    $date = clean_text($data['date'] ?? null, 10);
    $time = clean_text($data['time'] ?? null, 10);
    $language = ($data['language'] ?? '') === 'fi' ? 'fi' : 'en';
    $parsedDate = DateTimeImmutable::createFromFormat('!Y-m-d', $date);
    if (($data['consent'] ?? false) !== true || $name === '' || strlen($phone) < 8 || strlen($phone) > 15 || $service === '' || !$parsedDate || $parsedDate->format('Y-m-d') !== $date || !preg_match('/^\d{2}:\d{2}$/', $time)) {
        send_json(422, ['error' => 'Check your name, phone number, service, date and time.']);
    }
    $now = new DateTimeImmutable('today', new DateTimeZone('Europe/Helsinki'));
    if ($parsedDate < $now) send_json(422, ['error' => 'Choose a date that is today or later.']);
    $config = load_config();
    $remote = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $rateSecret = (string)($config['csrf_secret'] ?? '');
    if (strlen($rateSecret) < 32) send_json(503, ['error' => 'The request service is not configured yet.']);
    $ipHash = hash_hmac('sha256', $remote, $rateSecret);
    $pdo = database();
    $pdo->exec('DELETE FROM service_request_rate_limit WHERE last_request_at < CURRENT_TIMESTAMP - INTERVAL 1 DAY');
    $pdo->beginTransaction();
    $limit = $pdo->prepare('INSERT INTO service_request_rate_limit (ip_hash, last_request_at) VALUES (?, CURRENT_TIMESTAMP) ON DUPLICATE KEY UPDATE last_request_at = IF(last_request_at <= CURRENT_TIMESTAMP - INTERVAL 30 SECOND, CURRENT_TIMESTAMP, last_request_at)');
    $limit->execute([$ipHash]);
    if ($limit->rowCount() === 0) {
        $pdo->rollBack();
        send_json(429, ['error' => 'Please wait a moment before sending another booking request.']);
    }
    $id = bin2hex(random_bytes(16));
    $insert = $pdo->prepare('INSERT INTO service_requests (id, customer_name, customer_phone, service_name, requested_date, requested_time, language) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $insert->execute([$id, $name, $phone, $service, $date, $time, $language]);
    $pdo->commit();
    send_json(201, ['ok' => true, 'id' => $id]);
}

if ($method === 'GET') {
    require_admin();
    $rows = database()->query('SELECT id, customer_name, customer_phone, service_name, requested_date, requested_time, language, status, created_at, updated_at FROM service_requests ORDER BY created_at DESC LIMIT 300')->fetchAll();
    send_json(200, ['requests' => $rows]);
}

if ($method === 'PATCH') {
    require_admin();
    require_csrf();
    $data = read_json();
    $id = clean_text($data['id'] ?? null, 32);
    $status = clean_text($data['status'] ?? null, 20);
    $allowed = ['new', 'contacted', 'confirmed', 'completed', 'cancelled'];
    if (!preg_match('/^[a-f0-9]{32}$/', $id) || !in_array($status, $allowed, true)) send_json(422, ['error' => 'Invalid request update.']);
    $update = database()->prepare('UPDATE service_requests SET status = ? WHERE id = ?');
    $update->execute([$status, $id]);
    if ($update->rowCount() === 0) {
        $exists = database()->prepare('SELECT 1 FROM service_requests WHERE id = ?');
        $exists->execute([$id]);
        if (!$exists->fetchColumn()) send_json(404, ['error' => 'Request not found.']);
    }
    send_json(200, ['ok' => true]);
}

header('Allow: GET, POST, PATCH');
send_json(405, ['error' => 'Method not allowed.']);
