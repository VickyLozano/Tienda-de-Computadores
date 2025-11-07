const { pool } = require('../../config/database');

class DashboardModel {
  // Estadísticas generales de ventas
  static async obtenerEstadisticasGenerales(fechaInicio, fechaFin) {
    const query = `
      SELECT
        COUNT(DISTINCT p.id) as total_pedidos,
        COUNT(DISTINCT p.usuario_id) as total_clientes,
        COALESCE(SUM(p.total), 0) as ingresos_totales,
        COALESCE(AVG(p.total), 0) as ticket_promedio,
        COUNT(CASE WHEN p.estado = 'pendiente' THEN 1 END) as pedidos_pendientes,
        COUNT(CASE WHEN p.estado = 'enviado' THEN 1 END) as pedidos_enviados,
        COUNT(CASE WHEN p.estado = 'recibido' THEN 1 END) as pedidos_completados,
        COUNT(CASE WHEN p.estado = 'cancelado' THEN 1 END) as pedidos_cancelados
      FROM pedidos p
      WHERE p.fecha_pedido BETWEEN $1 AND $2
    `;

    const result = await pool.query(query, [fechaInicio, fechaFin]);
    return result.rows[0];
  }

  // Ventas por día (para gráfica de tendencias)
  static async obtenerVentasPorDia(fechaInicio, fechaFin) {
    const query = `
      SELECT
        DATE(fecha_pedido) as fecha,
        COUNT(*) as total_pedidos,
        COALESCE(SUM(total), 0) as ingresos
      FROM pedidos
      WHERE fecha_pedido BETWEEN $1 AND $2
        AND estado != 'cancelado'
      GROUP BY DATE(fecha_pedido)
      ORDER BY fecha ASC
    `;

    const result = await pool.query(query, [fechaInicio, fechaFin]);
    return result.rows;
  }

  // Productos más vendidos
  static async obtenerProductosMasVendidos(limite = 10) {
    const query = `
      SELECT
        p.id,
        p.nombre,
        p.tipo,
        p.marca,
        p.precio,
        p.imagen_url,
        SUM(va.cantidad) as total_vendido,
        SUM(va.total) as ingresos_generados
      FROM ventas_analytics va
      INNER JOIN productos p ON va.producto_id = p.id
      GROUP BY p.id, p.nombre, p.tipo, p.marca, p.precio, p.imagen_url
      ORDER BY total_vendido DESC
      LIMIT $1
    `;

    const result = await pool.query(query, [limite]);
    return result.rows;
  }

  // Ventas por tipo de producto (portátil vs mesa)
  static async obtenerVentasPorTipo(fechaInicio, fechaFin) {
    const query = `
      SELECT
        p.tipo,
        COUNT(DISTINCT va.pedido_id) as total_pedidos,
        SUM(va.cantidad) as unidades_vendidas,
        SUM(va.total) as ingresos
      FROM ventas_analytics va
      INNER JOIN productos p ON va.producto_id = p.id
      WHERE va.fecha_venta BETWEEN $1 AND $2
      GROUP BY p.tipo
    `;

    const result = await pool.query(query, [fechaInicio, fechaFin]);
    return result.rows;
  }

  // Ventas por marca
  static async obtenerVentasPorMarca(fechaInicio, fechaFin, limite = 10) {
    const query = `
      SELECT
        p.marca,
        COUNT(DISTINCT va.pedido_id) as total_pedidos,
        SUM(va.cantidad) as unidades_vendidas,
        SUM(va.total) as ingresos
      FROM ventas_analytics va
      INNER JOIN productos p ON va.producto_id = p.id
      WHERE va.fecha_venta BETWEEN $1 AND $2
      GROUP BY p.marca
      ORDER BY ingresos DESC
      LIMIT $3
    `;

    const result = await pool.query(query, [fechaInicio, fechaFin, limite]);
    return result.rows;
  }

  // Clientes que más compran
  static async obtenerTopClientes(limite = 10) {
    const query = `
      SELECT
        u.id,
        u.nombre,
        u.correo,
        COUNT(DISTINCT p.id) as total_pedidos,
        SUM(p.total) as total_gastado,
        MAX(p.fecha_pedido) as ultima_compra
      FROM usuarios u
      INNER JOIN pedidos p ON u.id = p.usuario_id
      WHERE p.estado != 'cancelado'
      GROUP BY u.id, u.nombre, u.correo
      ORDER BY total_gastado DESC
      LIMIT $1
    `;

    const result = await pool.query(query, [limite]);
    return result.rows;
  }

  // Inventario actual y alertas
  static async obtenerEstadoInventario() {
    const query = `
      SELECT
        id,
        nombre,
        tipo,
        marca,
        stock,
        precio,
        CASE
          WHEN stock = 0 THEN 'sin_stock'
          WHEN stock < 5 THEN 'stock_bajo'
          ELSE 'stock_normal'
        END as alerta
      FROM productos
      WHERE activo = true
      ORDER BY stock ASC, nombre ASC
    `;

    const result = await pool.query(query);
    return result.rows;
  }

  // Resumen de inventario por categorías
  static async obtenerResumenInventario() {
    const query = `
      SELECT
        COUNT(*) as total_productos,
        SUM(stock) as total_unidades,
        SUM(stock * precio) as valor_inventario,
        COUNT(CASE WHEN stock = 0 THEN 1 END) as productos_sin_stock,
        COUNT(CASE WHEN stock < 5 AND stock > 0 THEN 1 END) as productos_stock_bajo
      FROM productos
      WHERE activo = true
    `;

    const result = await pool.query(query);
    return result.rows[0];
  }

  // Comparación de ventas entre períodos
  static async compararPeriodos(fechaInicio1, fechaFin1, fechaInicio2, fechaFin2) {
    const query = `
      SELECT
        'periodo_actual' as periodo,
        COUNT(*) as total_pedidos,
        COALESCE(SUM(total), 0) as ingresos
      FROM pedidos
      WHERE fecha_pedido BETWEEN $1 AND $2
        AND estado != 'cancelado'
      UNION ALL
      SELECT
        'periodo_anterior' as periodo,
        COUNT(*) as total_pedidos,
        COALESCE(SUM(total), 0) as ingresos
      FROM pedidos
      WHERE fecha_pedido BETWEEN $3 AND $4
        AND estado != 'cancelado'
    `;

    const result = await pool.query(query, [fechaInicio1, fechaFin1, fechaInicio2, fechaFin2]);
    return result.rows;
  }
}

module.exports = DashboardModel;
