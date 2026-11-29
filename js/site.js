(function () {
  "use strict";

  var PLACEHOLDER = /YOUR-[A-Z0-9-]+/i;

  function isPlaceholder(url) {
    return !url || PLACEHOLDER.test(url);
  }

  function resolveLink(key) {
    var cfg = window.SITE_CONFIG || { links: {} };
    var links = cfg.links || {};
    var primary = links[key];
    if (primary && !isPlaceholder(primary)) return primary;
    var fallback = links[key + "Fallback"];
    if (fallback && !isPlaceholder(fallback)) return fallback;
    return primary || "";
  }

  function wireLinks(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-affiliate], [data-config-link]").forEach(function (el) {
      var key = el.getAttribute("data-affiliate") || el.getAttribute("data-config-link");
      if (!key) return;
      var href = resolveLink(key);
      if (href && href !== "#" && !isPlaceholder(href)) {
        el.setAttribute("href", href);
        if (/^https?:/i.test(href) || /^mailto:/i.test(href)) {
          if (/^https?:/i.test(href)) {
            el.setAttribute("target", "_blank");
            el.setAttribute("rel", "nofollow sponsored noopener noreferrer");
          }
        }
      }
      if ((key === "newsletter" || key === "submit") && isPlaceholder(href)) {
        var box = el.closest("[data-requires-link]");
        if (box) box.classList.add("cta-hidden");
      }
    });
  }

  function fillDisclosure() {
    var text = (window.SITE_CONFIG && window.SITE_CONFIG.disclosure) || "";
    document.querySelectorAll("[data-disclosure]").forEach(function (el) {
      el.textContent = text;
    });
  }

  function fillYear() {
    var y = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = y;
    });
  }

  function wireCalculatorLinks() {
    var url = (window.SITE_CONFIG && window.SITE_CONFIG.calculatorUrl) ||
      "https://donneshia42.github.io/stretch-money-tools/";
    document.querySelectorAll("[data-calculator-link]").forEach(function (el) {
      el.setAttribute("href", url);
    });
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.SMT = {
    resolveLink: resolveLink,
    wireLinks: wireLinks,
    isPlaceholder: isPlaceholder,
  };

  function boot() {
    fillDisclosure();
    fillYear();
    wireCalculatorLinks();
    wireLinks(document);
    setupNav();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
