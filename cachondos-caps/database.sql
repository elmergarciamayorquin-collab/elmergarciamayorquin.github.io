-- =====================================================
-- cachondos-Caps | Base de datos MySQL (XAMPP / phpMyAdmin)
-- Importar en phpMyAdmin: pestaña "Importar" > elegir este archivo
-- =====================================================

CREATE DATABASE IF NOT EXISTS cachondos_caps
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE cachondos_caps;

-- ---------- Gorras ----------
CREATE TABLE IF NOT EXISTS gorras (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255) NOT NULL DEFAULT '',
  color       ENUM('roja','negra','azul') NOT NULL,
  foto        VARCHAR(255) NOT NULL,
  precio      VARCHAR(20)  NOT NULL DEFAULT '',
  activo      TINYINT(1)   NOT NULL DEFAULT 1,
  creada_en   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- Tallas ----------
CREATE TABLE IF NOT EXISTS tallas (
  id    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  talla VARCHAR(10) NOT NULL UNIQUE,
  orden TINYINT UNSIGNED NOT NULL
) ENGINE=InnoDB;

-- ---------- Pedidos (se guardan al pulsar "Pedir por WhatsApp") ----------
CREATE TABLE IF NOT EXISTS pedidos (
  id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  gorra_id  INT UNSIGNED NOT NULL,
  talla     VARCHAR(10)  NOT NULL,
  estado    ENUM('nuevo','confirmado','entregado','cancelado') NOT NULL DEFAULT 'nuevo',
  creado_en TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedido_gorra FOREIGN KEY (gorra_id) REFERENCES gorras(id)
) ENGINE=InnoDB;

-- ---------- Datos iniciales ----------
INSERT INTO tallas (talla, orden) VALUES
  ('6 7/8',1),('7',2),('7 1/8',3),('7 1/4',4),('7 3/8',5),
  ('7 1/2',6),('7 5/8',7),('7 3/4',8),('7 7/8',9),('8',10);

INSERT INTO gorras (nombre, descripcion, color, foto, precio) VALUES
  ('Cupidos rojo',          'Roja con cupidos bordados en blanco.',      'roja',  'img/cupido-rojo.jpg',        ''),
  ('Caballo dorado',        'Negra con caballo y letras en dorado.',     'negra', 'img/caballo-dorado.png',     ''),
  ('Yankees Subway Series', 'Azul marino con detalles y pin.',           'azul',  'img/subway-series.jpg',      ''),
  ('Yankees World Series',  'Roja con parche World Series.',             'roja',  'img/yankees-world-series.jpg',''),
  ('Negra letras grandes',  'Negra con letras blancas estilo graffiti.', 'negra', 'img/negra-graffiti.jpg',     ''),
  ('Yankees roja clásica',  'La roja de siempre con logo NY blanco.',    'roja',  'img/yankees-clasica.jpg',    '');

-- Ejemplos útiles:
--   Agregar precio:      UPDATE gorras SET precio='$45' WHERE id=1;
--   Ocultar una gorra:   UPDATE gorras SET activo=0 WHERE id=2;
--   Ver pedidos:         SELECT p.id, g.nombre, p.talla, p.estado, p.creado_en
--                        FROM pedidos p JOIN gorras g ON g.id=p.gorra_id ORDER BY p.id DESC;
