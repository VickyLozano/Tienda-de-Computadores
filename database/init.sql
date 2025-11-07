-- Script de inicialización de la base de datos
-- Sistema de venta de computadores

-- Extensión para UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla de usuarios (clientes y vendedores)
CREATE TABLE IF NOT EXISTS usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(150) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    direccion TEXT,
    telefono VARCHAR(20),
    cedula VARCHAR(20) UNIQUE,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('cliente', 'vendedor', 'admin')),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos (computadores)
CREATE TABLE IF NOT EXISTS productos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('portatil', 'mesa')),
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(100),
    procesador VARCHAR(100),
    ram VARCHAR(50),
    almacenamiento VARCHAR(50),
    tarjeta_grafica VARCHAR(100),
    sistema_operativo VARCHAR(50),
    precio DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    imagen_url TEXT,
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de carritos
CREATE TABLE IF NOT EXISTS carritos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de items del carrito
CREATE TABLE IF NOT EXISTS carrito_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    carrito_id UUID NOT NULL REFERENCES carritos(id) ON DELETE CASCADE,
    producto_id UUID NOT NULL REFERENCES productos(id) ON DELETE CASCADE,
    cantidad INTEGER NOT NULL DEFAULT 1 CHECK (cantidad > 0),
    precio_unitario DECIMAL(10, 2) NOT NULL,
    fecha_agregado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(carrito_id, producto_id)
);

-- Tabla de pedidos
CREATE TABLE IF NOT EXISTS pedidos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID NOT NULL REFERENCES usuarios(id),
    total DECIMAL(10, 2) NOT NULL,
    estado VARCHAR(20) NOT NULL CHECK (estado IN ('pendiente', 'enviado', 'cancelado', 'recibido')),
    direccion_envio TEXT NOT NULL,
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de items del pedido
CREATE TABLE IF NOT EXISTS pedido_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pedido_id UUID NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    producto_id UUID NOT NULL REFERENCES productos(id),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL
);

-- Tabla para análisis de ventas (para el dashboard)
CREATE TABLE IF NOT EXISTS ventas_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pedido_id UUID NOT NULL REFERENCES pedidos(id),
    producto_id UUID NOT NULL REFERENCES productos(id),
    usuario_id UUID NOT NULL REFERENCES usuarios(id),
    cantidad INTEGER NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_usuarios_correo ON usuarios(correo);
CREATE INDEX IF NOT EXISTS idx_productos_tipo ON productos(tipo);
CREATE INDEX IF NOT EXISTS idx_productos_marca ON productos(marca);
CREATE INDEX IF NOT EXISTS idx_pedidos_usuario ON pedidos(usuario_id);
CREATE INDEX IF NOT EXISTS idx_pedidos_estado ON pedidos(estado);
CREATE INDEX IF NOT EXISTS idx_pedidos_fecha ON pedidos(fecha_pedido);
CREATE INDEX IF NOT EXISTS idx_ventas_fecha ON ventas_analytics(fecha_venta);

-- Trigger para actualizar fecha_actualizacion automáticamente
CREATE OR REPLACE FUNCTION actualizar_fecha_actualizacion()
RETURNS TRIGGER AS $$
BEGIN
    NEW.fecha_actualizacion = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_usuarios_actualizacion
    BEFORE UPDATE ON usuarios
    FOR EACH ROW
    EXECUTE FUNCTION actualizar_fecha_actualizacion();

CREATE TRIGGER trigger_productos_actualizacion
    BEFORE UPDATE ON productos
    FOR EACH ROW
    EXECUTE FUNCTION actualizar_fecha_actualizacion();

CREATE TRIGGER trigger_pedidos_actualizacion
    BEFORE UPDATE ON pedidos
    FOR EACH ROW
    EXECUTE FUNCTION actualizar_fecha_actualizacion();

-- Datos de ejemplo para testing

-- Usuario admin
INSERT INTO usuarios (nombre, correo, contrasena, rol, cedula) VALUES
('Admin', 'admin@computadores.com', '$2a$10$X3ZJwrZqVxPQKNZZYQZQYOvW7J5xLZ4Lw7oQ8Fz9XwLz0ZqXxLZ4L', 'admin', '00000000'),
('Vendedor 1', 'vendedor@computadores.com', '$2a$10$X3ZJwrZqVxPQKNZZYQZQYOvW7J5xLZ4Lw7oQ8Fz9XwLz0ZqXxLZ4L', 'vendedor', '11111111'),
('Cliente Demo', 'cliente@demo.com', '$2a$10$X3ZJwrZqVxPQKNZZYQZQYOvW7J5xLZ4Lw7oQ8Fz9XwLz0ZqXxLZ4L', 'cliente', '22222222')
ON CONFLICT (correo) DO NOTHING;

-- Productos de ejemplo
INSERT INTO productos (nombre, tipo, marca, modelo, procesador, ram, almacenamiento, precio, stock, descripcion) VALUES
('MacBook Pro 14"', 'portatil', 'Apple', 'MacBook Pro', 'Apple M3 Pro', '16GB', '512GB SSD', 2499.99, 10, 'Laptop profesional con chip M3 Pro'),
('Dell XPS 15', 'portatil', 'Dell', 'XPS 15', 'Intel Core i7-13700H', '16GB', '1TB SSD', 1899.99, 15, 'Laptop premium para profesionales'),
('HP Pavilion Gaming', 'portatil', 'HP', 'Pavilion Gaming', 'AMD Ryzen 7', '16GB', '512GB SSD', 1299.99, 20, 'Laptop gaming asequible'),
('Lenovo ThinkPad X1', 'portatil', 'Lenovo', 'ThinkPad X1 Carbon', 'Intel Core i7', '16GB', '512GB SSD', 1699.99, 12, 'Ultrabook empresarial'),
('ASUS ROG Strix', 'portatil', 'Asus', 'ROG Strix G16', 'Intel Core i9', '32GB', '1TB SSD', 2299.99, 8, 'Laptop gaming de alta gama'),
('iMac 24"', 'mesa', 'Apple', 'iMac', 'Apple M3', '16GB', '512GB SSD', 1799.99, 10, 'Computador todo en uno elegante'),
('HP All-in-One', 'mesa', 'HP', 'All-in-One 24', 'Intel Core i5', '8GB', '512GB SSD', 899.99, 18, 'PC todo en uno familiar'),
('Dell Inspiron Desktop', 'mesa', 'Dell', 'Inspiron 3910', 'Intel Core i5', '12GB', '512GB SSD', 749.99, 25, 'PC de escritorio versátil'),
('Custom Gaming PC', 'mesa', 'Custom', 'Gaming Tower', 'AMD Ryzen 9', '32GB', '2TB SSD', 2599.99, 5, 'PC gaming personalizado'),
('Mac Mini', 'mesa', 'Apple', 'Mac Mini', 'Apple M2', '8GB', '256GB SSD', 599.99, 15, 'Mini computador potente')
ON CONFLICT DO NOTHING;

-- Comentario informativo
COMMENT ON TABLE usuarios IS 'Tabla de usuarios del sistema (clientes, vendedores y administradores)';
COMMENT ON TABLE productos IS 'Catálogo de computadores (portátiles y de mesa)';
COMMENT ON TABLE pedidos IS 'Registro de todos los pedidos realizados';
COMMENT ON TABLE ventas_analytics IS 'Tabla desnormalizada para análisis y dashboard de ventas';

-- Confirmar creación
SELECT 'Base de datos inicializada correctamente' AS status;
