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
      text: "¡Cada proyecto es distinto! En la página vas a encontrar las modalidades de pago único y mantenimiento mensual. Los precios se consultan según lo que necesites."
    },
    plans: {
      pose: "feliz",
      text: "Con pago único tenés diseño a medida, adaptación al celular, publicación, WhatsApp, mapa y una ronda de ajustes. Con mantenimiento se suma hosting, dominio, actualizaciones de contenido y soporte por WhatsApp."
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

  function answerFaq(key) {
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
    });
  }

})();
