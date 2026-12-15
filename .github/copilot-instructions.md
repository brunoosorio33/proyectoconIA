# Instrucciones para GitHub Copilot — ARKO Store

## 1. Contexto del proyecto

ARKO Store es una tienda online de tecnología y electrónica desarrollada como proyecto académico fullstack.

El objetivo es construir una aplicación funcional que permita consultar productos y gestionar su información mediante operaciones CRUD completas.

El proyecto debe servir también como aprendizaje práctico de desarrollo frontend, backend, bases de datos y despliegue.

El estudiante tiene un nivel principiante, por lo que las soluciones deben ser sencillas, comprensibles y explicadas.

## 2. Arquitectura y tecnologías

Proyecto fullstack organizado en dos partes:

- **Frontend (`frontend/`)**: React + JavaScript + Tailwind CSS.
- **Backend (`backend/`)**: Node.js + Express.
- **Base de datos**: MongoDB mediante Mongoose.
- **Comunicación**: API REST mediante peticiones HTTP y JSON.

Tecnologías obligatorias:

### Frontend
- React.
- JavaScript.
- Tailwind CSS.
- React Hooks: `useState` y `useEffect`.
- Fetch API para conectar con el backend.

### Backend
- Node.js.
- Express.
- MongoDB.
- Mongoose.

No introducir TypeScript, Next.js ni otras tecnologías que cambien el stack previsto sin autorización del estudiante.

## 3. Mapa de documentación

Antes de realizar cambios, consulta únicamente los documentos relevantes para la tarea:

- **Objetivo y planificación:** `docs/PLAN.md`.
- **Tareas pendientes y completadas:** `TASKS.md`.
- **Reglas generales del proyecto:** `AGENTS.md`.
- **Sistema visual:** `design/DESIGN.md`.
- **Diseño original de Google Stitch:** `export/code.html`.
- **Arquitectura técnica:** `docs/ARCHITECTURE.md`.
- **Seguimiento del desarrollo:** `docs/PROGRESS.md`.
- **Herramientas y habilidades:** `SKILLS.md`.
- **Instrucciones específicas de Copilot:** `.github/copilot-instructions.md`.

No asumir decisiones técnicas o funcionalidades que no estén documentadas.

Si encuentras contradicciones entre documentos, señálalas antes de realizar cambios importantes.

## 4. Diseño visual

- Utilizar `design/DESIGN.md` como referencia principal del sistema visual.
- Utilizar `export/code.html` como referencia del diseño original.
- Mantener la identidad visual de ARKO.
- Respetar los colores, tipografías, espaciados y componentes definidos en el sistema de diseño.
- Utilizar una interfaz limpia, minimalista y moderna.
- Adaptar la interfaz a móviles, tablets y ordenadores.
- Todos los textos visibles estarán en español de España.
- Mostrar los precios en euros.
- Mantener la coherencia visual entre todas las páginas y componentes.

No inventar una nueva identidad visual ni modificar los estilos generales sin justificación.

## 5. Entidad principal: Producto

La entidad principal de la aplicación es Producto.

Campos previstos:

- `name`: nombre del producto.
- `description`: descripción.
- `category`: categoría.
- `price`: precio.
- `stock`: unidades disponibles.
- `imageUrl`: dirección de la imagen (opcional).

Validaciones básicas:

- El nombre es obligatorio.
- La descripción es obligatoria.
- La categoría es obligatoria.
- El precio debe ser un número válido y no negativo.
- El stock debe ser un número entero igual o superior a cero.
- La URL de imagen será opcional.

Los mismos criterios de validación deben respetarse en el frontend y el backend, sin confiar únicamente en las validaciones del cliente.

## 6. Funcionalidades

### Tienda online

La interfaz comercial podrá incluir:

- Página de inicio con presentación de la tienda.
- Catálogo de productos.
- Búsqueda y filtros.
- Fichas de producto.
- Carrito de compra visual, sin pagos reales.
- Secciones informativas.
- Preguntas frecuentes y footer.

### Gestión CRUD

La aplicación debe implementar las operaciones completas sobre productos:

- Crear productos.
- Consultar todos los productos.
- Consultar un producto individual.
- Editar productos.
- Eliminar productos.

El CRUD debe funcionar realmente y persistir los datos en MongoDB.

No confundir la interfaz comercial de la tienda con las operaciones de gestión de productos.

No implementar pagos reales, autenticación, pedidos ni funcionalidades fuera del alcance establecido en `docs/PLAN.md`.

## 7. Reglas de frontend

