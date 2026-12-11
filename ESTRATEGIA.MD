# Nataly Prestige Bellvitge · Estrategia de captación y lanzamiento

Dec 9, 2026 · @Daniel

## Resumen ejecutivo

Nataly Prestige Bellvitge puede generar caja este mismo mes sin gastar más de 40 €: tarjetas regalo de Navidad y Reyes, bonos 5+1 y una ficha de Google con reseñas reales, todo cerrado por WhatsApp Business y una página de reservas gratuita. El bot del vídeo no hace falta para empezar.

1. **No contratar el bot del vídeo ahora.** Es una maqueta de venta y no pregunta el tratamiento, así que no sabe cuánto dura la cita. La app gratuita de WhatsApp Business con un enlace a Cal.com o Fresha cubre lo esencial a 0 €. La API se reconsidera en enero, con datos.
2. **Competir por protocolo, no por precio.** HIFU a 100–120 € y micropigmentación a 250 € ya están por debajo de Barcelona. Lo que falta son pruebas: fotos propias, protocolo escrito, valoración previa y reseñas.
3. **La web empuja tres tratamientos y los bonos.** HIFU, limpieza profunda y micropigmentación arriba. Bonos 5+1 y tarjeta regalo como caja anticipada. Plasmage solo con valoración y sin la palabra "verrugas".
4. **Resolver la ficha de Les Corts antes de pedir reseñas en masa.** Según cuántas reseñas tenga en Google, se traslada a Bellvitge (conserva la reputación) o se marca como cerrada tras el traspaso.
5. **Cerrar dos riesgos legales antes de anunciar.** La autorización sanitaria de micropigmentación del local nuevo (Decret 90/2008) y los textos legales de la web (titular con NIF, RGPD, cookies y condiciones de los bonos).

**Prioridad de hoy:** el enlace de la bio de Instagram (natalyprestige.com/links.html) no carga, así que los 2.330 seguidores no pueden reservar. Cambiarlo lleva 15 minutos y es lo primero que hay que hacer.

## 1. El vídeo del bot y la arquitectura de citas

El vídeo es una maqueta animada de venta en frío, no la grabación de un sistema que funcione: no aparece Google Calendar ni WhatsApp real. Para lanzar ya no hace falta ningún bot: WhatsApp Business (gratis) más una página de reservas enlazada desde la web estática cubre el 90 % del valor con coste cero y sin riesgo para el número.

### Qué muestra el vídeo, segundo a segundo

| Tramo | Qué se ve | Qué dice |
| --- | --- | --- |
| 0–6 s | El Instagram real de @nataly.prestige (2.330 seguidores), con un vendedor en la esquina | "Hola equipo, perdonad el vídeo, es cortito" |
| 6–14 s | Pantalla partida: chat "Nataly Prestige · en línea" a la izquierda y panel "Agenda · Miércoles 28" a la derecha, con la etiqueta "Centro cerrado" | Un asistente que llena la agenda con los WhatsApp que llegan cuando estáis atendiendo o habéis cerrado |
| 14–24 s | 21:47, una clienta pide el miércoles a las 17:00; el asistente dice que no hay hueco, ofrece las 17:30, ella acepta y aparece "Cita nueva · Reservada por WhatsApp" | El asistente busca en vuestra agenda y ofrece otra hora |
| 24–31 s | Vuelta al Instagram | "Todo esto en vuestro mismo WhatsApp. ¿Queréis que os lo prepare con vuestros tratamientos?" |

Señales de que es una maqueta: la interfaz no es la de WhatsApp (no hay barra del sistema, y la tipografía y los colores son propios), el panel "Agenda" no es Google Calendar y el avatar es una "N" genérica. El guion solo cambia el nombre del centro, así que sirve para mandarlo a cientos de negocios. Sigue el mismo patrón que la web demo de Strategic Lab, aunque no hay pruebas de que sea la misma agencia.

El vídeo deja fuera justo lo que hace fallar a estos bots en estética:

- **No pregunta el tratamiento.** Sin tratamiento no hay duración: unas cejas con cera son 15 minutos y una micropigmentación, varias horas. El bot reserva un hueco fijo y puede pisar la agenda.
- **No pide nombre, teléfono ni señal**, que son la principal defensa contra las ausencias.
- **No filtra los tratamientos que necesitan valoración previa** (Plasmage, micropigmentación, láser): prueba, consentimiento informado y contraindicaciones.
- **No dice cuánto cuesta cada mensaje** ni quién responde si el bot se equivoca.

### Qué tecnología habría detrás si fuera real

1. La clienta escribe al número del centro. Ese número tiene que estar conectado a la API oficial de WhatsApp (Cloud API) a través de un proveedor autorizado por Meta, o con un truco no oficial que escanea un código QR.
2. Meta envía cada mensaje por webhook a un orquestador (n8n, Make o código propio).
3. Un modelo de IA interpreta el texto ("el miércoles a las 5") y lo convierte en fecha, hora y, si se diseña bien, tratamiento.
4. El orquestador consulta los huecos libres en Google Calendar (petición de disponibilidad por API) y, si hay sitio, crea el evento.
5. La respuesta sale por la API. El recordatorio de 24 horas antes es una plantilla de pago.
6. Los datos de la clienta acaban en el propio calendario, en una hoja de Google Sheets o en el CRM del proveedor. Cada destino es un encargado de tratamiento que hay que declarar en la política de privacidad.

