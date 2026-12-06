/* ==========================================================================
   main.js
   Does two small jobs:
   1. Opens and closes the mobile menu.
   2. Highlights the nav link of the section you are currently reading.
   Everything else on the site works with plain HTML and CSS.
   ========================================================================== */

(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var nav = document.getElementById("site-nav");
  var toggle = document.getElementById("nav-toggle");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  if (!header || !nav || !toggle) {
    return;
  }

  /* ---------- 1. Mobile menu ---------- */

  // The same breakpoint as in components.css (52em = 832px)
  var desktopQuery = window.matchMedia("(min-width: 52em)");

  function setMenu(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  function isMenuOpen() {
    return nav.classList.contains("is-open");
  }

  toggle.addEventListener("click", function () {
    setMenu(!isMenuOpen());
  });

  // Close the menu after choosing a link
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  // Close with the Escape key and put focus back on the menu button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close when clicking anywhere outside the header
  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  // Close the menu if the screen grows to desktop size (for example, rotating a tablet)
  function onBreakpointChange() {
    if (desktopQuery.matches) {
      setMenu(false);
    }
  }

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", onBreakpointChange);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(onBreakpointChange); // older Safari
  }

  /* ---------- 2. Header border and active link ---------- */

  var sections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute("href").slice(1));
    })
    .filter(Boolean);

  var activeId = null;

  function setActive(id) {
    if (id === activeId) {
      return;
    }
    activeId = id;
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function update() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);

    if (!sections.length) {
      return;
    }

    // The "reading line" sits about a third of the way down the screen
    var readingLine = window.innerHeight * 0.35;
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= readingLine) {
        current = section;
      }
    });

    // At the very bottom of the page, the last section is the active one
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      current = sections[sections.length - 1];
    }

    setActive(current.id);
  }

  // Run at most once per screen refresh while scrolling
  var waiting = false;
  function onScroll() {
    if (waiting) {
      return;
    }
    waiting = true;
    window.requestAnimationFrame(function () {
      waiting = false;
      update();
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
