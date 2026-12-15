# AGENTS.md — Guía Maestra del Proyecto ARKO Store

## 1. Arquitectura y Stack

Aplicación fullstack con frontend y backend separados:

- **Frontend (`frontend/`)**: React + JavaScript + Tailwind CSS.
- **Backend (`backend/`)**: Node.js + Express + JavaScript.
- **Base de datos**: MongoDB Atlas mediante Mongoose.
- **Comunicación**: API REST mediante peticiones HTTP y respuestas JSON.
- **Control de versiones**: Git y GitHub.
- **Diseño de referencia**: Google Stitch y `design/DESIGN.md`.

El frontend y el backend se desarrollan y despliegan de forma independiente.

No introducir TypeScript, Next.js ni otras tecnologías que no estén contempladas en el plan.

## 2. Mapa de contexto (carga progresiva)

Antes de modificar archivos, consulta únicamente los documentos pertinentes para la tarea:

- **Sistema visual**: `design/DESIGN.md`.
- **Referencia visual original**: `export/code.html`.
- **Plan de desarrollo**: `docs/PLAN.md`.
- **Seguimiento de tareas**: `TASKS.md`.
- **Instrucciones generales**: `AGENTS.md`.
- **Instrucciones específicas de Copilot**: `.github/copilot-instructions.md`.
- **Arquitectura**: `docs/ARCHITECTURE.md`.
- **Progreso y decisiones**: `docs/PROGRESS.md`.
- **Herramientas y habilidades**: `SKILLS.md`.

Reglas:

- No asumir funcionalidades que no estén documentadas.
- No inventar información comercial, productos o características de la marca.
- Utilizar `export/code.html` como referencia, no como una aplicación React terminada.
- Si existen contradicciones entre documentos, señalarlas antes de realizar cambios importantes.
- Mantener la documentación actualizada cuando cambie el alcance o la arquitectura.

## 3. Comandos de verificación

Antes de dar una tarea por terminada, ejecutar las comprobaciones correspondientes al área modificada.

### Frontend

Desde `frontend/`:

- Ejecutar el script de desarrollo para comprobar que la aplicación inicia.
- Ejecutar el lint si está configurado.
- Ejecutar el build de producción si está configurado.

### Backend

Desde `backend/`:

- Comprobar que el servidor inicia.
- Ejecutar el lint si está configurado.
- Ejecutar las pruebas si están configuradas.
- Comprobar la conexión con MongoDB cuando corresponda.
- Probar los endpoints modificados.

### Aplicación completa

Cuando se modifique la comunicación entre frontend y backend:

- Comprobar las peticiones HTTP.
- Verificar las respuestas JSON.
- Comprobar los estados de carga y error.
- Verificar la persistencia de los datos.

No inventar resultados de verificaciones. Si una comprobación no puede ejecutarse, explicar el motivo.

## 4. Reglas de Frontend (React + Tailwind CSS)

- Utilizar componentes funcionales de React.
- Utilizar `useState` para gestionar estados locales.
- Utilizar `useEffect` cuando sea necesario sincronizar datos o realizar peticiones.
- Mantener los componentes pequeños y reutilizables.
- Separar la comunicación con la API de los componentes visuales.
- Utilizar Fetch API para las peticiones HTTP.
- Gestionar estados de carga, error y ausencia de resultados.
- Evitar duplicar lógica y componentes.
- Mantener una estructura de carpetas clara.

### Diseño visual

- Utilizar `design/DESIGN.md` como fuente principal de estilos.
- Respetar colores, tipografías, espaciados y componentes definidos.
- Mantener la identidad visual de ARKO.
- Utilizar un diseño responsive y mobile-first.
- Mantener los textos en español de España.
- Mostrar los precios en euros.
- Evitar valores visuales arbitrarios cuando exista un token de diseño equivalente.

### Comunicación con el backend

- Nunca conectar React directamente con MongoDB.
- Utilizar siempre la API del backend.
- Centralizar las funciones de comunicación HTTP en una carpeta de servicios cuando la estructura esté preparada.
- Utilizar variables de entorno para la URL de la API.
- No exponer credenciales ni secretos en el frontend.

## 5. Reglas de Backend (Node.js + Express)

### Organización

Mantener separadas las responsabilidades del backend:

- `routes/`: definición de endpoints.
- `controllers/`: recepción de peticiones y construcción de respuestas.
- `models/`: modelos de datos de Mongoose.
- `middleware/`: validaciones y gestión de errores.
- `config/`: configuración y conexión con MongoDB.

Se podrá utilizar una carpeta `services/` si la lógica de negocio lo requiere, evitando introducir capas innecesarias.

