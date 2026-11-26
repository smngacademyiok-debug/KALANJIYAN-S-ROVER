
/* =========================================
   KALANJIYAN S ROVER AND OBSERVATORY
   WEBSITE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // PAGE LOADER
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader?.classList.add("hide");
    }, 500);
  });

  // Fallback if the load event has already occurred
  setTimeout(() => {
    loader?.classList.add("hide");
  }, 2500);


  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const menuIcon = menuToggle?.querySelector("i");

  function closeMenu() {
    navLinks?.classList.remove("open");
    document.body.classList.remove("menu-open");

    menuToggle?.setAttribute("aria-expanded", "false");

    if (menuIcon) {
      menuIcon.className = "fa-solid fa-bars";
    }
  }

  menuToggle?.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    if (menuIcon) {
      menuIcon.className = isOpen
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";
    }

  });

  // Close navigation after clicking a link
  navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close navigation when clicking outside
  document.addEventListener("click", event => {

    if (
      navLinks?.classList.contains("open") &&
      !navLinks.contains(event.target) &&
      !menuToggle?.contains(event.target)
    ) {
      closeMenu();
    }

  });

  // Close menu on Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });


  // NAVBAR SCROLL EFFECT
  const navbar = document.getElementById("navbar");

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();


  // SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // ACTIVE NAVIGATION BASED ON SCROLL
  const sections = document.querySelectorAll("main section[id]");
  const navigationLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const currentId = entry.target.id;

          navigationLinks.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${currentId}`
            );

          });

        }

      });

    }, {
      rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // BACK TO TOP BUTTON
  const backToTop = document.getElementById("backToTop");

  function updateBackToTop() {

    if (window.scrollY > 450) {
      backToTop?.classList.add("visible");
    } else {
      backToTop?.classList.remove("visible");
    }

  }

  window.addEventListener("scroll", updateBackToTop, {
    passive: true
  });

  updateBackToTop();

  backToTop?.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


  // CURRENT YEAR
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // SMOOTH ANCHOR NAVIGATION
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", event => {

      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  // DASHBOARD LINK VALIDATION
  // The ESP32 dashboard is local-only.
  const dashboardLinks = document.querySelectorAll(
    'a[href="http://192.168.4.1"]'
  );

  dashboardLinks.forEach(link => {

    link.addEventListener("click", () => {

      console.info(
        "ESP32 dashboard: Connect to the KALANJIYAN observatory Wi-Fi network first."
      );

    });

  });

});
