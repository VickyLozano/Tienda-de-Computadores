const CarritoModel = require('./CarritoModel');
const ProductoModel = require('../productos/ProductoModel');

class CarritoService {
  // Obtener carrito del usuario
  static async obtenerCarrito(usuarioId) {
    const carrito = await CarritoModel.obtenerOCrearCarrito(usuarioId);
    const items = await CarritoModel.obtenerItems(carrito.id);
    const total = await CarritoModel.calcularTotal(carrito.id);

    return {
      carrito,
      items,
      total,
      cantidad_items: items.length,
    };
  }

  // Agregar producto al carrito
  static async agregarProducto(usuarioId, productoId, cantidad = 1) {
    // Verificar que el producto existe y tiene stock
    const producto = await ProductoModel.obtenerPorId(productoId);

    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    if (producto.stock < cantidad) {
      throw new Error(`Stock insuficiente. Solo hay ${producto.stock} unidades disponibles`);
    }

    // Obtener o crear carrito
    const carrito = await CarritoModel.obtenerOCrearCarrito(usuarioId);

    // Agregar item
    await CarritoModel.agregarItem(carrito.id, productoId, cantidad, producto.precio);

    // Retornar carrito actualizado
    return await this.obtenerCarrito(usuarioId);
  }

  // Actualizar cantidad de un producto
  static async actualizarCantidad(usuarioId, productoId, cantidad) {
    if (cantidad < 1) {
      throw new Error('La cantidad debe ser mayor a 0');
    }

    // Verificar stock
    const producto = await ProductoModel.obtenerPorId(productoId);

    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    if (producto.stock < cantidad) {
      throw new Error(`Stock insuficiente. Solo hay ${producto.stock} unidades disponibles`);
    }

    const carrito = await CarritoModel.obtenerOCrearCarrito(usuarioId);
    await CarritoModel.actualizarCantidad(carrito.id, productoId, cantidad);

    return await this.obtenerCarrito(usuarioId);
  }

  // Eliminar producto del carrito
  static async eliminarProducto(usuarioId, productoId) {
    const carrito = await CarritoModel.obtenerOCrearCarrito(usuarioId);
    const itemEliminado = await CarritoModel.eliminarItem(carrito.id, productoId);

    if (!itemEliminado) {
      throw new Error('Producto no encontrado en el carrito');
    }

    return await this.obtenerCarrito(usuarioId);
  }

  // Vaciar carrito
  static async vaciarCarrito(usuarioId) {
    const carrito = await CarritoModel.obtenerOCrearCarrito(usuarioId);
    await CarritoModel.vaciarCarrito(carrito.id);

    return {
      message: 'Carrito vaciado exitosamente',
    };
  }
}

module.exports = CarritoService;
