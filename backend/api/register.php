<?php
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../utils/functions.php';

ensure_csrf();

$data = get_json_body();
$name = trim($data['name'] ?? '');
$email = trim(strtolower($data['email'] ?? ''));
$username = trim($data['username'] ?? '');
$phone = trim($data['phone'] ?? '');
$password = (string)($data['password'] ?? '');

// Validate required fields
if (!$name || !$email || !$username || !$password) {
    json_response(['error' => 'All fields are required'], 422);
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response(['error' => 'Invalid email format'], 422);
}

// Validate password length
if (strlen($password) < 6) {
    json_response(['error' => 'Password must be at least 6 characters'], 422);
}

// Validate username (alphanumeric and underscore only)
if (!preg_match('/^[a-zA-Z0-9_]{3,20}$/', $username)) {
    json_response(['error' => 'Username must be 3-20 characters (letters, numbers, underscore only)'], 422);
}

try {
    $conn = db();
    
    // Check if email already exists
    $stmt = $conn->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        json_response(['error' => 'Email already registered'], 409);
    }
    
    // Check if username already exists
    $stmt = $conn->prepare('SELECT id FROM users WHERE username = ? LIMIT 1');
    $stmt->bind_param('s', $username);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        json_response(['error' => 'Username already taken'], 409);
    }
    
    // Hash password and insert user
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare('INSERT INTO users (name, email, username, phone, password_hash) VALUES (?,?,?,?,?)');
    $stmt->bind_param('sssss', $name, $email, $username, $phone, $hash);
    $stmt->execute();
    $user_id = $stmt->insert_id;
    
    // Set session
    $_SESSION['user_id'] = $user_id;
    
    json_response(['ok' => true, 'user' => ['id' => $user_id, 'name' => $name, 'email' => $email, 'username' => $username]]);
    
} catch (mysqli_sql_exception $e) {
    error_log('Registration error: ' . $e->getMessage());
    if ($e->getCode() === 1062) { // Duplicate entry
        json_response(['error' => 'Email or username already exists'], 409);
    } else {
        json_response(['error' => 'Registration failed. Please try again.'], 500);
    }
}
?>


