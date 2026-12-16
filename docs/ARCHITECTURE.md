# Arquitectura — ARKO Store

## Arquitectura general

ARKO Store se organizará como una aplicación fullstack con frontend y backend separados:

- `frontend/`: interfaz React para la tienda y las operaciones CRUD.
- `backend/`: API REST con Node.js, Express y Mongoose.
- MongoDB: persistencia de los productos.

El frontend nunca se conectará directamente a MongoDB. Todas las operaciones de datos pasarán por el backend.

## Organización prevista del frontend

La interfaz React se dividirá en componentes reutilizables:

- `components/layout/Header.jsx`: navegación, búsqueda y acceso al carrito.
- `components/layout/Footer.jsx`: información de enlaces y marca.
- `components/hero/HeroSlider.jsx`: presentación y diapositivas principales.
- `components/products/ProductCard.jsx`: tarjeta de producto.
- `components/products/ProductGrid.jsx`: catálogo y cuadrícula responsive.
- `components/products/CategoryFilter.jsx`: filtros por categoría.
- `components/products/ProductModal.jsx`: ficha rápida del producto.
- `components/cart/CartDrawer.jsx`: carrito visual gestionado en el frontend.
- `components/faq/FaqAccordion.jsx`: preguntas frecuentes.
- `components/ui/`: botones, chips y elementos visuales compartidos.

Las páginas previstas serán:

- Inicio y presentación comercial.
- Catálogo conectado con la API.
- Gestión CRUD de productos.

## Secciones identificadas en el diseño

El HTML exportado de Google Stitch contiene las siguientes secciones:

1. Cabecera fija con navegación, búsqueda y carrito.
2. Hero de inicio con tres diapositivas y controles.
3. Catálogo con filtros por categoría y cuadrícula de productos.
4. Información sobre ARKO y sus propuestas de valor.
5. Preguntas frecuentes con acordeón.
6. Footer con navegación e información de la tienda.
7. Modal de ficha rápida.
8. Panel lateral del carrito.

## Sistema visual

La implementación conservará el sistema visual definido en `design/DESIGN.md`:

- Paleta clara con azul marino profundo como color principal y azul cobalto para acciones y estados activos.
- Tipografías Geist, Outfit y Geist Mono.
- Superficies blancas sobre fondos claros con bordes estructurales de 1 px.
- Precios y datos técnicos en euros y formato tabular.
- Esquinas pequeñas y radios superiores a 4 px según el componente.
- Transiciones de 150 ms a 280 ms y soporte para `prefers-reduced-motion`.

## Criterios responsive

- Móvil: navegación desplegable, una columna de productos y espaciado de 16 px a 24 px.
- Tablet: navegación visible desde `md`, dos columnas de productos y márgenes de 24 px.
- Escritorio: contenedor máximo de 1280 px, tres columnas de productos y navegación horizontal completa.
- El hero pasará de una sola columna a dos columnas por encima de `lg`.
- Modal y carrito ocuparán el ancho disponible en móvil y mantendrán paneles compactos en escritorio.

## Estados visuales previstos

El frontend deberá representar estados de carga, ausencia de resultados, error y éxito sin modificar la identidad visual:

- Carga: información provisional dentro del catálogo o panel correspondiente.
- Vacío: mensaje y acción para restablecer filtros.
- Error: mensaje comprensible y opción de reintentar.
- Éxito: confirmación visual, por ejemplo al añadir un producto al carrito.

## Despliegue en Vercel

La aplicación se despliega como proyecto fullstack en un mismo dominio:

- `https://arko-store.vercel.app`: frontend React y rutas SPA.
- `/api/*`: funciones Vercel que ejecutan Express y Mongoose.
- `/api/health`: comprobación pública de salud.
- `/api/products`: API CRUD de productos.
- `MONGO_URI`: secreto de producción.
- `MONGO_DB_NAME`: `TiendaArko`.
- `VITE_API_URL`: `/api`.

La configuración está definida en `vercel.json` y la adaptación Express está en `api/index.js`.

## Decisiones para el backend

El backend conservará responsabilidades separadas:

- `routes/`: definición de endpoints.
- `controllers/`: gestión de las peticiones y respuestas.
- `models/`: esquema y validaciones de Producto.
- `middleware/`: errores y validaciones transversales.
- `config/`: conexión con MongoDB.
