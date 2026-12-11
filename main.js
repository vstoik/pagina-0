(function () {
  "use strict";

  var config = window.SANTI_CONFIG || {};
  var phone = String(config.whatsapp || "").replace(/\D/g, "");
  var rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-whatsapp]").forEach(function (link) {
    var message = link.getAttribute("data-message") || "Hola Santi, quiero consultar por una página web";
    link.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener";
  });

  /* ---------- Historias (carrusel de círculos) ---------- */
  var track = document.getElementById("works-list");
  if (track && Array.isArray(config.projects)) {
    config.projects.forEach(function (p) {
      var a = document.createElement("a");
      a.className = "sti";
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.draggable = false;
      a.setAttribute("aria-label", (p.title || "") + ": abrir página");

      var ring = document.createElement("span");
      ring.className = "ring";
      var inner = document.createElement("span");
      inner.className = "in";
      inner.style.display = "block";
      var thumb = document.createElement("span");
      thumb.className = "thumb";
      thumb.style.display = "block";

      var letter = document.createElement("b");
      letter.textContent = (p.title || "?").charAt(0);
      thumb.appendChild(letter);

      if (p.image) {              /* opcional: "image" en config.js */
        var img = document.createElement("img");
        img.src = p.image;
        img.alt = "";
        img.loading = "lazy";
        thumb.appendChild(img);
      } else if (p.url) {         /* miniatura en vivo de la página, versión celular */
        var f = document.createElement("iframe");
        f.src = p.url;
        f.loading = "lazy";
        f.tabIndex = -1;
        f.title = "";
        f.setAttribute("sandbox", "allow-scripts");
        f.setAttribute("aria-hidden", "true");
        thumb.appendChild(f);
      }

      inner.appendChild(thumb);
      ring.appendChild(inner);

      var name = document.createElement("strong");
      name.textContent = p.title || "";
      var small = document.createElement("small");
      small.textContent = (p.category || "") + (p.status ? " · " + p.status : "");

      a.appendChild(ring);
      a.appendChild(name);
      a.appendChild(small);
      track.appendChild(a);
    });

    var step = function () { return Math.max(160, track.clientWidth * 0.7); };
    var prev = document.querySelector(".rb.prev");
    var next = document.querySelector(".rb.next");
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });

    /* arrastrar con el mouse */
    var down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; track.classList.add("drag"); }
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      track.classList.remove("drag");
    });
    track.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); moved = false; }
    }, true);
  }

  /* ---------- Efectos de scroll ---------- */
  var bar = document.getElementById("bar");
  var browser = document.getElementById("browser");
  var tick = document.getElementById("tick");
  var spans = document.querySelectorAll("[data-s]");

  function clamp(v) { return Math.max(0, Math.min(1, v)); }

  function update() {
    var vh = window.innerHeight;
    var st = window.scrollY;
    var dh = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.transform = "scaleX(" + (dh > 0 ? st / dh : 0) + ")";
    if (rm) return;
    if (browser) browser.style.setProperty("--p", clamp(st / (vh * 0.7)));
    spans.forEach(function (s) {
      s.style.transform = "translateX(" + (st * parseFloat(s.dataset.s) * 0.35) + "px)";
    });
    if (tick) tick.style.transform = "translateX(" + (-st * 0.45) + "px)";
  }

  if (rm && browser) browser.style.setProperty("--p", 1);
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();

  /* ---------- Cómo te van a encontrar: cambia solo con el tiempo ---------- */
  var story = document.getElementById("story");
  var steps = story ? story.querySelectorAll(".step") : [];
  var screens = story ? story.querySelectorAll(".scr") : [];
  var dots = document.querySelectorAll("#dots i");
  var current = 0, timer = null, storyVisible = false;
  var storyPrev = document.getElementById("story-prev");
  var storyNext = document.getElementById("story-next");

  function show(i) {
    if (!steps.length) return;
    i = (i + steps.length) % steps.length;
    if (i === current) return;
    [steps, screens, dots].forEach(function (list) {
      if (list[current]) list[current].classList.remove("on");
      if (list[i]) list[i].classList.add("on");
    });
    current = i;
  }
  function stopAuto() { clearInterval(timer); timer = null; }
  function startAuto() {
    stopAuto();
    if (rm || !storyVisible || !steps.length) return;
    timer = setInterval(function () { show((current + 1) % steps.length); }, 5500);
  }
  if (story && steps.length) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        storyVisible = en[0].isIntersecting;
        storyVisible ? startAuto() : stopAuto();
      }, { threshold: 0.35 }).observe(story);
    } else { storyVisible = true; startAuto(); }
    dots.forEach(function (d, i) {
      d.setAttribute("role", "button");
      d.setAttribute("tabindex", "0");
      d.setAttribute("aria-label", "Mostrar paso " + (i + 1));
      d.addEventListener("click", function () { show(i); startAuto(); });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i); startAuto(); }
      });
    });
    if (storyPrev) storyPrev.addEventListener("click", function () { show(current - 1); startAuto(); });
    if (storyNext) storyNext.addEventListener("click", function () { show(current + 1); startAuto(); });
    story.addEventListener("mouseenter", stopAuto);
    story.addEventListener("mouseleave", startAuto);
  }

  /* QR decorativo, no funcional. */
  var qr = document.getElementById("qr");
  if (qr) {
    for (var i = 0; i < 121; i++) {
      var x = i % 11, y = (i / 11) | 0;
      var cell = document.createElement("i");
      var finder = (x < 3 && y < 3) || (x >= 8 && y < 3) || (x < 3 && y >= 8);
      var on = finder ? !(x % 8 === 1 && y % 8 === 1) : ((x * 7 + y * 13 + x * y) % 3 !== 0);
      if (!on) cell.className = "w";
      qr.appendChild(cell);
    }
  }

  /* ---------- Búho interactivo: preguntas frecuentes + personalidad ---------- */
  var oc = config.owl || {};
  var poses = oc.poses || {};
  var stops = oc.stops || [];
  var owl = document.getElementById("owl");
  var owlImg = document.getElementById("owl-img");
  var owlText = document.getElementById("owl-text");
  var owlX = document.getElementById("owl-x");
  var owlTrigger = document.getElementById("owl-trigger");
  var owlFaq = document.getElementById("owl-faq");
  var owlAnswer = document.getElementById("owl-answer");
  var owlPick = document.getElementById("owl-pick");
  var owlPickList = document.getElementById("owl-pick-list");
  var owlPickRes = document.getElementById("owl-pick-res");
  var owlPickBack = document.getElementById("owl-pick-back");
  var owlCall = document.getElementById("owl-call");
  var muted = false, typeT = null, mouthT = null, active = null;
  var owlClicks = 0, faqOpened = false, lastJokes = [];

  function poseSrc(name) { return poses[name] || poses.idle || (owlImg && owlImg.getAttribute("src")); }
  function showOwl() {
    if (!owl || muted) return;
    owl.classList.add("in");
  }
  function say(text, pose, side) {
    if (!owl || muted) return;
    clearInterval(typeT); clearInterval(mouthT);
    owl.classList.remove("left", "right");
    owl.classList.add(side === "right" ? "right" : "left", "in");
    if (owlImg) owlImg.src = poseSrc(pose || "feliz");
    var n = 0;
    if (rm) {
      owlText.textContent = text;
    } else {
      owlText.textContent = "";
      owl.classList.add("talk");
      var talkSrc = poses.hablar, baseSrc = poseSrc(pose || "feliz"), open = false;
      if (talkSrc && owlImg) {
        mouthT = setInterval(function () { open = !open; owlImg.src = open ? talkSrc : baseSrc; }, 170);
      }
      typeT = setInterval(function () {
        n++;
        owlText.textContent = text.slice(0, n);
        if (n >= text.length) {
          clearInterval(typeT); clearInterval(mouthT);
          owl.classList.remove("talk");
          if (owlImg) owlImg.src = baseSrc;
        }
      }, 22);
    }
  }

