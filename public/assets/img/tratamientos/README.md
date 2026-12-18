# Tratamientos

- Fotos propias del proceso (sin cara de la clienta o con consentimiento firmado). Nunca fotos de banco.
- Formato WebP. Dos fotos por servicio, con estos nombres exactos:

| Archivo | Dónde sale | Tamaño | Peso máx. | Estado |
|---|---|---|---|---|
| `hifu-bellvitge.webp` | `hifu.html` · marco del hero (LCP) | 840×1050 (4:5) | 150 KB | Activa: sale en cuanto se sube |
| `limpieza-facial-bellvitge.webp` | `limpieza-facial.html` · marco del hero (LCP) | 840×1050 (4:5) | 150 KB | Activa: sale en cuanto se sube |
| `micropigmentacion-bellvitge.webp` | `micropigmentacion.html` · marco del hero (LCP) | 840×1050 (4:5) | 150 KB | Activa: sale en cuanto se sube |
| `manicura-rusa-bellvitge.webp` | `manicura-rusa.html` · marco del hero | 840×1050 (4:5) | 150 KB | Comentada en el HTML |
| `hifu-cabina-bellvitge.webp` | `hifu.html` · bloque de fotos y reel | 1200×1500 (4:5) | 150 KB | Comentada en el HTML |
| `limpieza-facial-cabina-bellvitge.webp` | `limpieza-facial.html` · bloque de fotos y reel | 1200×1500 (4:5) | 150 KB | Comentada en el HTML |
| `micropigmentacion-cabina-bellvitge.webp` | `micropigmentacion.html` · bloque de fotos y reel | 1200×1500 (4:5) | 150 KB | Comentada en el HTML |
| `manicura-rusa-cabina-bellvitge.webp` | `manicura-rusa.html` · bloque de fotos y reel | 1200×1500 (4:5) | 150 KB | Comentada en el HTML |

- Las fotos de hero «activas» ya están en el HTML: mientras falte el archivo, `script.js` quita la imagen y se ve el monograma NP. Las de hero no llevan `loading="lazy"` (son LCP, `fetchpriority="high"`).
- Las «comentadas» se muestran descomentando el bloque correspondiente en la página (junto al reel de `assets/video/`).
