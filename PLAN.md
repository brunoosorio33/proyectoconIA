# Plan de trabajo — ARKO Store

## Objetivo

Desarrollar ARKO Store, una tienda online de tecnología y electrónica, mediante una aplicación web fullstack.

El proyecto debe permitir consultar un catálogo de productos y realizar las operaciones CRUD completas sobre la entidad Producto, utilizando una API REST propia y una base de datos MongoDB.

La implementación tomará como base el sistema visual documentado en `design/DESIGN.md` y utilizará el HTML exportado de Google Stitch como referencia visual y estructural.

El desarrollo debe cumplir los requisitos académicos de la PEC, mantener una arquitectura sencilla y permitir que el estudiante comprenda y explique el código implementado.

## Alcance confirmado

- Aplicación web fullstack.
- Frontend desarrollado con React y JavaScript.
- Backend desarrollado con Node.js y Express.
- Base de datos MongoDB mediante Mongoose.
- API REST para la gestión de productos.
- Operaciones CRUD completas.
- Interfaz de tienda online responsive.
- Catálogo de productos conectado con MongoDB.
- Interfaz para crear, editar y eliminar productos, necesaria para demostrar el CRUD.
- Uso de variables de entorno para la configuración.
- Pruebas de los endpoints mediante peticiones HTTP.
- Repositorio público o accesible en GitHub.
- Despliegue público del frontend y del backend.
- Documentación del proceso de desarrollo y del uso de inteligencia artificial.

La interfaz comercial de la tienda y las operaciones CRUD son partes relacionadas, pero diferentes. El catálogo permitirá visualizar los productos, mientras que la funcionalidad CRUD permitirá gestionar sus datos.

## Referencias y contenido

- Sistema visual: `design/DESIGN.md`.
- Referencia HTML exportada: `export/code.html`.
- Instrucciones generales para agentes: `AGENTS.md`.
- Instrucciones de GitHub Copilot: `.github/copilot-instructions.md`.
- Planificación: `docs/PLAN.md`.
- Seguimiento de tareas: `TASKS.md`.
- Herramientas y habilidades: `SKILLS.md`.

El HTML de Google Stitch se utilizará como referencia para reconstruir la interfaz mediante componentes React. No se asumirá que el HTML exportado constituye una aplicación React lista para ejecutar.

## Arquitectura propuesta

### Frontend
- React.
- JavaScript.
- Tailwind CSS.
- React Hooks (`useState` y `useEffect`).
- Fetch API para las comunicaciones con el backend.

### Backend
- Node.js.
- Express.
- Mongoose.
- API REST.
- Validación de datos y gestión centralizada de errores.

### Base de datos
- MongoDB.
- MongoDB Atlas para el entorno de producción, si se utiliza como proveedor de alojamiento.

### Entidad principal
Producto.

Campos previstos:

- `name`: nombre del producto.
- `description`: descripción.
- `category`: categoría.
- `price`: precio en euros.
- `stock`: unidades disponibles.
- `imageUrl`: URL de imagen, opcional.

### Comunicación
El frontend realizará peticiones HTTP al backend. El backend consultará o modificará los datos en MongoDB y devolverá respuestas en formato JSON.

### Despliegue
Se publicarán el frontend y el backend en servicios compatibles con React y Node.js. Los proveedores definitivos se elegirán durante la fase de despliegue.

## Fases de trabajo

### Fase 1 — Preparación e inicialización

- Crear la estructura general del proyecto.
- Revisar `AGENTS.md`.
- Configurar las instrucciones de GitHub Copilot.
- Revisar el sistema visual de `design/DESIGN.md`.
- Revisar el HTML exportado de Google Stitch.
- Completar la planificación y documentación inicial.
- Preparar el repositorio Git.

**Criterio de salida:**

La estructura del proyecto está organizada, la documentación inicial está preparada y se ha definido el alcance de la aplicación.

### Fase 2 — Análisis del diseño y fundamentos visuales

- Identificar las secciones principales del HTML exportado.
- Revisar colores, tipografías, espaciados y componentes.
- Identificar los elementos que se convertirán en componentes React.
- Definir la organización visual de la tienda.
- Preparar los estilos globales.
- Definir los estados visuales de botones, tarjetas, formularios y navegación.
- Establecer criterios responsive para móvil, tablet y escritorio.

**Criterio de salida:**

El diseño está analizado y existe una guía clara para trasladar la referencia de Stitch a React sin perder la identidad visual de ARKO.

### Fase 3 — Inicialización del frontend

