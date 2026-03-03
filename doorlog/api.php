<?php
session_start();
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$pass = ""; // Update this if you set a MySQL password
$dbname = "doorlog_db";

$conn = new mysqli($host, $user, $pass, $dbname);
if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed!"]));
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $raw_data = file_get_contents("php://input");
    $data = json_decode($raw_data);

    if (!$data || !isset($data->address) || !isset($data->door_code)) {
        echo json_encode(["error" => "Invalid data format."]);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO locations (address, door_code) VALUES (?, ?)");
    $stmt->bind_param("ss", $data->address, $data->door_code); 
    
    if ($stmt->execute()) {
        echo json_encode(["message" => "Success!"]);
    } else {
        echo json_encode(["error" => "Database Error"]);
    }
    $stmt->close();

} elseif ($method === 'GET') {
    // Admin Session Check
    if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
        http_response_code(401);
        echo json_encode(["error" => "Unauthorized access."]);
        exit;
    }

    if (isset($_GET['search']) && !empty($_GET['search'])) {
        $searchTerm = "%" . $_GET['search'] . "%";
        $stmt = $conn->prepare("SELECT * FROM locations WHERE address LIKE ? ORDER BY id DESC");
        $stmt->bind_param("s", $searchTerm);
        $stmt->execute();
        $result = $stmt->get_result();
    } else {
        $result = $conn->query("SELECT * FROM locations ORDER BY id DESC");
    }

    $locations = [];
    while ($row = $result->fetch_assoc()) {
        $locations[] = $row;
    }
    echo json_encode($locations);
}

$conn->close();
?>