(function () {
  "use strict";

  function runFeather() {
    if (typeof feather === "undefined") return;
    try {
      feather.replace({
        width: 24,
        height: 24,
        "stroke-width": 1.75,
      });
    } catch (e) {
      /* ignore */
    }
  }

  function setYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function initReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("reveal-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  }

  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("mobile-menu");
    var openWrap = document.getElementById("nav-icon-open");
    var closeWrap = document.getElementById("nav-icon-close");

    function setMenuOpen(open) {
      if (!toggle || !menu) return;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", !!open);
      if (open) {
        menu.classList.remove("hidden");
        menu.removeAttribute("hidden");
        if (openWrap) openWrap.classList.add("hidden");
        if (closeWrap) closeWrap.classList.remove("hidden");
      } else {
        menu.classList.add("hidden");
        menu.setAttribute("hidden", "");
        if (openWrap) openWrap.classList.remove("hidden");
        if (closeWrap) closeWrap.classList.add("hidden");
      }
    }

    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!open);
      });
      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMenuOpen(false);
        });
      });
    }
  }

  function boot() {
    runFeather();
    initNav();
    setYear();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
