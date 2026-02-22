document.addEventListener("DOMContentLoaded", () => {

  // ===== Scroll Reveal (safe) =====
  const revealEls = document.querySelectorAll(".reveal");

  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      revealEls.forEach((el) => observer.observe(el));
    } else {
      // fallback: show all if observer not supported
      revealEls.forEach((el) => el.classList.add("show"));
    }
  }

  // ===== Active Navbar Link (safe) =====
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar a");

  // ===== Mobile Menu Toggle (safe) =====
  const menuIcon = document.getElementById("menu-icon");
  const navbar = document.querySelector(".navbar");

  const closeMenu = () => {
    if (!navbar || !menuIcon) return;
    navbar.classList.remove("active");
    menuIcon.classList.add("bx-menu");
    menuIcon.classList.remove("bx-x");
  };

  if (menuIcon && navbar) {
    menuIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      navbar.classList.toggle("active");

      // force correct icon state
      if (navbar.classList.contains("active")) {
        menuIcon.classList.remove("bx-menu");
        menuIcon.classList.add("bx-x");
      } else {
        menuIcon.classList.add("bx-menu");
        menuIcon.classList.remove("bx-x");
      }
    });

    // close menu when clicking a link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    // close menu on scroll
    window.addEventListener("scroll", () => closeMenu(), { passive: true });

    // close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navbar.contains(e.target) && e.target !== menuIcon) {
        closeMenu();
      }
    });
  }

  function setActiveLink() {
    const scrollY = window.scrollY;

    // if user is at very bottom, activate last section link
    const atBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 2);
    if (atBottom && sections.length) {
      navLinks.forEach((a) => a.classList.remove("active"));
      const lastId = sections[sections.length - 1].getAttribute("id");
      const lastActive = document.querySelector('.navbar a[href="#' + lastId + '"]');
      if (lastActive) lastActive.classList.add("active");
      return;
    }

    sections.forEach((sec) => {
      const offset = sec.offsetTop - 160;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollY >= offset && scrollY <= offset + height) {
        navLinks.forEach((a) => a.classList.remove("active"));
        const active = document.querySelector('.navbar a[href="#' + id + '"]');
        if (active) active.classList.add("active");
      }
    });
  }

  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", setActiveLink, { passive: true });
    setActiveLink();
  }

});