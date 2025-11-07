CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(160) UNIQUE NOT NULL,
  contraseña VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS puestos (
  id_puesto SERIAL PRIMARY KEY,
  descripcion VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS puestos_usuario (
  id_usuario INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  id_puesto INT NOT NULL REFERENCES puestos(id_puesto) ON DELETE CASCADE,
  descripcion VARCHAR(160),
  PRIMARY KEY (id_usuario, id_puesto)
);

INSERT INTO usuarios (nombre, correo, contraseña) VALUES
('Ana Torres', 'ana@demo.com', '123456') ON CONFLICT DO NOTHING,
('Luis García', 'luis@demo.com', '123456') ON CONFLICT DO NOTHING;

INSERT INTO puestos (descripcion) VALUES
('Administrador'), ('Vendedor'), ('Soporte')
ON CONFLICT DO NOTHING;

INSERT INTO puestos_usuario (id_usuario, id_puesto, descripcion) VALUES
(1, 1, 'Admin global') ON CONFLICT DO NOTHING;
