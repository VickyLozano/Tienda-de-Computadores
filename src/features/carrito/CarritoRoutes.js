const express = require('express');
const { body } = require('express-validator');
const CarritoController = require('./CarritoController');
const { validarResultados } = require('../../middlewares/validator');
const { verificarToken } = require('../../middlewares/auth');

const router = express.Router();

// Validaciones
const validacionAgregar = [
  body('productoId').isUUID().withMessage('ID de producto inválido'),
  body('cantidad').optional().isInt({ min: 1 }).withMessage('La cantidad debe ser al menos 1'),
  validarResultados,
];

const validacionActualizar = [
  body('productoId').isUUID().withMessage('ID de producto inválido'),
  body('cantidad').isInt({ min: 1 }).withMessage('La cantidad debe ser al menos 1'),
  validarResultados,
];

// Todas las rutas requieren autenticación
router.use(verificarToken);

router.get('/', CarritoController.obtenerCarrito);
router.post('/agregar', validacionAgregar, CarritoController.agregarProducto);
router.put('/actualizar', validacionActualizar, CarritoController.actualizarCantidad);
router.delete('/eliminar/:productoId', CarritoController.eliminarProducto);
router.delete('/vaciar', CarritoController.vaciarCarrito);

module.exports = router;
