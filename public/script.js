/* Nataly Prestige · JS vanilla, sin dependencias.
   0) Idiomas ES · EN · RU  1) Rellena datos desde config.js  2) Menú móvil  3) Cabecera al hacer scroll
   4) Entrada escalonada y líneas doradas con IntersectionObserver  5) Barra de progreso */
(function () {
  "use strict";

  var C = window.NP_CONFIG || {};
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- 0. Idiomas (ES base en el HTML · EN y RU en /i18n/*.json) ----------
     · El español vive en el HTML: sin JS, buscadores y primera carga lo ven siempre.
     · data-i18n="clave" traduce el contenido; los iconos <svg> del principio y del final se
       conservan, y las etiquetas en línea de la traducción (<a>, <em>, <span>, <small>…) recuperan
       los atributos del original por orden (href, data-cfg…), así los diccionarios no llevan URLs.
     · data-i18n-aria / -alt / -label / -title / -content traducen aria-label, alt, data-label,
       title y content (meta description).
     · data-i18n-foreign: solo visible en EN y RU (aviso de texto legal vinculante en español).
     · "cfg:<texto de config.js>" traduce valores de config.js; "wa:<clave>" los mensajes de WhatsApp;
       "js:<clave>" los textos que crea este archivo.
     · Prioridad: ?lang=en|ru|es en la URL (se guarda) > localStorage > español. No se usa el idioma
       del navegador a propósito: Googlebot renderiza en inglés y debe indexar el español. */
  var LANGS = ["es", "en", "ru"];
  var STORE = "np-lang";
  var root = document.documentElement;
  var dict = null;            // null = español del HTML
  var lang = "es";
  var dictCache = {};
  var langHooks = [];         // se vuelven a ejecutar tras cada cambio de idioma
  var t = function (key, fallback) {
    return dict && typeof dict[key] === "string" ? dict[key] : fallback;
  };
  var fmt = function (str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; });
  };
  var cfgText = function (v) {
    return typeof v === "string" && dict && typeof dict["cfg:" + v] === "string" ? dict["cfg:" + v] : v;
  };
  var get = function (path) {
    return cfgText(path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C));
  };

  var storeGet = function () { try { return localStorage.getItem(STORE); } catch (e) { return null; } };
  var storeSet = function (v) { try { localStorage.setItem(STORE, v); } catch (e) { /* modo privado */ } };

  function initialLang() {
    var q = (location.search.match(/[?&]lang=([a-z]{2})\b/i) || [])[1];
    q = q && q.toLowerCase();
    if (LANGS.indexOf(q) > -1) { storeSet(q); return q; }
    var s = storeGet();
    return LANGS.indexOf(s) > -1 ? s : "es";
  }

  function loadDict(l) {
    if (l === "es") return Promise.resolve(null);
    if (!dictCache[l]) {
      var early = window.NP_I18N && window.NP_I18N.lang === l ? window.NP_I18N.dict : null;
      dictCache[l] = (early || fetch("/i18n/" + l + ".json").then(function (res) {
        if (!res.ok) throw new Error("i18n " + res.status);
        return res.json();
      })).catch(function (err) { delete dictCache[l]; throw err; });
    }
    return dictCache[l];
  }

  var originals = new WeakMap();
  var I18N_ATTRS = { aria: "aria-label", alt: "alt", label: "data-label", title: "title", content: "content" };
  var remember = function (node) {
    var o = originals.get(node);
    if (!o) { o = { attrs: {} }; originals.set(node, o); }
    return o;
  };

  // Pinta la traducción conservando los iconos de los extremos y los atributos de las etiquetas en línea.
  function render(node, base, value) {
    var ref = document.createElement("template");
    ref.innerHTML = base;
    var kids = Array.prototype.slice.call(ref.content.childNodes);
    var edge = function (n) { return (n.nodeType === 1 && n.localName === "svg") || (n.nodeType === 3 && !n.nodeValue.trim()); };
    var lead = [], trail = [], i = 0, j = kids.length - 1;
    while (i < kids.length && edge(kids[i])) lead.push(kids[i++]);
    while (j >= i && edge(kids[j])) trail.unshift(kids[j--]);
    var hasIcon = function (list) { return list.some(function (n) { return n.nodeType === 1; }); };
    if (!hasIcon(lead)) lead = [];
    if (!hasIcon(trail)) trail = [];
    var tpl = document.createElement("template");
    tpl.innerHTML = value;
    var pool = {}, used = {};
    $$("*", ref.content).forEach(function (n) {
      if (n.closest("svg")) return;
      (pool[n.localName] = pool[n.localName] || []).push(n);
    });
    $$("*", tpl.content).forEach(function (n) {
      var k = n.localName, idx = used[k] = (used[k] || 0);
      used[k]++;
      var src = pool[k] && pool[k][idx];
      if (!src) return;
      for (var a = 0; a < src.attributes.length; a++) n.setAttribute(src.attributes[a].name, src.attributes[a].value);
    });
    node.textContent = "";
    lead.forEach(function (n) { node.appendChild(n); });
    node.appendChild(tpl.content);
    trail.forEach(function (n) { node.appendChild(n); });
  }

  function translatePage() {
    $$("[data-i18n]").forEach(function (node) {
      var o = remember(node);
      if (o.html === undefined) o.html = node.innerHTML;
      var v = t(node.getAttribute("data-i18n"));
      if (typeof v === "string") render(node, o.html, v);
      else if (node.innerHTML !== o.html) node.innerHTML = o.html;
    });
    Object.keys(I18N_ATTRS).forEach(function (k) {
      var attr = I18N_ATTRS[k];
      $$("[data-i18n-" + k + "]").forEach(function (node) {
        var o = remember(node);
        if (!(attr in o.attrs)) o.attrs[attr] = node.getAttribute(attr);
        node.setAttribute(attr, t(node.getAttribute("data-i18n-" + k), o.attrs[attr]));
      });
    });
    $$("[data-i18n-foreign]").forEach(function (node) { node.hidden = !dict; });
    root.lang = lang;
  }

  function markSwitch() {
    $$(".lang-switch [data-lang]").forEach(function (a) {
      if (a.getAttribute("data-lang") === lang) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  function setLang(next) {
    if (LANGS.indexOf(next) < 0) return;
    storeSet(next);
    // La URL refleja el idioma para poder copiarla y compartirla (sin parámetro = español).
    try {
      var u = new URL(location.href);
      if (next === "es") u.searchParams.delete("lang"); else u.searchParams.set("lang", next);
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    } catch (e) { /* URL no disponible */ }
    if (next === lang) { markSwitch(); return; }
    loadDict(next).then(function (d) {
      dict = d;
      lang = next;
      translatePage();
      fillConfig();
      langHooks.forEach(function (fn) { fn(); });
      markSwitch();
    }, function () { markSwitch(); });
  }

  /* ---------- 1. Datos desde config.js ----------
     <body data-utm-source="instagram"> (p. ej. /links) cambia el origen de los enlaces de Cal.com
     (utm_source=instagram&utm_medium=bio). <body data-origen="instagram"> elige el final de los
     mensajes de WhatsApp en whatsapp.origen (por defecto "web"), para saber de dónde llega cada chat. */
  var body = document.body;
  var utmSource = body.getAttribute("data-utm-source") || "";
  var wa = C.whatsapp || {};
  var origenes = wa.origen || {};
  var waSuffix = origenes[body.getAttribute("data-origen") || "web"] || "";
  var waUrl = function (key) {
    var msgs = wa.mensajes || {};
    var k = msgs[key] ? key : "general";
    var text = t("wa:" + k, msgs[k] || "") + waSuffix;
    return "https://wa.me/" + wa.numero + "?text=" + encodeURIComponent(text);
  };

  function fillConfig() {
  if (wa.numero) {
    $$("[data-wa]").forEach(function (a) { a.href = waUrl(a.getAttribute("data-wa")); });
  }

  /* Reservas: Cal.com con UTM limpios si reservas.calcom está relleno; si no, WhatsApp.
     tipos[clave] admite URL completa o solo el slug del evento (se une a calcom).
     Si el slug está en reservas.eventos, se le añade el sufijo del idioma (faciales → faciales-ru).
     Un tipo también puede ser un objeto { es, en, ru } con el slug exacto de cada idioma.
     fillConfig() se vuelve a ejecutar al cambiar de idioma, así que los href se actualizan. */
  var r = C.reservas || {};
  var isHttps = function (u) { return /^https:\/\/[^\s]+$/i.test(String(u || "").trim()); };
  var calBase = isHttps(r.calcom) ? String(r.calcom).trim().replace(/\/+$/, "") : "";
  var eventos = r.eventos || [];
  var calSuffix = String((r.idiomas || {})[lang] || "");
  var bookUrl = function (key) {
    var tipo = (r.tipos && r.tipos[key]) || "";
    var porIdioma = typeof tipo === "object";
    tipo = String((porIdioma ? tipo[lang] || tipo.es : tipo) || "").trim();
    var raw = isHttps(tipo) ? tipo : (calBase && tipo ? calBase + "/" + tipo.replace(/^\/+/, "") : calBase);
    if (!raw) return "";
    try {
      var u = new URL(raw);
      var slug = u.pathname.replace(/\/+$/, "").split("/").pop();
      if (!porIdioma && calSuffix && eventos.indexOf(slug) !== -1) {
        u.pathname = u.pathname.replace(/\/+$/, "") + calSuffix;
      }
      var utm = {};
      Object.keys(r.utm || {}).forEach(function (k) { utm[k] = r.utm[k]; });
      if (utmSource) {
        utm.utm_source = utmSource;
        utm.utm_medium = body.getAttribute("data-utm-medium") || "bio";
      }
      Object.keys(utm).forEach(function (k) {
        if (utm[k] && !u.searchParams.has(k)) u.searchParams.set(k, utm[k]);
      });
      return u.toString();
    } catch (err) {
      return "";
    }
  };

  /* En EN/RU, los botones que irían al perfil general (solo en español) llevan a la carta:
     en la portada, #carta con scroll suave (CSS); en el resto, /?lang=xx#carta. Se abren en la
     misma pestaña; al volver a ES recuperan el perfil y su target original. */
  var carta = document.getElementById("carta");
  var isProfile = function (url) { return url.split(/[?#]/)[0].replace(/\/+$/, "") === calBase; };
  $$("[data-book]").forEach(function (a) {
    var key = a.getAttribute("data-book");
    var url = bookUrl(key);
    if (!a.hasAttribute("data-book-target")) a.setAttribute("data-book-target", a.getAttribute("target") || "");
    var target = a.getAttribute("data-book-target");
    if (target) a.setAttribute("target", target); else a.removeAttribute("target");
    if (url && lang !== "es" && isProfile(url)) {
      a.href = carta ? "#carta" : "/?lang=" + lang + "#carta";
      a.removeAttribute("target");
      a.setAttribute("data-book-via", "carta");
    } else if (url) {
      a.href = url;
      a.setAttribute("data-book-via", "calcom");
    } else if (wa.numero) {
      a.href = waUrl(key);
      a.setAttribute("data-book-via", "whatsapp");
    }
  });

  if (C.telefono) {
    $$("[data-tel]").forEach(function (a) { a.href = "tel:" + C.telefono.e164; });
  }

  /* data-cfg: con valor se escribe el texto y se muestra su [data-cfg-wrap] (que puede venir con
     hidden en el HTML); vacío oculta el wrap. Los wraps se procesan de dentro afuera. */
  $$("[data-cfg]").reverse().forEach(function (el) {
    var v = get(el.getAttribute("data-cfg"));
    if (v === undefined || v === null) return;
    var wrap = el.closest("[data-cfg-wrap]");
    if (v === "") {
      if (wrap) wrap.hidden = true;
      return;
    }
    el.textContent = String(v);
    if (wrap && wrap.hasAttribute("data-cfg-show")) wrap.hidden = false;
  });

  $$("[data-cfg-href]").forEach(function (a) {
    var v = get(a.getAttribute("data-cfg-href"));
    if (v) a.href = (a.getAttribute("data-cfg-prefix") || "") + v;
  });

  $$("[data-show]").forEach(function (el) {
    if (get(el.getAttribute("data-show")) === false) el.hidden = true;
  });

  $$("[data-horario]").forEach(function (ul) {
    var local = get("locales." + ul.getAttribute("data-horario"));
    if (!local) return;
    var rows = local.horario || [];
    ul.textContent = "";
    if (!rows.length) rows = [["Con cita previa", ""]];
    rows.forEach(function (r) {
      var li = document.createElement("li");
      var d = document.createElement("span");
      d.textContent = cfgText(r[0]);
      li.appendChild(d);
      if (r[1]) {
        var h = document.createElement("span");
        h.textContent = cfgText(r[1]);
        li.appendChild(h);
      }
      ul.appendChild(li);
    });
  });

  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  /* Arranque: el resto del archivo corre dentro de boot(), después de traducir si hace falta. */
  function boot() {
  fillConfig();

  /* Fotos reales dentro de los marcos (.media-photo): si el archivo aún no existe,
     se quita la imagen y queda el marco con el monograma, sin icono roto. */
  $$("img.media-photo").forEach(function (img) {
    var drop = function () { img.remove(); };
    if (img.complete && img.naturalWidth === 0) drop();
    else img.addEventListener("error", drop);
  });

  /* Carrusel de reseñas: se construye con resenas.lista (textos literales de Google).
     Lista vacía = el carrusel queda oculto. Pase automático solo en escritorio (ver más abajo).
     · Deslizar con el dedo o el trackpad (scroll-snap nativo).
     · Anterior / Siguiente avanzan una tarjeta y se desactivan en los extremos.
     · Un punto por posición alcanzable (6 en móvil, 5 con 2 tarjetas, 4 con 3 tarjetas).
     · Flechas, Inicio y Fin con el foco en la pista. */
  var track = document.querySelector("[data-reviews]");
  var reviews = (C.resenas && C.resenas.lista) || [];
  var SPRITE = "./assets/icons/sprite.svg";
  var svgIcon = function (id) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS(ns, "use");
    use.setAttribute("href", SPRITE + "#" + id);
    svg.appendChild(use);
    return svg;
  };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  if (track && reviews.length) {
    var valid = reviews.filter(function (r) {
      return r && r.texto && !/^\s*\[PEGAR/i.test(r.texto);          // nunca publicar placeholders
    });
    valid.forEach(function (r, i) {
      var li = el("li", "review");
      li.setAttribute("role", "group");
      li.setAttribute("data-n", String(i + 1));

      var stars = el("p", "review__stars");
      stars.setAttribute("role", "img");
      for (var s = 0; s < 5; s++) stars.appendChild(svgIcon("i-star-fill"));

      var q = el("blockquote", "review__text", "«" + String(r.texto).trim() + "»");

      var who = el("p", "review__who");
      var nombre = String(r.nombre || "").trim();
      var initial = el("span", "review__initial", nombre.charAt(0).toUpperCase());
      initial.setAttribute("aria-hidden", "true");
      var meta = el("span");
      meta.appendChild(el("span", "review__name", nombre));
      var src = el("span", "review__src");
      src.setAttribute("data-extra", [r.tratamiento, r.mes].filter(Boolean).join(" · "));
      meta.appendChild(src);
      who.appendChild(initial);
      who.appendChild(meta);

      li.appendChild(stars);
      li.appendChild(q);
      li.appendChild(who);
      track.appendChild(li);
    });

    // Textos del lector de pantalla y "Publicada en Google" (las reseñas se citan siempre en el idioma original).
    var labelReviews = function () {
      var n = valid.length;
      $$(".review", track).forEach(function (li) {
        li.setAttribute("aria-roledescription", t("js:review", "reseña"));
        if (!li.hasAttribute("aria-hidden")) li.setAttribute("aria-label", fmt(t("js:review-of", "{i} de {n}"), { i: li.getAttribute("data-n"), n: n }));
        li.querySelector(".review__stars").setAttribute("aria-label", t("js:stars", "5 de 5 estrellas"));
        var s = li.querySelector(".review__src");
        s.textContent = [t("js:published", "Publicada en Google"), s.getAttribute("data-extra")].filter(Boolean).join(" · ");
      });
      var box = track.closest("[data-carousel]");
      if (box) box.setAttribute("aria-roledescription", t("js:carousel", "carrusel"));
    };
    labelReviews();
    langHooks.push(labelReviews);

    var carousel = track.closest("[data-carousel]");
    if (carousel && track.children.length) {
      carousel.hidden = false;
      initCarousel(carousel, track);
    }
  }

  function reduceMotion() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

  function initCarousel(carousel, track) {
    var slides = Array.prototype.slice.call(track.children);
    var dotsBox = carousel.querySelector("[data-dots]");
    var prev = carousel.querySelector('[data-dir="-1"]');
    var next = carousel.querySelector('[data-dir="1"]');
    var positions = 1;   // posiciones alcanzables con el ancho actual
    var current = -1;
    var dots = [];

    var maxScroll = function () { return Math.max(0, track.scrollWidth - track.clientWidth); };
    var step = function () {
      return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    };
    var offsetOf = function (i) {
      return Math.min(maxScroll(), slides[Math.max(0, i)].offsetLeft - slides[0].offsetLeft);
    };

    function buildDots(force) {
      var perView = Math.max(1, Math.round(track.clientWidth / step()));
      var n = maxScroll() <= 1 ? 1 : Math.max(1, slides.length - perView + 1);
      if (n === positions && dots.length && force !== true) return;
      positions = n;
      dotsBox.textContent = "";
      dots = [];
      for (var i = 0; i < n; i++) {
        var b = el("button");
        b.type = "button";
        b.setAttribute("aria-label", n === slides.length
          ? fmt(t("js:dot-one", "Ver reseña {i} de {n}"), { i: i + 1, n: slides.length })
          : fmt(t("js:dot-from", "Ver reseñas desde la {i}"), { i: i + 1 }));
        b.addEventListener("click", goTo.bind(null, i));
        dotsBox.appendChild(b);
        dots.push(b);
      }
      dotsBox.hidden = n < 2;
      current = -1;
      sync();
    }

    function indexFromScroll() {
      var x = track.scrollLeft;
      if (x >= maxScroll() - 2) return positions - 1;   // al final siempre se marca el último punto
      return Math.min(positions - 1, Math.max(0, Math.round(x / step())));
    }

    function sync() {
      var i = indexFromScroll();
      if (i === current) return;
      current = i;
      dots.forEach(function (d, k) {
        if (k === i) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      slides.forEach(function (s, k) { s.classList.toggle("is-current", k === i); });
      if (prev) prev.disabled = i <= 0;
      if (next) next.disabled = i >= positions - 1;
    }

    function goTo(i) {
      i = Math.max(0, Math.min(positions - 1, i));
      track.scrollTo({ left: i === positions - 1 ? maxScroll() : offsetOf(i), behavior: reduceMotion() ? "auto" : "smooth" });
    }

    if (prev) prev.addEventListener("click", function () { goTo(current - 1); });
    if (next) next.addEventListener("click", function () { goTo(current + 1); });

    track.addEventListener("keydown", function (e) {
      var map = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: positions - 1 };
      if (!(e.key in map)) return;
      e.preventDefault();
      goTo(map[e.key]);
    });

    track.addEventListener("scroll", sync, { passive: true });
    if ("onscrollend" in window) track.addEventListener("scrollend", sync);
    window.addEventListener("resize", function () { buildDots(); measureMarquee(); }, { passive: true });
    buildDots();

    /* Escritorio: desplazamiento continuo y lento (animación CSS sobre transform, sin rAF).
       Se duplican las tarjetas como clones inertes y ocultos al lector de pantalla; cada tarjeta se
       desplaza el ancho de una vuelta (--marquee-shift) y vuelve a empezar sin salto.
       Pausa: hover y foco (CSS) y botón visible con aria-pressed. Móvil: carrusel táctil intacto. */
    var toggleBtn = carousel.querySelector("[data-marquee-toggle]");
    var toggleLabel = toggleBtn && toggleBtn.querySelector("[data-marquee-label]");
    var mq = window.matchMedia("(min-width: 1000px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    var clones = [];

    function measureMarquee() {
      if (!clones.length) return;
      var shift = slides.length * step();
      // Empieza una tarjeta a la izquierda: así el margen izquierdo de la pantalla nunca queda vacío.
      carousel.style.setProperty("--marquee-start", (-step()) + "px");
      carousel.style.setProperty("--marquee-shift", (-shift) + "px");
      carousel.style.setProperty("--marquee-dur", (slides.length * 9) + "s");
    }

    function setPaused(paused) {
      if (!toggleBtn) return;
      carousel.classList.toggle("is-paused", paused);
      toggleBtn.setAttribute("aria-pressed", String(paused));
      toggleLabel.textContent = paused ? t("js:resume", "Reanudar reseñas") : t("pausar-resenas", "Pausar reseñas");
    }
    langHooks.push(function () {
      buildDots(true);
      if (toggleBtn && !toggleBtn.hidden) setPaused(toggleBtn.getAttribute("aria-pressed") === "true");
    });

    function applyMarquee() {
      var on = mq.matches && slides.length > 3 && !!toggleBtn;
      if (on && !clones.length) {
        slides.forEach(function (s) {
          var c = s.cloneNode(true);
          c.setAttribute("aria-hidden", "true");
          c.setAttribute("inert", "");
          c.classList.remove("is-current");
          track.appendChild(c);
          clones.push(c);
        });
        track.scrollLeft = 0;
        carousel.classList.add("is-marquee");
        toggleBtn.hidden = false;
        setPaused(false);
        measureMarquee();
      } else if (!on && clones.length) {
        clones.forEach(function (c) { c.remove(); });
        clones = [];
        carousel.classList.remove("is-marquee", "is-paused");
        if (toggleBtn) toggleBtn.hidden = true;
        positions = 0;
        buildDots();
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        setPaused(toggleBtn.getAttribute("aria-pressed") !== "true");
      });
    }
    if (mq.addEventListener) mq.addEventListener("change", applyMarquee);
    applyMarquee();
  }

  /* Reseñas junto al precio en las páginas de tratamiento: <aside data-proof="hifu"> muestra las 3 primeras
     reseñas de resenas.lista con pagina: "hifu" (literales, en su idioma original). Sin ninguna, sigue oculto. */
  $$("[data-proof]").forEach(function (box) {
    var key = box.getAttribute("data-proof");
    var list = box.querySelector(".proof__list");
    var mine = reviews.filter(function (r) {
      return r && r.pagina === key && r.texto && !/^\s*\[PEGAR/i.test(r.texto);
    }).slice(0, 3);
    if (!list || !mine.length) return;
    mine.forEach(function (r) {
      var li = el("li", "proof__item");
      var q = el("blockquote", "", "«" + String(r.texto).trim() + "»");
      q.setAttribute("lang", "es");
      var who = el("p", "proof__who", String(r.nombre || "").trim());
      who.appendChild(document.createTextNode(" "));
      who.appendChild(el("span", "", "· Google"));
      li.appendChild(q);
      li.appendChild(who);
      list.appendChild(li);
    });
    box.hidden = false;
  });

  /* Carta por pestañas (patrón ARIA tabs). Sin JS se ven todas las categorías con su título.
     Flechas izquierda/derecha, Inicio y Fin mueven entre pestañas; #carta-xxx en la URL abre esa pestaña. */
  $$("[data-tabs]").forEach(function (box) {
    var list = box.querySelector("[data-tablist]");
    var tabs = $$("[data-tab]", box);
    if (!list || !tabs.length) return;
    list.setAttribute("role", "tablist");
    list.hidden = false;
    // Flecha tenue "hay más pestañas" en móvil (decorativa; se oculta al llegar al final de la fila).
    var bar = document.createElement("div");
    bar.className = "menu-tabs__bar";
    list.parentNode.insertBefore(bar, list);
    bar.appendChild(list);
    var more = document.createElement("span");
    more.className = "menu-tabs__more";
    more.setAttribute("aria-hidden", "true");
    bar.appendChild(more);
    var updateMore = function () {
      list.toggleAttribute("data-more", list.scrollWidth - list.clientWidth - list.scrollLeft > 8);
    };
    list.addEventListener("scroll", updateMore, { passive: true });
    window.addEventListener("resize", updateMore, { passive: true });
    var panels = tabs.map(function (t) {
      var panel = document.getElementById(t.getAttribute("data-tab"));
      t.id = "tab-" + panel.id;
      t.setAttribute("role", "tab");
      t.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", t.id);
      panel.tabIndex = 0;
      return panel;
    });
    function select(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
      // En móvil la fila de pestañas se desplaza: deja visible la pestaña elegida (sin mover la página).
      if (list.scrollWidth > list.clientWidth) {
        list.scrollTo({ left: Math.max(0, tabs[i].offsetLeft - list.offsetLeft - 24), behavior: reduceMotion() ? "auto" : "smooth" });
      }
    }
    // Si la fila está fija (se había bajado leyendo un panel largo), al cambiar de pestaña se vuelve
    // al inicio de la carta para que el panel nuevo empiece arriba y no haya saltos de altura.
    var keepTop = function () {
      var header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0;
      var top = box.getBoundingClientRect().top;
      if (top < header) window.scrollTo({ top: window.scrollY + top - header, behavior: "auto" });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { keepTop(); select(i, false); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length;
        var map = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        select(map[e.key], true);
      });
    });
    var fromHash = panels.map(function (p) { return "#" + p.id; }).indexOf(location.hash);
    box.classList.add("is-ready");
    select(fromHash > -1 ? fromHash : 0, false);
    updateMore();
    langHooks.push(updateMore);
  });

  /* ---------- 2. Menú móvil ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? t("js:menu-close", "Cerrar menú") : t("abrir-menu", "Abrir menú"));
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("no-scroll", open);
    if (open) {
      var first = menu.querySelector("a");
      if (first) first.focus();
    }
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      // El selector de idioma deja el menú abierto: se ve el cambio sin perder el sitio.
      if (e.target.closest("a") && !e.target.closest(".lang-switch")) setMenu(false);
    });
    langHooks.push(function () {
      if (toggle.getAttribute("aria-expanded") === "true") setMenu(true);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- 3. Cabecera sólida al bajar (sin escuchar scroll) ---------- */
  var sentinel = document.querySelector(".scroll-sentinel");
  if (header && sentinel && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      header.classList.toggle("is-scrolled", !entries[0].isIntersecting);
    }).observe(sentinel);
  }

  /* ---------- 4. Entrada escalonada y líneas doradas (solo transform/opacity) ----------
     .reveal entra con fundido; dentro de [data-stagger] cada hijo recibe --i para el retardo.
     .draw y los ::after de .section__head se dibujan con scaleX al entrar en pantalla. */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $$("[data-stagger]").forEach(function (group) {
    $$(".reveal", group).forEach(function (el, index) {
      el.style.setProperty("--i", String(index));
    });
  });

  var animated = $$(".reveal, .draw");
  if (!("IntersectionObserver" in window) || reduce) {
    animated.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    animated.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 5. Barra de progreso de scroll (2 px) ----------
     Solo transform: scaleX (GPU). Un listener pasivo pide como mucho un cálculo por fotograma con
     requestAnimationFrame; el recorrido se mide en ese momento (la altura cambia al abrir pestañas o
     desplegables y la barra de direcciones móvil cambia innerHeight). El valor se limita a 0–1: el
     rebote elástico de iOS da scrollY negativo o mayor que el máximo, y sin límite la barra se volteaba. */
  var progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  var progressTicking = false;
  var lastRatio = -1;
  var paintProgress = function () {
    progressTicking = false;
    var root = document.documentElement;
    var maxScroll = root.scrollHeight - window.innerHeight;
    var ratio = maxScroll > 0 ? (window.scrollY || root.scrollTop) / maxScroll : 0;
    ratio = Math.min(1, Math.max(0, ratio));
    if (Math.abs(ratio - lastRatio) < 0.0005) return;          // sin escrituras inútiles
    lastRatio = ratio;
    progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  };
  var requestProgress = function () {
    if (progressTicking) return;
    progressTicking = true;
    window.requestAnimationFrame(paintProgress);
  };
  requestProgress();
  window.addEventListener("scroll", requestProgress, { passive: true });
  window.addEventListener("resize", requestProgress, { passive: true });
  window.addEventListener("load", requestProgress);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", requestProgress, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(requestProgress).observe(document.body);

  /* Tarjeta regalo: radios desde tarjetaRegalo.opciones, importe libre (mínimo de config), campo
     «Para» en vivo sobre la maqueta y enlace a WhatsApp con la opción, el importe y el nombre.
     El botón «Ver reverso / Ver anverso» gira la maqueta (rotateY en CSS); al cambiar de opción o de
     nombre vuelve al anverso para ver el cambio. En reposo la tarjeta es plana (nítida): solo durante el
     giro lleva .is-turning (3D). Los destellos dan dos pulsos al entrar en pantalla (.is-lit, una vez). */
  var giftForm = document.querySelector("[data-gift-form]");
  if (giftForm) initGift(giftForm);

  function initGift(form) {
    var tr = C.tarjetaRegalo || {};
    var opciones = (tr.opciones || []).filter(function (o) { return o && o.concepto && (o.libre || o.importe > 0); });
    var box = form.querySelector("[data-gift-options]");
    var amountWrap = form.querySelector("[data-gift-amount]");
    var amount = amountWrap.querySelector("input");
    var help = form.querySelector("[data-gift-help]");
    var toInput = form.querySelector("[data-gift-to]");
    var waBtn = form.querySelector("[data-gift-wa]");
    var stage = document.querySelector("[data-gift-stage]");
    var card = stage && stage.querySelector("[data-gift-card]");
    var turn = stage && stage.querySelector("[data-gift-turn]");
    var out = {
      concept: stage && stage.querySelector("[data-gift-concept]"),
      detail: stage && stage.querySelector("[data-gift-detail]"),
      name: stage && stage.querySelector("[data-gift-name]"),
      price: stage && stage.querySelector("[data-gift-price]")
    };
    var eur = function (n) { return fmt(t("js:eur", "{n} €"), { n: n }); };
    var minOf = function (o) { return Math.max(30, Number(o.minimo) || 30); };

    // Radios reales construidos desde config.js (sustituyen al respaldo del HTML).
    if (opciones.length) {
      box.textContent = "";
      opciones.forEach(function (o, i) {
        var label = el("label", "gift__choice");
        var input = el("input");
        input.type = "radio";
        input.name = "gift-opcion";
        input.value = String(i);
        if (i === 0) input.checked = true;
        label.appendChild(input);
        label.appendChild(el("span", "gift__choice-name"));
        label.appendChild(el("span", "gift__choice-price"));
        box.appendChild(label);
      });
    } else {
      opciones = $$("input", box).map(function () { return null; });   // sin config: solo el respaldo estático
    }
    var radios = $$("input[type=radio]", box);

    var current = function () {
      var i = 0;
      radios.some(function (r, k) { if (r.checked) { i = k; return true; } return false; });
      return { index: i, opcion: opciones[i] };
    };

    function labelOptions() {
      radios.forEach(function (r, i) {
        var o = opciones[i];
        if (!o) return;
        var label = r.parentNode;
        label.querySelector(".gift__choice-name").textContent = cfgText(o.concepto);
        label.querySelector(".gift__choice-price").textContent = o.libre ? "≥ " + eur(minOf(o)) : eur(o.importe);
      });
      toInput.placeholder = t("js:gift-to-ph", "Nombre de quien la recibe");
    }

    // Estado actual: importe válido o mensaje de error (solo se muestra cuando ya han escrito algo).
    function state() {
      var c = current();
      var o = c.opcion;
      if (!o) return null;
      var min = minOf(o);
      var value = o.libre ? Math.round(Number(amount.value)) : Number(o.importe);
      var valid = !o.libre || (amount.value !== "" && value >= min);
      return { o: o, min: min, value: value, valid: valid, name: toInput.value.trim().replace(/\s+/g, " ") };
    }

    function waHref(s) {
      var msgs = (C.whatsapp || {}).mensajes || {};
      var text = fmt(t("wa:regaloElegida", msgs.regaloElegida || "Hola Nataly, quiero una tarjeta regalo: {opcion} ({importe}).{para} ¿Cómo la pago?"), {
        opcion: cfgText(s.o.concepto) + (s.o.detalle && !s.o.libre ? " · " + cfgText(s.o.detalle) : ""),
        importe: eur(s.value),
        para: s.name ? fmt(t("wa:regaloPara", msgs.regaloPara || " Es para {nombre}."), { nombre: s.name }) : ""
      });
      return "https://wa.me/" + wa.numero + "?text=" + encodeURIComponent(text + waSuffix);
    }

    function update() {
      var s = state();
      radios.forEach(function (r) { r.parentNode.classList.toggle("is-checked", r.checked); });
      if (!s) return;
      amountWrap.hidden = !s.o.libre;
      amount.min = String(s.min);
      amount.placeholder = String(s.min);
      var showError = s.o.libre && !s.valid && amount.value !== "";
      help.textContent = fmt(t("js:gift-min", "Mínimo {min}."), { min: eur(s.min) });
      help.classList.toggle("is-error", showError);
      if (showError) amount.setAttribute("aria-invalid", "true"); else amount.removeAttribute("aria-invalid");

      if (out.concept) {
        var concept = s.o.libre ? t("js:gift-free-title", "Un regalo a tu medida") : cfgText(s.o.concepto);
        out.concept.textContent = concept;
        out.concept.classList.toggle("is-long", concept.length > 22);
        out.detail.textContent = s.o.detalle ? cfgText(s.o.detalle) : "";
        out.name.textContent = s.name;
        out.price.textContent = s.valid ? eur(s.value) : eur("—");
      }

      if (wa.numero) {
        if (s.valid) {
          waBtn.href = waHref(s);
          waBtn.removeAttribute("aria-disabled");
        } else {
          waBtn.href = waUrl("regalo");
          waBtn.setAttribute("aria-disabled", "true");
        }
      }
    }

    // Sin importe válido no se abre WhatsApp: se lleva el foco al campo y se explica el mínimo.
    waBtn.addEventListener("click", function (e) {
      var s = state();
      if (s && !s.valid) {
        e.preventDefault();
        help.classList.add("is-error");
        amount.setAttribute("aria-invalid", "true");
        amount.focus();
      }
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); if (!waBtn.hasAttribute("aria-disabled")) waBtn.click(); });

    form.addEventListener("change", function (e) {
      if (e.target.name === "gift-opcion") {
        update();
        showSide(false);
        if (current().opcion && current().opcion.libre && !amount.value) amount.focus();
      }
    });
    amount.addEventListener("input", update);
    toInput.addEventListener("input", function () { update(); showSide(false); });

    labelOptions();
    update();
    langHooks.push(function () { labelOptions(); update(); });

    /* ----- Giro de la tarjeta y atmósfera ----- */
    // Sin transición: fija el estado de partida (o vuelve a plano) y fuerza un reflow antes de seguir.
    function instant(fn) {
      card.classList.add("is-instant");
      fn();
      void card.offsetWidth;
      card.classList.remove("is-instant");
    }
    function settle() {
      if (card.classList.contains("is-turning")) instant(function () { card.classList.remove("is-turning"); });
    }
    var settleTimer;
    function showSide(back) {
      if (!card || !turn || card.classList.contains("is-back") === back) return;
      if (!card.classList.contains("is-turning")) instant(function () { card.classList.add("is-turning"); });
      card.classList.toggle("is-back", back);
      turn.classList.toggle("is-back", back);
      turn.querySelector("[data-gift-turn-front]").hidden = back;
      turn.querySelector("[data-gift-turn-back]").hidden = !back;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 1200);         // respaldo si no llega transitionend
    }
    if (card && turn) {
      turn.hidden = false;
      turn.addEventListener("click", function () { showSide(!card.classList.contains("is-back")); });
      card.addEventListener("transitionend", function (e) {
        if (e.target === card && e.propertyName === "transform") { clearTimeout(settleTimer); settle(); }
      });
    }

    if (stage && "IntersectionObserver" in window) {
      var lit = new IntersectionObserver(function (entries) {
        if (!entries.some(function (en) { return en.isIntersecting; })) return;
        lit.disconnect();
        stage.classList.add("is-lit");
      }, { threshold: 0.5 });
      lit.observe(stage);
    }
  }

  /* Selector ES · EN · RU: enlaces ?lang= (funcionan también al copiarlos), cambio en caliente con JS. */
  $$(".lang-switch [data-lang]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      setLang(a.getAttribute("data-lang"));
    });
  });
  markSwitch();
  }

  var startLang = initialLang();
  var ready = function () {
    boot();
    root.classList.remove("i18n-wait");
  };
  if (startLang === "es") {
    ready();
  } else {
    loadDict(startLang).then(function (d) {
      dict = d;
      lang = startLang;
      translatePage();
    }, function () { /* sin diccionario: se queda en español */ }).then(ready, ready);
  }
})();
