# Pruebas — ARKO Store

## Prueba automática de API

Archivo: `api-phase8.test.mjs`

Ejecutar con el backend activo:

```bash
cd backend
npm start

# En otra terminal, desde la raíz del proyecto
node tests/api-phase8.test.mjs
```

La prueba utiliza un producto temporal y lo elimina al finalizar. Comprueba:

- Creación con `POST /api/products`.
- Consulta individual con `GET /api/products/:id`.
- Consulta masiva con `GET /api/products`.
- Actualización con `PUT /api/products/:id`.
- Eliminación con `DELETE /api/products/:id`.
- Datos inválidos con respuesta `400`.
- ID inválido con respuesta `400`.
- Producto inexistente con respuesta `404`.
- Conservación del número inicial de documentos al finalizar.

## Comprobaciones visuales

- Build y lint del frontend.
- Navegación entre tienda y gestión.
- Estados de carga y ausencia de productos.
- Carrito vacío y modal de producto.
- Menú móvil y FAQ.
- Vídeo local cargado con controles en desktop y móvil.
- Vista a 390 px sin desbordamiento horizontal.
