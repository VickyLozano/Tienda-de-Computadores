const AuthService = require('./AuthService');
const { success, error } = require('../../utils/response');

class AuthController {
  // POST /api/auth/registro
  static async registrar(req, res, next) {
    try {
      const resultado = await AuthService.registrar(req.body);
      return success(res, resultado, 'Usuario registrado exitosamente', 201);
    } catch (err) {
      next(err);
    }
  }

  // POST /api/auth/login
  static async login(req, res, next) {
    try {
      const { correo, contrasena } = req.body;
      const resultado = await AuthService.login(correo, contrasena);
      return success(res, resultado, 'Inicio de sesión exitoso');
    } catch (err) {
      return error(res, err.message, 401);
    }
  }

  // GET /api/auth/perfil
  static async obtenerPerfil(req, res, next) {
    try {
      const usuario = await AuthService.obtenerPerfil(req.usuario.id);
      return success(res, usuario, 'Perfil obtenido exitosamente');
    } catch (err) {
      next(err);
    }
  }

  // PUT /api/auth/perfil
  static async actualizarPerfil(req, res, next) {
    try {
      const usuario = await AuthService.actualizarPerfil(req.usuario.id, req.body);
      return success(res, usuario, 'Perfil actualizado exitosamente');
    } catch (err) {
      next(err);
    }
  }
}

module.exports = AuthController;