- Crear el proyecto React dentro de `frontend/`.
- Configurar JavaScript.
- Instalar y configurar Tailwind CSS.
- Preparar la estructura de componentes.
- Configurar las tipografías y colores de ARKO.
- Crear la estructura principal de la aplicación.
- Configurar la URL de conexión con la API mediante variables de entorno.
- Comprobar el funcionamiento inicial del frontend.

**Criterio de salida:**

El proyecto React se inicia correctamente, los estilos están configurados y existe una estructura preparada para desarrollar la tienda.

### Fase 4 — Inicialización del backend

- Inicializar el proyecto Node.js dentro de `backend/`.
- Instalar Express.
- Configurar el servidor.
- Configurar las variables de entorno.
- Instalar y configurar Mongoose.
- Preparar la conexión con MongoDB.
- Crear la estructura de rutas, controladores y modelos.
- Configurar el tratamiento de errores.
- Comprobar que el servidor responde correctamente.

**Criterio de salida:**

El backend se ejecuta correctamente y puede establecer conexión con la base de datos.

### Fase 5 — Modelo de datos y API CRUD

Crear el modelo Producto mediante Mongoose.

Implementar los siguientes endpoints:

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/:id` | Obtener un producto |
| POST | `/api/products` | Crear un producto |
| PUT | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto |

Además:

- Validar los campos obligatorios.
- Comprobar que el precio no sea negativo.
- Comprobar que el stock sea un número válido.
- Gestionar identificadores incorrectos o productos inexistentes.
- Devolver respuestas JSON.
- Utilizar códigos HTTP adecuados.
- Evitar que los errores internos expongan información sensible.

**Criterio de salida:**

Las cinco operaciones de la API funcionan correctamente y los cambios se reflejan en MongoDB.

### Fase 6 — Conexión entre frontend y backend

- Configurar las peticiones HTTP desde React.
- Obtener los productos desde la API.
- Mostrar los productos en el catálogo.
- Implementar estados de carga.
- Implementar mensajes de error.
- Conectar los formularios con los endpoints CRUD.
- Permitir crear productos.
- Permitir editar productos.
- Permitir eliminar productos.
- Actualizar el listado después de cada operación.
- Comprobar que los cambios persisten al recargar la aplicación.

**Criterio de salida:**

El frontend y el backend están conectados y las operaciones CRUD pueden realizarse desde la interfaz de usuario utilizando datos persistidos en MongoDB.

### Fase 7 — Construcción de la tienda online

Desarrollar las secciones comerciales de ARKO Store:

- Cabecera y navegación principal.
- Hero principal con slider.
- Catálogo de productos.
- Tarjetas reutilizables de producto.
- Filtros por categoría.
- Vista de detalle de producto.
- Carrito de compra con estado gestionado en el frontend.
- Sección sobre la marca ARKO.
- Preguntas frecuentes.
- Pie de página.

La implementación deberá respetar el sistema visual de `design/DESIGN.md`.

El carrito será una funcionalidad visual y de interacción en el frontend. No se implementarán pagos reales ni procesamiento de pedidos.

**Criterio de salida:**

La tienda presenta sus principales secciones, muestra productos reales procedentes de la API y mantiene una identidad visual coherente con el diseño original.

### Fase 8 — Pruebas y calidad

- Probar la creación de productos.
- Probar la consulta de todos los productos.
- Probar la consulta individual.
- Probar la actualización de productos.
- Probar la eliminación de productos.
- Probar datos incorrectos.
- Comprobar los errores de conexión.
- Comprobar la persistencia en MongoDB.
- Revisar los estados de carga y error.
- Comprobar el funcionamiento responsive.
- Revisar la navegación y accesibilidad básica.
- Comprobar que no existen errores bloqueantes en frontend y backend.

Las pruebas de API se documentarán en la carpeta `tests/`, mediante archivos `.http` y una colección Postman `.postman.json`.

**Criterio de salida:**

Las operaciones principales están verificadas y los errores encontrados están corregidos o documentados.

### Fase 9 — GitHub y despliegue

- Inicializar el repositorio Git.
- Crear o configurar el repositorio en GitHub.
- Realizar commits durante el desarrollo.
- Subir el código al repositorio.
- Configurar el servicio de alojamiento del backend.
- Desplegar el backend.
- Configurar las variables de entorno de producción.
- Configurar la conexión con MongoDB.
- Desplegar el frontend.
- Configurar la URL de producción de la API.
- Comprobar la comunicación entre frontend y backend publicados.

**Criterio de salida:**

El frontend y el backend están publicados y se puede consultar y gestionar el catálogo desde la aplicación desplegada.

### Fase 10 — Documentación y entrega final

- Completar `README.md`.
- Revisar `AGENTS.md`.
- Completar `SKILLS.md`.
- Mantener actualizado `TASKS.md`.
- Completar `docs/ARCHITECTURE.md`.
- Completar `docs/PROGRESS.md`.
- Documentar las herramientas de IA utilizadas.
- Registrar los prompts más relevantes.
- Identificar las partes del código generadas o sugeridas por IA.
- Documentar las correcciones manuales y los errores encontrados.
- Redactar la reflexión personal sobre el proceso de desarrollo.
- Revisar los requisitos de entrega de la PEC.

**Criterio de salida:**

La documentación está completa, el repositorio está actualizado y se dispone de las evidencias necesarias para justificar el desarrollo y el uso de inteligencia artificial.

## Verificaciones obligatorias

Las verificaciones se concretarán según las herramientas configuradas en cada proyecto.

Para el frontend:

- Comprobar que React inicia correctamente.
- Ejecutar las comprobaciones de lint, si están configuradas.
- Ejecutar el build de producción.

Para el backend:

- Comprobar que el servidor inicia correctamente.
- Comprobar la conexión con MongoDB.
- Probar los endpoints CRUD.
- Comprobar las respuestas y la gestión de errores.

Para la aplicación completa:

- Comprobar la comunicación entre frontend y backend.
- Comprobar la persistencia de los productos.
- Comprobar el funcionamiento desde la versión desplegada.

## Plan inicial de archivos

La estructura podrá ajustarse durante el desarrollo, pero inicialmente se contempla:

### Raíz del proyecto

- `AGENTS.md`
- `README.md`
- `SKILLS.md`
- `TASKS.md`
- `.env.example`
- `.gitignore`

### Frontend

- `frontend/` para la aplicación React.
- `frontend/src/` para el código fuente.
- `frontend/src/components/` para componentes reutilizables.
- `frontend/src/pages/` o estructura equivalente para las vistas.
- `frontend/src/services/` para la comunicación con la API.
- `frontend/public/` para recursos estáticos.

### Backend

- `backend/` para el servidor.
- `backend/src/models/` para los modelos Mongoose.
- `backend/src/routes/` para las rutas.
- `backend/src/controllers/` para los controladores.
- `backend/src/middleware/` para los middlewares.
- `backend/src/config/` para la configuración.

### Documentación y pruebas

- `design/DESIGN.md`
- `export/code.html`
- `docs/PLAN.md`
- `docs/ARCHITECTURE.md`
- `docs/PROGRESS.md`
- `tests/` para las pruebas HTTP y la colección Postman.
- `.github/copilot-instructions.md`

## Riesgos y mitigaciones

**Diferencias entre el HTML exportado y React:**
Utilizar el HTML como referencia visual y adaptar su estructura a componentes React, evitando copiarlo directamente como si fuera una aplicación terminada.

**Errores de conexión con MongoDB:**
Comprobar las variables de entorno, la cadena de conexión y los permisos de acceso a la base de datos.

**Errores en las operaciones CRUD:**
Probar cada endpoint de forma individual antes de conectarlo con el frontend.

**Exposición de credenciales:**
Utilizar variables de entorno y evitar subir archivos `.env` con información privada a GitHub.

**Complejidad excesiva:**
Priorizar primero el CRUD completo y después desarrollar las funcionalidades comerciales complementarias.

**Código generado por IA que no se comprende:**
Revisar, probar y comprender cada parte del código antes de incorporarla definitivamente.

**Diseño inconsistente:**
Utilizar `design/DESIGN.md` como referencia principal y evitar introducir estilos arbitrarios.

## Fuera de alcance

Para mantener el proyecto dentro de un alcance asumible para la PEC, inicialmente no se implementarán:

- Pasarela de pagos real.
- Procesamiento de pedidos.
- Integración con empresas de transporte.
- Autenticación de usuarios.
- Registro y acceso de clientes.
- Gestión de roles y permisos.
- Panel administrativo avanzado.
- Sistema de facturación.
- Integración con servicios externos de inventario.
- Gestión avanzada de imágenes mediante almacenamiento externo.

Estas funcionalidades podrán considerarse en una ampliación futura, siempre que los requisitos principales de la PEC estén terminados.

## Estado actual

Fase inicial de preparación y documentación.

La estructura principal del proyecto está creada. Se han preparado los documentos de instrucciones y diseño, y se está completando la planificación antes de iniciar la implementación.