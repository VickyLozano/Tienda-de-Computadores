const express = require('express');
const { body } = require('express-validator');
const ProductoController = require('./ProductoController');
const { validarResultados } = require('../../middlewares/validator');
const { verificarToken, verificarRol } = require('../../middlewares/auth');

const router = express.Router();

// Validaciones
const validacionProducto = [
  body('nombre').trim().notEmpty().withMessage('El nombre es requerido'),
  body('tipo').isIn(['portatil', 'mesa']).withMessage('Tipo debe ser "portatil" o "mesa"'),
  body('marca').trim().notEmpty().withMessage('La marca es requerida'),
  body('precio').isFloat({ min: 0.01 }).withMessage('El precio debe ser mayor a 0'),
  body('stock').optional().isInt({ min: 0 }).withMessage('El stock no puede ser negativo'),
  validarResultados,
];

// Rutas públicas
router.get('/', ProductoController.listar);
router.get('/marcas', ProductoController.obtenerMarcas);
router.get('/:id', ProductoController.obtenerPorId);

// Rutas protegidas (vendedor/admin)
router.post(
  '/',
  verificarToken,
  verificarRol('vendedor', 'admin'),
  validacionProducto,
  ProductoController.crear
);

router.put(
  '/:id',
  verificarToken,
  verificarRol('vendedor', 'admin'),
  ProductoController.actualizar
);

router.delete(
  '/:id',
  verificarToken,
  verificarRol('admin'),
  ProductoController.eliminar
);

module.exports = router;
