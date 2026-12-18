# Local y Nataly

- Fotos reales de la fachada, la recepción y Nataliya en el centro de Bellvitge. Luminosas, sin filtros ni capas oscuras.
- Formato WebP, con estos nombres exactos:

| Archivo | Dónde sale | Tamaño | Peso máx. |
|---|---|---|---|
| `nataly-bellvitge.webp` | `index.html` y `nosotros.html` · «Quién te atiende» | 1200×1500 (4:5) | 150 KB |
| `fachada-ermita-bellvitge.webp` | `index.html` · tarjeta de Bellvitge en ubicaciones; `nosotros.html` · galería | 1200×900 (4:3) | 150 KB |
| `recepcion-bellvitge.webp` | `nosotros.html` · galería «Nuestro espacio en Bellvitge» | 1200×900 (4:3) | 150 KB |

- Las tres ya están en el HTML: basta con subir el archivo. Mientras falte, `script.js` quita la imagen; «Quién te atiende» muestra el monograma NP, y la foto de la tarjeta de ubicación y la galería de `nosotros.html` se ocultan solas (`:has()`).
- La galería de `nosotros.html` (bloque `GALERÍA DEL LOCAL`) está activa. Para añadir cabinas o aparatos, agrega una `<figure class="zoom reveal">` más con el mismo formato 1200×900 (máximo 4 fotos), p. ej. `cabina-hifu-bellvitge.webp`.
