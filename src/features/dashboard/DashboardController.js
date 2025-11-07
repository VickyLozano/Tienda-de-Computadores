const DashboardService = require('./DashboardService');
const { success } = require('../../utils/response');

class DashboardController {
  // GET /api/dashboard
  static async obtenerDashboard(req, res, next) {
    try {
      const dashboard = await DashboardService.obtenerDashboard(req.query);
      return success(res, dashboard, 'Dashboard obtenido exitosamente');
    } catch (err) {
      next(err);
    }
  }

  // GET /api/dashboard/ventas
  static async obtenerMetricasVentas(req, res, next) {
    try {
      const metricas = await DashboardService.obtenerMetricasVentas(req.query);
      return success(res, metricas, 'Métricas de ventas obtenidas exitosamente');
    } catch (err) {
      next(err);
    }
  }

  // GET /api/dashboard/inventario
  static async obtenerInventario(req, res, next) {
    try {
      const inventario = await DashboardService.obtenerInventario();
      return success(res, inventario, 'Inventario obtenido exitosamente');
    } catch (err) {
      next(err);
    }
  }

  // GET /api/dashboard/productos-top
  static async obtenerProductosMasVendidos(req, res, next) {
    try {
      const limite = parseInt(req.query.limite) || 10;
      const productos = await DashboardService.obtenerProductosMasVendidos(limite);
      return success(res, productos, 'Productos más vendidos obtenidos exitosamente');
    } catch (err) {
      next(err);
    }
  }

  // GET /api/dashboard/clientes-top
  static async obtenerTopClientes(req, res, next) {
    try {
      const limite = parseInt(req.query.limite) || 10;
      const clientes = await DashboardService.obtenerTopClientes(limite);
      return success(res, clientes, 'Top clientes obtenidos exitosamente');
    } catch (err) {
      next(err);
    }
  }

  // POST /api/dashboard/comparar
  static async compararPeriodos(req, res, next) {
    try {
      const { periodoActual, periodoAnterior } = req.body;
      const comparacion = await DashboardService.compararPeriodos(periodoActual, periodoAnterior);
      return success(res, comparacion, 'Comparación de períodos obtenida exitosamente');
    } catch (err) {
      next(err);
    }
  }
}

module.exports = DashboardController;
