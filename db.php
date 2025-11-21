<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "inventory_system"; // make sure this matches your database name

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Connection failed: " . $conn->connect_error]));
}
?>
