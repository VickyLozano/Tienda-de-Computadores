const PedidoModel = require('./PedidoModel');
const CarritoModel = require('../carrito/CarritoModel');
const AuthModel = require('../auth/AuthModel');

class PedidoService {
  // Crear pedido desde el carrito
  static async crearDesdeCarrito(usuarioId, direccionEnvio) {
    // Obtener carrito
    const carrito = await CarritoModel.obtenerOCrearCarrito(usuarioId);
    const items = await CarritoModel.obtenerItems(carrito.id);

    if (items.length === 0) {
      throw new Error('El carrito está vacío');
    }

    // Validar stock de todos los productos
    for (const item of items) {
      if (item.stock < item.cantidad) {
        throw new Error(
          `Stock insuficiente para ${item.nombre}. Solo hay ${item.stock} unidades disponibles`
        );
      }
    }

    // Calcular total
    const total = await CarritoModel.calcularTotal(carrito.id);

    // Crear pedido
    const pedido = await PedidoModel.crear(usuarioId, total, direccionEnvio, items);

    // Vaciar carrito
    await CarritoModel.vaciarCarrito(carrito.id);

    // Obtener pedido completo con items
    return await PedidoModel.obtenerPorId(pedido.id);
  }

  // Obtener pedidos del usuario
  static async obtenerMisPedidos(usuarioId, filtros = {}) {
    const page = parseInt(filtros.page) || 1;
    const limit = parseInt(filtros.limit) || 10;
    const offset = (page - 1) * limit;

    const pedidos = await PedidoModel.obtenerPorUsuario(usuarioId, {
      ...filtros,
      limit,
      offset,
    });

    const total = await PedidoModel.contarPedidos({ usuarioId, estado: filtros.estado });

    return {
      pedidos,
      pagination: {
        page,
        limit,
        total,
      },
    };
  }

  // Obtener pedido por ID
  static async obtenerPorId(pedidoId, usuarioId, rol) {
    const pedido = await PedidoModel.obtenerPorId(pedidoId);

    if (!pedido) {
      throw new Error('Pedido no encontrado');
    }

    // Solo el dueño del pedido o vendedor/admin pueden verlo
    if (pedido.usuario_id !== usuarioId && !['vendedor', 'admin'].includes(rol)) {
      throw new Error('No tienes permisos para ver este pedido');
    }

    return pedido;
  }

  // Obtener todos los pedidos (vendedor/admin)
  static async obtenerTodos(filtros = {}) {
    const page = parseInt(filtros.page) || 1;
    const limit = parseInt(filtros.limit) || 20;
    const offset = (page - 1) * limit;

    const pedidos = await PedidoModel.obtenerTodos({
      ...filtros,
      limit,
      offset,
    });

    const total = await PedidoModel.contarPedidos({ estado: filtros.estado });

    return {
      pedidos,
      pagination: {
        page,
        limit,
        total,
      },
    };
  }

  // Actualizar estado del pedido (vendedor/admin)
  static async actualizarEstado(pedidoId, nuevoEstado) {
    const estadosValidos = ['pendiente', 'enviado', 'cancelado', 'recibido'];

    if (!estadosValidos.includes(nuevoEstado)) {
      throw new Error('Estado inválido');
    }

    const pedido = await PedidoModel.obtenerPorId(pedidoId);

    if (!pedido) {
      throw new Error('Pedido no encontrado');
    }

    return await PedidoModel.actualizarEstado(pedidoId, nuevoEstado);
  }

  // Cancelar pedido (cliente)
  static async cancelarPedido(pedidoId, usuarioId) {
    const pedido = await PedidoModel.obtenerPorId(pedidoId);

    if (!pedido) {
      throw new Error('Pedido no encontrado');
    }

    if (pedido.usuario_id !== usuarioId) {
      throw new Error('No tienes permisos para cancelar este pedido');
    }

    if (pedido.estado !== 'pendiente') {
      throw new Error('Solo puedes cancelar pedidos pendientes');
    }

    return await PedidoModel.actualizarEstado(pedidoId, 'cancelado');
  }
}

module.exports = PedidoService;
