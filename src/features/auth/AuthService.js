const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const AuthModel = require('./AuthModel');

class AuthService {
  // Registrar nuevo usuario
  static async registrar(datosUsuario) {
    // Verificar si el correo ya existe
    const usuarioExistente = await AuthModel.buscarPorCorreo(datosUsuario.correo);

    if (usuarioExistente) {
      throw new Error('El correo ya está registrado');
    }

    // Encriptar contraseña
    const salt = await bcrypt.genSalt(10);
    const contrasenaEncriptada = await bcrypt.hash(datosUsuario.contrasena, salt);

    // Crear usuario
    const nuevoUsuario = await AuthModel.crear({
      ...datosUsuario,
      contrasena: contrasenaEncriptada,
    });

    // Generar token
    const token = this.generarToken(nuevoUsuario);

    return {
      usuario: nuevoUsuario,
      token,
    };
  }

  // Iniciar sesión
  static async login(correo, contrasena) {
    // Buscar usuario
    const usuario = await AuthModel.buscarPorCorreo(correo);

    if (!usuario) {
      throw new Error('Credenciales inválidas');
    }

    // Verificar contraseña
    const contrasenaValida = await bcrypt.compare(contrasena, usuario.contrasena);

    if (!contrasenaValida) {
      throw new Error('Credenciales inválidas');
    }

    // Generar token
    const token = this.generarToken(usuario);

    // Remover contraseña del objeto usuario
    delete usuario.contrasena;

    return {
      usuario,
      token,
    };
  }

  // Obtener perfil del usuario
  static async obtenerPerfil(usuarioId) {
    const usuario = await AuthModel.buscarPorId(usuarioId);

    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    return usuario;
  }

  // Actualizar perfil
  static async actualizarPerfil(usuarioId, datosActualizar) {
    const usuario = await AuthModel.actualizar(usuarioId, datosActualizar);

    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    return usuario;
  }

  // Generar JWT
  static generarToken(usuario) {
    const payload = {
      id: usuario.id,
      correo: usuario.correo,
      rol: usuario.rol,
    };

    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });
  }
}

module.exports = AuthService;
