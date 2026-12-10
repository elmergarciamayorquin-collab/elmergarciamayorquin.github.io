<?php
// Conexión a MySQL (valores por defecto de XAMPP)
header('Content-Type: application/json; charset=utf-8');

$host = 'localhost';
$db   = 'cachondos_caps';
$user = 'root';
$pass = '';   // XAMPP viene sin contraseña por defecto

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo conectar a la base de datos']);
    exit;
}
