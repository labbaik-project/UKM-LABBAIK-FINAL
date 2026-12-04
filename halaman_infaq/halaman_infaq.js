document.addEventListener("DOMContentLoaded", function () {
  // ---- Animasi Hover Navbar (pindah state .is-active saat hover) ----
  var navPill = document.getElementById("navPill");
  var navList = navPill ? navPill.querySelector(".nav__list") : null;
  var navLinks = navPill ? navPill.querySelectorAll(".nav__link") : [];
  var activeLink = navPill ? navPill.querySelector(".nav__link.active") : null;

  function setActiveItem(link) {
    navLinks.forEach(function (a) { a.classList.remove("is-active"); });
    if (link) link.classList.add("is-active");
  }

  navLinks.forEach(function (link) {
    link.addEventListener("mouseenter", function () {
      if (window.innerWidth >= 900) setActiveItem(link);
    });
  });

  if (navList) {
    navList.addEventListener("mouseleave", function () {
      if (window.innerWidth >= 900 && activeLink) setActiveItem(activeLink);
    });
  }

  // ---- Navbar mobile: buka/tutup menu ----
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("navMenu");
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.querySelector("i").className = open ? "bi bi-x-lg" : "bi bi-list";
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { menu.classList.remove("open"); });
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 900) {
      menu.classList.remove("open");
      if (activeLink) setActiveItem(activeLink);
    }
  });

  // ---- Bayangan navbar saat scroll ----
  var nav = document.querySelector(".site-nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 4); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Salin nomor rekening ----
  var btn = document.getElementById("copyBtn");
  var number = document.getElementById("accNumber");
  btn.addEventListener("click", function () {
    var text = number.dataset.copy || number.textContent.trim();
    var done = function () {
      btn.classList.add("copied");
      btn.innerHTML = '<i class="bi bi-check2"></i> Tersalin';
      setTimeout(function () {
        btn.classList.remove("copied");
        btn.innerHTML = '<i class="bi bi-copy"></i> Salin';
      }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      document.execCommand("copy"); document.body.removeChild(t); done();
    }
  });
});