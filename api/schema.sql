CREATE TABLE IF NOT EXISTS service_requests (
  id CHAR(32) NOT NULL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  customer_phone VARCHAR(24) NOT NULL,
  service_name VARCHAR(140) NOT NULL,
  requested_date DATE NOT NULL,
  requested_time VARCHAR(10) NOT NULL,
  language CHAR(2) NOT NULL DEFAULT 'en',
  consent_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status ENUM('new','contacted','confirmed','completed','cancelled') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_service_requests_status_created (status, created_at),
  INDEX idx_service_requests_phone (customer_phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS service_request_rate_limit (
  ip_hash CHAR(64) NOT NULL PRIMARY KEY,
  last_request_at TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_login_rate_limit (
  ip_hash CHAR(64) NOT NULL PRIMARY KEY,
  window_started_at TIMESTAMP NOT NULL,
  attempt_count SMALLINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_security (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  password_hash VARCHAR(255) NOT NULL,
  totp_secret_encrypted TEXT NULL,
  totp_last_step BIGINT UNSIGNED NULL,
  totp_pending_encrypted TEXT NULL,
  totp_pending_expires DATETIME NULL,
  recovery_hashes TEXT NULL,
  auth_version INT UNSIGNED NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
