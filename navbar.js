(() => {
  function initializeNavbar() {
    const navPill = document.getElementById("navPill");
    const navLinks = navPill ? Array.from(navPill.querySelectorAll(".nav__link")) : [];
    const activeLink = navPill
      ? navPill.querySelector(".nav__link.active, .nav__link[aria-current='page']")
      : null;
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");
    const nav = document.querySelector(".site-nav");

    function setActiveItem(link) {
      navLinks.forEach((item) => item.classList.toggle("is-active", item === link));
    }

    function setMenuOpen(open) {
      if (!toggle || !menu) return;
      menu.classList.toggle("open", open);
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    }

    if (navPill) {
      setActiveItem(activeLink);

      navLinks.forEach((link) => {
        link.addEventListener("mouseenter", () => {
          if (window.innerWidth >= 900) setActiveItem(link);
        });
      });

      navPill.addEventListener("mouseleave", () => {
        if (window.innerWidth >= 900) setActiveItem(activeLink);
      });
    }

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        setMenuOpen(!menu.classList.contains("open"));
      });

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenuOpen(false);
      });

      document.addEventListener("click", (event) => {
        if (!nav || !nav.contains(event.target)) setMenuOpen(false);
      });
    }

    function handleResize() {
      if (window.innerWidth >= 900) {
        setMenuOpen(false);
        setActiveItem(activeLink);
      }
    }

    window.addEventListener("resize", handleResize);

    if (nav) {
      const updateShadow = () => {
        nav.classList.toggle("scrolled", window.scrollY > 4);
      };
      window.addEventListener("scroll", updateShadow, { passive: true });
      updateShadow();
    }

    window.UKMNavbar = { close: () => setMenuOpen(false) };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeNavbar, { once: true });
  } else {
    initializeNavbar();
  }
})();