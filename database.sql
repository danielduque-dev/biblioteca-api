-- =============================================
-- BIBLIOTECA IU DIGITAL DE ANTIOQUIA
-- Script de creación de base de datos
-- =============================================

CREATE DATABASE IF NOT EXISTS biblioteca_iudigital
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE biblioteca_iudigital;

-- ----------------------
-- USUARIOS
-- ----------------------
CREATE TABLE IF NOT EXISTS usuarios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  email       VARCHAR(100) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,          -- encriptada con bcrypt
  rol         ENUM('administrador','docente') NOT NULL DEFAULT 'docente',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------
-- MARCAS
-- ----------------------
CREATE TABLE IF NOT EXISTS marcas (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL UNIQUE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------
-- TIPOS DE EQUIPOS
-- ----------------------
CREATE TABLE IF NOT EXISTS tipos_equipos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL UNIQUE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------
-- ESTADOS DE EQUIPOS
-- ----------------------
CREATE TABLE IF NOT EXISTS estados_equipos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL UNIQUE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------
-- INVENTARIOS
-- ----------------------
CREATE TABLE IF NOT EXISTS inventarios (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  nombre          VARCHAR(150) NOT NULL,
  descripcion     TEXT,
  serial          VARCHAR(100) UNIQUE,
  marca_id        INT,
  tipo_equipo_id  INT,
  estado_id       INT,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (marca_id)       REFERENCES marcas(id)         ON DELETE SET NULL,
  FOREIGN KEY (tipo_equipo_id) REFERENCES tipos_equipos(id)  ON DELETE SET NULL,
  FOREIGN KEY (estado_id)      REFERENCES estados_equipos(id) ON DELETE SET NULL
);

-- ----------------------
-- DATOS DE PRUEBA
-- ----------------------
INSERT INTO marcas (nombre) VALUES ('Dell'), ('HP'), ('Lenovo'), ('Apple') ON DUPLICATE KEY UPDATE nombre=nombre;

INSERT INTO tipos_equipos (nombre) VALUES ('Computador'), ('Tablet'), ('Impresora'), ('Proyector') ON DUPLICATE KEY UPDATE nombre=nombre;

INSERT INTO estados_equipos (nombre) VALUES ('Disponible'), ('En uso'), ('En mantenimiento'), ('Dado de baja') ON DUPLICATE KEY UPDATE nombre=nombre;

-- Usuario administrador de prueba  (password: Admin123)
INSERT INTO usuarios (nombre, email, password, rol)
VALUES (
  'Administrador',
  'admin@iudigital.edu.co',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
  'administrador'
) ON DUPLICATE KEY UPDATE email=email;

-- Usuario docente de prueba  (password: Docente123)
INSERT INTO usuarios (nombre, email, password, rol)
VALUES (
  'Docente Prueba',
  'docente@iudigital.edu.co',
  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'docente'
) ON DUPLICATE KEY UPDATE email=email;
