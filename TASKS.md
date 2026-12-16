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

- [ ] Revisar el HTML exportado de Google Stitch.
- [ ] Identificar las secciones principales de la tienda.
- [ ] Identificar colores, tipografías y espaciados.
- [ ] Revisar los componentes visuales existentes.
- [ ] Identificar los elementos que se convertirán en componentes React.
- [ ] Definir la organización visual de la tienda.
- [ ] Establecer los criterios responsive.
- [ ] Documentar las decisiones de adaptación del diseño.

## FASE 3 — Inicialización del frontend

- [ ] Crear el proyecto React dentro de frontend/.
- [ ] Configurar JavaScript.
- [ ] Instalar y configurar Tailwind CSS.
- [ ] Organizar la estructura de carpetas.
- [ ] Configurar colores y tipografías de ARKO.
- [ ] Preparar los estilos globales.
- [ ] Crear los primeros componentes reutilizables.
- [ ] Configurar la URL de conexión con la API.
- [ ] Comprobar que React se inicia correctamente.

## FASE 4 — Inicialización del backend

- [ ] Inicializar Node.js dentro de backend/.
- [ ] Instalar Express.
- [ ] Configurar el servidor.
- [ ] Configurar las variables de entorno.
- [ ] Instalar y configurar Mongoose.
- [ ] Preparar la conexión con MongoDB.
- [ ] Crear la estructura de carpetas del backend.
- [ ] Configurar el tratamiento de errores.
- [ ] Crear una ruta básica de comprobación del servidor.
- [ ] Comprobar que el backend funciona correctamente.

## FASE 5 — Modelo de datos y API CRUD

- [ ] Crear el modelo Producto con Mongoose.
- [ ] Definir los campos del producto.
- [ ] Configurar las validaciones.
- [ ] Crear las rutas de productos.
- [ ] Implementar GET /api/products.
- [ ] Implementar GET /api/products/:id.
- [ ] Implementar POST /api/products.
- [ ] Implementar PUT /api/products/:id.
- [ ] Implementar DELETE /api/products/:id.
- [ ] Configurar las respuestas JSON.
- [ ] Gestionar errores y códigos HTTP.
- [ ] Comprobar identificadores incorrectos.
- [ ] Comprobar productos inexistentes.
- [ ] Probar las cinco operaciones CRUD.
- [ ] Verificar la persistencia de los datos en MongoDB.

## FASE 6 — Conexión entre frontend y backend

- [ ] Configurar Fetch API.
- [ ] Conectar React con la API.
- [ ] Obtener los productos desde el backend.
- [ ] Mostrar los productos recibidos.
- [ ] Implementar estados de carga.
- [ ] Implementar mensajes de error.
- [ ] Crear el formulario de productos.
- [ ] Conectar la creación de productos.
- [ ] Implementar la edición de productos.
- [ ] Implementar la eliminación de productos.
- [ ] Actualizar el listado después de cada operación.
- [ ] Comprobar que los cambios persisten al recargar la aplicación.

## FASE 7 — Construcción de la tienda online

- [ ] Crear la cabecera y navegación principal.
- [ ] Implementar el hero principal.
- [ ] Crear el slider de presentación.
- [ ] Desarrollar las tarjetas de productos.
- [ ] Crear el catálogo conectado con la API.
- [ ] Implementar filtros por categoría.
- [ ] Crear la vista de detalle del producto.
- [ ] Implementar el carrito en el frontend.
- [ ] Crear la sección sobre ARKO.
- [ ] Crear las preguntas frecuentes.
- [ ] Crear el footer.
- [ ] Revisar los estilos responsive.
- [ ] Comprobar la coherencia visual con DESIGN.md.

## FASE 8 — Pruebas y calidad

- [ ] Probar la creación de productos.
- [ ] Probar la consulta de todos los productos.
- [ ] Probar la consulta individual.
- [ ] Probar la actualización de productos.
- [ ] Probar la eliminación de productos.
- [ ] Probar los datos incorrectos.
- [ ] Comprobar la gestión de errores.
- [ ] Comprobar la conexión con MongoDB.
- [ ] Comprobar la comunicación entre frontend y backend.
- [ ] Revisar los estados de carga y error.
- [ ] Comprobar la navegación.
- [ ] Revisar la accesibilidad básica.
- [ ] Comprobar el diseño en móvil, tablet y escritorio.
- [ ] Documentar las pruebas en tests/.
- [ ] Corregir los errores encontrados.

## FASE 9 — GitHub y despliegue

- [ ] Crear o configurar el repositorio en GitHub.
- [ ] Configurar el repositorio remoto.
- [ ] Realizar commits durante el desarrollo.
- [ ] Subir el código a GitHub.
- [ ] Preparar el despliegue del backend.
- [ ] Configurar las variables de entorno de producción.
- [ ] Desplegar el backend.
- [ ] Comprobar la conexión con MongoDB en producción.
- [ ] Preparar el despliegue del frontend.
- [ ] Configurar la URL de producción de la API.
- [ ] Desplegar el frontend.
- [ ] Comprobar la comunicación entre ambos servicios.
- [ ] Verificar la aplicación publicada.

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
- [ ] Redactar la reflexión personal sobre el uso de IA.
- [ ] Revisar los requisitos de la PEC.
- [ ] Comprobar que el repositorio está actualizado.
- [ ] Preparar la entrega final.

---

## Registro de seguimiento

Las tareas completadas deberán poder relacionarse con evidencias del desarrollo, como commits, pruebas, capturas o documentación.

No se marcarán tareas como completadas únicamente porque una herramienta de IA haya generado el código.

Las tareas que cambien de alcance deberán actualizarse también en docs/PLAN.md.