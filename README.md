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

## Uso de IA en el proyecto

GitHub Copilot se utilizó como asistente para generar y revisar código, explicar errores, organizar la estructura y preparar documentación. Las soluciones propuestas fueron comprobadas mediante build, lint, pruebas API y revisiones visuales antes de incorporarse.

### Ejemplos de prompts utilizados

1. **Configuración del backend MongoDB:** "Configura el backend para conectarse a MongoDB Atlas mediante Mongoose. Utiliza la base TiendaArko, una URI mediante variables de entorno y prepara el modelo Product sin duplicar ni eliminar datos existentes."

2. **Implementación de fases visuales:** "Continúa con la fase 7 siguiendo el diseño de DESIGN.md. Añade hero, catálogo conectado a MongoDB, filtros, ficha de producto, carrito, FAQ y footer manteniendo el diseño responsive."

3. **Corrección visual y despliegue:** "Revisa que las imágenes del hero tengan coherencia y tamaño completo. Añade el preloader, corrige el menú móvil y prepara el despliegue completo en Vercel sin usar Render."

Las respuestas de la IA se revisaron manualmente y se corrigieron problemas detectados, como conflictos de JSX, rutas privadas, variables de entorno, dependencias de funciones Vercel y proporciones de imágenes.

## Reflexión sobre el desarrollo

El desarrollo de ARKO Store permitió comprender cómo se conectan un frontend React, una API Express y una base de datos MongoDB. También permitió practicar validaciones, estados de carga y error, rutas SPA, control de versiones y despliegue en Vercel.

La inteligencia artificial fue útil para plantear soluciones y resolver errores, pero cada cambio se revisó y se comprobó antes de incorporarlo. Las dificultades principales fueron configurar las variables de entorno, corregir errores de despliegue y mantener coherentes el diseño, las imágenes y la API. Este proceso mostró que la IA puede apoyar el aprendizaje, pero no sustituye la comprobación técnica ni la comprensión del código.

## Documentación

- Plan: `docs/PLAN.md` y `PLAN.md`.
- Seguimiento: `TASKS.md`.
- Reglas: `AGENTS.md`.
- Diseño: `design/DESIGN.md`.
- Arquitectura: `docs/ARCHITECTURE.md`.
- Progreso: `docs/PROGRESS.md`.
- Cambios adicionales: `EXTRAS.md`.
