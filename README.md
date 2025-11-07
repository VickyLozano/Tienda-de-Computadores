# 🖥️ Sistema de Venta de Computadores - Dashboard de Análisis de Ventas

Sistema completo para la venta de computadores (portátiles y de mesa) con dashboard gerencial para análisis de ventas e inventario. Proyecto desarrollado para la materia **Sistemas de Información Gerencial**.

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)
![Express](https://img.shields.io/badge/Express-4.x-lightgrey)
![Docker](https://img.shields.io/badge/Docker-enabled-blue)

---

## 📑 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías-utilizadas)
- [Arquitectura](#-arquitectura-del-proyecto)
- [Instalación](#️-instalación-y-configuración)
- [Usuarios de Prueba](#-usuarios-de-prueba)
- [API Documentation](#-documentación-de-la-api)
- [Modelo de Datos](#-modelo-de-base-de-datos)
- [Seguridad](#-seguridad)
- [Dashboard](#-dashboard-y-métricas)
- [Ejemplos de Uso](#-ejemplos-de-uso)
- [Docker](#-comandos-docker)
- [Troubleshooting](#-troubleshooting)

---

## 🚀 Características

### Para Clientes 👤
- ✅ Ver catálogo completo de computadores (portátiles y de mesa)
- ✅ Filtrar productos por marca, tipo y rango de precio
- ✅ Búsqueda de productos por nombre
- ✅ Agregar productos al carrito de compras
- ✅ Gestionar carrito (agregar, actualizar, eliminar)
- ✅ Realizar pedidos con checkout completo
- ✅ Seguimiento de estado de pedidos
- ✅ Ver historial completo de compras
- ✅ Cancelar pedidos pendientes
- ✅ Gestión de perfil personal

### Para Vendedores/Administradores 👨‍💼
- ✅ Dashboard ejecutivo con KPIs en tiempo real
- ✅ Gestión completa de inventario (CRUD de productos)
- ✅ Análisis de ventas con gráficas interactivas
- ✅ Métricas de rendimiento y conversión
- ✅ Productos más vendidos con estadísticas
- ✅ Top 10 clientes por volumen de compra
- ✅ Análisis de ventas por tipo de producto
- ✅ Análisis de ventas por marca
- ✅ Gestión avanzada de pedidos
- ✅ Actualización de estados de pedidos
- ✅ Sistema de alertas de inventario bajo
- ✅ Comparación de períodos de ventas
- ✅ Reportes de ingresos y ticket promedio

---

## 📋 Tecnologías Utilizadas

### Backend
- **Node.js v18** - Entorno de ejecución JavaScript
- **Express.js v4** - Framework web minimalista
- **PostgreSQL 15** - Base de datos relacional
- **pg** - Driver de PostgreSQL para Node.js

### Seguridad y Autenticación
- **JWT (jsonwebtoken)** - Autenticación basada en tokens
- **bcryptjs** - Encriptación de contraseñas
- **Helmet** - Headers de seguridad HTTP
- **CORS** - Control de acceso entre dominios
- **express-validator** - Validación de datos de entrada

### DevOps
- **Docker** - Containerización
- **Docker Compose** - Orquestación de contenedores
- **nodemon** - Hot reload en desarrollo

### Utilidades
- **dotenv** - Gestión de variables de entorno
- **morgan** - Logger de peticiones HTTP

---

## 🏗️ Arquitectura del Proyecto

### Patrón: Feature-Based Architecture

Cada funcionalidad está organizada en su propia carpeta con todos sus componentes:

```
backend/
├── src/
│   ├── features/                    # Módulos organizados por funcionalidad
│   │   ├── auth/                    # 🔐 Autenticación y usuarios
│   │   │   ├── AuthController.js    # Controlador HTTP
│   │   │   ├── AuthService.js       # Lógica de negocio
│   │   │   ├── AuthModel.js         # Acceso a datos
│   │   │   └── AuthRoutes.js        # Definición de rutas
│   │   │
│   │   ├── productos/               # 🛒 Gestión de productos
│   │   │   ├── ProductoController.js
│   │   │   ├── ProductoService.js
│   │   │   ├── ProductoModel.js
│   │   │   └── ProductoRoutes.js
│   │   │
│   │   ├── carrito/                 # 🛍️ Carrito de compras
│   │   │   ├── CarritoController.js
│   │   │   ├── CarritoService.js
│   │   │   ├── CarritoModel.js
│   │   │   └── CarritoRoutes.js
│   │   │
│   │   ├── pedidos/                 # 📦 Gestión de pedidos
│   │   │   ├── PedidoController.js
│   │   │   ├── PedidoService.js
│   │   │   ├── PedidoModel.js
│   │   │   └── PedidoRoutes.js
│   │   │
│   │   └── dashboard/               # 📊 Analytics y métricas
│   │       ├── DashboardController.js
│   │       ├── DashboardService.js
│   │       ├── DashboardModel.js
│   │       └── DashboardRoutes.js
│   │
│   ├── config/                      # ⚙️ Configuraciones
│   │   └── database.js              # Configuración de PostgreSQL
│   │
│   ├── middlewares/                 # 🛡️ Middlewares personalizados
│   │   ├── auth.js                  # Verificación de JWT y roles
│   │   ├── errorHandler.js          # Manejo global de errores
│   │   └── validator.js             # Validación de requests
│   │
│   ├── utils/                       # 🔧 Utilidades
│   │   └── response.js              # Helpers para respuestas HTTP
│   │
│   ├── app.js                       # 🚀 Configuración de Express
│   └── server.js                    # 🎯 Punto de entrada principal
│
├── database/
│   └── init.sql                     # 💾 Script de inicialización de BD
│
├── .env                             # 🔐 Variables de entorno
├── .env.example                     # 📝 Plantilla de variables
├── .gitignore                       # 🚫 Archivos ignorados por Git
├── .dockerignore                    # 🐳 Archivos ignorados por Docker
├── Dockerfile                       # 🐳 Imagen de Docker
├── docker-compose.yml               # 🐳 Orquestación de servicios
├── package.json                     # 📦 Dependencias del proyecto
└── README.md                        # 📖 Este archivo
```

### Flujo de una Request

```
Cliente HTTP Request
    ↓
Express Router (Routes)
    ↓
Middleware de Autenticación (si requiere)
    ↓
Middleware de Validación
    ↓
Controller (maneja la request)
    ↓
Service (lógica de negocio)
    ↓
Model (acceso a base de datos)
    ↓
PostgreSQL Database
    ↓
Response al Cliente
```

---

## 🛠️ Instalación y Configuración

### Prerrequisitos

- **Docker Desktop** (Recomendado) o **Node.js 18+** y **PostgreSQL 15+**
- **Git** para clonar el repositorio
- **Postman** o **cURL** para probar la API (opcional)

### Opción 1: Con Docker 🐳 (Recomendado)

Esta es la forma más sencilla y no requiere instalar Node.js ni PostgreSQL en tu máquina.

#### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd vicky
```

#### 2. Navegar a la carpeta backend
```bash
cd backend
```

#### 3. Verificar que Docker esté instalado
```bash
docker --version
docker-compose --version
```

#### 4. Construir y levantar los contenedores
```bash
docker-compose up --build
```

Verás logs similares a:
```
✓ Conectado a PostgreSQL
✓ Conexión a PostgreSQL establecida
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 Servidor ejecutándose en puerto 3000
📍 Entorno: development
🔗 URL: http://localhost:3000
📊 API Docs: http://localhost:3000/
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

#### 5. ¡Listo! El servidor está corriendo

- **Backend API**: http://localhost:3000
- **PostgreSQL**: localhost:5432

Para detener los servicios:
```bash
docker-compose down
```

---

### Opción 2: Sin Docker (Manual) 🔧

Si prefieres no usar Docker, sigue estos pasos:

#### 1. Instalar PostgreSQL 15+
- **Windows/Mac**: Descargar de https://www.postgresql.org/download/
- **Linux (Ubuntu)**:
  ```bash
  sudo apt update
  sudo apt install postgresql postgresql-contrib
  ```

#### 2. Crear base de datos
```bash
# Acceder a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE computadores_store;

# Salir
\q
```

#### 3. Clonar repositorio e instalar dependencias
```bash
git clone <url-del-repositorio>
cd vicky/backend
npm install
```

#### 4. Configurar variables de entorno
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales
nano .env  # o usa tu editor favorito
```

Contenido del `.env`:
```env
# Server
PORT=3000
NODE_ENV=development

# Database (ajusta según tu configuración)
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=computadores_store

# JWT
JWT_SECRET=cambia_esto_por_un_secreto_seguro
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173
```

#### 5. Ejecutar script de inicialización SQL
```bash
psql -U postgres -d computadores_store -f database/init.sql
```

#### 6. Iniciar el servidor
```bash
# Modo desarrollo (con hot reload)
npm run dev

# Modo producción
npm start
```

---

## 🔑 Usuarios de Prueba

El sistema viene precargado con 3 usuarios para testing:

| Nombre | Correo | Contraseña | Rol | Descripción |
|--------|--------|------------|-----|-------------|
| Admin | admin@computadores.com | `123456` | **admin** | Acceso total al sistema |
| Vendedor 1 | vendedor@computadores.com | `123456` | **vendedor** | Gestión de productos y dashboard |
| Cliente Demo | cliente@demo.com | `123456` | **cliente** | Compra de productos |

### Roles y Permisos

| Acción | Cliente | Vendedor | Admin |
|--------|---------|----------|-------|
| Ver productos | ✅ | ✅ | ✅ |
| Comprar productos | ✅ | ✅ | ✅ |
| Crear productos | ❌ | ✅ | ✅ |
| Editar productos | ❌ | ✅ | ✅ |
| Eliminar productos | ❌ | ❌ | ✅ |
| Ver dashboard | ❌ | ✅ | ✅ |
| Gestionar pedidos | Solo propios | Todos | Todos |

---

## 📡 Documentación de la API

### Base URL
```
http://localhost:3000/api
```

### Formato de Respuestas

#### Respuesta Exitosa
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": { ... }
}
```

#### Respuesta con Paginación
```json
{
  "success": true,
  "message": "Datos obtenidos exitosamente",
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 50,
    "totalPages": 5
  }
}
```

#### Respuesta de Error
```json
{
  "success": false,
  "message": "Descripción del error",
  "errors": [ ... ]  // Opcional
}
```

---

### 🔐 Autenticación (`/api/auth`)

#### 1. Registrar Usuario
```http
POST /api/auth/registro
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "correo": "juan@ejemplo.com",
  "contrasena": "123456",
  "cedula": "12345678",
  "telefono": "555-1234",  // Opcional
  "direccion": "Calle Principal 123"  // Opcional
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "usuario": {
      "id": "uuid-here",
      "nombre": "Juan Pérez",
      "correo": "juan@ejemplo.com",
      "rol": "cliente"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. Iniciar Sesión
```http
POST /api/auth/login
Content-Type: application/json

{
  "correo": "juan@ejemplo.com",
  "contrasena": "123456"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Inicio de sesión exitoso",
  "data": {
    "usuario": {
      "id": "uuid-here",
      "nombre": "Juan Pérez",
      "correo": "juan@ejemplo.com",
      "rol": "cliente"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 3. Obtener Perfil
```http
GET /api/auth/perfil
Authorization: Bearer {token}
```

#### 4. Actualizar Perfil
```http
PUT /api/auth/perfil
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre": "Juan Carlos Pérez",
  "direccion": "Nueva Dirección 456",
  "telefono": "555-9999"
}
```

---

### 🛒 Productos (`/api/productos`)

#### 1. Listar Productos (con filtros)
```http
GET /api/productos?tipo=portatil&marca=Apple&page=1&limit=12&precioMin=1000&precioMax=3000
```

**Query Parameters:**
- `tipo`: `portatil` o `mesa`
- `marca`: Nombre de la marca (ej: Apple, Dell, HP)
- `busqueda`: Buscar por nombre o descripción
- `precioMin`: Precio mínimo
- `precioMax`: Precio máximo
- `page`: Número de página (default: 1)
- `limit`: Items por página (default: 12)

**Respuesta:**
```json
{
  "success": true,
  "message": "Productos obtenidos exitosamente",
  "data": [
    {
      "id": "uuid-here",
      "nombre": "MacBook Pro 14\"",
      "tipo": "portatil",
      "marca": "Apple",
      "procesador": "Apple M3 Pro",
      "ram": "16GB",
      "almacenamiento": "512GB SSD",
      "precio": "2499.99",
      "stock": 10,
      "imagen_url": null
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 10,
    "totalPages": 1
  }
}
```

#### 2. Obtener Marcas Disponibles
```http
GET /api/productos/marcas
```

#### 3. Obtener Producto por ID
```http
GET /api/productos/{id}
```

#### 4. Crear Producto (Vendedor/Admin)
```http
POST /api/productos
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre": "Dell XPS 15",
  "descripcion": "Laptop premium para profesionales",
  "tipo": "portatil",
  "marca": "Dell",
  "modelo": "XPS 15",
  "procesador": "Intel Core i7-13700H",
  "ram": "16GB",
  "almacenamiento": "1TB SSD",
  "tarjeta_grafica": "NVIDIA RTX 4050",
  "sistema_operativo": "Windows 11 Pro",
  "precio": 1899.99,
  "stock": 15,
  "imagen_url": "https://ejemplo.com/imagen.jpg"
}
```

#### 5. Actualizar Producto (Vendedor/Admin)
```http
PUT /api/productos/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "precio": 1799.99,
  "stock": 20
}
```

#### 6. Eliminar Producto (Admin)
```http
DELETE /api/productos/{id}
Authorization: Bearer {token}
```

---

### 🛍️ Carrito (`/api/carrito`)

**Nota:** Todas las rutas requieren autenticación.

#### 1. Ver Carrito
```http
GET /api/carrito
Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Carrito obtenido exitosamente",
  "data": {
    "carrito": {
      "id": "uuid-carrito",
      "usuario_id": "uuid-usuario"
    },
    "items": [
      {
        "id": "uuid-item",
        "producto_id": "uuid-producto",
        "nombre": "MacBook Pro 14\"",
        "tipo": "portatil",
        "marca": "Apple",
        "cantidad": 2,
        "precio_unitario": "2499.99",
        "subtotal": "4999.98",
        "stock": 10,
        "imagen_url": null
      }
    ],
    "total": "4999.98",
    "cantidad_items": 1
  }
}
```

#### 2. Agregar Producto al Carrito
```http
POST /api/carrito/agregar
Authorization: Bearer {token}
Content-Type: application/json

{
  "productoId": "uuid-del-producto",
  "cantidad": 2
}
```

#### 3. Actualizar Cantidad
```http
PUT /api/carrito/actualizar
Authorization: Bearer {token}
Content-Type: application/json

{
  "productoId": "uuid-del-producto",
  "cantidad": 5
}
```

#### 4. Eliminar Producto del Carrito
```http
DELETE /api/carrito/eliminar/{productoId}
Authorization: Bearer {token}
```

#### 5. Vaciar Carrito Completo
```http
DELETE /api/carrito/vaciar
Authorization: Bearer {token}
```

---

### 📦 Pedidos (`/api/pedidos`)

**Nota:** Todas las rutas requieren autenticación.

#### 1. Crear Pedido desde Carrito
```http
POST /api/pedidos/crear
Authorization: Bearer {token}
Content-Type: application/json

{
  "direccionEnvio": "Calle Principal 123, Ciudad"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Pedido creado exitosamente",
  "data": {
    "id": "uuid-pedido",
    "usuario_id": "uuid-usuario",
    "total": "4999.98",
    "estado": "pendiente",
    "direccion_envio": "Calle Principal 123, Ciudad",
    "fecha_pedido": "2024-01-15T10:30:00.000Z",
    "items": [ ... ]
  }
}
```

#### 2. Ver Mis Pedidos
```http
GET /api/pedidos/mis-pedidos?estado=pendiente&page=1&limit=10
Authorization: Bearer {token}
```

**Query Parameters:**
- `estado`: `pendiente`, `enviado`, `recibido`, `cancelado`
- `page`: Número de página
- `limit`: Items por página

#### 3. Ver Detalle de Pedido
```http
GET /api/pedidos/{id}
Authorization: Bearer {token}
```

#### 4. Cancelar Pedido
```http
PUT /api/pedidos/{id}/cancelar
Authorization: Bearer {token}
```

#### 5. Listar Todos los Pedidos (Vendedor/Admin)
```http
GET /api/pedidos?estado=pendiente&page=1&limit=20
Authorization: Bearer {token}
```

#### 6. Actualizar Estado del Pedido (Vendedor/Admin)
```http
PUT /api/pedidos/{id}/estado
Authorization: Bearer {token}
Content-Type: application/json

{
  "estado": "enviado"
}
```

Estados válidos: `pendiente`, `enviado`, `recibido`, `cancelado`

---

### 📊 Dashboard (`/api/dashboard`)

**Nota:** Solo vendedores y administradores tienen acceso.

#### 1. Dashboard Completo
```http
GET /api/dashboard?periodo=30d
Authorization: Bearer {token}
```

**Query Parameters:**
- `periodo`: `7d`, `30d`, `90d`, `1y`
- `fechaInicio`: Fecha ISO (ej: 2024-01-01)
- `fechaFin`: Fecha ISO

**Respuesta:**
```json
{
  "success": true,
  "message": "Dashboard obtenido exitosamente",
  "data": {
    "periodo": {
      "inicio": "2023-12-16T00:00:00.000Z",
      "fin": "2024-01-15T00:00:00.000Z"
    },
    "kpis": {
      "tasa_conversion": 85.5,
      "tasa_cancelacion": 5.2,
      "ingreso_promedio_dia": 1666.66
    },
    "estadisticas": {
      "total_pedidos": "125",
      "total_clientes": "45",
      "ingresos_totales": "49999.75",
      "ticket_promedio": "399.998",
      "pedidos_pendientes": "15",
      "pedidos_enviados": "50",
      "pedidos_completados": "55",
      "pedidos_cancelados": "5"
    },
    "graficas": {
      "ventasPorDia": [ ... ],
      "ventasPorTipo": [ ... ],
      "ventasPorMarca": [ ... ]
    },
    "productosMasVendidos": [ ... ],
    "topClientes": [ ... ],
    "inventario": { ... }
  }
}
```

#### 2. Métricas de Ventas
```http
GET /api/dashboard/ventas?fechaInicio=2024-01-01&fechaFin=2024-01-31
Authorization: Bearer {token}
```

#### 3. Estado del Inventario
```http
GET /api/dashboard/inventario
Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "resumen": {
      "total_productos": "10",
      "total_unidades": "138",
      "valor_inventario": "205849.62",
      "productos_sin_stock": "0",
      "productos_stock_bajo": "2"
    },
    "alertas": {
      "sin_stock": [],
      "stock_bajo": [
        {
          "id": "uuid",
          "nombre": "Custom Gaming PC",
          "stock": 5,
          "precio": "2599.99",
          "alerta": "stock_bajo"
        }
      ],
      "stock_normal": [ ... ]
    }
  }
}
```

#### 4. Productos Más Vendidos
```http
GET /api/dashboard/productos-top?limite=10
Authorization: Bearer {token}
```

#### 5. Top Clientes
```http
GET /api/dashboard/clientes-top?limite=10
Authorization: Bearer {token}
```

#### 6. Comparar Períodos
```http
POST /api/dashboard/comparar
Authorization: Bearer {token}
Content-Type: application/json

{
  "periodoActual": {
    "inicio": "2024-01-01",
    "fin": "2024-01-31"
  },
  "periodoAnterior": {
    "inicio": "2023-12-01",
    "fin": "2023-12-31"
  }
}
```

---

## 📊 Modelo de Base de Datos

### Diagrama Entidad-Relación

```
┌─────────────────┐
│    USUARIOS     │
├─────────────────┤
│ id (PK)         │
│ nombre          │
│ correo (UNIQUE) │
│ contrasena      │
│ direccion       │
│ telefono        │
│ cedula (UNIQUE) │
│ rol             │
│ fecha_creacion  │
└────────┬────────┘
         │
         │ 1:N
         │
         ├──────────────────────┐
         │                      │
         ▼                      ▼
┌─────────────────┐    ┌─────────────────┐
│    CARRITOS     │    │     PEDIDOS     │
├─────────────────┤    ├─────────────────┤
│ id (PK)         │    │ id (PK)         │
│ usuario_id (FK) │    │ usuario_id (FK) │
│ fecha_creacion  │    │ total           │
└────────┬────────┘    │ estado          │
         │             │ direccion_envio │
         │ 1:N         │ fecha_pedido    │
         │             └────────┬────────┘
         ▼                      │
┌─────────────────┐             │ 1:N
│ CARRITO_ITEMS   │             │
├─────────────────┤             ▼
│ id (PK)         │    ┌─────────────────┐
│ carrito_id (FK) │    │  PEDIDO_ITEMS   │
│ producto_id (FK)│    ├─────────────────┤
│ cantidad        │    │ id (PK)         │
│ precio_unitario │    │ pedido_id (FK)  │
└────────┬────────┘    │ producto_id (FK)│
         │             │ cantidad        │
         │             │ precio_unitario │
         │             │ subtotal        │
         │             └────────┬────────┘
         │                      │
         │                      │
         └──────────┬───────────┘
                    │
                    │ N:1
                    ▼
         ┌─────────────────┐
         │   PRODUCTOS     │
         ├─────────────────┤
         │ id (PK)         │
         │ nombre          │
         │ descripcion     │
         │ tipo            │
         │ marca           │
         │ modelo          │
         │ procesador      │
         │ ram             │
         │ almacenamiento  │
         │ tarjeta_grafica │
         │ sistema_operativo│
         │ precio          │
         │ stock           │
         │ imagen_url      │
         │ activo          │
         └─────────────────┘

         ┌─────────────────────┐
         │ VENTAS_ANALYTICS    │
         ├─────────────────────┤
         │ id (PK)             │
         │ pedido_id (FK)      │
         │ producto_id (FK)    │
         │ usuario_id (FK)     │
         │ cantidad            │
         │ precio_unitario     │
         │ total               │
         │ fecha_venta         │
         └─────────────────────┘
```

### Descripción de Tablas

#### USUARIOS
Almacena información de clientes, vendedores y administradores.
- **Roles**: `cliente`, `vendedor`, `admin`
- **Contraseñas**: Hasheadas con bcrypt

#### PRODUCTOS
Catálogo completo de computadores.
- **Tipos**: `portatil`, `mesa`
- **Soft delete**: Campo `activo`

#### CARRITOS
Un carrito por usuario para almacenar compras temporales.

#### CARRITO_ITEMS
Items individuales del carrito con cantidad y precio.
- **Constraint**: Unique (carrito_id, producto_id)

#### PEDIDOS
Órdenes de compra completadas.
- **Estados**: `pendiente`, `enviado`, `recibido`, `cancelado`

#### PEDIDO_ITEMS
Detalle de cada pedido con snapshot de precios.

#### VENTAS_ANALYTICS
Tabla desnormalizada para análisis rápido en el dashboard.

---

## 🔒 Seguridad

### Autenticación JWT

Cada token contiene:
```json
{
  "id": "uuid-del-usuario",
  "correo": "usuario@ejemplo.com",
  "rol": "cliente",
  "iat": 1705320000,
  "exp": 1705924800
}
```

### Headers de Seguridad (Helmet.js)

- `X-DNS-Prefetch-Control`
- `X-Frame-Options`
- `Strict-Transport-Security`
- `X-Download-Options`
- `X-Content-Type-Options`
- `X-XSS-Protection`

### Validaciones

- Validación de tipos de datos
- Sanitización de inputs
- Prevención de SQL Injection
- Prevención de XSS
- Rate limiting (próximamente)

### Contraseñas

- Hash con bcrypt (10 rounds)
- Nunca se retornan en las respuestas
- Validación de complejidad mínima (6 caracteres)

---

## 📈 Dashboard y Métricas

### KPIs Principales

1. **Tasa de Conversión**
   ```
   (Pedidos Completados / Total Pedidos) × 100
   ```

2. **Tasa de Cancelación**
   ```
   (Pedidos Cancelados / Total Pedidos) × 100
   ```

3. **Ticket Promedio**
   ```
   Ingresos Totales / Total Pedidos
   ```

4. **Ingreso Promedio por Día**
   ```
   Ingresos Totales / Días del Período
   ```

### Gráficas Disponibles

1. **Ventas por Día**: Tendencia temporal de ingresos
2. **Ventas por Tipo**: Comparación portátiles vs mesas
3. **Ventas por Marca**: Ranking de marcas más vendidas

### Alertas de Inventario

- 🔴 **Sin Stock**: stock = 0
- 🟡 **Stock Bajo**: stock < 5
- 🟢 **Stock Normal**: stock >= 5

---

## 🧪 Ejemplos de Uso

### Flujo Completo de Compra (cURL)

#### 1. Registrar un nuevo cliente
```bash
curl -X POST http://localhost:3000/api/auth/registro \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "María González",
    "correo": "maria@ejemplo.com",
    "contrasena": "123456",
    "cedula": "87654321",
    "telefono": "555-9876",
    "direccion": "Avenida Siempre Viva 742"
  }'
```

#### 2. Iniciar sesión
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "correo": "maria@ejemplo.com",
    "contrasena": "123456"
  }'
```

Guardar el token de la respuesta:
```bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

#### 3. Buscar productos de Apple
```bash
curl "http://localhost:3000/api/productos?marca=Apple&tipo=portatil"
```

#### 4. Agregar MacBook al carrito
```bash
curl -X POST http://localhost:3000/api/carrito/agregar \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "productoId": "uuid-del-macbook",
    "cantidad": 1
  }'
```

#### 5. Ver carrito
```bash
curl http://localhost:3000/api/carrito \
  -H "Authorization: Bearer $TOKEN"
```

#### 6. Crear pedido
```bash
curl -X POST http://localhost:3000/api/pedidos/crear \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "direccionEnvio": "Avenida Siempre Viva 742"
  }'
```

#### 7. Ver mis pedidos
```bash
curl http://localhost:3000/api/pedidos/mis-pedidos \
  -H "Authorization: Bearer $TOKEN"
```

---

### Ejemplo para Vendedor

#### Login como vendedor
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "correo": "vendedor@computadores.com",
    "contrasena": "123456"
  }'
```

#### Ver dashboard completo
```bash
curl http://localhost:3000/api/dashboard?periodo=30d \
  -H "Authorization: Bearer $TOKEN_VENDEDOR"
```

#### Ver productos con stock bajo
```bash
curl http://localhost:3000/api/dashboard/inventario \
  -H "Authorization: Bearer $TOKEN_VENDEDOR"
```

#### Crear nuevo producto
```bash
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN_VENDEDOR" \
  -d '{
    "nombre": "ASUS TUF Gaming A15",
    "descripcion": "Laptop gaming con Ryzen 7",
    "tipo": "portatil",
    "marca": "Asus",
    "modelo": "TUF A15",
    "procesador": "AMD Ryzen 7 7735HS",
    "ram": "16GB DDR5",
    "almacenamiento": "512GB NVMe SSD",
    "tarjeta_grafica": "NVIDIA RTX 4060",
    "sistema_operativo": "Windows 11",
    "precio": 1299.99,
    "stock": 25
  }'
```

#### Actualizar estado de pedido
```bash
curl -X PUT http://localhost:3000/api/pedidos/{id}/estado \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN_VENDEDOR" \
  -d '{
    "estado": "enviado"
  }'
```

---

## 🐳 Comandos Docker

### Gestión de Contenedores

```bash
# Levantar servicios en background
docker-compose up -d

# Levantar servicios con logs visibles
docker-compose up

# Reconstruir y levantar (después de cambios)
docker-compose up --build

# Detener servicios (mantiene volúmenes)
docker-compose down

# Detener y eliminar volúmenes (resetea BD)
docker-compose down -v

# Reiniciar todos los servicios
docker-compose restart

# Reiniciar solo el backend
docker-compose restart backend

# Ver estado de contenedores
docker-compose ps
```

### Ver Logs

```bash
# Ver logs de todos los servicios
docker-compose logs

# Seguir logs en tiempo real
docker-compose logs -f

# Ver solo logs del backend
docker-compose logs backend

# Ver solo logs de PostgreSQL
docker-compose logs postgres

# Últimas 100 líneas
docker-compose logs --tail=100
```

### Acceso a Contenedores

```bash
# Acceder al contenedor del backend
docker exec -it computadores_backend sh

# Acceder a PostgreSQL
docker exec -it computadores_postgres psql -U postgres -d computadores_store

# Ejecutar comandos SQL
docker exec -it computadores_postgres psql -U postgres -d computadores_store -c "SELECT * FROM usuarios;"
```

### Gestión de Base de Datos

```bash
# Backup de la base de datos
docker exec computadores_postgres pg_dump -U postgres computadores_store > backup.sql

# Restaurar backup
docker exec -i computadores_postgres psql -U postgres computadores_store < backup.sql

# Ver tablas
docker exec -it computadores_postgres psql -U postgres -d computadores_store -c "\dt"

# Ver usuarios
docker exec -it computadores_postgres psql -U postgres -d computadores_store -c "SELECT nombre, correo, rol FROM usuarios;"
```

### Limpieza

```bash
# Eliminar contenedores detenidos
docker container prune

# Eliminar volúmenes no utilizados
docker volume prune

# Eliminar imágenes no utilizadas
docker image prune

# Limpieza completa
docker system prune -a
```

---

## 🐛 Troubleshooting

### Error: Puerto 3000 ya está en uso

**Solución 1**: Cambiar el puerto en `.env`
```env
PORT=3001
```

**Solución 2**: Matar el proceso que usa el puerto
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

---

### Error: No se puede conectar a PostgreSQL

**Síntomas**:
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Soluciones**:

1. **Con Docker**: Esperar a que PostgreSQL inicie (30 segundos)
   ```bash
   docker-compose logs postgres
   ```

2. **Sin Docker**: Verificar que PostgreSQL esté corriendo
   ```bash
   # Windows
   services.msc

   # Linux
   sudo systemctl status postgresql
   sudo systemctl start postgresql
   ```

3. **Verificar credenciales** en `.env`

---

### Error: Tablas no existen

**Síntomas**:
```
ERROR: relation "usuarios" does not exist
```

**Solución**:
```bash
# Con Docker
docker-compose down -v
docker-compose up --build

# Sin Docker
psql -U postgres -d computadores_store -f database/init.sql
```

---

### Error: JWT malformed o inválido

**Síntomas**:
```json
{
  "success": false,
  "message": "Token inválido o expirado"
}
```

**Causas**:
- Token expirado (por defecto 7 días)
- Token mal formado
- Secret de JWT cambió

**Solución**: Hacer login nuevamente para obtener un nuevo token.

---

### Error: CORS

**Síntomas**:
```
Access to fetch at 'http://localhost:3000' from origin 'http://localhost:5173'
has been blocked by CORS policy
```

**Solución**: Configurar CORS_ORIGIN en `.env`
```env
CORS_ORIGIN=http://localhost:5173
```

O permitir todos los orígenes (solo desarrollo):
```env
CORS_ORIGIN=*
```

---

### Docker: Contenedor se detiene inmediatamente

**Verificar logs**:
```bash
docker-compose logs backend
```

**Causas comunes**:
- Error de sintaxis en el código
- Falta archivo `.env`
- Puerto ya en uso

---

### Stock insuficiente al crear pedido

**Síntomas**:
```json
{
  "success": false,
  "message": "Stock insuficiente para MacBook Pro 14\". Solo hay 2 unidades disponibles"
}
```

**Solución**: Reducir la cantidad en el carrito o esperar reabastecimiento.

---

## 📝 Variables de Entorno

### Archivo `.env` completo

```env
# ============================================
# CONFIGURACIÓN DEL SERVIDOR
# ============================================
PORT=3000
NODE_ENV=development

# ============================================
# CONFIGURACIÓN DE BASE DE DATOS
# ============================================
# Para Docker, usar DB_HOST=postgres
# Para local, usar DB_HOST=localhost
DB_HOST=postgres
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=computadores_store

# ============================================
# CONFIGURACIÓN DE JWT
# ============================================
# IMPORTANTE: Cambiar este secreto en producción
JWT_SECRET=tu_secreto_super_seguro_cambialo_en_produccion_12345
JWT_EXPIRES_IN=7d

# ============================================
# CONFIGURACIÓN DE CORS
# ============================================
# Para desarrollo con frontend en React/Vue/etc
CORS_ORIGIN=http://localhost:5173

# Para permitir múltiples orígenes (separar con comas)
# CORS_ORIGIN=http://localhost:5173,http://localhost:3001

# Para permitir todos los orígenes (solo desarrollo)
# CORS_ORIGIN=*
```

---

## 🚀 Próximas Mejoras

- [ ] Implementar rate limiting para prevenir abuso
- [ ] Agregar sistema de notificaciones por email
- [ ] Implementar búsqueda full-text con Elasticsearch
- [ ] Sistema de imágenes con upload a S3/Cloudinary
- [ ] Reviews y calificaciones de productos
- [ ] Sistema de cupones y descuentos
- [ ] Wishlist (lista de deseos)
- [ ] Comparador de productos
- [ ] Reportes exportables (PDF/Excel)
- [ ] Integración con pasarelas de pago (Stripe, PayPal)
- [ ] Sistema de tracking de envíos
- [ ] Chat en vivo para soporte
- [ ] Recomendaciones de productos con IA
- [ ] Multi-idioma (i18n)
- [ ] Multi-moneda
- [ ] Modo oscuro en el dashboard

---

## 👥 Contribuidores

Proyecto desarrollado para la materia **Sistemas de Información Gerencial**.

---

## 📄 Licencia

ISC

---

## 📞 Soporte

Si encuentras algún problema o tienes sugerencias:

1. Revisa la sección de [Troubleshooting](#-troubleshooting)
2. Verifica los [logs de Docker](#ver-logs)
3. Crea un issue en el repositorio

---

## 🎓 Recursos Adicionales

- [Documentación de Express.js](https://expressjs.com/)
- [Documentación de PostgreSQL](https://www.postgresql.org/docs/)
- [JWT.io](https://jwt.io/) - Debug de tokens JWT
- [Postman](https://www.postman.com/) - Cliente para probar APIs
- [Docker Docs](https://docs.docker.com/)

---

**Última actualización**: Enero 2024

¡Gracias por usar este sistema! 🚀
