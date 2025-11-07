const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// Importar middlewares
const { errorHandler, notFound } = require('./middlewares/errorHandler');

// Importar rutas
const authRoutes = require('./features/auth/AuthRoutes');
const productoRoutes = require('./features/productos/ProductoRoutes');
const carritoRoutes = require('./features/carrito/CarritoRoutes');
const pedidoRoutes = require('./features/pedidos/PedidoRoutes');
const dashboardRoutes = require('./features/dashboard/DashboardRoutes');

const app = express();

// Middlewares de seguridad y utilidades
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de salud
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Servidor funcionando correctamente',
    timestamp: new Date().toISOString(),
  });
});

// Rutas principales
app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/carrito', carritoRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API de Sistema de Ventas de Computadores',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      productos: '/api/productos',
      carrito: '/api/carrito',
      pedidos: '/api/pedidos',
      dashboard: '/api/dashboard',
    },
  });
});

// Manejo de errores
app.use(notFound);
app.use(errorHandler);

module.exports = app;
