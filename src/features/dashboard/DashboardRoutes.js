const express = require('express');
const DashboardController = require('./DashboardController');
const { verificarToken, verificarRol } = require('../../middlewares/auth');

const router = express.Router();

// Todas las rutas de dashboard requieren autenticación y rol de vendedor/admin
router.use(verificarToken);
router.use(verificarRol('vendedor', 'admin'));

// Rutas
router.get('/', DashboardController.obtenerDashboard);
router.get('/ventas', DashboardController.obtenerMetricasVentas);
router.get('/inventario', DashboardController.obtenerInventario);
router.get('/productos-top', DashboardController.obtenerProductosMasVendidos);
router.get('/clientes-top', DashboardController.obtenerTopClientes);
router.post('/comparar', DashboardController.compararPeriodos);

module.exports = router;
