<?php
declare(strict_types=1);

// Copy this file to config.php on the PHP host and fill it in there.
// Never commit config.php: it contains database credentials and the admin password hash.
return [
    'db' => [
        'dsn' => 'mysql:host=localhost;dbname=REPLACE_WITH_DATABASE;charset=utf8mb4',
        'username' => 'REPLACE_WITH_DATABASE_USER',
        'password' => 'REPLACE_WITH_DATABASE_PASSWORD',
    ],
    'admin' => [
        'username' => 'REPLACE_WITH_ADMIN_ID',
        // Generate with PHP: password_hash('your-new-long-password', PASSWORD_DEFAULT)
        'password_hash' => 'REPLACE_WITH_PASSWORD_HASH',
    ],
    // Generate a unique value with: bin2hex(random_bytes(32))
    'csrf_secret' => 'REPLACE_WITH_RANDOM_SECRET',
    // Generate a separate value with: bin2hex(random_bytes(32)); protects stored TOTP secrets.
    'security_secret' => 'REPLACE_WITH_DIFFERENT_RANDOM_SECRET',
];
