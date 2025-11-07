const DashboardModel = require('./DashboardModel');

class DashboardService {
  // Obtener dashboard completo
  static async obtenerDashboard(filtros = {}) {
    // Calcular fechas
    const fechaFin = filtros.fechaFin || new Date();
    const fechaInicio = filtros.fechaInicio || this.calcularFechaInicio(filtros.periodo || '30d');

    // Obtener todas las métricas en paralelo
    const [
      estadisticas,
      ventasPorDia,
      productosMasVendidos,
      ventasPorTipo,
      ventasPorMarca,
      topClientes,
      resumenInventario,
    ] = await Promise.all([
      DashboardModel.obtenerEstadisticasGenerales(fechaInicio, fechaFin),
      DashboardModel.obtenerVentasPorDia(fechaInicio, fechaFin),
      DashboardModel.obtenerProductosMasVendidos(10),
      DashboardModel.obtenerVentasPorTipo(fechaInicio, fechaFin),
      DashboardModel.obtenerVentasPorMarca(fechaInicio, fechaFin, 10),
      DashboardModel.obtenerTopClientes(10),
      DashboardModel.obtenerResumenInventario(),
    ]);

    // Calcular KPIs adicionales
    const kpis = this.calcularKPIs(estadisticas);

    return {
      periodo: {
        inicio: fechaInicio,
        fin: fechaFin,
      },
      kpis,
      estadisticas,
      graficas: {
        ventasPorDia,
        ventasPorTipo,
        ventasPorMarca,
      },
      productosMasVendidos,
      topClientes,
      inventario: resumenInventario,
    };
  }

  // Obtener métricas de ventas
  static async obtenerMetricasVentas(filtros = {}) {
    const fechaFin = filtros.fechaFin || new Date();
    const fechaInicio = filtros.fechaInicio || this.calcularFechaInicio('30d');

    const [estadisticas, ventasPorDia, ventasPorTipo, ventasPorMarca] = await Promise.all([
      DashboardModel.obtenerEstadisticasGenerales(fechaInicio, fechaFin),
      DashboardModel.obtenerVentasPorDia(fechaInicio, fechaFin),
      DashboardModel.obtenerVentasPorTipo(fechaInicio, fechaFin),
      DashboardModel.obtenerVentasPorMarca(fechaInicio, fechaFin, 10),
    ]);

    return {
      periodo: { inicio: fechaInicio, fin: fechaFin },
      estadisticas,
      ventasPorDia,
      ventasPorTipo,
      ventasPorMarca,
    };
  }

  // Obtener estado del inventario
  static async obtenerInventario() {
    const [inventario, resumen] = await Promise.all([
      DashboardModel.obtenerEstadoInventario(),
      DashboardModel.obtenerResumenInventario(),
    ]);

    // Agrupar por nivel de alerta
    const alertas = {
      sin_stock: inventario.filter((p) => p.alerta === 'sin_stock'),
      stock_bajo: inventario.filter((p) => p.alerta === 'stock_bajo'),
      stock_normal: inventario.filter((p) => p.alerta === 'stock_normal'),
    };

    return {
      resumen,
      alertas,
      productos: inventario,
    };
  }

  // Obtener productos más vendidos
  static async obtenerProductosMasVendidos(limite = 10) {
    return await DashboardModel.obtenerProductosMasVendidos(limite);
  }

  // Obtener top clientes
  static async obtenerTopClientes(limite = 10) {
    return await DashboardModel.obtenerTopClientes(limite);
  }

  // Comparar períodos
  static async compararPeriodos(periodoActual, periodoAnterior) {
    const comparacion = await DashboardModel.compararPeriodos(
      periodoActual.inicio,
      periodoActual.fin,
      periodoAnterior.inicio,
      periodoAnterior.fin
    );

    const actual = comparacion.find((p) => p.periodo === 'periodo_actual');
    const anterior = comparacion.find((p) => p.periodo === 'periodo_anterior');

    // Calcular porcentaje de cambio
    const calcularCambio = (actual, anterior) => {
      if (anterior === 0) return actual > 0 ? 100 : 0;
      return ((actual - anterior) / anterior) * 100;
    };

    return {
      actual,
      anterior,
      cambios: {
        pedidos: calcularCambio(
          parseFloat(actual.total_pedidos),
          parseFloat(anterior.total_pedidos)
        ),
        ingresos: calcularCambio(parseFloat(actual.ingresos), parseFloat(anterior.ingresos)),
      },
    };
  }

  // Helpers
  static calcularFechaInicio(periodo) {
    const fecha = new Date();

    switch (periodo) {
      case '7d':
        fecha.setDate(fecha.getDate() - 7);
        break;
      case '30d':
        fecha.setDate(fecha.getDate() - 30);
        break;
      case '90d':
        fecha.setDate(fecha.getDate() - 90);
        break;
      case '1y':
        fecha.setFullYear(fecha.getFullYear() - 1);
        break;
      default:
        fecha.setDate(fecha.getDate() - 30);
    }

    return fecha;
  }

  static calcularKPIs(estadisticas) {
    const totalPedidos = parseFloat(estadisticas.total_pedidos);
    const ingresosTotales = parseFloat(estadisticas.ingresos_totales);
    const pedidosCompletados = parseFloat(estadisticas.pedidos_completados);

    return {
      tasa_conversion: totalPedidos > 0 ? (pedidosCompletados / totalPedidos) * 100 : 0,
      tasa_cancelacion:
        totalPedidos > 0
          ? (parseFloat(estadisticas.pedidos_cancelados) / totalPedidos) * 100
          : 0,
      ingreso_promedio_dia: ingresosTotales / 30, // Aproximado
    };
  }
}

module.exports = DashboardService;