### API REST

La entidad principal es Producto.

Endpoints previstos:

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/products` | Obtener productos |
| GET | `/api/products/:id` | Obtener un producto |
| POST | `/api/products` | Crear un producto |
| PUT | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto |

### Validación

- Validar los campos obligatorios.
- Comprobar que el precio sea un número válido y no negativo.
- Comprobar que el stock sea un número entero y no negativo.
- Validar los identificadores de MongoDB.
- Gestionar los productos inexistentes.
- No confiar únicamente en las validaciones del frontend.

### Manejo de errores

- Utilizar códigos HTTP adecuados.
- Devolver respuestas JSON consistentes.
- Gestionar los errores mediante middleware centralizado.
- No devolver stack traces ni información interna al cliente.
- No ocultar errores durante el desarrollo.

## 6. Reglas de Base de Datos (MongoDB + Mongoose)

- Utilizar Mongoose para definir modelos y esquemas.
- Mantener una única conexión reutilizable con MongoDB.
- Configurar la conexión mediante variables de entorno.
- Utilizar validaciones en los esquemas.
- Considerar `timestamps: true` para registrar fechas de creación y actualización.
- Seleccionar únicamente los campos necesarios en las consultas.
- Gestionar correctamente los errores de conexión.
- No guardar información sensible innecesaria.

### Seguridad

- Nunca escribir credenciales de MongoDB directamente en el código.
- No subir archivos `.env` reales a GitHub.
- Mantener `.env.example` actualizado con los nombres de las variables necesarias y valores de ejemplo no secretos.
- No ejecutar operaciones destructivas sobre bases de datos sin autorización.
- No utilizar la base de datos de producción para realizar pruebas destructivas.

## 7. Convenciones de código y seguridad

- Utilizar JavaScript moderno.
- Mantener una nomenclatura clara y descriptiva.
- Utilizar módulos ES (`import` y `export`) de forma coherente con la configuración del proyecto.
- Evitar el código duplicado.
- Evitar dependencias innecesarias.
- Mantener separados frontend y backend.
- Validar siempre los datos recibidos por la API.
- No confiar en datos enviados por el cliente.
- Configurar CORS para permitir únicamente los orígenes necesarios.
- No utilizar `origin: "*"` junto con credenciales.
- No almacenar secretos en el repositorio.
- No añadir autenticación, pagos o funcionalidades fuera del alcance sin autorización.

## 8. Flujo de trabajo y Git

### Antes de implementar

1. Consultar `PLAN.md` y `TASKS.md`.
2. Identificar la tarea concreta.
3. Revisar los archivos relacionados.
4. Explicar brevemente qué se va a modificar.
5. Si una tarea afecta a más de tres archivos, presentar un plan de cambios y esperar la confirmación del estudiante.

### Durante la implementación

- Realizar cambios pequeños y controlados.
- No modificar archivos ajenos a la tarea.
- No reestructurar todo el proyecto sin necesidad.
- Explicar el código generado con lenguaje sencillo.
- Indicar qué archivos se han creado o modificado.
- Proponer pruebas para verificar el resultado.

### Después de implementar

- Ejecutar las verificaciones correspondientes.
- Explicar los resultados obtenidos.
- Actualizar `TASKS.md` únicamente cuando la tarea esté completada y verificada.
- Actualizar `docs/PROGRESS.md` cuando exista un avance relevante.
- Documentar decisiones importantes en `docs/ARCHITECTURE.md`.

### Git

- Utilizar commits descriptivos.
- Seguir, cuando sea posible, el formato Conventional Commits:
  - `feat:` nueva funcionalidad.
  - `fix:` corrección de errores.
  - `refactor:` reorganización del código.
  - `docs:` cambios de documentación.
  - `chore:` tareas de configuración.
- No realizar commits ni push sin autorización del estudiante.
- No subir credenciales ni archivos con información privada.

## 9. Documentación del uso de IA

Este proyecto tiene un componente académico de desarrollo asistido por inteligencia artificial.

Documentar de forma real:

- Herramientas utilizadas.
- Prompts importantes.
- Código generado o sugerido.
- Cambios realizados manualmente.
- Errores encontrados.
- Correcciones realizadas.
- Decisiones tomadas.
- Aprendizajes obtenidos.

No afirmar que el estudiante ha realizado o comprendido una tarea sin haberlo comprobado.

## 10. Regla principal

El objetivo no es únicamente conseguir que ARKO Store funcione.

El objetivo es desarrollar una aplicación fullstack que el estudiante pueda comprender, probar, explicar y defender académicamente.

Priorizar soluciones sencillas, seguras, organizadas y verificables.