var jokeGroups = [
  { pose: "feliz", lines: [
    "¡Ey, cosquillas! Eso se cobra, eh.",
    "Qué bueno que viniste. Ya estaba empezando a hablar solo.",
    "Admitilo, viniste por mí. La página es la excusa.",
    "No quiero presumir, pero soy el búho más fachero de esta pantalla. Competencia no hay.",
    "¿Seguimos explorando? Te acompaño, total no tengo adónde ir.",
    "Cada clic me hace un 3% más famoso. Seguí, seguí."
  ]},
  { pose: "guino", lines: [
    "Te estoy vigilando. Soy un búho, es literalmente mi trabajo.",
    "¿Otra vez vos? Qué sorpresa... (mentira, ya me lo esperaba).",
    "¿Buscás algo o solamente me molestás? Ambas opciones son válidas.",
    "Tengo ojos grandes, pero paciencia limitada.",
    "Estoy empezando a sospechar que te gusto. Tranqui, no se lo cuento a nadie.",
    "Dicen que los búhos somos sabios. Yo solo hago como que entiendo."
  ]},
  { pose: "pensar", lines: [
    "¿Estamos navegando la página o la página nos navega a nosotros?",
    "La vida es como una página web: nunca sabés qué hay más abajo. Spoiler: el footer.",
    "Estaba pensando en algo profundo, pero me tiró error 404.",
    "A veces, quedarse quieto también es avanzar. Yo lo hago todo el día.",
    "El verdadero tesoro son los amigos que hacemos en el camino. Y el botón de contacto.",
    "Soy un búho nocturno atrapado en un horario de página web. Pensalo."
  ]},
  { pose: "hablar", lines: [
    "¿Querés contratarme? Porque trabajo gratis y ya me estoy arrepintiendo.",
    "Mi trabajo es mirar la pantalla y verme bien. Cobro en exposición.",
    "¿Dónde está mi aguinaldo?",
    "Me prometieron una oficina con vista y terminé en una página web.",
    "¿Puedo pedir home office? Ah, cierto... ya vivo acá.",
    "Trabajo 24/7 y nunca me ofrecieron ni un mate."
  ]},
  { pose: "senalar", lines: [
    "Mi psicólogo dice que ponga límites. Listo, este es mi límite.",
    "Un clic más y me tomo vacaciones. Hablo en serio. Bueno, no.",
    "Te señalo para que sepas lo que se siente. Incómodo, ¿no?",
    "El contenido está por allá. Yo soy puro decorado y lo sé.",
    "Perdí la cuenta de cuántas veces me apretaste. Y eso que cuento hasta tres.",
    "Dale, apretame otra vez. Total, mi dignidad ya se fue de vacaciones.",
    "Hablé con mi abogado: dice que tengo derechos de búho."
  ]},
  { pose: "saludo", lines: [
    "Un clic más y te cuento un secreto. ...Mentira, no tengo secretos. Soy un búho.",
    "¡Hola! ¡Chau! ¡Hola! Ya no sé en qué quedamos.",
    "Te saludo porque me da fiaca pelearme.",
    "Saludo con el ala, pero por dentro estoy contando hasta diez.",
    "Nos vemos. Digo, ya nos estamos viendo. Qué confuso todo.",
    "Ganaste, sos más curioso que yo. Pero no te acostumbres."
  ]}
];

  function randomJoke() {
  var side = owl.classList.contains("right") ? "right" : "left";

  // Huevo de pascua: se dispara una sola vez, justo en el click 20
  if (owlClicks === 20) {
    say("Felicitaciones, desbloqueaste el logro: Persona con demasiado tiempo libre.", "feliz", side);
    return;
  }

  var groupIndex;
  // Va alternando personalidades; cuanto más insiste, más aparecen las gruñonas.
  if (owlClicks < 4) groupIndex = Math.random() < .65 ? 0 : 1;
  else if (owlClicks < 7) groupIndex = [1, 2, 3][Math.floor(Math.random() * 3)];
  else if (owlClicks < 11) groupIndex = [1, 3, 4, 5][Math.floor(Math.random() * 4)];
  else groupIndex = [3, 4, 5][Math.floor(Math.random() * 3)];

  var group = jokeGroups[groupIndex];
  var available = group.lines.filter(function (line) { return lastJokes.indexOf(line) === -1; });

  // Si se agotaron, al menos que no repita la última que dijo
  if (!available.length) {
    var last = lastJokes[lastJokes.length - 1];
    available = group.lines.filter(function (line) { return line !== last; });
  }
  if (!available.length) available = group.lines;

  var line = available[Math.floor(Math.random() * available.length)];
  lastJokes.push(line);
  if (lastJokes.length > 8) lastJokes.shift();
  say(line, group.pose, side);
}

  var faq = {
    services: {
      pose: "senalar",
      text: "En Vstoik hago páginas web para negocios, menús QR y catálogos digitales. La idea es que tus clientes encuentren lo que ofrecés y puedan consultarte fácilmente."
    },
    price: {
      pose: "pensar",
      text: "Cada opción tiene su precio en los mosaicos de la página: tocá uno y ves cuánto sale, pagando de una o con suscripción mensual."
    },
    plans: {
      pose: "feliz",
      text: "Podés pagar de una, hasta en 3 cuotas, o con una suscripción mensual. En las dos primero ves un demo y recién ahí pagás la primera cuota."
    },
    time: {
      pose: "pensar",
      text: "Depende del tipo de página y de la información que haya que preparar. Contame qué tenés en mente y Santi puede darte una estimación para tu proyecto."
    },
    location: {
      pose: "senalar",
      text: "Vstoik trabaja desde Alta Gracia, Córdoba. También podemos conversar y trabajar a distancia."
    },
    contact: {
      pose: "guino",
      text: "¡Facilísimo! Podés escribirle directamente a Santi por WhatsApp y contarle qué necesitás."
    }
  };

  function owlSide() { return owl && owl.classList.contains("right") ? "right" : "left"; }

  /* Santi ayuda a elegir una de las opciones */
  function startPick() {
    if (!owl) return;
    muted = false; faqOpened = true;
    if (owlCall) owlCall.hidden = true;
    if (owlFaq) owlFaq.hidden = true;
    if (owlPick) owlPick.hidden = false;
    if (owlPickRes) owlPickRes.hidden = true;
    if (owlPickList && !owlPickList.children.length) {
      (oc.pick || []).forEach(function (item) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = item.texto;
        b.addEventListener("click", function () { choosePick(item); });
        owlPickList.appendChild(b);
      });
    }
    say("¿Qué querés lograr con tu página? Elegí una y te digo cuál te conviene.", "pensar", owlSide());
  }

  function choosePick(item) {
    var o = optById(item.opcion);
    say(item.dice, "feliz", owlSide());
    if (!o || !owlPickRes) return;
    owlPickRes.hidden = false;
    owlPickRes.textContent = "";
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "Ver qué incluye " + o.titulo;
    b.addEventListener("click", function () { openWin(o.id, tileById(o.id)); });
    owlPickRes.appendChild(b);
    highlightTile(o.id);
  }

  if (owlPickBack) owlPickBack.addEventListener("click", function () {
    if (owlPick) owlPick.hidden = true;
    if (owlFaq) owlFaq.hidden = false;
    say("Dale, elegí una pregunta.", "feliz", owlSide());
  });

  /* Llamar a Santi cuando se lo cerró con la X */
  function callSanti() {
    if (!owl) return;
    muted = false; faqOpened = true;
    if (owlCall) owlCall.hidden = true;
    if (owlPick) owlPick.hidden = true;
    if (owlFaq) owlFaq.hidden = false;
    if (owlAnswer) owlAnswer.hidden = true;
    say("¡Acá estoy! Elegí una pregunta, o pedime que te ayude a elegir tu página.", "saludo", owlSide());
  }
  if (owlCall) owlCall.addEventListener("click", callSanti);

  function answerFaq(key) {
    if (key === "pick") { startPick(); return; }
    var item = faq[key];
    if (!item || !owlAnswer) return;
    owlAnswer.hidden = false;
    owlAnswer.textContent = item.text;
    if (key === "contact") {
      var link = document.createElement("a");
      link.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent("Hola Santi, quiero consultar por un proyecto para Vstoik.");
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Escribir por WhatsApp ↗";
      owlAnswer.appendChild(document.createElement("br"));
      owlAnswer.appendChild(link);
    }
    say("¡Buena pregunta! " + item.text, item.pose, owl.classList.contains("right") ? "right" : "left");
  }

  if (owl) {
    // Las apariciones por sección ahora cambian el mensaje, pero nunca hacen desaparecer al búho.
    if (stops.length && "IntersectionObserver" in window) {
      var spoken = {};
      stops.forEach(function (stop, idx) {
        var el = document.querySelector(stop.target);
        if (!el) return;
        new IntersectionObserver(function (en) {
          if (en[0].isIntersecting && !spoken[idx] && !muted && !faqOpened) {
            spoken[idx] = true;
            active = idx;
            setTimeout(function () {
              if (!muted && active === idx) say(stop.text, stop.pose, stop.side);
            }, idx === 0 ? 900 : 450);
          }
        }, { threshold: 0.4 }).observe(el);
      });
    }

    if (owlTrigger) owlTrigger.addEventListener("click", function () {
      if (muted) return;
      owlClicks++;
      showOwl();
      if (!faqOpened) {
        faqOpened = true;
        if (owlFaq) owlFaq.hidden = false;
        if (owlAnswer) owlAnswer.hidden = true;
        say("¡Acá tenés! Elegí una pregunta y te cuento. Y si me seguís tocando, también tengo comentarios...", "feliz", owl.classList.contains("right") ? "right" : "left");
      } else {
        randomJoke();
      }
    });

    if (owlFaq) owlFaq.addEventListener("click", function (e) {
      var button = e.target.closest("[data-faq]");
      if (!button) return;
      answerFaq(button.getAttribute("data-faq"));
    });

    if (owlX) owlX.addEventListener("click", function () {
      muted = true;
      clearInterval(typeT); clearInterval(mouthT);
      owl.classList.remove("in", "talk");
      if (owlCall) owlCall.hidden = false;
    });
  }

  /* ---------- Opciones: mosaico tipo Windows + ventana de detalle ---------- */
  var opts = Array.isArray(config.opciones) ? config.opciones : [];
  var pagos = config.pagos || {};
  var nCuotas = pagos.cuotas || 3;
  var fmt = new Intl.NumberFormat("es-AR", { style: "currency", currency: config.moneda || "ARS", maximumFractionDigits: 0 });
  var mosaicEl = document.getElementById("mosaic");
  var win = document.getElementById("win");
  var lastFocus = null;
  var st = { o: null, v: 0, mode: "deUna" };

  var ICONS = {
    menu: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M17 20h4M20 17v3"/>',
    presentacion: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    medida: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    tienda: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8a3 3 0 016 0"/>',
    nube: '<path d="M7 18a4 4 0 01-.6-7.95A5.5 5.5 0 0117 9a4.5 4.5 0 01.5 9H7z"/>'
  };
  var WIN_COLORS = {
    blue: ["var(--blue)", "#fff"], sun: ["var(--sun)", "var(--ink)"], ink: ["var(--ink)", "#fff"],
    mint: ["var(--mint)", "var(--ink)"], card: ["var(--ink)", "#fff"]
  };

  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function money(n) { return fmt.format(n); }
  function optById(id) { return opts.filter(function (o) { return o.id === id; })[0]; }
  function tileById(id) { return mosaicEl ? mosaicEl.querySelector('[data-id="' + id + '"]') : null; }
  function variantsOf(o) {
    if (o.variantes && o.variantes.length) return o.variantes;
    return [{ nombre: "", detalle: "", pagoUnico: o.pagoUnico, mensual: o.mensual }];
  }
  function minPrice(o, key) {
    var m = null;
    variantsOf(o).forEach(function (v) {
      var n = Number(v[key]);
      if (n > 0 && (m === null || n < m)) m = n;
    });
    return m;
  }
  function cuotaOf(total) { return Math.ceil(total / nCuotas / 100) * 100; }

  function highlightTile(id) {
    var t = tileById(id);
    if (!t) return;
    /* lo deja arriba de la pantalla, para que no lo tape el globo del búho */
    var top = t.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(0, top), behavior: rm ? "auto" : "smooth" });
    t.classList.remove("hl");
    void t.offsetWidth;
    t.classList.add("hl");
    setTimeout(function () { t.classList.remove("hl"); }, 3200);
  }

  function buildTile(o) {
    var t = mk("button", "tile t-" + (o.size || "s") + " c-" + (o.color || "card"));
    t.type = "button";
    t.setAttribute("data-id", o.id);
    t.setAttribute("aria-haspopup", "dialog");
    var ico = mk("span", "t-ico");
    ico.setAttribute("aria-hidden", "true");
    ico.innerHTML = '<svg viewBox="0 0 24 24">' + (ICONS[o.id] || ICONS.presentacion) + "</svg>";
    t.appendChild(ico);

    if (o.id === "menu") {            /* detalle vivo: un QR dibujado en el mosaico */
      var q = mk("span", "mini-qr");
      q.setAttribute("aria-hidden", "true");
      fillQR(q);
      t.appendChild(q);
    }

    var txt = mk("span", "t-txt");
    txt.appendChild(mk("strong", null, o.titulo));
    txt.appendChild(mk("span", "t-sum", o.resumen));
    var u = minPrice(o, "pagoUnico"), m = minPrice(o, "mensual");
    if (u) {
      txt.appendChild(mk("span", "t-price", "Desde " + money(u)));
      if (m) txt.appendChild(mk("span", "t-sub", "o " + money(m) + " por mes"));
    } else if (m) {
      txt.appendChild(mk("span", "t-price", "Desde " + money(m) + " por mes"));
    } else {
      txt.appendChild(mk("span", "t-price", "Consultá el precio"));
    }
    t.appendChild(txt);
    t.addEventListener("click", function () { openWin(o.id, t); });
    return t;
  }

  function buildSantiTile() {
    var t = mk("button", "tile t-w t-santi c-soft");
    t.type = "button";
    var txt = mk("span", "t-txt");
    txt.appendChild(mk("strong", null, "¿No sabés cuál elegir?"));
    txt.appendChild(mk("span", "t-sum", "Santi te ayuda a decidir."));
    txt.appendChild(mk("span", "t-call", "Llamar a Santi"));
    t.appendChild(txt);
    var img = document.createElement("img");
    img.src = poseSrc("senalar");
    img.alt = "";
    t.appendChild(img);
    t.addEventListener("click", startPick);
    return t;
  }

  function fillQR(box) {
    for (var i = 0; i < 121; i++) {
      var x = i % 11, y = (i / 11) | 0;
      var cell = document.createElement("i");
      var finder = (x < 3 && y < 3) || (x >= 8 && y < 3) || (x < 3 && y >= 8);
      var on = finder ? !(x % 8 === 1 && y % 8 === 1) : ((x * 7 + y * 13 + x * y) % 3 !== 0);
      if (!on) cell.className = "w";
      box.appendChild(cell);
    }
  }

  if (mosaicEl && opts.length) {
    opts.forEach(function (o) { mosaicEl.appendChild(buildTile(o)); });
    mosaicEl.appendChild(buildSantiTile());
    var tiles = [].slice.call(mosaicEl.querySelectorAll(".tile"));

    /* efecto Windows: al que se aprieta se le inclina hacia donde tocaste */
    tiles.forEach(function (t) {
      t.addEventListener("pointerdown", function (e) {
        var r = t.getBoundingClientRect();
        t.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg");
        t.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 10 + "deg");
        t.classList.add("press");
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
        t.addEventListener(ev, function () { t.classList.remove("press"); });
      });
    });

    /* entrada: los mosaicos salen desde el centro del conjunto */
    if (!rm && "IntersectionObserver" in window) {
      var g = mosaicEl.getBoundingClientRect();
      var cx = g.left + g.width / 2, cy = g.top + g.height / 2;
      tiles.forEach(function (t, i) {
        var r = t.getBoundingClientRect();
        t.style.setProperty("--dx", cx - (r.left + r.width / 2) + "px");
        t.style.setProperty("--dy", cy - (r.top + r.height / 2) + "px");
        t.style.setProperty("--delay", i * 80 + "ms");
        t.classList.add("pre");
      });
      requestAnimationFrame(function () { requestAnimationFrame(function () { mosaicEl.classList.add("armed"); }); });
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        mosaicEl.classList.add("armed");
        tiles.forEach(function (t) { t.classList.remove("pre"); });
      }, { threshold: 0.2 });
      io.observe(mosaicEl);
    } else {
      mosaicEl.classList.add("armed");
    }
  }

  /* ---------- ventana de detalle ---------- */
  function clearNode(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  function renderWin() {
    var o = st.o;
    var vs = variantsOf(o);
    var v = vs[st.v] || vs[0];
    var col = WIN_COLORS[o.color] || WIN_COLORS.blue;
    var box = document.getElementById("win-box");
    box.style.setProperty("--wc", col[0]);
    box.style.setProperty("--wf", col[1]);
    document.getElementById("win-title").textContent = o.titulo;
    document.getElementById("win-lead").textContent = o.descripcion || o.resumen || "";

    var list = document.getElementById("win-list");
    clearNode(list);
    (o.espera || []).forEach(function (t) { list.appendChild(mk("li", null, t)); });

    var vbox = document.getElementById("win-vars");
    var vlist = document.getElementById("win-var-list");
    clearNode(vlist);
    vbox.hidden = vs.length < 2;
    if (vs.length > 1) {
      vs.forEach(function (vv, i) {
        var b = mk("button", "win-var");
        b.type = "button";
        b.setAttribute("aria-pressed", i === st.v ? "true" : "false");
        b.appendChild(mk("b", null, vv.nombre));
        if (vv.detalle) b.appendChild(mk("span", null, vv.detalle));
        b.addEventListener("click", function () { st.v = i; renderWin(); });
        vlist.appendChild(b);
      });
    }

    var note = document.getElementById("win-note");
    note.hidden = !o.nota;
    note.textContent = o.nota || "";

    document.querySelectorAll("#pay-tabs button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-mode") === st.mode ? "true" : "false");
    });

    var priceEl = document.getElementById("pay-price");
    var subEl = document.getElementById("pay-sub");
    var payList = document.getElementById("pay-list");
    clearNode(priceEl); clearNode(subEl); clearNode(payList);
    var desde = o.desde ? "Desde " : "";
    var items, listEl;
    if (st.mode === "deUna") {
      var u = Number(v.pagoUnico);
      if (u > 0) {
        priceEl.textContent = desde + money(u);
        subEl.textContent = "O en hasta " + nCuotas + " cuotas de " + money(cuotaOf(u));
      } else {
        priceEl.textContent = "Consultá el precio";
        subEl.textContent = "Podés pagar en hasta " + nCuotas + " cuotas.";
      }
      items = pagos.deUna || []; listEl = mk("ol");
    } else {
      var m = Number(v.mensual);
      if (m > 0) {
        priceEl.textContent = desde + money(m);
        priceEl.appendChild(mk("small", null, " por mes"));
      } else {
        priceEl.textContent = "Consultá el precio";
      }
      items = pagos.suscripcion || []; listEl = mk("ul");
    }
    items.forEach(function (t) { listEl.appendChild(mk("li", null, t)); });
    payList.appendChild(listEl);

    var cta = document.getElementById("win-cta");
    var msg = "Hola Santi, me interesa " + o.titulo + (v.nombre ? " (" + v.nombre + ")" : "") +
      (st.mode === "deUna" ? ", pagando de una. ¿Me mostrás un demo?" : ", con la suscripción mensual. ¿Me mostrás un demo?");
    cta.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
  }

  function openWin(id, from) {
    var o = optById(id);
    if (!o || !win || !win.showModal) return;
    st = { o: o, v: 0, mode: "deUna" };
    renderWin();
    lastFocus = from || document.activeElement;
    document.documentElement.classList.add("win-open");
    win.showModal();
    win.scrollTop = 0;
    if (!rm && from && win.animate) {
      var a = from.getBoundingClientRect(), b = win.getBoundingClientRect();
      var dx = a.left + a.width / 2 - (b.left + b.width / 2);
      var dy = a.top + a.height / 2 - (b.top + b.height / 2);
      win.animate(
        [{ transform: "translate(" + dx + "px," + dy + "px) scale(.35)", opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 340, easing: "cubic-bezier(.2,.9,.25,1)" }
      );
    }
  }

  function closeWin() {
    if (!win || !win.open) return;
    if (rm || !win.animate) { win.close(); return; }
    var an = win.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.92)" }], { duration: 170, easing: "ease-in" });
    an.onfinish = function () { win.close(); };
  }

  if (win) {
    document.getElementById("win-x").addEventListener("click", closeWin);
    win.addEventListener("click", function (e) { if (e.target === win) closeWin(); });
    win.addEventListener("cancel", function (e) { e.preventDefault(); closeWin(); });
    win.addEventListener("close", function () {
      document.documentElement.classList.remove("win-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    });
    document.getElementById("pay-tabs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-mode]");
      if (!b) return;
      st.mode = b.getAttribute("data-mode");
      renderWin();
    });
  }

})();
