const CarritoService = require('./CarritoService');
const { success, error } = require('../../utils/response');

class CarritoController {
  // GET /api/carrito
  static async obtenerCarrito(req, res, next) {
    try {
      const carrito = await CarritoService.obtenerCarrito(req.usuario.id);
      return success(res, carrito, 'Carrito obtenido exitosamente');
    } catch (err) {
      next(err);
    }
  }

  // POST /api/carrito/agregar
  static async agregarProducto(req, res, next) {
    try {
      const { productoId, cantidad } = req.body;
      const carrito = await CarritoService.agregarProducto(
        req.usuario.id,
        productoId,
        cantidad || 1
      );
      return success(res, carrito, 'Producto agregado al carrito', 201);
    } catch (err) {
      return error(res, err.message, 400);
    }
  }

  // PUT /api/carrito/actualizar
  static async actualizarCantidad(req, res, next) {
    try {
      const { productoId, cantidad } = req.body;
      const carrito = await CarritoService.actualizarCantidad(
        req.usuario.id,
        productoId,
        cantidad
      );
      return success(res, carrito, 'Cantidad actualizada exitosamente');
    } catch (err) {
      return error(res, err.message, 400);
    }
  }

  // DELETE /api/carrito/eliminar/:productoId
  static async eliminarProducto(req, res, next) {
    try {
      const carrito = await CarritoService.eliminarProducto(
        req.usuario.id,
        req.params.productoId
      );
      return success(res, carrito, 'Producto eliminado del carrito');
    } catch (err) {
      return error(res, err.message, 404);
    }
  }

  // DELETE /api/carrito/vaciar
  static async vaciarCarrito(req, res, next) {
    try {
      const resultado = await CarritoService.vaciarCarrito(req.usuario.id);
      return success(res, resultado, 'Carrito vaciado exitosamente');
    } catch (err) {
      next(err);
    }
  }
}

module.exports = CarritoController;
