<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "inventory_system";

// Connect to database
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die(json_encode(["error" => $conn->connect_error]));
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM products ORDER BY id DESC");
        $products = [];
        while ($row = $result->fetch_assoc()) {
            // Ensure numeric values are casted properly
            $row['quantity'] = (int)$row['quantity'];
            $row['price'] = (float)$row['price'];
            $products[] = $row;
        }
        echo json_encode($products);
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("INSERT INTO products (product_name, category, quantity, price, supplier, created_at) VALUES (?, ?, ?, ?, ?, NOW())");
        $stmt->bind_param(
            "ssids",
            $data['product_name'],
            $data['category'],
            $data['quantity'],
            $data['price'],
            $data['supplier']
        );
        $stmt->execute();
        echo json_encode(["success" => true, "id" => $stmt->insert_id]);
        break;

    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("UPDATE products SET product_name=?, category=?, quantity=?, price=?, supplier=? WHERE id=?");
        $stmt->bind_param(
            "ssidsi",
            $data['product_name'],
            $data['category'],
            $data['quantity'],
            $data['price'],
            $data['supplier'],
            $data['id']
        );
        $stmt->execute();
        echo json_encode(["success" => true]);
        break;

    case 'DELETE':
        $id = (int)$_GET['id']; // ensure id is integer
        $conn->query("DELETE FROM products WHERE id=$id");
        echo json_encode(["success" => true]);
        break;
}

$conn->close();
?>