- Organizar la interfaz mediante componentes reutilizables.
- Separar páginas, componentes y servicios cuando corresponda.
- Utilizar `useState` para gestionar estados.
- Utilizar `useEffect` para cargar datos cuando sea necesario.
- Utilizar Fetch API para comunicarse con el backend.
- Mostrar estados de carga y mensajes de error.
- Validar los formularios antes de enviar información.
- Mantener un diseño responsive.
- Evitar duplicar código y utilizar soluciones innecesariamente complejas.

El frontend nunca debe conectarse directamente a MongoDB.

Toda comunicación con la base de datos debe realizarse a través del backend.

## 8. Reglas de backend

- Utilizar Express para crear la API REST.
- Separar rutas, controladores y modelos cuando corresponda.
- Utilizar Mongoose para definir el modelo Producto.
- Responder mediante JSON.
- Implementar los métodos HTTP adecuados: GET, POST, PUT y DELETE.
- Validar los datos recibidos.
- Gestionar errores de forma controlada.
- Devolver códigos de estado HTTP adecuados.
- No exponer información interna ni credenciales en las respuestas.

Endpoints previstos:

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/:id` | Obtener un producto |
| POST | `/api/products` | Crear un producto |
| PUT | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto |

## 9. Reglas de base de datos y seguridad

- Utilizar MongoDB y Mongoose.
- Guardar la información de productos en la base de datos.
- Utilizar variables de entorno para la conexión.
- Mantener actualizado `.env.example`.
- No subir archivos `.env` reales a GitHub.
- No escribir credenciales directamente en el código.
- Gestionar correctamente los errores de conexión.
- No ejecutar operaciones destructivas sobre la base de datos sin autorización.

## 10. Flujo de trabajo

Trabajar siguiendo las fases establecidas en `docs/PLAN.md` y las tareas de `TASKS.md`.

Antes de implementar una tarea:

1. Revisar la tarea y su objetivo.
2. Consultar los documentos necesarios.
3. Identificar los archivos que pueden verse afectados.
4. Explicar brevemente qué se va a realizar.
5. Dividir el trabajo en pasos pequeños.

Durante el desarrollo:

- No generar toda la aplicación de una sola vez.
- No modificar archivos que no sean necesarios.
- No realizar refactorizaciones fuera del alcance de la tarea.
- Explicar el código con lenguaje sencillo.
- Indicar qué archivos se crean o modifican.
- Pedir aclaraciones cuando falte información importante.

Después de cada tarea:

- Comprobar que el código funciona.
- Revisar posibles errores.
- Proponer pruebas para verificar el resultado.
- Actualizar `TASKS.md` cuando la tarea esté realmente terminada.
- Actualizar `docs/PROGRESS.md` cuando exista un avance relevante.

## 11. Verificación y pruebas

Antes de dar una tarea por terminada:

- Revisar los archivos modificados.
- Comprobar que no existen errores de sintaxis.
- Ejecutar las comprobaciones disponibles en el proyecto.
- Probar las funcionalidades afectadas.
- Verificar la comunicación entre frontend y backend cuando corresponda.
- Comprobar la persistencia de los datos en MongoDB para las operaciones CRUD.

No afirmar que una prueba se ha realizado si no se ha ejecutado realmente.

No inventar resultados ni dar por completada una funcionalidad que no se haya verificado.

## 12. Documentación y uso de IA

Mantener actualizados los documentos del proyecto:

- `README.md`
- `AGENTS.md`
- `SKILLS.md`
- `TASKS.md`
- `docs/PLAN.md`
- `docs/ARCHITECTURE.md`
- `docs/PROGRESS.md`

Documentar el uso de inteligencia artificial durante el desarrollo:

- Herramientas utilizadas.
- Prompts importantes.
- Código generado o propuesto por IA.
- Correcciones realizadas manualmente.
- Errores encontrados.
- Decisiones tomadas por el estudiante.
- Aprendizajes adquiridos.

No inventar experiencias ni resultados.

## 13. Git y control de versiones

- Utilizar Git para registrar los avances.
- Crear commits descriptivos y relacionados con los cambios realizados.
- Mantener el repositorio organizado.
- No incluir credenciales ni archivos sensibles.
- No realizar commits ni publicar cambios sin autorización del estudiante.

## 14. Regla principal

El código debe ser comprensible para el estudiante.

GitHub Copilot debe actuar como asistente de programación y aprendizaje, no como sustituto de la comprensión del proyecto.

Priorizar soluciones sencillas, explicadas, verificables y coherentes con el alcance académico de ARKO Store.X