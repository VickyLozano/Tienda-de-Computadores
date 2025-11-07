const PedidoService = require('./PedidoService');
const { success, error, paginated } = require('../../utils/response');

class PedidoController {
  // POST /api/pedidos/crear
  static async crear(req, res, next) {
    try {
      const { direccionEnvio } = req.body;
      const pedido = await PedidoService.crearDesdeCarrito(req.usuario.id, direccionEnvio);
      return success(res, pedido, 'Pedido creado exitosamente', 201);
    } catch (err) {
      return error(res, err.message, 400);
    }
  }

  // GET /api/pedidos/mis-pedidos
  static async obtenerMisPedidos(req, res, next) {
    try {
      const resultado = await PedidoService.obtenerMisPedidos(req.usuario.id, req.query);
      return paginated(
        res,
        resultado.pedidos,
        resultado.pagination,
        'Pedidos obtenidos exitosamente'
      );
    } catch (err) {
      next(err);
    }
  }

  // GET /api/pedidos/:id
  static async obtenerPorId(req, res, next) {
    try {
      const pedido = await PedidoService.obtenerPorId(
        req.params.id,
        req.usuario.id,
        req.usuario.rol
      );
      return success(res, pedido, 'Pedido obtenido exitosamente');
    } catch (err) {
      return error(res, err.message, 404);
    }
  }

  // GET /api/pedidos (vendedor/admin)
  static async obtenerTodos(req, res, next) {
    try {
      const resultado = await PedidoService.obtenerTodos(req.query);
      return paginated(
        res,
        resultado.pedidos,
        resultado.pagination,
        'Pedidos obtenidos exitosamente'
      );
    } catch (err) {
      next(err);
    }
  }

  // PUT /api/pedidos/:id/estado (vendedor/admin)
  static async actualizarEstado(req, res, next) {
    try {
      const { estado } = req.body;
      const pedido = await PedidoService.actualizarEstado(req.params.id, estado);
      return success(res, pedido, 'Estado del pedido actualizado exitosamente');
    } catch (err) {
      return error(res, err.message, 400);
    }
  }

  // PUT /api/pedidos/:id/cancelar
  static async cancelar(req, res, next) {
    try {
      const pedido = await PedidoService.cancelarPedido(req.params.id, req.usuario.id);
      return success(res, pedido, 'Pedido cancelado exitosamente');
    } catch (err) {
      return error(res, err.message, 400);
    }
  }
}

module.exports = PedidoController;
