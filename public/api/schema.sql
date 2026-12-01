-- Summit Nepali Coffee — database schema (MySQL 5.7+ / MariaDB 10.3+)
-- Import once in Hostinger → Databases → phpMyAdmin → Import.

CREATE TABLE IF NOT EXISTS orders (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  reference      VARCHAR(20)  NOT NULL UNIQUE,
  status         ENUM('new','confirmed','roasting','dispatched','delivered','cancelled') NOT NULL DEFAULT 'new',
  customer_type  ENUM('retail','wholesale') NOT NULL DEFAULT 'retail',
  product_id     VARCHAR(40)  NOT NULL,
  product_name   VARCHAR(120) NOT NULL,
  roast          VARCHAR(20)  NOT NULL,
  size           VARCHAR(10)  NOT NULL,
  grind          VARCHAR(20)  NOT NULL,
  quantity       SMALLINT UNSIGNED NOT NULL,
  unit_price_npr INT UNSIGNED NULL COMMENT 'Retail price per bag at the time of the order (NULL on older 500 g / 250 g orders)',
  name           VARCHAR(120) NOT NULL,
  phone          VARCHAR(40)  NOT NULL,
  email          VARCHAR(190) NULL,
  business_name  VARCHAR(160) NULL,
  address        VARCHAR(500) NOT NULL,
  city           VARCHAR(120) NOT NULL,
  notes          TEXT NULL,
  admin_note     TEXT NULL,
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_orders_status (status),
  INDEX idx_orders_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS messages (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  reference     VARCHAR(20)  NOT NULL UNIQUE,
  type          ENUM('general','wholesale','green','custom_roast') NOT NULL DEFAULT 'general',
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(190) NOT NULL,
  phone         VARCHAR(40)  NULL,
  business_name VARCHAR(160) NULL,
  details       TEXT NULL COMMENT 'JSON of extra form fields',
  message       TEXT NOT NULL,
  handled       TINYINT(1) NOT NULL DEFAULT 0,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_messages_handled (handled),
  INDEX idx_messages_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rate_limits (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ip_hash    CHAR(64)    NOT NULL,
  bucket     VARCHAR(20) NOT NULL,
  created_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_rate (ip_hash, bucket, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
