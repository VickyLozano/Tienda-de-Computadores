const { pool } = require('../../config/database');

class AuthModel {
  // Buscar usuario por correo
  static async buscarPorCorreo(correo) {
    const query = 'SELECT * FROM usuarios WHERE correo = $1';
    const result = await pool.query(query, [correo]);
    return result.rows[0];
  }

  // Buscar usuario por ID
  static async buscarPorId(id) {
    const query = 'SELECT id, nombre, correo, direccion, telefono, cedula, rol, fecha_creacion FROM usuarios WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Crear nuevo usuario
  static async crear(datosUsuario) {
    const { nombre, correo, contrasena, direccion, telefono, cedula, rol } = datosUsuario;

    const query = `
      INSERT INTO usuarios (nombre, correo, contrasena, direccion, telefono, cedula, rol)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, nombre, correo, direccion, telefono, cedula, rol, fecha_creacion
    `;

    const values = [nombre, correo, contrasena, direccion || null, telefono || null, cedula, rol || 'cliente'];
    const result = await pool.query(query, values);

    return result.rows[0];
  }

  // Actualizar usuario
  static async actualizar(id, datosUsuario) {
    const { nombre, direccion, telefono } = datosUsuario;

    const query = `
      UPDATE usuarios
      SET nombre = COALESCE($1, nombre),
          direccion = COALESCE($2, direccion),
          telefono = COALESCE($3, telefono)
      WHERE id = $4
      RETURNING id, nombre, correo, direccion, telefono, cedula, rol
    `;

    const values = [nombre, direccion, telefono, id];
    const result = await pool.query(query, values);

    return result.rows[0];
  }
}

module.exports = AuthModel;
