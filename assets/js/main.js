/* REM AUTO — interactions (V2) · marqueur REMAUTO-V2-JS */
(function () {
  "use strict";

  // --- Header sticky : ombre au scroll
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // --- Menu mobile (hamburger)
  var burger = document.querySelector(".burger");
  var menu = document.querySelector(".mobile-menu");
  var overlay = document.querySelector(".menu-overlay");

  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("open");
    if (overlay) overlay.classList.remove("open");
    if (burger) burger.classList.remove("open");
    document.body.classList.remove("menu-open");
  }
  function toggleMenu() {
    if (!menu) return;
    var willOpen = !menu.classList.contains("open");
    menu.classList.toggle("open", willOpen);
    if (overlay) overlay.classList.toggle("open", willOpen);
    if (burger) burger.classList.toggle("open", willOpen);
    document.body.classList.toggle("menu-open", willOpen);
  }
  if (burger) burger.addEventListener("click", toggleMenu);
  if (overlay) overlay.addEventListener("click", closeMenu);
  if (menu) {
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  // --- Reveal au scroll
  var io;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("in");
    });
  }

  // --- Formulaire de contact (démo)
  var form = document.querySelector("form[data-demo]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = form.querySelector(".form-ok");
      if (ok) ok.style.display = "block";
      form.querySelectorAll("input,select,textarea").forEach(function (f) {
        if (f.type !== "submit") f.value = "";
      });
      if (ok) ok.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // --- Année footer
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
