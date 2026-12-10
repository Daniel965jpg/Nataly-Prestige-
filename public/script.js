/* Nataly Prestige · JS vanilla, sin dependencias.
   1) Rellena datos desde config.js  2) Menú móvil  3) Cabecera al hacer scroll
   4) Entrada escalonada y líneas doradas con IntersectionObserver  5) Barra de progreso */
(function () {
  "use strict";

  var C = window.NP_CONFIG || {};
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var get = function (path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  };

  /* ---------- 1. Datos desde config.js ----------
     <body data-utm-source="instagram"> (p. ej. /links) cambia el origen de los enlaces de Cal.com
     (utm_source=instagram&utm_medium=bio) y añade data-wa-suffix al final de los mensajes de WhatsApp. */
  var body = document.body;
  var utmSource = body.getAttribute("data-utm-source") || "";
  var waSuffix = body.getAttribute("data-wa-suffix") || "";
  var wa = C.whatsapp || {};
  var waUrl = function (key) {
    var msgs = wa.mensajes || {};
    var text = (msgs[key] || msgs.general || "") + waSuffix;
    return "https://wa.me/" + wa.numero + "?text=" + encodeURIComponent(text);
  };

  if (wa.numero) {
    $$("[data-wa]").forEach(function (a) { a.href = waUrl(a.getAttribute("data-wa")); });
  }

  /* Reservas: Cal.com con UTM limpios si reservas.calcom está relleno; si no, WhatsApp.
     tipos[clave] admite URL completa o solo el slug del evento (se une a calcom). */
  var r = C.reservas || {};
  var isHttps = function (u) { return /^https:\/\/[^\s]+$/i.test(String(u || "").trim()); };
  var calBase = isHttps(r.calcom) ? String(r.calcom).trim().replace(/\/+$/, "") : "";
  var bookUrl = function (key) {
    var tipo = String((r.tipos && r.tipos[key]) || "").trim();
    var raw = isHttps(tipo) ? tipo : (calBase && tipo ? calBase + "/" + tipo.replace(/^\/+/, "") : calBase);
    if (!raw) return "";
    try {
      var u = new URL(raw);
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

  $$("[data-book]").forEach(function (a) {
    var key = a.getAttribute("data-book");
    var url = bookUrl(key);
    if (url) {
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
      d.textContent = r[0];
      li.appendChild(d);
      if (r[1]) {
        var h = document.createElement("span");
        h.textContent = r[1];
        li.appendChild(h);
      }
      ul.appendChild(li);
    });
  });

  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- 2. Menú móvil ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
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
      if (e.target.closest("a")) setMenu(false);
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
     Con scroll-driven animations (CSS) no hace falta JS. Si el navegador no las soporta,
     un listener pasivo actualiza solo transform; la altura se mide únicamente al redimensionar. */
  var progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  var cssDriven = window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()");
  if (!cssDriven) {
    var scrollable = 1;
    var measure = function () {
      scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    var update = function () {
      progress.style.transform = "scaleX(" + Math.min(1, window.scrollY / scrollable) + ")";
    };
    measure();
    update();
    window.addEventListener("resize", function () { measure(); update(); }, { passive: true });
    window.addEventListener("load", function () { measure(); update(); });
    window.addEventListener("scroll", update, { passive: true });
  }
})();
