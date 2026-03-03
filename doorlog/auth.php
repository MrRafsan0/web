<?php
session_start();
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "doorlog_db");

$raw_data = file_get_contents("php://input");
$data = json_decode($raw_data);

if (isset($data->username) && isset($data->password)) {
    $stmt = $conn->prepare("SELECT * FROM admins WHERE username = ? AND password = ?");
    $stmt->bind_param("ss", $data->username, $data->password);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $_SESSION['logged_in'] = true;
        echo json_encode(["message" => "Login successful"]);
    } else {
        http_response_code(401);
        echo json_encode(["error" => "Invalid credentials"]);
    }
    $stmt->close();
}
$conn->close();
?>