(function () {
  "use strict";

  var config = window.SANTI_CONFIG || {};
  var phone = String(config.whatsapp || "").replace(/\D/g, "");
  var links = document.querySelectorAll("[data-whatsapp]");

  links.forEach(function (link) {
    var message = link.getAttribute("data-message") || "Hola Santi, quiero consultar por una página web";
    link.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener";
  });

  var projectsContainer = document.getElementById("works-list");
  if (projectsContainer && Array.isArray(config.projects)) {
    projectsContainer.innerHTML = config.projects.map(function (project) {
      var card = document.createElement("a");
      card.className = "work";
      card.href = project.url;
      card.target = "_blank";
      card.rel = "noopener";
      card.innerHTML =
        "<em></em><h3></h3><p></p>";
      card.querySelector("em").textContent = project.category || "";
      card.querySelector("h3").textContent = project.title || "";
      card.querySelector("p").textContent =
        (project.description || "") + (project.status ? " · " + project.status : "");
      return card.outerHTML;
    }).join("");
  }

  /* Animaciones y efectos de desplazamiento de la página original. */
  var rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bar = document.getElementById("bar");
  var browser = document.getElementById("browser");
  var tick = document.getElementById("tick");
  var spans = document.querySelectorAll("[data-s]");
  var works = document.querySelectorAll(".work");
  var story = document.getElementById("story");
  var steps = story ? story.querySelectorAll(".step") : [];
  var screens = story ? story.querySelectorAll(".scr") : [];
  var dots = document.querySelectorAll("#dots i");
  var qr = document.getElementById("qr");
  var current = 0;

  /* QR decorativo, no funcional. */
  if (qr) {
    for (var i = 0; i < 121; i++) {
      var x = i % 11;
      var y = (i / 11) | 0;
      var cell = document.createElement("i");
      var finder = (x < 3 && y < 3) || (x >= 8 && y < 3) || (x < 3 && y >= 8);
      var on = finder ? !(x % 8 === 1 && y % 8 === 1) : ((x * 7 + y * 13 + x * y) % 3 !== 0);
      if (!on) cell.className = "w";
      qr.appendChild(cell);
    }
  }

  function clamp(value) {
    return Math.max(0, Math.min(1, value));
  }

  function update() {
    var viewportHeight = window.innerHeight;
    var scrollTop = window.scrollY;
    var documentHeight = document.documentElement.scrollHeight - viewportHeight;

    if (bar) bar.style.transform = "scaleX(" + (documentHeight > 0 ? scrollTop / documentHeight : 0) + ")";

    if (story && steps.length) {
      var rect = story.getBoundingClientRect();
      var progress = clamp(-rect.top / (rect.height - viewportHeight));
      var index = Math.min(4, Math.floor(progress * 5));
      if (index !== current) {
        steps[current].classList.remove("on");
        if (screens[current]) screens[current].classList.remove("on");
        if (dots[current]) dots[current].classList.remove("on");
        current = index;
        steps[current].classList.add("on");
        if (screens[current]) screens[current].classList.add("on");
        if (dots[current]) dots[current].classList.add("on");
      }
    }

    if (rm) return;

    var heroProgress = clamp(scrollTop / (viewportHeight * 0.7));
    if (browser) browser.style.setProperty("--p", heroProgress);
    spans.forEach(function (span) {
      span.style.transform = "translateX(" + (scrollTop * parseFloat(span.dataset.s) * 0.35) + "px)";
    });
    if (tick) tick.style.transform = "translateX(" + (-scrollTop * 0.45) + "px)";
    works.forEach(function (work) {
      var rect = work.getBoundingClientRect();
      work.style.setProperty("--r", clamp((viewportHeight * 0.92 - rect.top) / (rect.height * 0.9)));
    });
  }

  if (rm && browser) browser.style.setProperty("--p", 1);
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () {
        update();
        ticking = false;
      });
    }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
