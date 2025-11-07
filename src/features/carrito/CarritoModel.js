const { pool } = require('../../config/database');

class CarritoModel {
  // Obtener o crear carrito del usuario
  static async obtenerOCrearCarrito(usuarioId) {
    // Buscar carrito existente
    let query = 'SELECT * FROM carritos WHERE usuario_id = $1';
    let result = await pool.query(query, [usuarioId]);

    if (result.rows.length > 0) {
      return result.rows[0];
    }

    // Crear nuevo carrito si no existe
    query = 'INSERT INTO carritos (usuario_id) VALUES ($1) RETURNING *';
    result = await pool.query(query, [usuarioId]);
    return result.rows[0];
  }

  // Obtener items del carrito con detalles del producto
  static async obtenerItems(carritoId) {
    const query = `
      SELECT
        ci.id,
        ci.carrito_id,
        ci.producto_id,
        ci.cantidad,
        ci.precio_unitario,
        ci.fecha_agregado,
        p.nombre,
        p.tipo,
        p.marca,
        p.imagen_url,
        p.stock,
        (ci.cantidad * ci.precio_unitario) as subtotal
      FROM carrito_items ci
      INNER JOIN productos p ON ci.producto_id = p.id
      WHERE ci.carrito_id = $1 AND p.activo = true
      ORDER BY ci.fecha_agregado DESC
    `;

    const result = await pool.query(query, [carritoId]);
    return result.rows;
  }

  // Agregar item al carrito
  static async agregarItem(carritoId, productoId, cantidad, precioUnitario) {
    const query = `
      INSERT INTO carrito_items (carrito_id, producto_id, cantidad, precio_unitario)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (carrito_id, producto_id)
      DO UPDATE SET cantidad = carrito_items.cantidad + $3
      RETURNING *
    `;

    const values = [carritoId, productoId, cantidad, precioUnitario];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Actualizar cantidad de un item
  static async actualizarCantidad(carritoId, productoId, cantidad) {
    const query = `
      UPDATE carrito_items
      SET cantidad = $3
      WHERE carrito_id = $1 AND producto_id = $2
      RETURNING *
    `;

    const result = await pool.query(query, [carritoId, productoId, cantidad]);
    return result.rows[0];
  }

  // Eliminar item del carrito
  static async eliminarItem(carritoId, productoId) {
    const query = `
      DELETE FROM carrito_items
      WHERE carrito_id = $1 AND producto_id = $2
      RETURNING *
    `;

    const result = await pool.query(query, [carritoId, productoId]);
    return result.rows[0];
  }

  // Vaciar carrito
  static async vaciarCarrito(carritoId) {
    const query = 'DELETE FROM carrito_items WHERE carrito_id = $1';
    await pool.query(query, [carritoId]);
  }

  // Calcular total del carrito
  static async calcularTotal(carritoId) {
    const query = `
      SELECT COALESCE(SUM(cantidad * precio_unitario), 0) as total
      FROM carrito_items
      WHERE carrito_id = $1
    `;

    const result = await pool.query(query, [carritoId]);
    return parseFloat(result.rows[0].total);
  }
}

module.exports = CarritoModel;