### "En vuestro mismo WhatsApp": qué es verdad

- **Vía oficial ("coexistencia").** Meta permite usar el mismo número a la vez en la app WhatsApp Business y en la Cloud API ([Intercom](https://community.intercom.com/helpdesk-9/meta-coexistence-api-14596)). Tiene tres condiciones con letra pequeña:
  - La app tiene que estar en la versión 2.24.17 o superior ([Telnyx](https://developers.telnyx.com/docs/messaging/whatsapp/coexistence.md)).
  - Hay que abrirla al menos una vez cada 13 días ([360dialog](https://docs.360dialog.com/docs/hub/embedded-signup/whatsapp-coexistence)).
  - Al conectarla se desvinculan los dispositivos secundarios, por ejemplo WhatsApp Web en el ordenador del centro ([Infobip](https://www.infobip.com/docs/whatsapp/manage-integration/coexistence)).
- **Alta normal en la API, sin coexistencia.** El número deja de poder usarse en la app del móvil ([8x8](https://developer.8x8.com/connect/docs/whatsapp/whatsapp-business-app-coexistence)). Ese es el riesgo real de "perder" el WhatsApp de siempre.
- **Vía no oficial (escanear un QR con Baileys, whatsapp-web.js o Evolution API).** Incumple las condiciones de WhatsApp y puede acabar en un bloqueo imprevisible del número ([guía técnica](https://whatsapp.checkleaked.cc/blog/avoid-whatsapp-ban)). Si un proveedor pide escanear un QR con el móvil del centro, es la señal de alarma más clara ([Asksuite](https://asksuite.com/blog/unofficial-whatsapp-api-hotels-risks/)). Descartada para el número principal.

### Costes reales desde octubre de 2026

Meta cobra por mensaje entregado desde julio de 2025 ([Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md)). Desde el 1 de octubre de 2026:

- Cada número tiene 1.000 mensajes de servicio gratis al mes. A partir de ahí se pagan, y las respuestas automáticas de un bot también cuentan para ese cupo.
- Las plantillas de utilidad (confirmaciones, recordatorios) se cobran aunque la conversación esté abierta.
- Tarifas para España: servicio 0,020 USD, utilidad 0,023 USD y marketing 0,081 USD por mensaje ([SleekFlow](https://help.sleekflow.io/en_US/daftar-harga)).

| Opción | Coste mensual | Puesta en marcha | Riesgo principal | Veredicto |
| --- | --- | --- | --- | --- |
| A. App WhatsApp Business + enlace de reservas (Cal.com o Fresha) + web estática en Cloudflare Pages | 0 € | 1 día | Ninguno | **Lanzar ya** |
| B. Coexistencia + proveedor oficial + n8n + IA + Google Calendar | Unos 30–80 € (n8n Cloud desde 24 €/mes por 2.500 ejecuciones; o un VPS de 5–7 € autoalojado; mensajes de Meta, IA y cuota del proveedor) | 3–5 días más mantenimiento | Reservas mal hechas, más textos RGPD, dependencia del proveedor | Cuando el volumen lo justifique |
| C. Backend propio en Laravel | 5–10 € de VPS + semanas de desarrollo | 3–6 semanas | Mantenerlo tú solo; no aporta nada que B no dé | Solo si lo vas a vender a otros centros |
| D. Bot no oficial por QR | 0–20 € | 1 día | Bloqueo del número principal | Descartado |

Fuentes de precios: [n8n](https://spaces.collab365.com/posts/n8n-keeps-cloud-prices-flat-and-adds-more-ai-build-Xuioxz), [VPS autoalojado](https://www.nocode.mba/articles/n8n-pricing), [Cal.com](https://cal.com/pricing).

Una estimación de la opción B: 300 conversaciones al mes con 8 respuestas del bot son unos 2.400 mensajes de servicio. Los primeros 1.000 son gratis y el resto, a 0,02 USD, suma unos 28 USD. 150 recordatorios a 0,023 USD añaden unos 3,5 USD. A eso se suman la cuota del proveedor y n8n.

### Recomendación para lanzar ya

- **Reservas.** El plan gratuito individual de Cal.com incluye calendarios y tipos de cita ilimitados ([Cal.com](https://cal.com/pricing)). Se crea un tipo de cita por tratamiento con su duración real, conectado al Google Calendar del centro. La micropigmentación y el Plasmage no se reservan: van a "Valoración gratuita de 20 minutos".
- **Alternativa: Fresha.** El centro ya tiene ficha como "Nataly Prestige Bellvitge". Fresha da un botón de reserva en Google Search y Maps ([Fresha](https://www.fresha.com/blog/fresha-ai-booking-growth)). Su precio ha cambiado en 2025–2026 (en EE. UU. el plan Independent cuesta 19,95 USD al mes, según [GlossGenius](https://glossgenius.com/blog/fresha-pricing)), así que hay que comprobar la tarifa española antes de decidir.
- **IA sin desarrollo.** Meta tiene su propio agente de IA en WhatsApp Business que puede reservar citas ([WhatsApp Business](https://whatsappbusiness.com/es-la/blog/introducing-meta-business-agent-ai/)). Solo está disponible en mercados seleccionados ([WhatsApp Business](https://whatsappbusiness.com/es-la/products/business-app-ai-agent/)) y exige al menos un producto en el catálogo ([Xataka](https://www.xataka.com.mx/aplicaciones/asistentes-ia-llegan-a-whatsapp-business-mexico-asi-nueva-herramienta-pymes-automaticen-sus-ventas/amp)). Merece la pena mirar si ya aparece en la app antes de pagar a nadie.
- **Cuándo pasar a la opción B.** Cuando entren más de 15 mensajes al día fuera de horario o se pierdan citas por no contestar a tiempo. Hasta entonces, mensaje de ausencia con el enlace de reserva y respuesta humana a primera hora.

&#91;embedded content: arquitectura de citas en dos fases\]

Las dos fases escriben en el mismo Google Calendar. Pasar a la fase 2 no cambia el número ni la agenda: solo añade una capa que responde sola fuera de horario.

## 2. Mercado local y posicionamiento

Nataly Prestige cobra precios de centro de barrio con aparatología de centro de Barcelona: HIFU a 100–120 € frente a los 150 € habituales en la ciudad, y micropigmentación a 250 € frente a 300–380 €. No necesita bajar precios. Necesita demostrar protocolo, resultados reales y reseñas en la ficha nueva.

### Precios frente al mercado (noviembre–diciembre de 2026)

| Tratamiento | Nataly | Mercado observado | Lectura |
| --- | --- | --- | --- |
| HIFU facial | 100 € sin cuello · 120 € con cuello | 150 € en un centro de Sant Antoni, rebajado de 180 € ([Treatwell](https://www.treatwell.es/establecimientos/tratamiento-hifu-facial/oferta-tipo-local/en-provincia-de-barcelona-es)); desde 150 € en C&E Laser, Poblenou ([Treatwell](https://www.treatwell.es/establecimientos/tratamiento-hifu-facial/oferta-tipo-local/en-es/pagina-5/)); 495 € en una clínica médica ([Santé](https://santeclinics.com/blog/hifu-facial-en-barcelona-soy-candidata-guia-medica)) | Entre un 20 % y un 35 % por debajo de los centros de estética de Barcelona. Es el gancho: no bajarlo más |
| Micropigmentación de cejas | 250 € + retoque 70 € | 150 € de microblading en Jesspmu, L'Hospitalet ([Fresha](https://www.fresha.com/lp/en/tt/microblading/in/es-barcelona/l'hospitalet-de-llobregat)); 299 € con repaso incluido en Sisu, L'Hospitalet ([Booksy](https://booksy.com/es-es/s/repaso-micropigmentacion/48788_esplugues-de-llobregat)); desde 350 € en Mirame House, Eixample (4,9 sobre 477 reseñas) ([Fresha](https://www.fresha.com/lp/en/tt/microblading/in/es-barcelona/sarrià)) | En la media. La competencia del barrio incluye el repaso en el precio: conviene presentarlo como "250 € + retoque a 70 €" o como pack cerrado de 299 € |
| Eyeliner | 250 € | 350 € clásico y 380 € sombreado en SkinGlow, Diagonal ([Fresha](https://www.fresha.com/lp/en/tt/microblading/in/es-barcelona/dreta-de-l%27eixample)) | Muy por debajo: hay margen para subir a medio plazo |
| Limpieza facial profunda | 60 € | 66,55 € la higiene con ultrasonidos en The Queen's beauty, Gràcia (4,9 sobre 765 reseñas) ([Treatwell](https://www.treatwell.es/establecimientos/tratamiento-hifu-facial/oferta-tipo-local/en-hospital-de-barcelona-es)) | Alineado, con un protocolo más completo de 8 pasos |
| Radiofrecuencia facial | 35 € | De 20 € a 125 € en Barcelona ([AgendaPro](https://agendapro.com/mp/es/radiofrecuencia-facial-barcelona)) | Media-baja. Es el producto ideal para el bono 5+1 |
| Valoración de micropigmentación | No existe | 20 € o gratuita en SkinGlow ([Fresha](https://www.fresha.com/lp/en/tt/microblading/in/es-barcelona/dreta-de-l%27eixample)) | Crear una valoración de 20 € que se descuenta si reserva |

### Cómo es la competencia

- **Centros de barrio en Bellvitge.**
  - IMTA Estétic, en la Av. Amèrica 119, tiene 4,9 sobre 53 opiniones ([Treatwell](https://www.treatwell.es/establecimiento/imta-estetic/reviews/pagina-2/)) y se apoya en el trato cercano, la depilación y los masajes.
  - Depilaxion Bellvitge es una franquicia de depilación.
  - Ninguno compite en HIFU ni en micropigmentación con aparatología propia y precio publicado.
- **Especialistas en micropigmentación de L'Hospitalet** (Jesspmu.bcn, Sisu Beauty Studio). Tienen un solo servicio, un buen portfolio en Instagram y reserva online con precio y duración visibles.
- **Los centros de Barcelona que más facturan** (The Queen's beauty, Mirame House, TrueStudio con 4,9 sobre 298 reseñas) tienen cuatro cosas en común:
  - Cientos de reseñas recientes.
  - Carta online con precio y duración.
  - Reserva 24 horas.
  - Packs cerrados, como las 3 sesiones de radiofrecuencia por 54 € de TrueStudio ([AgendaPro](https://agendapro.com/mp/es/radiofrecuencia-facial-barcelona)).
- **Clínicas médicas.** Cobran de 3 a 4 veces más por el mismo HIFU y venden "valoración médica" y seguridad. No son competencia directa: son la referencia que hace que 120 € parezca razonable.

Los puntos débiles habituales de los centros de barrio son el hueco que hay que aprovechar:

- Sin precios en la web.
- Sin reserva fuera de horario.
- Enlace de Instagram roto o genérico.
- Fotos de banco.
- Pocas reseñas nuevas.
- Sin seguimiento después del tratamiento.
- Sin recordatorios, con muchas ausencias.

### Puntos fuertes y flojos de Nataly Prestige

| Fuertes | Flojos |
| --- | --- |
| Aparatología amplia: HIFU, láser, radiofrecuencia, Plasmage y presoterapia | Local nuevo y pequeño: la ficha de Bellvitge en Fresha no muestra valoración ([Fresha](https://fresha.com/lp/en/tt/non-surgical-facelifts/in/es-barcelona/el-prat-de-llobregat)) |
| Micropigmentación, el ticket más alto del sector, con precios por debajo de Barcelona | La reputación está en la ficha de Les Corts: 4,7 sobre 447 opiniones en Treatwell, donde el centro aparece como no disponible ([Treatwell](https://www.treatwell.es/establecimiento/nataly-prestige/)) |
| Clientela fiel de años, con reseñas que hablan de 7 años de clienta ([Treatwell](https://www.treatwell.es/establecimiento/nataly-prestige/reviews/pagina-62/)) | El enlace del Instagram (natalyprestige.com/links.html) no carga hoy: los 2.330 seguidores llegan a una página rota |
| Instagram con historias destacadas por servicio | Sin fotos reales de antes y después del local nuevo |
| Bonos 5+1 ya definidos | Una reseña antigua denuncia una cita sin la máquina ni el personal y sin aviso previo ([Treatwell](https://www.treatwell.es/establecimiento/nataly-prestige/reviews/pagina-2/)): no hay que anunciar lo que no se puede atender cada día |

### Posicionamiento recomendado: "estética avanzada con protocolo, en tu barrio"

- **Promesa.** Los tratamientos de un centro de Barcelona, explicados paso a paso y con seguimiento, sin cruzar la ciudad.
- **Pruebas que lo sostienen.**
  - Protocolo escrito de cada tratamiento estrella (la limpieza de 8 pasos ya lo es).
  - Valoración previa en micropigmentación, Plasmage y láser.
  - Fotos propias con consentimiento.
  - Mensaje de seguimiento a los 7 días.
- **Público prioritario.**
  - Mujeres de 30 a 60 años de Bellvitge, el Gornal y Can Serra.
  - Personal sanitario del Hospital de Bellvitge con turnos, que necesita reservar fuera de horario y valora el sábado.
  - Clientas antiguas de Les Corts dispuestas a desplazarse para micropigmentación y HIFU, que justifican el viaje.
- **Papel de cada servicio.**
  - La depilación con cera y las cejas (8–25 €) traen tráfico frecuente y no se anuncian como reclamo de precio.
  - El HIFU y la limpieza facial atraen clientas nuevas.
  - La micropigmentación y el Plasmage son el margen.
  - Los bonos 5+1 son la caja anticipada.

## 3. Auditoría estratégica del prototipo web

El prototipo vende bien: precios visibles, oferta de primera visita, FAQ y WhatsApp. Pero hoy reparte el mismo peso entre 25 servicios baratos y caros. La versión de producción tiene que empujar tres tratamientos (HIFU, limpieza profunda y micropigmentación), llevar los bonos 5+1 a una sección propia y convertir el Plasmage en una valoración, no en un precio.

### Qué funciona y qué no, en términos comerciales

| Funciona | No funciona |
| --- | --- |
| Precios publicados (la competencia de barrio no lo hace) | El H1 es solo la marca y no dice qué hace el centro ni dónde |
| Reserva guiada por WhatsApp | Todos los servicios pesan igual: la cera a 10 € compite visualmente con el eyeliner a 250 € |
| FAQ que resuelve dudas reales (dolor, aparcamiento, Bizum) | Precios antiguos que no coinciden con la carta cerrada; hay que sustituirlos todos |
| Oferta de primera visita | Fotos de Unsplash presentadas como "resultados reales" |
| Botón "Cómo llegar" | Una nota de Google que no está comprobada (4,9 con "+80 reseñas") |

### Nueva propuesta de valor (hero)

- **H1:** Centro de estética avanzada en Bellvitge.
- **Subtítulo:** HIFU, micropigmentación y limpieza facial profunda con protocolo, valoración previa y seguimiento. Antes en Les Corts, ahora en tu barrio.
- **Botones:** "Reservar cita" (al sistema de reservas) y "Escríbenos por WhatsApp". Debajo, una línea de prueba social con la nota real y el número de reseñas reales.

### Orden de secciones propuesto

1. **Hero** con la propuesta de valor y dos botones.
2. **Tres tratamientos estrella**, una tarjeta cada uno con qué incluye, duración, precio y botón:
   - HIFU con cuello, 120 €: limpieza, rostro, cuello, mascarilla y fototerapia.
   - Limpieza poro a poro, 60 €, con sus 8 pasos.
   - Micropigmentación desde 120 €, con un enlace a "valoración".
3. **Bonos 5+1**, con la cifra de ahorro calculada (tabla debajo) y el botón "Comprar bono por WhatsApp".
4. **Valoración de Plasmage**: sin precio, con un formulario o un WhatsApp para pedir una valoración presencial.
5. **Cómo trabajamos**, en tres pasos: valoración, tratamiento con protocolo y seguimiento a los 7 días.
6. **Resultados**: solo con fotos propias y consentimiento firmado. Mientras no existan, esta sección no se publica.
7. **Carta completa** en acordeón: láser y fotodepilación, pestañas, corporales y depilación con cera de mujer y de hombre.
8. **Opiniones**: enlace a Google y 3 reseñas reales copiadas con permiso.
9. **Dónde estamos**: mapa, horario, FAQ y transporte (metro L1 Bellvitge).
10. **Pie de página** con los textos legales.

### Bonos 5+1 como caja anticipada

| Bono | Precio por sesión suelta | 6 sesiones por | Sale a | Ahorro |
| --- | --- | --- | --- | --- |
| Radiofrecuencia facial | 35 € | 175 € | 29,17 € | 35 € (17 %) |
| Presoterapia | 30 € | 150 € | 25,00 € | 30 € (17 %) |
| Tratamiento antiacné | 75 € | 375 € | 62,50 € | 75 € (17 %) |

Vender 10 bonos mezclados aporta entre 1.500 € y 3.750 € de caja inmediata. Para que no generen problemas:

- Publicar las condiciones: caducidad (por ejemplo, 12 meses), si es nominativo o transferible, qué pasa si la clienta no puede terminarlo y que se paga por adelantado.
- Llevar un registro de sesiones consumidas, en una hoja simple o en el sistema de reservas.
- Consultar con la gestoría cómo declarar el cobro anticipado.

Ahora mismo, con Navidad y Reyes a la vista, el mismo mecanismo sirve como **tarjeta regalo**: una limpieza (60 €), un HIFU (120 €) o un bono. Es la forma más rápida de generar ingresos este mes.

### Embudo de valoración para Plasmage y micropigmentación

1. Anuncio o post: "Valoración de párpados y piel con Plasmage".
2. Botón "Pedir valoración" en la web y en el Instagram.
3. Cita de valoración de 20 minutos (gratis o 20 € que se descuentan del tratamiento): fotos iniciales, contraindicaciones y presupuesto cerrado.
4. Consentimiento informado firmado y fecha de tratamiento con señal.
5. Seguimiento a los 7 días y a los 30, con la foto de resultado para el portfolio si la clienta da su consentimiento.

### Fallos legales y de contenido que hay que corregir antes de publicar

- **Plasmage para "verrugas" y "párpados sin cirugía".** Quitar "verrugas" de la web: decidir qué es una verruga y qué no exige un diagnóstico. El Col·legi de Metges de Barcelona incluye entre los tratamientos que deben hacer médicos el láser o la IPL para mejorar la calidad, la textura y el color de la piel, los peelings medios y profundos y los aparatos de alta energía ([COMB](https://www.comb.cat/Upload/Documents/1/0/10691.PDF)). Esa lista es la postura del Colegio, no una ley, pero indica dónde puede haber reclamaciones. Hay que revisar con el seguro de responsabilidad civil qué tratamientos cubre la póliza y anunciar solo esos.
- **Micropigmentación.** En Cataluña la regula el Decret 90/2008: el local necesita una autorización sanitaria propia y quien la aplica, la formación higiénico-sanitaria ([CIDO-Diba](https://cido.diba.cat/legislacio/1042891/&fb5083ed06e5108c55d3735c95f9942f8345e6034b9611da99f81c6582e2333b), [Salut](https://salutweb.gencat.cat/ca/ambits-actuacio/perfils/empreses-establiments/tatuatges-micropigmentacio-pircings/formacio-higienicosanitaria-registre)). La autorización la concede el ayuntamiento y va por establecimiento ([ASPB](https://ajuntament.barcelona.cat/transparencia/sites/default/files/04_01_04_of_3.1-_aspb_informetecniceconomic2021_a.pdf)): la del local de Les Corts no vale para Bellvitge. Hay que confirmarla antes de anunciar.
- **"Eliminación láser (45 €)".** No dice de qué (¿tatuajes?, ¿pigmento?, ¿vello?). Hay que concretarlo.
- **Contenido de la versión anterior.** Quitar las fotos de banco como resultados, la nota de Google inventada y las frases sanitarias como "totalmente seguro" o "resultado inmediato". El Hyaluronic Pen ya no está en la carta: que no aparezca en ninguna página.
- **Reseñas.** Google prohíbe ofrecer descuentos o servicios gratis a cambio de reseñas ([Google](https://support.google.com/business/answer/3474122?hl=es)). El 15 % de la primera visita nunca puede ligarse a dejar una opinión.
- **Textos legales.** Faltan un aviso legal con titular real y NIF, una privacidad conforme al RGPD (que incluya WhatsApp y el sistema de reservas como encargados), una política de cookies o el mapa con carga al clic, las condiciones de los bonos y "precios con IVA incluido".
- **El enlace del Instagram.** natalyprestige.com no carga hoy. O se publica el dominio, o se cambia ya el enlace de la bio por la web de GitHub Pages o por el WhatsApp.
- **Pendientes técnicos de la auditoría anterior.** Menú móvil, botón de llamada, rendimiento y servicios.html; siguen sin resolver.

## 4. Plan de captación omnicanal

El canal que más factura a coste cero es la ficha de Google de Bellvitge con reseñas reales. Detrás van WhatsApp Business bien configurado y tres reels a la semana grabados en el local. Todo apunta a un único sitio para reservar, el mismo en la web, la ficha, la bio de Instagram y el mensaje de ausencia.

### Google Business Profile "Nataly Prestige Bellvitge"

Google ordena los resultados locales por relevancia (lo completa que está la ficha), distancia y prominencia, que incluye el número de reseñas, su nota y los enlaces que apuntan al negocio. Recomienda verificar la ficha, completar horarios y atributos, responder reseñas y subir fotos ([Google](https://support.google.com/business/answer/7091?hl=es)).

- **Nombre.** El que figura en el rótulo de la fachada. Añadir palabras que no forman parte del nombre real puede provocar la suspensión de la ficha ([Google](https://support.google.com/business/answer/3038177?hl=es-419)). Si el rótulo dice solo "Nataly Prestige", no hay que añadir "Bellvitge" ni "HIFU".
- **Categorías.** "Centro de estética" como principal. Como secundarias, solo las que describan servicios reales, por ejemplo depilación.
- **Servicios.** La carta completa, con precio y descripción. Los de micropigmentación, con el texto "incluye valoración".
- **Enlace de reserva** al sistema elegido en el bloque 1. **Botón de WhatsApp** y web.
- **Horario.** Con horarios especiales para festivos: 24, 25 y 31 de diciembre, 1 y 6 de enero.
- **Fotos.** Fachada (para que la encuentren al llegar), recepción, cabinas, aparatos, el equipo y resultados con consentimiento. Subir 3 o 4 nuevas cada semana.
- **Publicaciones semanales.** Tarjeta regalo de Navidad, bonos 5+1 y valoración de micropigmentación.
- **Responder todas las reseñas** en menos de 48 horas, también las negativas, con calma y sin dar datos de la clienta.

**Conflicto con la ficha de Les Corts.** Google solo admite un perfil por negocio y oculta los duplicados en Búsqueda y Maps ([Google](https://support.google.com/business/answer/12756178)). Si otra empresa ocupa el local antiguo, esa ficha debe marcarse como cerrada permanentemente ([Google](https://support.google.com/business/answer/13762416?hl=es)). Al trasladar una ubicación, las reseñas suelen migrar a la nueva ubicación verificada ([Google Developers](https://developers.google.com/my-business/content/locations-setup?hl=es-419)). Hay dos caminos, según cuántas reseñas tenga cada ficha en Google:

1. **Les Corts tiene muchas reseñas y la de Bellvitge pocas.** Cambiar la dirección de la ficha de Les Corts a Bellvitge, volver a verificarla y pedir al soporte de Google que elimine o fusione la ficha nueva duplicada. Así se conserva la reputación acumulada. Hay que hacerlo con el soporte abierto, porque durante la reverificación la ficha puede dejar de mostrarse.
2. **Les Corts sigue abierto hasta el traspaso.** Mantener dos ubicaciones en la misma cuenta, cada una con su dirección y horario. Cuando se firme el traspaso, aplicar el camino 1 o marcar Les Corts como cerrado permanentemente. Mientras tanto, un aviso en esa ficha: "Nos trasladamos a Bellvitge" con la nueva dirección.

**Reseñas rápidas sin romper normas.**

- Pedirla a todas las clientas: Google prohíbe pedirla solo a las que han quedado contentas ([Meetergo](https://meetergo.com/es/blog/google-my-business)).
- Nunca a cambio de descuentos ni servicios gratis ([Google](https://support.google.com/business/answer/3474122?hl=es)).
- Cómo pedirla:
  - Un código QR con el enlace "Escribir una reseña" en el mostrador y en la cabina.
  - Un WhatsApp personal 2 horas después de cada cita con ese enlace.
  - Nataly lo pide de palabra al despedirse.
- Las clientas de Les Corts solo deben reseñar Bellvitge cuando hayan ido al local nuevo.
- Objetivo: reseña de 1 de cada 3 clientas atendidas.

### SEO local en la web

Las palabras clave de abajo son hipótesis por intención de compra, no volúmenes medidos. Se comprueban con Google Search Console a las 4 semanas de publicar.

| Página | Búsqueda principal | Búsquedas secundarias |
| --- | --- | --- |
| Inicio | centro de estética Bellvitge | estética L'Hospitalet, estética avanzada Hospitalet, estética cerca de Hospital de Bellvitge |
| HIFU | HIFU facial Hospitalet | HIFU precio Barcelona, lifting sin cirugía Hospitalet, HIFU cuello |
| Micropigmentación | micropigmentación cejas Hospitalet | eyeliner permanente Barcelona, micropigmentación labios Hospitalet, retoque micropigmentación |
| Limpieza facial | limpieza facial profunda Hospitalet | limpieza facial Bellvitge, tratamiento antiacné Hospitalet |
| Láser y fotodepilación | fotodepilación Hospitalet | peeling de carbono Hospitalet |
| Bonos y tarjeta regalo | tarjeta regalo estética Hospitalet | bono radiofrecuencia facial, bono presoterapia |

Cómo estructurar cada página de tratamiento:

- Un H1 con el tratamiento y el barrio.
- Un primer párrafo con precio y duración.
- Un H2 para "qué incluye" (el protocolo), otro para "para quién es y contraindicaciones" y otro para "resultados" (con fotos propias).
- FAQ propias del tratamiento.
- Botón de reserva arriba y abajo.
- Schema de servicio con precio.

No crear páginas copiadas por municipio ("HIFU Cornellà", "HIFU El Prat"): Google las trata como spam. Los barrios cercanos se mencionan una vez en "Dónde estamos". El nombre, la dirección y el teléfono tienen que ser idénticos en la web, la ficha de Google, Fresha, Treatwell e Instagram.

### WhatsApp Business (app gratuita)

- **Perfil completo:** categoría, dirección de Bellvitge, horario, web e Instagram.
- **Catálogo.** Admite hasta 500 artículos con imagen, precio y enlace ([Cliengo](https://guiawabusiness.cliengo.com/business-app)). Basta con 8: los 3 tratamientos estrella, los 3 bonos 5+1, la tarjeta regalo y la valoración. Tener catálogo es además requisito para el agente de IA de Meta.
- **Mensaje de bienvenida.** Se envía la primera vez que alguien escribe o tras 14 días sin conversación ([Cliengo](https://guiawabusiness.cliengo.com/funciones-whatsapp-business)). Texto: "Hola, soy Nataly. Para reservar ya: \[enlace\]. Si tienes dudas sobre un tratamiento, cuéntame cuál y te respondo en cuanto salga de cabina."
- **Mensaje de ausencia**, fuera de horario: "Estamos cerradas ahora. Reserva tu hueco en 1 minuto aquí: \[enlace\]. Te respondemos mañana a primera hora."
- **Respuestas rápidas** (hasta 50, según [Cliengo](https://guiawabusiness.cliengo.com/como-usar-whatsapp-business)): /precios, /hifu, /micro, /limpieza, /bono, /regalo, /llegar, /cuidados-hifu, /cuidados-micro, /resena.
- **Etiquetas:** Nueva, Valoración, Cita confirmada, Bono activo (con las sesiones que quedan), Pago pendiente y Reseña pedida.
- **Listas de difusión.** Tienen un máximo de 256 contactos y solo reciben el mensaje quienes tienen guardado el número del centro ([Cliengo](https://guiawabusiness.cliengo.com/business-app)). Usarlas solo con clientas que han aceptado recibir ofertas, con una forma fácil de darse de baja, y como mucho dos envíos al mes.

### Instagram, TikTok y difusión local

Se graba todo con el móvil, en vertical y con luz de ventana o un aro de luz. Cada pieza termina con la misma llamada a la acción: "Escribe HIFU (o CEJAS, o REGALO) por WhatsApp", con un enlace wa.me que ya lleva el mensaje escrito.

| Pieza | Formato | Qué se ve | Para qué |
| --- | --- | --- | --- |
| "Nos hemos mudado a Bellvitge" | Reel de 30 s con Nataly a cámara | La fachada, el recorrido desde el metro L1 y la cabina | Recuperar a las clientas de Les Corts |
| Limpieza poro a poro en 8 pasos | Reel en cámara rápida con voz en off | Cada paso, sin mostrar la cara de la clienta | Justificar los 60 € y captar clientas nuevas |
| ¿Duele el HIFU? | Reel de pregunta y respuesta | El aparato, la sensación y la duración | Resolver la duda principal antes de reservar |
| Diseño de cejas antes de micropigmentar | Reel o carrusel | El dibujo y la medición de las cejas | Mostrar técnica: es la pieza que más vende micropigmentación |
| Resultado curado de micropigmentación | Carrusel de antes y después (con consentimiento) | El día 0 y el día 30 | Dar pruebas al ticket alto |
| Tarjeta regalo | Reel corto y story fija | La tarjeta física envuelta | Ventas de Navidad y Reyes |
| Bonos 5+1 | Carrusel | La cuenta del ahorro | Caja anticipada |

- **Ritmo:** 3 reels a la semana, que se suben también a TikTok, y stories diarias.
- **Historias destacadas:** Precios, Bonos, Regalo, Cómo llegar y Opiniones.
- **Enlace de la bio:** una sola página que funcione, con Reservar, WhatsApp, Tarjeta regalo y Cómo llegar.
- **Difusión de barrio sin coste:**
  - Tarjetas con QR en comercios vecinos que no compiten (peluquerías, gimnasios, farmacias), con descuento cruzado.
  - Publicaciones en los grupos de Facebook y WhatsApp vecinales de Bellvitge.
  - Un acuerdo con una peluquería cercana para recomendarse mutuamente.

## 5. Hoja de ruta: semanas 1 a 4

Las cuatro semanas coinciden con Navidad y Reyes, así que la semana 1 se centra en la caja inmediata (tarjeta regalo y bonos) y en arreglar lo que hoy pierde clientas: el enlace roto de Instagram, la ficha de Google y WhatsApp. La web completa llega en la semana 2, y las semanas 3 y 4 se dedican a reseñas, contenido y a decidir si hace falta un bot.

Cada tarea indica quién la hace (Nataly en el centro o Daniel en lo digital), cuánto tiempo lleva y cuánto cuesta. Dentro de cada semana, las tareas están ordenadas de más a menos impacto en la facturación.

| Semana | Tarea | Quién | Tiempo | Coste | Impacto | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · 9–15 dic | Tarjeta regalo de Navidad y Reyes: diseño, condiciones, post, stories y envío a clientas que lo han aceptado | Nataly + Daniel | 3 h | Unos 10 € de impresión | Muy alto | Pendiente |
| 1 · 9–15 dic | Lanzar los bonos 5+1 con las condiciones por escrito | Nataly | 1 h | 0 € | Muy alto | Pendiente |
| 1 · 9–15 dic | Cambiar el enlace roto de la bio de Instagram por una página que funcione | Daniel | 15 min | 0 € | Alto | Pendiente |
| 1 · 9–15 dic | WhatsApp Business: perfil, catálogo de 8 artículos, bienvenida, ausencia, respuestas rápidas y etiquetas | Daniel | 2 h | 0 € | Alto | Pendiente |
| 1 · 9–15 dic | Ficha de Google de Bellvitge: verificar, servicios, horario de festivos, fotos y QR de reseñas | Nataly + Daniel | 3 h | 0 € | Alto | Pendiente |
| 1 · 9–15 dic | Aviso de traslado a las clientas de Les Corts que lo han aceptado | Nataly | 1 h | 0 € | Alto | Pendiente |
| 1 · 9–15 dic | Decidir qué hacer con la ficha de Les Corts: contar sus reseñas en Google y la fecha del traspaso | Nataly | 30 min | 0 € | Medio | Pendiente |
| 1 · 9–15 dic | Reel "Nos hemos mudado a Bellvitge" | Nataly | 1 h | 0 € | Medio | Pendiente |
| 2 · 16–22 dic | Reservas: Cal.com o Fresha con un tipo de cita por tratamiento y su duración real, enlazado en todos los canales | Daniel | 3 h | 0 € | Alto | Pendiente |
| 2 · 16–22 dic | Web v1: nueva home, carta cerrada, bonos, regalo, dónde estamos, textos legales y fallos técnicos | Daniel | 10–12 h | 0 € | Alto | Pendiente |
| 2 · 16–22 dic | Confirmar la autorización sanitaria de micropigmentación del local de Bellvitge y qué cubre el seguro de responsabilidad civil | Nataly | Trámite | Tasa municipal si falta la autorización | Alto (riesgo) | Pendiente |
| 2 · 16–22 dic | Sesión de fotos reales del local, los aparatos y el equipo | Nataly + Daniel | 2 h | 0 € | Medio | Pendiente |
| 2 · 16–22 dic | Dominio propio en Cloudflare Pages con HTTPS | Daniel | 1 h | Unos 10–15 € al año | Medio | Pendiente |
| 2 · 16–22 dic | 3 reels: limpieza en 8 pasos, ¿duele el HIFU? y tarjeta regalo | Nataly | 3 h | 0 € | Medio | Pendiente |
| 3 · 23–29 dic | Pedir reseña a todas las clientas (QR y WhatsApp tras la cita) | Nataly | 5 min al día | 0 € | Alto | Pendiente |
| 3 · 23–29 dic | Recordatorio de último día para la tarjeta regalo y para reservar antes de fin de año | Nataly | 30 min | 0 € | Alto | Pendiente |
| 3 · 23–29 dic | Páginas de HIFU y micropigmentación con protocolo, FAQ y Schema | Daniel | 4 h | 0 € | Medio | Pendiente |
| 3 · 23–29 dic | Acuerdo con 2 comercios vecinos: tarjetas con QR y descuento cruzado | Nataly | 2 h | Unos 15 € de tarjetas | Medio | Pendiente |
| 4 · 30 dic–5 ene | Última campaña de Reyes antes del 5 de enero | Nataly + Daniel | 1 h | 0 € | Alto | Pendiente |
| 4 · 30 dic–5 ene | Campaña de enero "Empieza el año con tu piel": HIFU, limpieza y valoración de micropigmentación | Nataly + Daniel | 2 h | 0 € | Alto | Pendiente |
| 4 · 30 dic–5 ene | Medir: reservas por canal, bonos y tarjetas vendidos, reseñas nuevas y mensajes fuera de horario. Decidir si hace falta el bot (opción B del bloque 1) | Daniel | 2 h | 0 € | Medio | Pendiente |
| 4 · 30 dic–5 ene | Páginas de limpieza facial y de bonos, y alta en Search Console | Daniel | 3 h | 0 € | Medio | Pendiente |

El coste total de las cuatro semanas es de unos 35–40 € (impresión y dominio) más unas 50 horas de trabajo entre los dos. El bot de WhatsApp de pago solo se plantea en la semana 4, y solo si los datos muestran que se pierden citas fuera de horario.
