# Database Setup Instructions

## Prerequisites
- XAMPP or similar PHP/MySQL environment
- phpMyAdmin or MySQL command line access

## Setup Steps

### 1. Start XAMPP Services
- Start Apache and MySQL services in XAMPP Control Panel

### 2. Create Database
1. Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
2. Click "New" to create a new database
3. Name it `akwaaba`
4. Set collation to `utf8mb4_unicode_ci`
5. Click "Create"

### 3. Import Database Schema
1. Select the `akwaaba` database
2. Click "Import" tab
3. Choose the file `backend/db.sql`
4. Click "Go" to execute

**OR** run the SQL manually:
```sql
CREATE DATABASE IF NOT EXISTS `akwaaba` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `akwaaba`;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  username VARCHAR(80) NOT NULL UNIQUE,
  phone VARCHAR(40) DEFAULT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Example admin user (password: admin123)
INSERT INTO users (name, email, username, phone, password_hash)
VALUES ('Admin', 'admin@example.com', 'admin', '+233200000000', '$2y$10$4o5ZvJv2m2w3t0mG8i2t0u3gN2bW2rXn1nN7k6t8mZpAg3rG7bZ7e');
```

### 4. Configure Database Connection
The database configuration is in `backend/config.php`:
```php
$DB_HOST = '127.0.0.1';
$DB_USER = 'root';
$DB_PASS = '';
$DB_NAME = 'akwaaba';
```

Adjust these settings if your MySQL configuration is different.

### 5. Test Database Connection
Visit `http://127.0.0.1/GHL/backend/api/test-db.php` to test the database connection.

You should see a JSON response like:
```json
{
  "status": "success",
  "database": "akwaaba",
  "host": "127.0.0.1",
  "users_table_exists": true,
  "user_count": 1,
  "message": "Database connection successful"
}
```

### 6. Create Your Account
Since there are no default users, you'll need to register:
1. Go to `http://127.0.0.1:5500/register.html`
2. Fill out the registration form with your preferred:
   - **Full Name**: Your real name
   - **Email**: Valid email address
   - **Username**: 3-20 characters (letters, numbers, underscore only)
   - **Password**: At least 6 characters
   - **Phone**: Optional
3. Accept terms and click "Create Account"

## Troubleshooting

### Common Issues

1. **Database connection failed**
   - Ensure MySQL service is running in XAMPP
   - Check database credentials in `config.php`
   - Verify database name exists

2. **CORS errors**
   - Ensure you're accessing the frontend from `http://127.0.0.1:5500` (Live Server)
   - Check CORS headers in `config.php`

3. **CSRF token errors**
   - Clear browser cookies and session storage
   - Ensure cookies are enabled

4. **Table doesn't exist**
   - Run the SQL schema from `db.sql`
   - Check table names are correct (case-sensitive on some systems)

## Security Notes

- Change default admin password in production
- Update database credentials for production
- Enable HTTPS in production
- Review CORS settings for production use
