-- Create database (run in phpMyAdmin)
CREATE DATABASE IF NOT EXISTS `akwaaba` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `akwaaba`;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  username VARCHAR(80) NOT NULL UNIQUE,
  phone VARCHAR(40) DEFAULT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- No default users - users must register with their own credentials


