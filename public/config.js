/* =====================================================================
   CONFIGURACIÓN CENTRAL · NATALY PRESTIGE
   ---------------------------------------------------------------------
   Edita SOLO este archivo para cambiar teléfono, WhatsApp, reservas,
   horarios, duraciones y datos legales. La web lee estos valores al
   cargar y sustituye los textos y enlaces marcados con data-*.

   · Todo lo marcado con [CONFIRMAR] es un borrador pendiente de revisar
     con la propietaria.
   · Si un valor se deja vacío ("") el dato correspondiente no se muestra.
   · IMPORTANTE: si cambias teléfono, direcciones u horarios, actualiza
     también el bloque JSON-LD (<script type="application/ld+json">) de
     index.html, que es lo que lee Google sin ejecutar JavaScript.
   ===================================================================== */

/* =====================================================================
   FUENTE ÚNICA DE VERDAD: base-conocimiento-nataly.md (10/12/2026), incluida en
   "Nataly Prestige · Guía operativa de marketing". Si cambia un precio, cámbialo
   allí, aquí y en el HTML (carta de index.html y JSON-LD) el mismo día.

   PENDIENTE DE RELLENAR CON LA PROPIETARIA
   ---------------------------------------------------------------------
   [x] resenas.lista .......... 6 reseñas LITERALES de Google cargadas el 10/12/2026.
   [x] reservas.tipos.* ....... eventos de Cal.com por tratamiento, con versiones ocultas
                                -en / -ru (12/12/2026). "general" va al perfil.
                                Micropigmentación y Plasmage van a "valoracion-gratuita" (con copias -en / -ru).
   [~] duraciones.* ........... HIFU 75 / 60 min y limpieza 60 min (26/12/2026); falta micropigmentación.
   [x] precios.manicuraRusa ... 30 € confirmado (11/12/2026); JSON-LD de manicura-rusa.html actualizado.
   [x] locales.lesCorts ....... zona Metro Entença / Sants (11/12/2026).
   [ ] equipo.* ............... experiencia y formación reales de Nataliya (sección "Quién te atiende").
   [ ] legal.autorizacionMicro  nº de autorización sanitaria de micropigmentación (Bellvitge).
   ===================================================================== */

