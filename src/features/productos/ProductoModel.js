const { pool } = require('../../config/database');

class ProductoModel {
  // Obtener todos los productos con filtros
  static async obtenerTodos(filtros = {}) {
    let query = 'SELECT * FROM productos WHERE activo = true';
    const values = [];
    let paramCount = 1;

    // Filtro por tipo (portátil o mesa)
    if (filtros.tipo) {
      query += ` AND tipo = $${paramCount}`;
      values.push(filtros.tipo);
      paramCount++;
    }

    // Filtro por marca
    if (filtros.marca) {
      query += ` AND marca ILIKE $${paramCount}`;
      values.push(`%${filtros.marca}%`);
      paramCount++;
    }

    // Filtro por rango de precio
    if (filtros.precioMin) {
      query += ` AND precio >= $${paramCount}`;
      values.push(filtros.precioMin);
      paramCount++;
    }

    if (filtros.precioMax) {
      query += ` AND precio <= $${paramCount}`;
      values.push(filtros.precioMax);
      paramCount++;
    }

    // Búsqueda por nombre
    if (filtros.busqueda) {
      query += ` AND (nombre ILIKE $${paramCount} OR descripcion ILIKE $${paramCount})`;
      values.push(`%${filtros.busqueda}%`);
      paramCount++;
    }

    // Ordenamiento
    query += ' ORDER BY fecha_creacion DESC';

    // Paginación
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

  // Contar productos con filtros
  static async contarProductos(filtros = {}) {
    let query = 'SELECT COUNT(*) FROM productos WHERE activo = true';
    const values = [];
    let paramCount = 1;

    if (filtros.tipo) {
      query += ` AND tipo = $${paramCount}`;
      values.push(filtros.tipo);
      paramCount++;
    }

    if (filtros.marca) {
      query += ` AND marca ILIKE $${paramCount}`;
      values.push(`%${filtros.marca}%`);
      paramCount++;
    }

    if (filtros.busqueda) {
      query += ` AND (nombre ILIKE $${paramCount} OR descripcion ILIKE $${paramCount})`;
      values.push(`%${filtros.busqueda}%`);
    }

    const result = await pool.query(query, values);
    return parseInt(result.rows[0].count);
  }

  // Obtener producto por ID
  static async obtenerPorId(id) {
    const query = 'SELECT * FROM productos WHERE id = $1 AND activo = true';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Crear producto (solo vendedor/admin)
  static async crear(datosProducto) {
    const {
      nombre,
      descripcion,
      tipo,
      marca,
      modelo,
      procesador,
      ram,
      almacenamiento,
      tarjeta_grafica,
      sistema_operativo,
      precio,
      stock,
      imagen_url,
    } = datosProducto;

    const query = `
      INSERT INTO productos (
        nombre, descripcion, tipo, marca, modelo, procesador, ram,
        almacenamiento, tarjeta_grafica, sistema_operativo, precio, stock, imagen_url
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *
    `;

    const values = [
      nombre,
      descripcion,
      tipo,
      marca,
      modelo || null,
      procesador || null,
      ram || null,
      almacenamiento || null,
      tarjeta_grafica || null,
      sistema_operativo || null,
      precio,
      stock || 0,
      imagen_url || null,
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Actualizar producto
  static async actualizar(id, datosProducto) {
    const campos = [];
    const values = [];
    let paramCount = 1;

    // Construir query dinámicamente
    Object.keys(datosProducto).forEach((key) => {
      if (datosProducto[key] !== undefined) {
        campos.push(`${key} = $${paramCount}`);
        values.push(datosProducto[key]);
        paramCount++;
      }
    });

    if (campos.length === 0) {
      throw new Error('No hay campos para actualizar');
    }

    values.push(id);

    const query = `
      UPDATE productos
      SET ${campos.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Eliminar (soft delete)
  static async eliminar(id) {
    const query = 'UPDATE productos SET activo = false WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Actualizar stock
  static async actualizarStock(id, cantidad) {
    const query = `
      UPDATE productos
      SET stock = stock + $1
      WHERE id = $2
      RETURNING *
    `;
    const result = await pool.query(query, [cantidad, id]);
    return result.rows[0];
  }

  // Obtener marcas únicas
  static async obtenerMarcas() {
    const query = 'SELECT DISTINCT marca FROM productos WHERE activo = true ORDER BY marca';
    const result = await pool.query(query);
    return result.rows.map((row) => row.marca);
  }
}

module.exports = ProductoModel;
