# TASKS.md — ARKO Store

Documento de seguimiento de las tareas necesarias para desarrollar ARKO Store.

Las tareas se marcarán como completadas únicamente cuando se hayan realizado y comprobado.

Estados:
- [ ] Pendiente.
- [x] Completada y verificada.

---

## FASE 1 — Preparación e inicialización

- [x] Crear la estructura inicial de carpetas.
- [x] Crear el archivo AGENTS.md.
- [x] Preparar design/DESIGN.md.
- [x] Guardar el HTML exportado de Google Stitch.
- [x] Crear .github/copilot-instructions.md.
- [x] Crear docs/PLAN.md.
- [x] Crear TASKS.md.
- [x] Revisar y completar SKILLS.md.
- [x] Preparar README.md.
- [x] Revisar y completar .gitignore.
- [x] Preparar .env.example.
- [x] Inicializar Git.
- [x] Revisar que la estructura del proyecto esté completa.

## FASE 2 — Análisis del diseño y fundamentos visuales

- [x] Revisar el HTML exportado de Google Stitch.
- [x] Identificar las secciones principales de la tienda.
- [x] Identificar colores, tipografías y espaciados.
- [x] Revisar los componentes visuales existentes.
- [x] Identificar los elementos que se convertirán en componentes React.
- [x] Definir la organización visual de la tienda.
- [x] Establecer los criterios responsive.
- [x] Documentar las decisiones de adaptación del diseño.

## FASE 3 — Inicialización del frontend

- [x] Crear el proyecto React dentro de frontend/.
- [x] Configurar JavaScript.
- [x] Instalar y configurar Tailwind CSS.
- [x] Organizar la estructura de carpetas.
- [x] Configurar colores y tipografías de ARKO.
- [x] Preparar los estilos globales.
- [x] Crear los primeros componentes reutilizables.
- [x] Configurar la URL de conexión con la API.
- [x] Comprobar que React se inicia correctamente.

## FASE 4 — Inicialización del backend

- [x] Inicializar Node.js dentro de backend/.
- [x] Instalar Express.
- [x] Configurar el servidor.
- [x] Configurar las variables de entorno.
- [x] Instalar y configurar Mongoose.
- [x] Preparar la conexión con MongoDB.
- [x] Crear la estructura de carpetas del backend.
- [x] Configurar el tratamiento de errores.
- [x] Crear una ruta básica de comprobación del servidor.
- [x] Comprobar que el backend funciona correctamente.

## FASE 5 — Modelo de datos y API CRUD

- [x] Crear el modelo Producto con Mongoose.
- [x] Definir los campos del producto.
- [x] Configurar las validaciones.
- [x] Crear las rutas de productos.
- [x] Implementar GET /api/products.
- [x] Implementar GET /api/products/:id.
- [x] Implementar POST /api/products.
- [x] Implementar PUT /api/products/:id.
- [x] Implementar DELETE /api/products/:id.
- [x] Configurar las respuestas JSON.
- [x] Gestionar errores y códigos HTTP.
- [x] Comprobar identificadores incorrectos.
- [x] Comprobar productos inexistentes.
- [x] Probar las cinco operaciones CRUD.
- [x] Verificar la persistencia de los datos en MongoDB.

## FASE 6 — Conexión entre frontend y backend

- [x] Configurar Fetch API.
- [x] Conectar React con la API.
- [x] Obtener los productos desde el backend.
- [x] Mostrar los productos recibidos.
- [x] Implementar estados de carga.
- [x] Implementar mensajes de error.
- [x] Crear el formulario de productos.
- [x] Conectar la creación de productos.
- [x] Implementar la edición de productos.
- [x] Implementar la eliminación de productos.
- [x] Actualizar el listado después de cada operación.
- [x] Comprobar que los cambios persisten al recargar la aplicación.

## FASE 7 — Construcción de la tienda online

