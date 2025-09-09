<?php
declare(strict_types=1);

function json_response($data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

function get_json_body(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function ensure_csrf(): void {
    if (!isset($_SESSION['csrf_token'])) {
        json_response(['error' => 'CSRF missing'], 419);
    }
    $h = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!hash_equals($_SESSION['csrf_token'], $h)) {
        json_response(['error' => 'CSRF invalid'], 419);
    }
}

function require_auth(): void {
    if (!isset($_SESSION['user_id'])) {
        json_response(['error' => 'Unauthorized'], 401);
    }
}

?>


