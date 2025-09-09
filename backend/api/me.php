<?php
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../utils/functions.php';

require_auth();

$conn = db();
$stmt = $conn->prepare('SELECT id, name, email FROM users WHERE id = ? LIMIT 1');
$uid = (int)($_SESSION['user_id']);
$stmt->bind_param('i', $uid);
$stmt->execute();
$res = $stmt->get_result();
$user = $res->fetch_assoc();

json_response(['user' => $user]);
?>


