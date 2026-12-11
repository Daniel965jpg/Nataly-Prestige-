# Checklist de Lanzamiento y Operaciones — Nataly Prestige

> **Nota de seguridad:** Guarda este archivo en la raíz del repositorio o en una carpeta `docs/` (nunca dentro de `public/`), para que Cloudflare Pages no lo publique en internet.

---

## 1. Datos Fiscales y Legales (Confirmados)

- **Titular / Razón social:** Nataliya Perliy
- **NIF:** Y1815551Z
- **Epígrafe IAE:** 972.2 (Salones e institutos de belleza)
- **Domicilio a efectos legales (local principal):** C/ de l'Ermita de Bellvitge, 27, Local 27A, 08907 L'Hospitalet de Llobregat (Barcelona)
- **Segundo local (Barcelona):** Carrer de Berlín, 86, Les Corts, Barcelona
- **Correo oficial:** `info@natalyprestige.com`

---

## 2. Configuración en Cloudflare (Infraestructura a 0 € + Dominio)

- [ ] **Comprar dominio:** Registrar `natalyprestige.com` en **Cloudflare Registrar** (~12–13 €/año precio de coste, sin subidas en renovación).
- [ ] **Desplegar en Cloudflare Pages:**
  - Conectar el repositorio de GitHub `Nataly-Prestige-`.
  - Configurar **Build output directory:** `public` *(obligatorio para que sirva la web y oculte los `.md` internos)*.
  - Asignar rama de producción: `main` (y usar rama `dev` para previsualizaciones antes de publicar).
- [ ] **Dominio personalizado y SSL:** Vincular `natalyprestige.com` y `www.natalyprestige.com` al proyecto de Cloudflare Pages (HTTPS automático).
- [ ] **Correo profesional gratuito:** En *Email > Email Routing*, crear `info@natalyprestige.com` y redirigirlo al Gmail habitual de la propietaria.
- [ ] **Analítica sin cookies:** Activar **Cloudflare Web Analytics** en un clic desde el panel de Pages (no requiere banner de cookies).

---

## 3. Cuentas y Automatización de Citas (Con la propietaria)

- [ ] **Agenda online gratuita (`Cal.com`):**
  - Crear cuenta gratuita en Cal.com y vincularla por OAuth al **Google Calendar** que usa tu madre a mano (evita solapes automáticamente y notifica cada reserva).
  - Configurar un tipo de cita por tratamiento estrella con su duración real (HIFU con/sin cuello, Limpieza facial profunda, Radiofrecuencia, etc.).
  - Crear un evento específico de **"Valoración gratuita (20 min)"** para Micropigmentación y Plasmage.
  - Pegar la URL de Cal.com en `public/config.js` (`reservas.calcom`).
- [ ] **Google Business Profile (`business.google.com`):**
  - Acceder con el Gmail propietario de las fichas de **Bellvitge** y **Les Corts**.
  - Actualizar dirección, teléfonos, horarios reales (incluyendo sábados y festivos de Navidad/Reyes) y poner `https://natalyprestige.com` como sitio web.
  - Volcar en la pestaña **Servicios** la carta cerrada con precios y protocolos.
  - Copiar el enlace directo de **"Escribir una reseña"** de Bellvitge y generar un código QR para imprimir en el mostrador y en cabina.
- [ ] **WhatsApp Business (App gratuita):**
  - Verificar teléfono de llamadas (`tel:`) y número de WhatsApp en `public/config.js`.
  - Configurar el **Catálogo** con los 8 productos clave (HIFU, Limpieza profunda, Micropigmentación, los 3 Bonos 5+1, Tarjeta Regalo y Valoración gratuita).
  - Activar **Mensaje de bienvenida** y **Mensaje de ausencia** incluyendo el enlace directo de reserva en Cal.com.
  - Guardar **Respuestas rápidas**: `/precios`, `/hifu`, `/micro`, `/limpieza`, `/bonos`, `/regalo`, `/llegar`.
  - Crear **Etiquetas** de seguimiento: `Nueva`, `Valoración`, `Cita confirmada`, `Bono activo`, `Reseña pedida`.
- [ ] **Instagram (`@nataly.prestige`):**
  - Sustituir el enlace roto de la bio por `https://natalyprestige.com/links` (o `/links.html`).
  - Destacar historias de: *Precios*, *Bonos 5+1*, *Tarjeta Regalo*, *Cómo llegar* y *Opiniones*.
- [ ] **Google Search Console:**
  - Dar de alta `https://natalyprestige.com` (verificación automática por DNS al estar en Cloudflare).
  - Enviar el sitemap: `https://natalyprestige.com/sitemap.xml`.

---

## 4. Remates en Código (`[CONFIRMAR]`), Legal y Contenido Real

