const express = require('express');
const { body } = require('express-validator');
const AuthController = require('./AuthController');
const { validarResultados } = require('../../middlewares/validator');
const { verificarToken } = require('../../middlewares/auth');

const router = express.Router();

// Validaciones
const validacionRegistro = [
  body('nombre').trim().notEmpty().withMessage('El nombre es requerido'),
  body('correo').isEmail().withMessage('Correo inválido'),
  body('contrasena').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('cedula').trim().notEmpty().withMessage('La cédula es requerida'),
  body('telefono').optional().trim(),
  body('direccion').optional().trim(),
  validarResultados,
];

const validacionLogin = [
  body('correo').isEmail().withMessage('Correo inválido'),
  body('contrasena').notEmpty().withMessage('La contraseña es requerida'),
  validarResultados,
];

// Rutas públicas
router.post('/registro', validacionRegistro, AuthController.registrar);
router.post('/login', validacionLogin, AuthController.login);

// Rutas protegidas
router.get('/perfil', verificarToken, AuthController.obtenerPerfil);
router.put('/perfil', verificarToken, AuthController.actualizarPerfil);

module.exports = router;