- [x] Crear la cabecera y navegación principal.
- [x] Implementar el hero principal.
- [x] Crear el slider de presentación.
- [x] Desarrollar las tarjetas de productos.
- [x] Crear el catálogo conectado con la API.
- [x] Implementar filtros por categoría.
- [x] Crear la vista de detalle del producto.
- [x] Implementar el carrito en el frontend.
- [x] Crear la sección sobre ARKO.
- [x] Crear las preguntas frecuentes.
- [x] Crear el footer.
- [x] Revisar los estilos responsive.
- [x] Comprobar la coherencia visual con DESIGN.md.

## FASE 8 — Pruebas y calidad

- [x] Probar la creación de productos.
- [x] Probar la consulta de todos los productos.
- [x] Probar la consulta individual.
- [x] Probar la actualización de productos.
- [x] Probar la eliminación de productos.
- [x] Probar los datos incorrectos.
- [x] Comprobar la gestión de errores.
- [x] Comprobar la conexión con MongoDB.
- [x] Comprobar la comunicación entre frontend y backend.
- [x] Revisar los estados de carga y error.
- [x] Comprobar la navegación.
- [x] Revisar la accesibilidad básica.
- [x] Comprobar el diseño en móvil, tablet y escritorio.
- [x] Documentar las pruebas en tests/.
- [x] Corregir los errores encontrados.

## FASE 9 — GitHub y despliegue

- [x] Crear o configurar el repositorio en GitHub.
- [x] Configurar el repositorio remoto.
- [x] Realizar commits durante el desarrollo.
- [x] Subir el código a GitHub.
- [x] Preparar el despliegue del backend.
- [x] Configurar las variables de entorno de producción.
- [x] Desplegar el backend en Vercel.
- [x] Comprobar la conexión con MongoDB en producción.
- [x] Preparar el despliegue del frontend.
- [x] Configurar la URL de producción de la API.
- [x] Desplegar el frontend.
- [x] Comprobar la comunicación entre ambos servicios.
- [x] Verificar la aplicación publicada.

## FASE 10 — Documentación y entrega final

- [ ] Completar README.md.
- [ ] Completar SKILLS.md.
- [ ] Revisar AGENTS.md.
- [ ] Actualizar PLAN.md si hay cambios de alcance.
- [ ] Mantener actualizado TASKS.md.
- [ ] Completar docs/ARCHITECTURE.md.
- [ ] Completar docs/PROGRESS.md.
- [ ] Documentar las herramientas de IA utilizadas.
- [ ] Registrar los prompts más relevantes.
- [ ] Documentar las partes del código generadas o sugeridas por IA.
- [ ] Registrar los errores encontrados y sus correcciones.
- [ ] Documentar las decisiones tomadas durante el desarrollo.
- [ ] Revisar los requisitos de la PEC.
- [ ] Comprobar que el repositorio está actualizado.
- [ ] Preparar la entrega final.

## FASE 11 — Catálogo tecnológico inicial y landing limpia

- [x] Añadir productos tecnológicos de ejemplo con imágenes.
- [x] Mantener imágenes alineadas con el diseño exportado.
- [x] Preparar un seed idempotente por nombre.
- [x] Poblar la colección products sin eliminar documentos existentes.
- [x] Mantener el endpoint `/api/products` público desde Express.
- [x] Separar el catálogo comercial de la gestión CRUD.
- [x] Ocultar el formulario CRUD en la landing principal.
- [x] Añadir acceso a Gestión desde la cabecera.
- [x] Comprobar el catálogo y las imágenes en móvil y escritorio.
- [x] Añadir vídeo tecnológico en la sección sobre ARKO.
- [x] Comprobar que el vídeo carga y mantiene una proporción responsive.

---

## Registro de seguimiento

Las tareas completadas deberán poder relacionarse con evidencias del desarrollo, como commits, pruebas, capturas o documentación.

No se marcarán tareas como completadas únicamente porque una herramienta de IA haya generado el código.

Las tareas que cambien de alcance deberán actualizarse también en docs/PLAN.md.