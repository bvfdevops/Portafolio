(function () {
  "use strict";

  var motionOk =
    typeof window.matchMedia === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------
     1. Render de proyectos desde projects.js
     Se dibuja ANTES de observar los .reveal para que entren animados.
  ----------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pad2(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function renderProjects() {
    var list = document.getElementById("projects-list");
    if (!list || !Array.isArray(window.PORTFOLIO_PROJECTS)) return;

    list.innerHTML = window.PORTFOLIO_PROJECTS.map(function (p, i) {
      var tags = (p.tags || [])
        .map(function (t) {
          return "<li>" + escapeHtml(t) + "</li>";
        })
        .join("");

      var repo = p.repo
        ? '<a class="project__link--repo" href="' +
          escapeHtml(p.repo) +
          '" target="_blank" rel="noopener noreferrer">Código <span class="project__arrow" aria-hidden="true">↗</span></a>'
        : "";

      var action = p.url
        ? '<a class="project__link" href="' +
          escapeHtml(p.url) +
          '" target="_blank" rel="noopener noreferrer" aria-label="Abrir ' +
          escapeHtml(p.title) +
          '">Ver sitio <span class="project__arrow" aria-hidden="true">↗</span></a>'
        : '<span class="project__status">' +
          escapeHtml(p.status || "En preparación") +
          "</span>";

      return (
        '<article class="project reveal">' +
        '<div class="project__num">' + pad2(i + 1) + "</div>" +
        '<div class="project__body">' +
        '<h3 class="project__title">' + escapeHtml(p.title || "") + "</h3>" +
        '<p class="project__desc">' + escapeHtml(p.desc || "") + "</p>" +
        '<ul class="project__tags">' + tags + "</ul>" +
        repo +
        "</div>" +
        '<div class="project__action">' + action + "</div>" +
        "</article>"
      );
    }).join("");
  }

  renderProjects();

  /* ----------------------------------------------------------------
     2. Menú móvil (índice)
  ----------------------------------------------------------------- */
  var toggle = document.querySelector(".masthead__toggle");
  var navMenu = document.getElementById("nav-menu");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));

  function closeNav() {
    if (!navMenu || !toggle) return;
    navMenu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && navMenu) {
    toggle.addEventListener("click", function () {
      var open = !navMenu.classList.contains("is-open");
      navMenu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ----------------------------------------------------------------
     3. Scroll reveal (individuales y grupos escalonados)
  ----------------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  var revealGroups = document.querySelectorAll(".reveal-group");

  function showAll() {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    revealGroups.forEach(function (g) { g.classList.add("is-visible"); });
  }

  if (!motionOk || typeof IntersectionObserver === "undefined") {
    showAll();
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.14 }
    );

    revealEls.forEach(function (el) {
      if (el.closest(".reveal-group")) return;
      io.observe(el);
    });
    revealGroups.forEach(function (g) { io.observe(g); });
  }

  /* ----------------------------------------------------------------
     4. Entrada de portada al cargar
  ----------------------------------------------------------------- */
  window.requestAnimationFrame(function () {
    document.body.classList.add("is-ready");
  });

  /* ----------------------------------------------------------------
     5. Hover magnético en las filas de proyecto (sutil)
  ----------------------------------------------------------------- */
  if (motionOk && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".project").forEach(function (row) {
      var num = row.querySelector(".project__num");
      row.addEventListener("mousemove", function (e) {
        var rect = row.getBoundingClientRect();
        var rel = (e.clientX - rect.left) / rect.width - 0.5;
        if (num) num.style.transform = "translateX(" + rel * 10 + "px)";
      });
      row.addEventListener("mouseleave", function () {
        if (num) num.style.transform = "";
      });
    });
  }

  /* ----------------------------------------------------------------
     6. Nav activa según sección visible
  ----------------------------------------------------------------- */
  var sectionIds = ["inicio", "sobre-mi", "proyectos", "habilidades", "contacto"];
  var sections = sectionIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var header = document.querySelector(".masthead");

  function updateActiveNav() {
    if (!sections.length) return;
    var scrollPos = window.scrollY + (header ? header.offsetHeight + 24 : 80);
    var current = sections[0].id;
    for (var i = sections.length - 1; i >= 0; i--) {
      if (sections[i].offsetTop <= scrollPos) {
        current = sections[i].id;
        break;
      }
    }
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
    });
  }

  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateActiveNav();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  updateActiveNav();
})();
