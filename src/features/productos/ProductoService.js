const ProductoModel = require('./ProductoModel');

class ProductoService {
  // Listar productos con filtros y paginación
  static async listar(filtros = {}) {
    const page = parseInt(filtros.page) || 1;
    const limit = parseInt(filtros.limit) || 12;
    const offset = (page - 1) * limit;

    const productos = await ProductoModel.obtenerTodos({
      ...filtros,
      limit,
      offset,
    });

    const total = await ProductoModel.contarProductos(filtros);

    return {
      productos,
      pagination: {
        page,
        limit,
        total,
      },
    };
  }

  // Obtener producto por ID
  static async obtenerPorId(id) {
    const producto = await ProductoModel.obtenerPorId(id);

    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    return producto;
  }

  // Crear producto
  static async crear(datosProducto) {
    // Validar precio y stock
    if (datosProducto.precio <= 0) {
      throw new Error('El precio debe ser mayor a 0');
    }

    if (datosProducto.stock < 0) {
      throw new Error('El stock no puede ser negativo');
    }

    return await ProductoModel.crear(datosProducto);
  }

  // Actualizar producto
  static async actualizar(id, datosProducto) {
    const productoExistente = await ProductoModel.obtenerPorId(id);

    if (!productoExistente) {
      throw new Error('Producto no encontrado');
    }

    return await ProductoModel.actualizar(id, datosProducto);
  }

  // Eliminar producto
  static async eliminar(id) {
    const producto = await ProductoModel.obtenerPorId(id);

    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    return await ProductoModel.eliminar(id);
  }

  // Obtener marcas disponibles
  static async obtenerMarcas() {
    return await ProductoModel.obtenerMarcas();
  }
}

module.exports = ProductoService;
