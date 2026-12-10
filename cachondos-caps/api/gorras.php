<?php
require __DIR__ . '/conexion.php';

try {
    $gorras = $pdo->query(
        "SELECT id, nombre, descripcion, color, foto, precio
         FROM gorras WHERE activo = 1 ORDER BY id"
    )->fetchAll();

    $tallas = $pdo->query("SELECT talla FROM tallas ORDER BY orden")
                  ->fetchAll(PDO::FETCH_COLUMN);

    echo json_encode(['tallas' => $tallas, 'gorras' => $gorras], JSON_UNESCAPED_UNICODE);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error al leer el catálogo']);
}
