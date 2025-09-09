<?php
require_once __DIR__ . '/../config.php';

header('Content-Type: application/json');

try {
    $conn = db();
    
    // Test database connection
    $result = $conn->query("SELECT 1 as test");
    if (!$result) {
        throw new Exception("Query failed");
    }
    
    // Test users table exists
    $result = $conn->query("SHOW TABLES LIKE 'users'");
    $tableExists = $result->num_rows > 0;
    
    if (!$tableExists) {
        throw new Exception("Users table does not exist");
    }
    
    // Test users table structure
    $result = $conn->query("DESCRIBE users");
    $columns = [];
    while ($row = $result->fetch_assoc()) {
        $columns[] = $row['Field'];
    }
    
    $requiredColumns = ['id', 'name', 'email', 'username', 'password_hash'];
    $missingColumns = array_diff($requiredColumns, $columns);
    
    if (!empty($missingColumns)) {
        throw new Exception("Missing columns: " . implode(', ', $missingColumns));
    }
    
    // Test user count
    $result = $conn->query("SELECT COUNT(*) as count FROM users");
    $userCount = $result->fetch_assoc()['count'];
    
    echo json_encode([
        'status' => 'success',
        'database' => $DB_NAME,
        'host' => $DB_HOST,
        'users_table_exists' => true,
        'user_count' => (int)$userCount,
        'columns' => $columns,
        'message' => 'Database connection successful'
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage(),
        'database' => $DB_NAME ?? 'unknown',
        'host' => $DB_HOST ?? 'unknown'
    ]);
}
?>
