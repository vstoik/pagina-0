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

  /* ---------- Cómo te van a encontrar: automático + controles manuales ---------- */
  var story = document.getElementById("story");
  var steps = story ? story.querySelectorAll(".step") : [];
  var screens = story ? story.querySelectorAll(".scr") : [];
  var dots = document.querySelectorAll("#dots button");
  var prevStory = document.getElementById("story-prev");
  var nextStory = document.getElementById("story-next");
  var current = 0, timer = null, storyVisible = false;

  function show(i) {
    if (!steps.length) return;
    i = (i + steps.length) % steps.length;
    [steps, screens, dots].forEach(function (list) {
      if (list[current]) {
        list[current].classList.remove("on");
        if (list === dots) list[current].removeAttribute("aria-current");
      }
      if (list[i]) {
        list[i].classList.add("on");
        if (list === dots) list[i].setAttribute("aria-current", "step");
      }
    });
    current = i;
  }
  function stopAuto() { clearInterval(timer); timer = null; }
  function startAuto() {
    stopAuto();
    if (rm || !storyVisible || !steps.length) return;
    timer = setInterval(function () { show(current + 1); }, 5500);
  }
  if (story && steps.length) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        storyVisible = en[0].isIntersecting;
        storyVisible ? startAuto() : stopAuto();
      }, { threshold: 0.35 }).observe(story);
    } else { storyVisible = true; startAuto(); }
    dots.forEach(function (d, i) {
      d.addEventListener("click", function () { show(i); startAuto(); });
    });
    if (prevStory) prevStory.addEventListener("click", function () { show(current - 1); startAuto(); });
    if (nextStory) nextStory.addEventListener("click", function () { show(current + 1); startAuto(); });
    story.addEventListener("mouseenter", stopAuto);
    story.addEventListener("mouseleave", startAuto);
    story.addEventListener("focusin", stopAuto);
    story.addEventListener("focusout", startAuto);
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

  /* ---------- Búho: aparece una vez y permanece hasta cerrar con X ---------- */
  var oc = config.owl || {};
  var poses = oc.poses || {};
  var stops = oc.stops || [];
  var owl = document.getElementById("owl");
  var owlImg = document.getElementById("owl-img");
  var owlText = document.getElementById("owl-text");
  var owlX = document.getElementById("owl-x");
  var muted = false, typeT = null, mouthT = null, active = null;

  function poseSrc(name) { return poses[name] || poses.idle || (owlImg && owlImg.getAttribute("src")); }

  function stopTalking() {
    clearInterval(typeT); clearInterval(mouthT);
    typeT = null; mouthT = null;
    if (owl) owl.classList.remove("talk");
  }

  function hide() {
    stopTalking();
    if (owl) owl.classList.remove("in", "talk");
    if (owlImg && poses.idle) owlImg.src = poses.idle;
    active = null;
  }

  function say(text, pose, side) {
    if (!owl || muted) return;
    stopTalking();
    owl.classList.remove("left", "right");
    owl.classList.add(side === "right" ? "right" : "left", "in");
    owlImg.src = poseSrc(pose);
    var n = 0;
    if (rm) {
      owlText.textContent = text;
    } else {
      owlText.textContent = "";
      owl.classList.add("talk");
      var talkSrc = poses.hablar, baseSrc = poseSrc(pose), open = false;
      if (talkSrc) {
        mouthT = setInterval(function () { open = !open; owlImg.src = open ? talkSrc : baseSrc; }, 150);
      }
      typeT = setInterval(function () {
        n++;
        owlText.textContent = text.slice(0, n);
        if (n >= text.length) {
          stopTalking();
          owlImg.src = baseSrc;
        }
      }, 28);
    }
  }

  if (owl) {
    if (owlX) owlX.addEventListener("click", function () { muted = true; hide(); });
    if (owlImg) owlImg.addEventListener("click", function () {
      var tips = oc.tips || [];
      if (tips.length) say(tips[Math.floor(Math.random() * tips.length)], "feliz", owl.classList.contains("right") ? "right" : "left");
    });
    if (stops.length && "IntersectionObserver" in window) {
      var spoken = {};
      stops.forEach(function (stop, idx) {
        var el = document.querySelector(stop.target);
        if (!el) return;
        new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) {
            if (spoken[idx] || muted) return;
            spoken[idx] = true;
            active = idx;
            setTimeout(function () {
              if (active === idx && !muted) say(stop.text, stop.pose, stop.side);
            }, idx === 0 ? 1200 : 500);
          }
        }, { threshold: 0.4 }).observe(el);
      });
    }
  }
})();