- [ ] **Rellenar pendientes en `public/config.js` y `public/condiciones.html`:**
  - Horarios exactos de Bellvitge y Les Corts.
  - Duración exacta en minutos de HIFU, limpieza profunda y micropigmentación.
  - Decidir si la valoración de micropigmentación es gratuita o de 20 € descontables del tratamiento.
  - Confirmar condiciones de los **Bonos 5+1** y **Tarjeta Regalo** (validez de 12 meses, si son nominativos y política de cancelación con 24 h).
  - Confirmar si se mantiene el **Dermapen (70 €)** según cobertura del seguro.
- [ ] **Trámites sanitarios y seguro (Local Bellvitge):**
  - Confirmar que el local de Bellvitge cuenta con la **autorización sanitaria municipal de micropigmentación** (Decret 90/2008 en Cataluña; la licencia de Les Corts no cubre el nuevo local).
  - Revisar con la póliza de **Seguro de Responsabilidad Civil** qué aparatología está cubierta (láser, HIFU, Plasmage) y mantener eliminada cualquier mención a *verrugas* o *Hyaluronic Pen*.
- [ ] **Material visual propio (Sustituir placeholders):**
  - Hacer 6–8 fotos horizontales luminosas del local de Bellvitge, cabinas y aparatología, convertirlas a `.webp` y guardarlas en `public/assets/img/hero/` y `public/assets/img/local/`.
  - Crear portada Open Graph (`1200x630 px`) en `public/assets/img/og/og-cover.jpg`.
  - Cuando haya fotos de antes/después o vídeos verticales con **consentimiento firmado por escrito** de la clienta, colocarlos en `public/assets/img/resultados/` y `public/assets/video/` y descomentar sus bloques en `public/index.html`.

  1. Datos para rellenar en public/config.js y public/index.html
En public/config.js:

reservas.calcom → Pegar la URL de Cal.com una vez creada y vinculada a su Google Calendar.

confianza.notaGoogle y confianza.totalResenas → Copiar la nota exacta y el número de opiniones de la ficha de Google Business (al rellenarlo, aparece sola la barra bajo el Hero).

equipo.* → Años de experiencia y formación de Nataliya (al rellenarlo, se activa la sección "Quién te atiende").

legal.autorizacionMicro → Número de autorización sanitaria de micropigmentación del Ajuntament de L'Hospitalet (Decret 90/2008).

precios.manicuraRusa y duraciones.* → Confirmar precio/duración de manicura rusa (y quitar el noindex de manicura-rusa.html si se activa) y las duraciones de los tratamientos.

En public/index.html (buscando [CONFIRMAR]):

Sustituir "Consultar" por los precios reales de: peeling químico, peeling de carbono, rejuvenecimiento láser y masaje descontracturante (confirmando antes la póliza de responsabilidad civil para láser/Dermapen).

Descomentar y poner nombre y precio a los dos tratamientos reductores.

Verificar que tanto el eyeliner clásico como el difuminado cuestan 250 €.

2. Fotos y vídeos para grabar en el local (public/assets/)
Siguiendo el orden de mayor impacto visual:

img/hero/hero-bellvitge.webp (4:5 vertical, 840×1050 px): Cabina facial lista con camilla, equipo de HIFU y luz natural de ventana.

img/local/nataly-bellvitge.webp (4:5 vertical, 1200×1500 px): Retrato de tu madre con el uniforme en la cabina.

img/local/fachada-ermita-bellvitge.webp (4:3 horizontal, 1200×900 px) e img/local/recepcion-bellvitge.webp: Fachada con rótulo legible y recepción.

img/tratamientos/ (4:5 vertical, 840×1050 px): hifu-bellvitge.webp, limpieza-facial-bellvitge.webp y micropigmentacion-bellvitge.webp (siempre con guantes y autorización de imagen firmada por la modelo).

img/og/og-cover.jpg (1200×630 px): Foto amplia de la cabina para que salga al compartir el enlace por WhatsApp.

(Recuerda convertir las fotos a .webp en Squoosh y descomentar los bloques <img> correspondientes en el HTML).

3. Salida a producción en Cloudflare
Haz git push origin main para subir todos los cambios a GitHub.

En Cloudflare Pages, verifica que el directorio de salida (Build output directory) sea public, vincula el dominio natalyprestige.com, añade la regla de redirección 301 de [www.natalyprestige.com/](https://www.natalyprestige.com/)* a [https://natalyprestige.com/$1](https://natalyprestige.com/$1) y activa Email Routing de info@natalyprestige.com hacia el Gmail de tu madre.

Unifica el teléfono único (640 64 25 55) en la ficha de Google Business, Instagram (@nataly.prestige apuntando a [natalyprestige.com/links](https://natalyprestige.com/links)), Fresha y Treatwell.