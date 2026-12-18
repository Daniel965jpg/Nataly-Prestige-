# CLAUDE.md — Nataly Prestige (Web Oficial)

## 1. Filosofía, Arquitectura y Rendimiento (CRÍTICO)
- **Directorio de despliegue:** Todo el sitio web reside dentro de `public/` (Cloudflare Pages). Nunca mover `CLAUDE.md` ni `ESTRATEGIA.md` dentro de `public/`. Las carpetas `herramientas/` y `tools/` van en la raíz, fuera de `public/`.
- **Respetar la identidad visual:** Paleta **100 % blanco, crema luminoso y dorado**, fiel al local real, y tipografías (Playfair Display + Montserrat) alojadas en local en `public/assets/fonts/`.
- **PROHIBIDO usar secciones negras u oscuras:** ni fondos carbón/negro, ni capas oscuras sobre fotos o vídeos, ni modo oscuro. Fondos permitidos: blanco `#FFFFFF`, marfil `#FFFDF8` y crema `#FCF8EC`.
- **Stack ligero y Zero Cookies:** HTML5 semántico, CSS3 con `@layer` y JavaScript vanilla con `defer`. Prohibido cargar Google Fonts externos, Font Awesome, iframes de Google Maps, Lenis o bucles `requestAnimationFrame`.
- **Animaciones y micro-interacciones a 60 fps:** Usar únicamente `transform` y `opacity` mediante `IntersectionObserver` (entrada escalonada *stagger* con `data-stagger`, líneas doradas que se dibujan con `scaleX`, barra de progreso de scroll de 2 px, subrayado dorado animado en enlaces, zoom suave en imágenes y destello sutil en hover de botones), respetando `@media (prefers-reduced-motion: reduce)`.

## 2. Estética Editorial y Contraste Lujoso (Prohibido "Estilo IA Genérico")
- **Referencia estética:** Inspirada en los centros referentes de Barcelona (`ESTRATEGIA.md`): elegancia editorial, aire entre secciones y jerarquía visual clara.
- **Uso del dorado con contraste AA:**
  - Sobre fondo blanco o crema, usar `--gold-ink` (`#8B6914`) para texto pequeño y botones (cumpliendo WCAG AA).
  - Reservar el dorado champán (`#C5A02F` / `#D4AF37`) para líneas finas (`1px solid`), bordes, iconos decorativos y detalles visuales; nunca para texto pequeño.
  - El contraste se consigue con aire, líneas finas doradas y tipografía Playfair grande, **nunca con secciones oscuras**.
- **Composición equilibrada:** Evitar columnas paralelas con alturas muy desiguales. Usar bloques horizontales alternos (zigzag) o tarjetas compactas de altura idéntica con desplegables `<details>` para protocolos largos.
- **Patrones prohibidos (AI Slop):** Prohibido `border-left: 4px solid`, degradados artificiales, emojis en títulos, sombras pesadas o frases vacías de marketing ("revoluciona tu belleza"). Única excepción: la atmósfera de la Tarjeta Regalo interactiva (`#regalo`): un bokeh dorado muy suave (círculos champán difuminados con `radial-gradient`, opacidad baja) y 4–5 destellos finos de 4 puntas en SVG (`#C5A02F` / `#D4AF37`) alrededor de las esquinas exteriores de la tarjeta, animados lentamente solo con `transform` y `opacity`, nunca sobre texto ni como fondo de sección. Sin franjas de brillo diagonales sobre la tarjeta.

## 3. Medios Preparados (Vídeo Hero, Fotos y Reels)
- **Hero editorial luminoso:** Fondo blanco/marfil, Playfair protagonista y marco en arco con doble línea dorada y monograma NP en marca de agua. Las fotos o vídeos reales del local se insertan DENTRO de ese marco (`.hero__frame`, ver comentario en `index.html`): `<img>` con `fetchpriority="high"` o `<video autoplay muted loop playsinline poster>` apuntando a `./assets/video/hero-loop.mp4`, sin capa oscura encima. Sin medios, el marco se ve terminado por sí solo.
- **Nada de fotos de stock** (Unsplash y similares) en ninguna página, tampoco en `og:image`. Única excepción autorizada: `img/og/og-cover.jpg` (1200×630), gráfico editorial de marca (monograma NP, arco dorado y bodegón de cosmética), solo como `og:image`; nunca como resultado, tratamiento ni clienta.
- **Carpetas estructuradas en `public/assets/`:** `img/hero/`, `img/local/`, `img/tratamientos/`, `img/resultados/`, `img/og/` y `video/`. Todas las imágenes con `width`, `height`, `loading="lazy"` (excepto LCP con `fetchpriority="high"`) y `alt` de SEO local.

