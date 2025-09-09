<?php
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../utils/functions.php';

if (!isset($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

json_response(['csrf_token' => $_SESSION['csrf_token']]);
?>


