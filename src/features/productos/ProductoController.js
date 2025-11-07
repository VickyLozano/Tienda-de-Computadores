const ProductoService = require('./ProductoService');
const { success, error, paginated } = require('../../utils/response');

class ProductoController {
  // GET /api/productos
  static async listar(req, res, next) {
    try {
      const resultado = await ProductoService.listar(req.query);
      return paginated(
        res,
        resultado.productos,
        resultado.pagination,
        'Productos obtenidos exitosamente'
      );
    } catch (err) {
      next(err);
    }
  }

  // GET /api/productos/:id
  static async obtenerPorId(req, res, next) {
    try {
      const producto = await ProductoService.obtenerPorId(req.params.id);
      return success(res, producto, 'Producto obtenido exitosamente');
    } catch (err) {
      return error(res, err.message, 404);
    }
  }

  // POST /api/productos (solo vendedor/admin)
  static async crear(req, res, next) {
    try {
      const producto = await ProductoService.crear(req.body);
      return success(res, producto, 'Producto creado exitosamente', 201);
    } catch (err) {
      next(err);
    }
  }

  // PUT /api/productos/:id (solo vendedor/admin)
  static async actualizar(req, res, next) {
    try {
      const producto = await ProductoService.actualizar(req.params.id, req.body);
      return success(res, producto, 'Producto actualizado exitosamente');
    } catch (err) {
      return error(res, err.message, 404);
    }
  }

  // DELETE /api/productos/:id (solo admin)
  static async eliminar(req, res, next) {
    try {
      await ProductoService.eliminar(req.params.id);
      return success(res, null, 'Producto eliminado exitosamente');
    } catch (err) {
      return error(res, err.message, 404);
    }
  }

  // GET /api/productos/marcas (obtener marcas disponibles)
  static async obtenerMarcas(req, res, next) {
    try {
      const marcas = await ProductoService.obtenerMarcas();
      return success(res, marcas, 'Marcas obtenidas exitosamente');
    } catch (err) {
      next(err);
    }
  }
}

module.exports = ProductoController;
