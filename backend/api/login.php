<?php
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../utils/functions.php';

ensure_csrf();

$data = get_json_body();
$identity = trim((string)($data['identity'] ?? ''));
$password = (string)($data['password'] ?? '');

if (!$identity || !$password) {
    json_response(['error' => 'Invalid input'], 422);
}

$conn = db();
$stmt = $conn->prepare('SELECT id, name, email, username, password_hash FROM users WHERE email = ? OR username = ? LIMIT 1');
$stmt->bind_param('ss', $identity, $identity);
$stmt->execute();
$res = $stmt->get_result();
$user = $res->fetch_assoc();

if (!$user || !password_verify($password, $user['password_hash'])) {
    json_response(['error' => 'Invalid credentials'], 401);
}

$_SESSION['user_id'] = (int)$user['id'];
json_response(['ok' => true, 'user' => ['id' => (int)$user['id'], 'name' => $user['name'], 'email' => $user['email']]]);
?>


