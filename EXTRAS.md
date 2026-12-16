# EXTRAS.md — Cambios adicionales de ARKO Store

Este documento registra mejoras implementadas fuera de las tareas principales de `TASKS.md`.

## Diseño y experiencia visual

- Se añadió un diseño industrial minimalista basado en `design/DESIGN.md`.
- Se preparó `vercel.json` para el despliegue fullstack del frontend y backend.
- ARKO Store está publicada en `https://arko-store.vercel.app`.
- CORS acepta dominios frontend mediante `FRONTEND_URL`.
- Se incorporó una paleta azul marino, cobalto y superficies blancas.
- Se añadieron tipografías visuales compatibles con la identidad ARKO.
- Se añadieron bordes estructurales de 1 px, radios reducidos y microinteracciones suaves.
- Se creó un monograma `A` cursiva junto al nombre ARKO.
- Se añadió una barra de carga inicial con duración aproximada de 3 segundos.
- El preloader solo aparece al cargar una ruta pública desde cero y no al navegar entre secciones internas.
- Al finalizar el preloader público, el navegador elimina cualquier hash residual y coloca la página en el scroll 0.
- Las rutas privadas `/products` y `/api/products` cargan directamente sin preloader.

## Navegación y vistas

- El nombre ARKO y el botón Inicio vuelven al principio de la página.
- Se ocultó el acceso público a Gestión en el header.
- Las rutas `/products` y `/api/products` permiten abrir la vista de gestión del CRUD.
- Se añadió navegación responsive de escritorio y móvil.

## Hero slider

- Se creó un slider con tres fases visuales.
- Las imágenes cambian automáticamente cada 5 segundos.
- Las transiciones de imagen utilizan una animación suave de entrada.
- Los controles manuales permiten avanzar, retroceder y seleccionar una fase.
- Las tres fases utilizan un contenedor estable de 520 px en escritorio y 662 px en móvil.
- La estructura móvil usa filas fijas de 256 px, 350 px y 56 px.
- La nueva imagen de smartphone usa una composición horizontal de 1200×900 px.
- Se usa la misma composición visual para las imágenes de smartphone, auriculares y portátiles.
- La primera fase utiliza una imagen de smartphone horizontal coherente con las demás.

## Imágenes y recursos locales

- Se descargaron nueve imágenes JPG locales de productos.
- Las imágenes se sirven desde `frontend/public/images/products/`.
- MongoDB almacena rutas locales en `imageUrl`.
- Se eliminó la dependencia visual de URLs externas de Google Stitch que podían bloquearse.
- Se añadió un vídeo tecnológico local en `frontend/public/videos/arko-tecnologia.mp4`.

## Catálogo y productos

- Se añadieron nueve productos tecnológicos iniciales mediante un seed idempotente.
- El seed actualiza o crea productos por nombre sin eliminar datos existentes.
- Se añadieron filtros por categoría y búsqueda por nombre, descripción y categoría.
- Las tarjetas muestran imagen, categoría, nombre, descripción, precio y acciones.
- Las imágenes se reutilizan en catálogo y hero para mantener coherencia visual.

## Gestión CRUD

- La gestión usa `GET`, `POST`, `PUT` y `DELETE` sobre `/api/products`.
- El formulario permite crear y editar productos.
- La interfaz permite eliminar productos con confirmación.
- Los errores de datos y identificadores se muestran con respuestas JSON.

## Carrito

- Se añadió un carrito lateral visual gestionado en React.
- Permite cambiar cantidades, eliminar productos y calcular el subtotal.
- No se implementan pagos reales ni pedidos.

## Pruebas realizadas

- Build y lint del frontend.
- Prueba automática CRUD sin borrar documentos ajenos.
- Comprobación de productos iniciales y finales.
- Comprobación de datos inválidos e IDs incorrectos.
- Comprobación responsive móvil y escritorio.
- Comprobación de carga del vídeo MP4.
- Comprobación de carga de las nueve imágenes locales.
- Comprobación del preloader y de la navegación interna sin repetirlo.
