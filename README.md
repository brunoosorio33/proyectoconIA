# ARKO Store

ARKO Store es una tienda online de tecnología y electrónica desarrollada como proyecto académico fullstack. Permite consultar productos y gestionar operaciones CRUD persistidas en MongoDB Atlas.

## Aplicación publicada

- Sitio: https://arko-store.vercel.app
- API de salud: https://arko-store.vercel.app/api/health
- Productos: https://arko-store.vercel.app/api/products
- Gestión local: http://localhost:5173/products

## Tecnologías

- Frontend: React, JavaScript y Tailwind CSS.
- Backend: Node.js, Express y Mongoose.
- Base de datos: MongoDB Atlas.
- Comunicación: API REST mediante HTTP y JSON.
- Despliegue: Vercel.

## Funcionalidades

- Catálogo conectado con MongoDB.
- Hero con tres imágenes y cambio automático cada 5 segundos.
- Buscador y filtros por categoría.
- Ficha rápida de producto y carrito visual frontend.
- Secciones sobre ARKO y preguntas frecuentes.
- Preloader de inicio con monograma ARKO.
- CRUD de productos disponible mediante `/products` y `/api/products`.

## Estructura

```text
.
├── api/                 # Adaptación Express para Vercel
├── backend/             # Express, Mongoose y CRUD
├── frontend/            # React, Vite y Tailwind CSS
├── design/              # Sistema visual ARKO
├── docs/                # Plan, arquitectura y progreso
├── export/              # Diseño original de Stitch
├── tests/               # Pruebas de API
├── EXTRAS.md            # Cambios adicionales
├── vercel.json          # Configuración de despliegue
├── TASKS.md
└── README.md
```

## Desarrollo local

### Backend

```bash
cd backend
npm install
npm start
```

El servidor utiliza `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend utiliza `http://localhost:5173`.

### Variables de entorno

Backend:

```env
MONGO_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/
MONGO_DB_NAME=TiendaArko
PORT=5000
FRONTEND_URL=http://localhost:5173
```

Frontend:

```env
VITE_API_URL=/api
```

No subas archivos `.env` reales al repositorio.

## Comprobaciones

Frontend:

```bash
cd frontend
npm run build
npm run lint
```

Backend:

```bash
cd backend
npm test
npm run check:db
```

API temporal:

```bash
node tests/api-phase8.test.mjs
```

## Endpoints

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/health` | Estado del servidor |
| GET | `/api/products` | Consultar productos |
| GET | `/api/products/:id` | Consultar un producto |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/:id` | Actualizar producto |
| DELETE | `/api/products/:id` | Eliminar producto |

## Documentación

- Plan: `docs/PLAN.md` y `PLAN.md`.
- Seguimiento: `TASKS.md`.
- Reglas: `AGENTS.md`.
- Diseño: `design/DESIGN.md`.
- Arquitectura: `docs/ARCHITECTURE.md`.
- Progreso: `docs/PROGRESS.md`.
- Cambios adicionales: `EXTRAS.md`.
