<?php
require __DIR__ . '/conexion.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

$datos    = json_decode(file_get_contents('php://input'), true);
$gorra_id = (int)($datos['gorra_id'] ?? 0);
$talla    = trim($datos['talla'] ?? '');

try {
    // Validar que la gorra y la talla existan
    $ok = $pdo->prepare(
        "SELECT (SELECT COUNT(*) FROM gorras WHERE id = ? AND activo = 1)
              + (SELECT COUNT(*) FROM tallas WHERE talla = ?) AS total"
    );
    $ok->execute([$gorra_id, $talla]);

    if ((int)$ok->fetch()['total'] !== 2) {
        http_response_code(400);
        echo json_encode(['error' => 'Datos inválidos']);
        exit;
    }

    $pdo->prepare("INSERT INTO pedidos (gorra_id, talla) VALUES (?, ?)")
        ->execute([$gorra_id, $talla]);

    echo json_encode(['ok' => true, 'id' => (int)$pdo->lastInsertId()]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo guardar el pedido']);
}
