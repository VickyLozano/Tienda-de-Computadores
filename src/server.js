const app = require('./app');
const { pool } = require('./config/database');

const PORT = process.env.PORT || 3000;

// Función para iniciar el servidor
const iniciarServidor = async () => {
  try {
    // Verificar conexión a la base de datos
    await pool.query('SELECT NOW()');
    console.log('✓ Conexión a PostgreSQL establecida');

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
      console.log(`📍 Entorno: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 URL: http://localhost:${PORT}`);
      console.log(`📊 API Docs: http://localhost:${PORT}/`);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

// Manejo de cierre graceful
process.on('SIGTERM', async () => {
  console.log('SIGTERM recibido, cerrando servidor...');
  await pool.end();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('\nSIGINT recibido, cerrando servidor...');
  await pool.end();
  process.exit(0);
});

// Iniciar servidor
iniciarServidor();
