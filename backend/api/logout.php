<?php
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../utils/functions.php';

session_unset();
session_destroy();
json_response(['ok' => true]);
?>


