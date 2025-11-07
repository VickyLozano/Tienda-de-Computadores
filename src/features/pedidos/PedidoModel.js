const { pool } = require('../../config/database');

class PedidoModel {
  // Crear pedido
  static async crear(usuarioId, total, direccionEnvio, items) {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      // Crear pedido
      const pedidoQuery = `
        INSERT INTO pedidos (usuario_id, total, estado, direccion_envio)
        VALUES ($1, $2, 'pendiente', $3)
        RETURNING *
      `;
      const pedidoResult = await client.query(pedidoQuery, [usuarioId, total, direccionEnvio]);
      const pedido = pedidoResult.rows[0];

      // Insertar items del pedido
      for (const item of items) {
        const itemQuery = `
          INSERT INTO pedido_items (pedido_id, producto_id, cantidad, precio_unitario, subtotal)
          VALUES ($1, $2, $3, $4, $5)
        `;
        const subtotal = item.cantidad * item.precio_unitario;
        await client.query(itemQuery, [
          pedido.id,
          item.producto_id,
          item.cantidad,
          item.precio_unitario,
          subtotal,
        ]);

        // Actualizar stock del producto
        await client.query(
          'UPDATE productos SET stock = stock - $1 WHERE id = $2',
          [item.cantidad, item.producto_id]
        );

        // Insertar en tabla de analytics
        await client.query(
          `INSERT INTO ventas_analytics (pedido_id, producto_id, usuario_id, cantidad, precio_unitario, total)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [pedido.id, item.producto_id, usuarioId, item.cantidad, item.precio_unitario, subtotal]
        );
      }

      await client.query('COMMIT');
      return pedido;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Obtener pedidos del usuario
  static async obtenerPorUsuario(usuarioId, filtros = {}) {
    let query = `
      SELECT
        p.*,
        COUNT(pi.id) as cantidad_productos
      FROM pedidos p
      LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
      WHERE p.usuario_id = $1
    `;

    const values = [usuarioId];
    let paramCount = 2;

    if (filtros.estado) {
      query += ` AND p.estado = $${paramCount}`;
      values.push(filtros.estado);
      paramCount++;
    }

    query += ' GROUP BY p.id ORDER BY p.fecha_pedido DESC';

    if (filtros.limit) {
      query += ` LIMIT $${paramCount}`;
      values.push(filtros.limit);
      paramCount++;
    }

    if (filtros.offset) {
      query += ` OFFSET $${paramCount}`;
      values.push(filtros.offset);
    }

    const result = await pool.query(query, values);
    return result.rows;
  }

  // Obtener todos los pedidos (para vendedor/admin)
  static async obtenerTodos(filtros = {}) {
    let query = `
      SELECT
        p.*,
        u.nombre as nombre_cliente,
        u.correo as correo_cliente,
        COUNT(pi.id) as cantidad_productos
      FROM pedidos p
      INNER JOIN usuarios u ON p.usuario_id = u.id
      LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
      WHERE 1=1
    `;

    const values = [];
    let paramCount = 1;

    if (filtros.estado) {
      query += ` AND p.estado = $${paramCount}`;
      values.push(filtros.estado);
      paramCount++;
    }

    query += ' GROUP BY p.id, u.nombre, u.correo ORDER BY p.fecha_pedido DESC';

    if (filtros.limit) {
      query += ` LIMIT $${paramCount}`;
      values.push(filtros.limit);
      paramCount++;
    }

    if (filtros.offset) {
      query += ` OFFSET $${paramCount}`;
      values.push(filtros.offset);
    }

    const result = await pool.query(query, values);
    return result.rows;
  }

  // Obtener pedido por ID con items
  static async obtenerPorId(pedidoId) {
    // Obtener pedido
    const pedidoQuery = `
      SELECT
        p.*,
        u.nombre as nombre_cliente,
        u.correo as correo_cliente
      FROM pedidos p
      INNER JOIN usuarios u ON p.usuario_id = u.id
      WHERE p.id = $1
    `;
    const pedidoResult = await pool.query(pedidoQuery, [pedidoId]);

    if (pedidoResult.rows.length === 0) {
      return null;
    }

    const pedido = pedidoResult.rows[0];

    // Obtener items
    const itemsQuery = `
      SELECT
        pi.*,
        pr.nombre,
        pr.tipo,
        pr.marca,
        pr.imagen_url
      FROM pedido_items pi
      INNER JOIN productos pr ON pi.producto_id = pr.id
      WHERE pi.pedido_id = $1
    `;
    const itemsResult = await pool.query(itemsQuery, [pedidoId]);

    pedido.items = itemsResult.rows;
    return pedido;
  }

  // Actualizar estado del pedido
  static async actualizarEstado(pedidoId, nuevoEstado) {
    const query = `
      UPDATE pedidos
      SET estado = $1
      WHERE id = $2
      RETURNING *
    `;
    const result = await pool.query(query, [nuevoEstado, pedidoId]);
    return result.rows[0];
  }

  // Contar pedidos
  static async contarPedidos(filtros = {}) {
    let query = 'SELECT COUNT(*) FROM pedidos WHERE 1=1';
    const values = [];
    let paramCount = 1;

    if (filtros.usuarioId) {
      query += ` AND usuario_id = $${paramCount}`;
      values.push(filtros.usuarioId);
      paramCount++;
    }

    if (filtros.estado) {
      query += ` AND estado = $${paramCount}`;
      values.push(filtros.estado);
    }

    const result = await pool.query(query, values);
    return parseInt(result.rows[0].count);
  }
}

module.exports = PedidoModel;
