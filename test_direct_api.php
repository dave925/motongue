<?php
// Test direct API access
header('Content-Type: application/json');

echo "Testing API endpoints directly:\n\n";

// Test CSRF endpoint
echo "1. Testing CSRF endpoint:\n";
$csrf_response = file_get_contents('http://127.0.0.1/GHL/backend/api/csrf.php');
echo "CSRF Response: " . $csrf_response . "\n\n";

// Test database connection
echo "2. Testing database connection:\n";
$db_response = file_get_contents('http://127.0.0.1/GHL/backend/api/test-db.php');
echo "DB Response: " . $db_response . "\n\n";

// Test simple endpoint
echo "3. Testing simple endpoint:\n";
$simple_response = file_get_contents('http://127.0.0.1/GHL/backend/api/test-simple.php');
echo "Simple Response: " . $simple_response . "\n\n";

echo "All tests completed.";
?>
