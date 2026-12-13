/* Grace V. Dailo | Portfolio
   Features: theme toggle, mobile menu, scroll highlighting,
   skills tabs, project filter, certificate viewer,
   contact form validation. */

(function () {
  "use strict";

  /* Project data */
  var GITHUB = "https://github.com/dailograce";
  var projects = [
    {
      title: "Dailo Student Info Site",
      description: "A student information website built with Vue and TypeScript.",
      category: "vue",
      tags: ["Vue", "TypeScript"],
      url: GITHUB + "/dailo-student-info-site"
    },
    {
      title: "My First Nuxt",
      description: "A two-page personal profile website built with Nuxt and Tailwind CSS.",
      category: "vue",
      tags: ["Vue", "Nuxt", "TypeScript", "Tailwind CSS"],
      url: GITHUB + "/my-first-nuxt"
    },
    {
      title: "BiyaheGo System",
      description: "A Butuan City transportation frontend for route discovery, seat reservation, and commuter ticket tracking. It focuses on local trips connecting terminals, campuses, markets, ports, and Bancasi Airport.",
      category: "web",
      tags: ["JavaScript", "CSS", "HTML"],
      url: GITHUB + "/biyahego-system"
    },
    {
      title: "Motion-Triggered Security Camera",
      description: "A webcam and video security monitor built with Python and classical OpenCV. It learns the background of a scene, detects anything that moves, and uses Haar cascades to decide whether the object is a person or generic motion. Each object is tracked with an ID, and every alert saves a snapshot and a CSV log entry.",
      category: "python",
      tags: ["Python", "OpenCV", "Haar Cascades"],
      url: GITHUB + "/motion-triggered-security-camera"
    }
  ];

  var root = document.documentElement;

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Theme toggle */
  var themeBtn = document.getElementById("theme-toggle");

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set) return set;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function syncThemeLabel() {
    if (!themeBtn) return;
    themeBtn.setAttribute("aria-label", currentTheme() === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
      syncThemeLabel();
    });
    syncThemeLabel();
  }

  /* Mobile navigation */
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  /* Highlight current section in the menu */
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var active = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("is-active", active);
          if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* Skills tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));

  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (e) {
      var idx = null;
      if (e.key === "ArrowRight") idx = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") idx = (i - 1 + tabs.length) % tabs.length;
      if (idx === null) return;
      e.preventDefault();
      selectTab(tabs[idx]);
      tabs[idx].focus();
    });
  });

  /* Projects: render and filter */
  var list = document.getElementById("project-list");
  var filters = Array.prototype.slice.call(document.querySelectorAll(".filter"));

  function renderProjects(category) {
    if (!list) return;
    list.innerHTML = "";
    var shown = projects.filter(function (p) { return category === "all" || p.category === category; });

    if (!shown.length) {
      var empty = document.createElement("li");
      empty.className = "project";
      empty.textContent = "No projects in this category yet.";
      list.appendChild(empty);
      return;
    }

    shown.forEach(function (p) {
      var li = document.createElement("li");
      li.className = "project";

      var body = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.textContent = p.title;
      var desc = document.createElement("p");
      desc.textContent = p.description;
      var tags = document.createElement("ul");
      tags.className = "tags";
      p.tags.forEach(function (t) {
        var tag = document.createElement("li");
        tag.textContent = t;
        tags.appendChild(tag);
      });
      body.appendChild(h3);
      body.appendChild(desc);
      body.appendChild(tags);

      var a = document.createElement("a");
      a.className = "link";
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "View on GitHub";
      a.setAttribute("aria-label", "View " + p.title + " on GitHub");

      li.appendChild(body);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      renderProjects(btn.getAttribute("data-filter"));
    });
  });
  renderProjects("all");

  /* Certificate viewer */
  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightbox-img");
  var boxCap = document.getElementById("lightbox-caption");

  Array.prototype.forEach.call(document.querySelectorAll(".cert"), function (btn) {
    btn.addEventListener("click", function () {
      if (!box || typeof box.showModal !== "function") {
        window.open(btn.getAttribute("data-src"), "_blank", "noopener");
        return;
      }
      boxImg.src = btn.getAttribute("data-src");
      boxImg.alt = "Certificate: " + btn.getAttribute("data-title");
      boxCap.textContent = btn.getAttribute("data-title") + ", SoloLearn";
      box.showModal();
    });
  });
  if (box) {
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  }

  /* Contact form */
  var form = document.getElementById("contact-form");

  function setError(id, message) {
    var input = document.getElementById(id);
    document.getElementById(id + "-error").textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      var okName = setError("name", name ? "" : "Enter your name.");
      var okEmail = setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.");
      var okMsg = setError("message", message.length >= 10 ? "" : "Write a message of at least 10 characters.");
      var status = document.getElementById("form-status");

      if (!(okName && okEmail && okMsg)) {
        status.textContent = "Please fix the highlighted fields.";
        return;
      }

      var subject = encodeURIComponent("Portfolio message from " + name);
      var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
      window.location.href = "mailto:gracedailo2006@gmail.com?subject=" + subject + "&body=" + body;
      status.textContent = "Your email app should open with the message ready to send.";
      form.reset();
    });
  }
})();
