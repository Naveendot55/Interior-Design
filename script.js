(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");

  function closeNav() {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function openNav() {
    primaryNav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeNav() : openNav();
    });

    // Close the mobile drawer whenever a nav link is followed
    primaryNav.querySelectorAll("[data-nav-link]").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  var navLinks = document.querySelectorAll("[data-nav-link]");
  var sections = Array.prototype.map.call(navLinks, function (link) {
    return document.querySelector(link.getAttribute("href"));
  }).filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealTargets = document.querySelectorAll(
    ".service-card, .work-card, .process-list li, .about-grid > *, .contact-grid > *"
  );
  revealTargets.forEach(function (el) {
    el.setAttribute("data-reveal", "");
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Project lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxTitle = document.getElementById("lightboxTitle");
  var lightboxMeta = lightbox ? lightbox.querySelector(".lightbox-meta") : null;
  var lightboxDesc = lightbox ? lightbox.querySelector(".lightbox-desc") : null;
  var lastFocusedTrigger = null;

  function openLightbox(card) {
    lastFocusedTrigger = card;
    lightboxTitle.textContent = card.dataset.title || "";
    lightboxMeta.textContent = card.dataset.meta || "";
    lightboxDesc.textContent = card.dataset.desc || "";
    lightbox.hidden = false;
    lightbox.querySelector(".lightbox-close").focus();
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  if (lightbox) {
    document.querySelectorAll(".work-card").forEach(function (card) {
      card.addEventListener("click", function () {
        openLightbox(card);
      });
    });

    lightbox.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");

  function setFieldError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById(fieldId + "Error");
    var wrapper = field.closest(".field");

    if (message) {
      wrapper.classList.add("has-error");
      field.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      wrapper.classList.remove("has-error");
      field.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var hasError = false;

      if (!name) {
        setFieldError("name", "Enter your name.");
        hasError = true;
      } else {
        setFieldError("name", "");
      }

      if (!email) {
        setFieldError("email", "Enter your email.");
        hasError = true;
      } else if (!isValidEmail(email)) {
        setFieldError("email", "Enter a valid email address.");
        hasError = true;
      } else {
        setFieldError("email", "");
      }

      if (!message) {
        setFieldError("message", "Tell us a little about the project.");
        hasError = true;
      } else {
        setFieldError("message", "");
      }

      if (hasError) {
        formStatus.textContent = "Check the highlighted fields and try again.";
        formStatus.classList.remove("success");
        return;
      }

      // No backend is wired up in this template — replace this block
      // with a real fetch() call to your form endpoint or API.
      formStatus.textContent = "Message sent. We'll reply within two business days.";
      formStatus.classList.add("success");
      form.reset();
    });
  }
})();