## 4. Negocio, Ubicaciones y Configuración (`public/config.js`)
- **Marca:** Nataly Prestige (`@nataly.prestige` en Instagram).
- **Local Principal (Foco SEO):** Carrer de l'Ermita de Bellvitge, 27, Loc 27A, 08907 L'Hospitalet de Llobregat, Barcelona (Metro L1 Bellvitge · Coordenadas exactas: `41.3478632, 2.1085873`).
- **Local Barcelona:** C/ de Berlín, 86, 08029 Barcelona (Les Corts, zona Metro Entença / Sants · `activo: true`). Indicar únicamente «solo con cita previa por WhatsApp», sin plazos de antelación ni fecha de cierre.
- **Datos legales cerrados:** Titular: Nataliya Perliy · NIF: Y1815551Z · Email: `info@natalyprestige.com` · Domicilio legal: Carrer de l'Ermita de Bellvitge, 27, Loc 27A, 08907 L'Hospitalet de Llobregat, Barcelona.
- Centralizar teléfonos, mensajes de WhatsApp (`wa.me`), Cal.com, horarios y placeholders `[CONFIRMAR]` en `public/config.js`.
- **Schema `BeautySalon`:** incluir `knowsLanguage: ["es", "ru", "en"]` y un `contactPoint` con `availableLanguage`.

## 5. Jerarquía Comercial, Páginas Dedicadas y Normativa
- **Prioridad en Home:**
  1. HIFU Facial (120 € rostro y cuello / 100 € solo rostro).
  2. Limpieza Facial Profunda Poro a Poro (60 €, con los 8 pasos en desplegable).
  3. Micropigmentación (250 € cejas, labios, eyeliner; 120 € línea entre pestañas; 70 € retoque; valoración previa incluida).
  4. Bonos 5+1 (Radiofrecuencia 175 €, Presoterapia 150 €, Antiacné 375 € con ahorro calculado) y Tarjeta Regalo.
  5. Plasmage enfocado solo a valoración gratuita (párpados sin cirugía, cicatrices, manchas).
- **Tarjeta Regalo:** código con formato `NP-XXXX-YY`: `XXXX` aleatorio (nunca secuencial) e `YY` los dos últimos dígitos del año de emisión, canje únicamente con el código (nunca por nombre), QR fijo a `https://natalyprestige.com/cita` e importe libre con un mínimo de 30 €.
- **Páginas dedicadas de servicios:** Mantener páginas SEO individuales en `public/` (`/hifu.html`, `/micropigmentacion.html`, `/limpieza-facial.html` y plantilla `/manicura-rusa.html`, precio 30 € ya confirmado; sigue `noindex` hasta confirmar pasos y duración) con huecos para fotos y reels de Instagram.
- **Cumplimiento legal y sanitario:** La categoría **Láser y fotodepilación** forma parte de la carta (Peeling de carbono 70 €, Rejuvenecimiento facial con láser 70 €, Eliminación con láser 45 €, Fotodepilación desde 30 €), justo después de Tratamientos faciales. Prohibido mencionar "Hyaluronic Pen" o "verrugas", fotos de stock como resultados reales o notas sin verificar. Mantener `aviso-legal.html` (LSSI-CE), `politica-privacidad.html` (RGPD + LOPDGDD, Zero Cookies) y `condiciones.html` (Bonos y Tarjeta Regalo).
- **Manicura y pedicura (reserva de actividad sanitaria):** Prohibido usar las palabras «podología» y «uñas encarnadas» en la web pública (HTML, JSON-LD, metas, alt, config). La pedicura se describe siempre como *pedicura estética profunda (retirada de durezas, callosidades superficiales y cuidado completo de uñas y cutículas)*. La categoría de la carta es **Manicura y pedicura** (octava pestaña): semipermanente 15 €, manicura completa 20 €, manicura completa con cutículas y semipermanente (técnica rusa, enlaza a `/manicura-rusa`) 30 €, pedicura estética profunda 30 €, pedicura estética profunda con semipermanente 40 €, pack manos y pies 45 €, uñas de gel, acrílicas y decoración «Consultar».