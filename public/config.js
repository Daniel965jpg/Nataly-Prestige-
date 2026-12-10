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
   PENDIENTE DE RELLENAR CON LA PROPIETARIA (antes de publicar)
   ---------------------------------------------------------------------
   [ ] reservas.calcom ........ URL pública de Cal.com, p. ej. "https://cal.com/natalyprestige".
                                En cuanto se rellene, TODOS los botones "Reservar" / "Pedir
                                valoración" de la web abren Cal.com con
                                ?utm_source=web&utm_medium=boton (ver reservas.utm).
   [ ] reservas.tipos.* ....... (opcional) evento concreto por tratamiento: URL completa
                                o solo el slug ("hifu" → https://cal.com/natalyprestige/hifu).
   [ ] duraciones.* ........... minutos de HIFU, limpieza, micropigmentación y manicura.
   [ ] precios.manicuraRusa ... precio (y actualizar el JSON-LD de manicura-rusa.html).
   [ ] valoracion.* ........... "gratuita" o importe descontable.
   [ ] bonos / tarjetaRegalo .. caducidad en meses y si los bonos son nominativos.
   [ ] locales.bellvitge ...... ¿abre sábados? (horario) y minutos a pie del metro.
   [ ] locales.lesCorts ....... código postal, transporte y horario.
   [ ] redes.resenasGoogle .... enlace "Escribir una reseña" de la ficha de Bellvitge.
   [ ] equipo.* ............... experiencia y formación reales de Nataliya (sección "Quién te atiende").
   [ ] confianza.notaGoogle ... nota REAL de la ficha de Google (p. ej. "4,9"). Al rellenarla
                                aparece la barra de confianza del hero de index.html.
   Mientras reservas.calcom esté vacío, los botones de reserva abren WhatsApp
   con el mensaje adecuado a cada tratamiento: la web funciona igual.
   ===================================================================== */

window.NP_CONFIG = {
  marca: "Nataly Prestige",
  web: "https://natalyprestige.com/",

  /* --- Teléfono (mismo número para llamadas y WhatsApp) --- */
  telefono: {
    e164: "+34640642555",       // formato internacional para tel:
    visible: "640 64 25 55"     // cómo se lee en la web
  },

  /* --- WhatsApp: número sin "+" y mensajes ya escritos por botón --- */
  whatsapp: {
    numero: "34640642555",
    mensajes: {
      general:    "Hola Nataly, me gustaría pedir cita.",
      hifu:       "Hola Nataly, me interesa el HIFU facial. ¿Qué huecos tienes?",
      limpieza:   "Hola Nataly, quiero reservar la limpieza facial profunda.",
      micro:      "Hola Nataly, quiero pedir una valoración de micropigmentación.",
      plasmage:   "Hola Nataly, quiero pedir una valoración gratuita de Plasmage.",
      bono:       "Hola Nataly, quiero comprar un bono 5+1. ¿Me cuentas cómo va?",
      bonoRadiofrecuencia: "Hola Nataly, quiero el bono 5+1 de radiofrecuencia facial (175 €). ¿Cómo lo pago?",
      bonoPresoterapia:    "Hola Nataly, quiero el bono 5+1 de presoterapia (150 €). ¿Cómo lo pago?",
      bonoAntiacne:        "Hola Nataly, quiero el bono 5+1 del tratamiento antiacné (375 €). ¿Cómo lo pago?",
      regalo:     "Hola Nataly, quiero encargar una tarjeta regalo.",
      lesCorts:   "Hola Nataly, quiero pedir cita en Les Corts (C/ de Berlín, 86).",
      manicura:   "Hola Nataly, me interesa la manicura rusa. ¿Qué huecos tienes?",
      valoracion: "Hola Nataly, quiero pedir una valoración."
    }
  },

  /* --- Reserva online (Cal.com) ---
     [CONFIRMAR] Pega aquí el enlace público de Cal.com (p. ej. "https://cal.com/natalyprestige").
     Debe empezar por https://. Mientras esté vacío, TODOS los botones "Reservar" abren WhatsApp.
     En "tipos" puedes poner, por tratamiento, una URL completa o solo el slug del evento
     ("hifu" → calcom + "/hifu"); si un tipo está vacío se usa "calcom".
     "utm" se añade a todos los enlaces de Cal.com (sin duplicar parámetros ya presentes). */
  reservas: {
    calcom: "",
    tipos: {
      general: "",
      hifu: "",
      limpieza: "",
      micro: "",        // la micropigmentación se reserva como VALORACIÓN, no como tratamiento
      plasmage: "",     // ídem: solo valoración
      manicura: "",
      valoracion: ""
    },
    utm: {
      utm_source: "web",
      utm_medium: "boton"
    }
  },

  /* --- Duraciones (se muestran en las tarjetas; vacío = no se muestra) --- */
  duraciones: {
    hifu: "",               // [CONFIRMAR] p. ej. "60 min"
    limpieza: "",           // [CONFIRMAR] p. ej. "75 min"
    micropigmentacion: "",  // [CONFIRMAR] p. ej. "2–3 h"
    manicuraRusa: "",       // [CONFIRMAR] p. ej. "90 min"
    valoracion: "20 min"    // [CONFIRMAR]
  },

  /* --- Precios pendientes (vacío = se muestra "Consultar") --- */
  precios: {
    manicuraRusa: ""        // [CONFIRMAR] con la propietaria, p. ej. "25 €". Actualizar también el JSON-LD de manicura-rusa.html
  },

  /* --- Valoración previa --- */
  valoracion: {
    // [CONFIRMAR] "gratuita" o "20 €, que se descuentan si reservas el tratamiento"
    micropigmentacion: "gratuita",
    plasmage: "gratuita"
  },

  /* --- Bonos 5+1 y tarjeta regalo (se usan en condiciones.html) --- */
  bonos: {
    caducidadMeses: 12,     // [CONFIRMAR]
    nominativos: true       // [CONFIRMAR] true = solo para la persona titular
  },
  tarjetaRegalo: {
    caducidadMeses: 12      // [CONFIRMAR]
  },

  /* --- Locales ---
     horario: lista de [días, horas]. Si está vacía se muestra "Con cita previa". */
  locales: {
    bellvitge: {
      activo: true,
      nombre: "Nataly Prestige Bellvitge",
      calle: "C/ de l'Ermita de Bellvitge, 27, Local 27A",
      cp: "08907",
      ciudad: "L'Hospitalet de Llobregat",
      transporte: "Metro L1 Bellvitge",   // [CONFIRMAR] añadir minutos a pie si se quiere
      // Coordenadas exactas de la ficha oficial de Google "Nataly Prestige Bellvitge"
      geo: { lat: 41.3478632, lng: 2.1085873 },
      horario: [
        ["Lunes a viernes", "10:00 – 20:00"]   // [CONFIRMAR] ¿sábados?
      ],
      // Enlace oficial de la ficha de Google Maps (también en el JSON-LD "hasMap")
      maps: "https://www.google.com/maps/place/Nataly+Prestige+Bellvitge/@41.3478632,2.1060124,17z/data=!3m1!4b1!4m6!3m5!1s0x12a499f0b7741961:0xea7dd5280ddfe26!8m2!3d41.3478632!4d2.1085873",
      ruta: "https://www.google.com/maps/dir/?api=1&destination=Carrer+de+l%27Ermita+de+Bellvitge+27,+08907+L%27Hospitalet+de+Llobregat"
    },
    lesCorts: {
      activo: true,          // false = se oculta el local en toda la web
      nombre: "Nataly Prestige Les Corts",
      calle: "C/ de Berlín, 86",
      cp: "08029",           // [CONFIRMAR]
      ciudad: "Barcelona",
      transporte: "",        // [CONFIRMAR] p. ej. "Metro L3 Les Corts"
      // Coordenadas de OpenStreetMap para C/ de Berlín, 86-88 (también en el JSON-LD "#lescorts")
      geo: { lat: 41.3850282, lng: 2.1420827 },
      // Local secundario: SOLO con cita previa por WhatsApp. No se reserva por Cal.com.
      cita: "Solo con cita previa por WhatsApp, con 24 h de antelación. No disponible en la reserva online.",
      horario: [],           // vacío = "Con cita previa"
      maps: "https://www.google.com/maps/search/?api=1&query=Nataly+Prestige+Carrer+de+Berl%C3%ADn+86+Barcelona",
      ruta: "https://www.google.com/maps/dir/?api=1&destination=Carrer+de+Berl%C3%ADn+86,+Barcelona"
    }
  },

  /* --- Datos legales (Aviso legal y Privacidad) --- */
  legal: {
    titular: "Nataliya Perliy",
    nif: "Y1815551Z",
    domicilio: "C/ de l'Ermita de Bellvitge, 27, Local 27A, 08907 L'Hospitalet de Llobregat (Barcelona)",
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

  /* --- Barra de confianza del hero (index.html) ---
     Se muestra SOLO cuando notaGoogle tiene la nota REAL de la ficha de Google.
     Nunca inventar ni redondear la nota. numResenas es opcional. */
  confianza: {
    notaGoogle: "",          // [CONFIRMAR] p. ej. "4,9"
    numResenas: ""           // [CONFIRMAR] p. ej. "37"
  },

  /* --- Redes --- */
  redes: {
    instagram: "https://www.instagram.com/nataly.prestige/",
    resenasGoogle: ""        // [CONFIRMAR] enlace "Escribir una reseña" de la ficha de Bellvitge
  }
};
