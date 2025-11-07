const express = require('express');
const { body } = require('express-validator');
const PedidoController = require('./PedidoController');
const { validarResultados } = require('../../middlewares/validator');
const { verificarToken, verificarRol } = require('../../middlewares/auth');

const router = express.Router();

// Validaciones
const validacionCrear = [
  body('direccionEnvio').trim().notEmpty().withMessage('La dirección de envío es requerida'),
  validarResultados,
];

const validacionActualizarEstado = [
  body('estado')
    .isIn(['pendiente', 'enviado', 'cancelado', 'recibido'])
    .withMessage('Estado inválido'),
  validarResultados,
];

// Todas las rutas requieren autenticación
router.use(verificarToken);

// Rutas de cliente
router.post('/crear', validacionCrear, PedidoController.crear);
router.get('/mis-pedidos', PedidoController.obtenerMisPedidos);
router.get('/:id', PedidoController.obtenerPorId);
router.put('/:id/cancelar', PedidoController.cancelar);

// Rutas de vendedor/admin
router.get(
  '/',
  verificarRol('vendedor', 'admin'),
  PedidoController.obtenerTodos
);

router.put(
  '/:id/estado',
  verificarRol('vendedor', 'admin'),
  validacionActualizarEstado,
  PedidoController.actualizarEstado
);

module.exports = router;