window.NP_CONFIG = {
  marca: "Nataly Prestige",
  web: "https://natalyprestige.com/",

  /* --- Teléfono (mismo número para llamadas y WhatsApp) --- */
  telefono: {
    e164: "+34640642555",       // formato internacional para tel:
    visible: "640 64 25 55"     // cómo se lee en la web
  },

  /* --- WhatsApp: número sin "+" y mensajes ya escritos por botón ---
     "origen" se añade al final de cada mensaje para saber de dónde viene la conversación:
     " (web)" en toda la web y " (Instagram)" en /links (<body data-origen="instagram">). */
  whatsapp: {
    numero: "34640642555",
    origen: {
      web: " (web)",
      instagram: " (Instagram)"
    },
    mensajes: {
      general:    "Hola Nataly, me gustaría pedir cita.",
      hifu:       "Hola Nataly, me interesa el HIFU de rostro y cuello. ¿Qué huecos tienes?",
      limpieza:   "Hola Nataly, quiero reservar la limpieza facial de 8 pasos.",
      micro:      "Hola Nataly, quiero pedir la valoración gratuita de micropigmentación.",
      plasmage:   "Hola Nataly, quiero pedir una valoración gratuita de Plasmage.",
      bono:       "Hola Nataly, quiero comprar un bono 5+1. ¿Me cuentas cómo va?",
      bonoRadiofrecuencia: "Hola Nataly, quiero el bono 5+1 de radiofrecuencia facial (175 €). ¿Cómo lo pago?",
      bonoPresoterapia:    "Hola Nataly, quiero el bono 5+1 de presoterapia (150 €). ¿Cómo lo pago?",
      bonoAntiacne:        "Hola Nataly, quiero el bono 5+1 del tratamiento antiacné (375 €). ¿Cómo lo pago?",
      regalo:     "Hola, quiero una tarjeta regalo. ¿Me cuentas cómo funciona?",
      // Selector de la tarjeta regalo (index.html #regalo): {opcion}, {importe} y {para} los rellena script.js.
      regaloElegida: "Hola Nataly, quiero una tarjeta regalo: {opcion} ({importe}).{para} ¿Cómo la pago?",
      regaloPara:    " Es para {nombre}.",
      lesCorts:   "Hola Nataly, quiero pedir cita en Les Corts (C/ de Berlín, 86).",
      manicura:   "Hola Nataly, me interesa la manicura rusa. ¿Qué huecos tienes?",
      valoracion: "Hola Nataly, quiero pedir una valoración."
    }
  },

  /* --- Reserva online (Cal.com) ---
     Debe empezar por https://. Si se vacía, TODOS los botones "Reservar" abren WhatsApp.
     En "tipos" puedes poner, por tratamiento, una URL completa o solo el slug del evento
     ("hifu" → calcom + "/hifu"); si un tipo está vacío se usa "calcom".
     "idiomas": sufijo que se añade al slug del evento según el idioma de la web
     ("faciales" → "faciales-en" / "faciales-ru", eventos ocultos en Cal.com). Solo se aplica
     a eventos de "eventos"; el perfil general (calcom) es el mismo en los tres idiomas.
     Si el slug en español no sigue esa regla, el tipo puede ser un objeto con el slug de cada
     idioma: { es: "laser-fotodepilacion", en: "laser-en", ru: "laser-ru" } (sin sufijo extra).
     "utm" se añade a todos los enlaces de Cal.com (sin duplicar parámetros ya presentes).
     Les Corts NO se reserva por Cal.com: solo por WhatsApp. */
  reservas: {
    calcom: "https://cal.com/natalyprestige",
    // Eventos creados en Cal.com (cada uno con su copia oculta -en y -ru).
    eventos: ["faciales", "micropigmentacion", "pestanas", "manicura-pedicura", "depilacion"],
    idiomas: { es: "", en: "-en", ru: "-ru" },
    tipos: {
      general: "",                       // perfil con todos los eventos
      faciales: "faciales",
      hifu: { es: "hifu-facial-completo", en: "faciales-en", ru: "faciales-ru" },          // 120 € rostro y cuello
      hifuRostro: { es: "hifu-facial-sin-cuello", en: "hifu-facial-sin-cuello-en", ru: "hifu-facial-sin-cuello-ru" },  // 100 € solo rostro
      limpieza: { es: "limpieza-facial-profunda-8-pasos-60", en: "faciales-en", ru: "faciales-ru" },
      micro: { es: "valoracion-gratuita", en: "valoracion-gratuita-en", ru: "valoracion-gratuita-ru" },      // nadie reserva la sesión de 2 h sin valoración previa
      plasmage: { es: "valoracion-gratuita", en: "valoracion-gratuita-en", ru: "valoracion-gratuita-ru" },   // solo valoración (20 min)
      manicura: "manicura-pedicura",
      valoracion: { es: "valoracion-gratuita", en: "valoracion-gratuita-en", ru: "valoracion-gratuita-ru" },
      laser: { es: "laser-fotodepilacion", en: "laser-en", ru: "laser-ru" },
      pestanas: "pestanas",
      depilacion: "depilacion",
      masajes: { es: "masajes-presoterapia", en: "masajes-en", ru: "masajes-ru" }
    },
    utm: {
      utm_source: "web",
      utm_medium: "boton"
    }
  },

  /* --- Duraciones (se muestran en las tarjetas; vacío = no se muestra) --- */
  duraciones: {
    hifu: "75 min",         // HIFU completo, rostro y cuello (Cal.com, 26/12/2026)
    hifuRostro: "60 min",   // HIFU sin cuello
    limpieza: "60 min",     // limpieza facial profunda de 8 pasos
    micropigmentacion: "",  // [CONFIRMAR] p. ej. "2–3 h"
    manicuraRusa: "",       // [CONFIRMAR] p. ej. "90 min"
    valoracion: "20 min"    // valoración previa gratuita de 20 minutos (carta oficial)
  },

  /* --- Carta oficial (IVA incluido). Referencia para mantener el HTML y el JSON-LD al día. --- */
  precios: {
    hifuRostroCuello: "120 €",   // incluye limpieza profunda, HIFU en rostro y cuello, mascarilla y fototerapia LED
    hifuRostro: "100 €",         // sin cuello
    limpieza: "60 €",            // 8 pasos
    limpiezaPrimeraVisita: "54 €", // con el 10 % de primera visita
    micropigmentacion: "250 €",  // cejas, labios, eyeliner clásico o difuminado
    lineaPestanas: "120 €",
    retoqueMicro: "70 €",
    radiofrecuencia: "35 €",
    peelingQuimico: "70 €",
    dermapen: "70 €",
    antiacne: "75 €",
    presoterapia: "30 €",
    masajes: "40 €",           // descontracturante, reductor con electroestimulación o con presoterapia (1 h)
    // Pestañas, depilación con cera y el resto de la carta: ver #carta en index.html.
    peelingCarbono: "70 €",
    rejuvenecimientoLaser: "70 €",
    eliminacionLaser: "45 €",
    fotodepilacion: "Desde 30 €",
    // Manicura y pedicura (carta oficial 11/12/2026)
    esmaltadoSemipermanente: "15 €",
    manicuraCompleta: "20 €",
    manicuraRusa: "30 €",        // manicura completa con cutículas y semipermanente (técnica rusa)
    pedicuraProfunda: "30 €",    // pedicura estética profunda (redacción acotada: ver CLAUDE.md §5)
    pedicuraProfundaSemipermanente: "40 €",
    packManosPies: "45 €",
    unasGelAcrilicas: "Consultar"
  },

  /* --- Descuentos (NO acumulables): se muestran en index.html, limpieza-facial.html y condiciones.html --- */
  descuentos: {
    primeraVisita: "10 %",       // se comprueba el teléfono en el centro antes de aplicarlo
    amiga: "10 €",               // para cada una, solo en servicios de 40 € o más
    amigaMinimo: "40 €"
  },

  /* --- Valoración previa --- */
  valoracion: {
    micropigmentacion: "gratuita",
    plasmage: "gratuita"
  },

  /* --- Bonos 5+1 y tarjeta regalo (se usan en condiciones.html) --- */
  bonos: {
    caducidadMeses: 12,
    nominativos: true       // [CONFIRMAR] true = solo para la persona titular
  },
  tarjetaRegalo: {
    caducidadMeses: 12,
    /* Opciones del selector de la web (index.html #regalo) y del generador (herramientas/generador-tarjeta.html).
       Importe en euros; "detalle" (opcional) va bajo el concepto. Si se cambian textos, traducirlos como "cfg:<texto>" en i18n. */
    opciones: [
      { concepto: "Limpieza facial profunda", detalle: "Poro a poro · 8 pasos", importe: 60 },
      { concepto: "HIFU facial completo", detalle: "Rostro y cuello", importe: 120 },
      { concepto: "Bono 5+1 Radiofrecuencia facial", detalle: "6 sesiones · la sexta gratis", importe: 175 },
      { concepto: "Bono 5+1 Presoterapia", detalle: "6 sesiones · la sexta gratis", importe: 150 },
      { concepto: "Bono 5+1 Tratamiento antiacné", detalle: "6 sesiones · la sexta gratis", importe: 375 },
      { concepto: "Importe libre", libre: true, minimo: 30 }
    ],
    /* Textos de campaña con fecha (index.html, links.html y condiciones.html). Vacío = no se muestra.
       Si se cambian, añadir su traducción como "cfg:<texto>" en i18n/en.json e i18n/ru.json. */
    campana: {
      etiqueta: "Navidad y Reyes",
      enlace: "Tarjeta regalo de Navidad y Reyes",
      plazo: "Encargos digitales hasta el 5 de enero.",
      plazoCondiciones: "Los encargos digitales de Navidad se atienden hasta el 5 de enero."
    }
  },

  /* --- Locales ---
     horario: lista de [días, horas]. Si está vacía se muestra "Con cita previa". */
  locales: {
    bellvitge: {
      activo: true,
      nombre: "Nataly Prestige Bellvitge",
      calle: "Carrer de l'Ermita de Bellvitge, 27, Loc 27A",
      cp: "08907",
      ciudad: "L'Hospitalet de Llobregat",
      transporte: "Metro L1 Bellvitge",
      // Coordenadas exactas de la ficha oficial de Google "Nataly Prestige Bellvitge"
      geo: { lat: 41.3478632, lng: 2.1085873 },
      horario: [
        ["Lunes a viernes", "10:00 – 20:00"],
        ["Sábados", "10:00 – 14:00"]
      ],
      // Enlace oficial de la ficha de Google Maps (también en el JSON-LD "hasMap")
      maps: "https://www.google.com/maps/place/Nataly+Prestige+Bellvitge/@41.3478632,2.1060124,17z/data=!3m1!4b1!4m6!3m5!1s0x12a499f0b7741961:0xea7dd5280ddfe26!8m2!3d41.3478632!4d2.1085873",
      ruta: "https://www.google.com/maps/dir/?api=1&destination=Carrer+de+l%27Ermita+de+Bellvitge+27,+08907+L%27Hospitalet+de+Llobregat"
    },
    lesCorts: {
      activo: true,          // false = se oculta el local en toda la web
      nombre: "Nataly Prestige Les Corts",
      calle: "C/ de Berlín, 86",
      cp: "08029",
      ciudad: "Barcelona",
      transporte: "Zona Metro Entença / Sants",
      // Coordenadas de OpenStreetMap para C/ de Berlín, 86-88 (también en el JSON-LD "#lescorts")
      geo: { lat: 41.3850282, lng: 2.1420827 },
      // Local secundario: SOLO con cita previa por WhatsApp. No se reserva por Cal.com. Nunca anunciarlo como centro principal.
      cita: "Solo con cita previa por WhatsApp.",
      horario: [],           // vacío = "Con cita previa"
      maps: "https://www.google.com/maps/search/?api=1&query=Nataly+Prestige+Carrer+de+Berl%C3%ADn+86+Barcelona",
      ruta: "https://www.google.com/maps/dir/?api=1&destination=Carrer+de+Berl%C3%ADn+86,+Barcelona"
    }
  },

  /* --- Datos legales (Aviso legal y Privacidad) --- */
  legal: {
    titular: "Nataliya Perliy",
    nif: "Y1815551Z",
    domicilio: "Carrer de l'Ermita de Bellvitge, 27, Loc 27A, 08907 L'Hospitalet de Llobregat, Barcelona",
    email: "info@natalyprestige.com",
    // [CONFIRMAR] Nº de la autorización sanitaria de micropigmentación del local de Bellvitge
    // (Decret 90/2008, Ajuntament de L'Hospitalet). Vacío = no se muestra en el aviso legal.
    autorizacionMicro: ""
  },

  /* --- Quién te atiende (index.html y nosotros.html) ---
     Experiencia y formación vacías = no se muestran. Solo datos reales y comprobables. */
  equipo: {
    nombre: "Nataliya Perliy",
    experiencia: "",         // [CONFIRMAR] p. ej. "Más de 10 años en estética avanzada, antes en Les Corts"
    formacion: ""            // [CONFIRMAR] p. ej. "Técnica superior en estética · Certificación en micropigmentación (Decret 90/2008)"
  },

  /* --- Barra de confianza del hero y sección Opiniones (index.html) ---
     Nota y número REALES de la ficha de Google de Bellvitge, copiados sin redondear.
     Si cambian, actualizar también "aggregateRating" en el JSON-LD de index.html y la fecha. */
  confianza: {
    notaGoogle: "4,9",
    numResenas: "95",
    fecha: "10 de diciembre de 2026"
  },

  /* --- Reseñas para el carrusel de index.html ---
     SOLO reseñas reales de la ficha de Google de Bellvitge, copiadas LITERALMENTE (sin corregir
     ni acortar), con permiso de la clienta. Nunca inventarlas ni llamarlas "verificadas".
     Formato de cada una:
       { texto: "…texto exacto…", nombre: "Laura M.", tratamiento: "Limpieza facial", mes: "noviembre de 2026" }
     Una reseña cuyo texto siga siendo "[PEGAR TEXTO LITERAL DE GOOGLE]" NO se publica; si no queda
     ninguna, el carrusel no se muestra (la nota y el enlace a Google sí).
     tratamiento y mes son opcionales ("" = no se muestran).
     pagina: en qué página de tratamiento se cita, junto al precio ("hifu", "limpieza" o "micro").
     Cada página muestra las 3 primeras de su tipo; sin ninguna, el bloque no aparece. */
  resenas: {
    /* Copiadas el 10/12/2026 de la ficha de Google de Bellvitge, con sus erratas originales.
       "\n" = salto de línea tal y como lo escribió la clienta. */
    lista: [
      { texto: "He ido hoy ha hacerme HIFU facial, Nataliya es muy profesional y agradable, me ha hecho el tratamiento y al salir ya noto los primeros efectos del tratamiento, la recomiendo, repetiré seguro.", nombre: "Laura L.", pagina: "hifu", tratamiento: "", mes: "" },
      { texto: "Limpieza facial profunda y trato de 10 por parte de Natalia, repetiré y recomendable.\nGracias Natalia 🙏🏼✨", nombre: "Santi R.", pagina: "limpieza", tratamiento: "", mes: "" },
      { texto: "Ha sido mi primera visita al centro, he ido hacerme HIFU facial, me ha encantado tanto el tratamiento como la atención recibida.\nYa tenéis una clienta más!!!", nombre: "Silvia G.", pagina: "hifu", tratamiento: "", mes: "" },
      { texto: "Desde que solicite la cita me atendieron de manera personalizada y rápida, el lugar con muy buen ambiente la señorita que me hizo el tratamiento de hifu muy amable me hizo limpieza previa. Regresare seguro", nombre: "Kathy U.", pagina: "hifu", tratamiento: "", mes: "" },
      { texto: "He hecho una sesiin de HIFU en el local de Bellvitge y la atención ha sido genial. Ya he pedido cita para una proxima vez. 100% recomendable.", nombre: "Núria A.", pagina: "hifu", tratamiento: "", mes: "" },
      { texto: "Limpieza facial perfecta con gran profesionalidad , la experiencia ha sido todo un placer.", nombre: "Esperanza D.", pagina: "limpieza", tratamiento: "", mes: "" }
    ]
  },

  /* --- Redes --- */
  redes: {
    instagram: "https://www.instagram.com/nataly.prestige/",
    resenasGoogle: "https://g.page/r/CSb-3YBS3acOEBM/review"   // formulario para escribir reseña (QR del mostrador y WhatsApp post-cita); /links usa locales.bellvitge.maps para leerlas
  }
};
