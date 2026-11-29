(function () {
  "use strict";

  var DATA_URL = "data/listings.json";
  var state = {
    all: [],
    categories: [],
    query: "",
    category: "All",
    pricing: "All",
    sort: "featured",
    pricingReviewed: "",
  };

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function resolveListingUrl(listing) {
    var official = listing.officialUrl || "#";
    var key = listing.affiliateKey;
    if (!key || !window.SMT) return official;
    var href = window.SMT.resolveLink(key);
    if (href && href !== "#" && !window.SMT.isPlaceholder(href)) return href;
    return official;
  }

  function isSponsored(listing) {
    var key = listing.affiliateKey;
    if (!key || !window.SMT) return false;
    var href = window.SMT.resolveLink(key);
    var official = listing.officialUrl || "";
    return href && !window.SMT.isPlaceholder(href) && href !== official;
  }

  function pricingRank(tier) {
    if (tier === "Free") return 0;
    if (tier === "Freemium") return 1;
    return 2;
  }

  function matches(listing) {
    if (state.category !== "All" && listing.category !== state.category) return false;
    if (state.pricing !== "All" && listing.pricingTier !== state.pricing) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var hay = [
      listing.name,
      listing.description,
      listing.bestFor,
      listing.category,
      listing.pricingTier,
      listing.pricingNote,
      (listing.tags || []).join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function sortListings(list) {
    var copy = list.slice();
    if (state.sort === "az") {
      copy.sort(function (a, b) {
        return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
      });
    } else if (state.sort === "free") {
      copy.sort(function (a, b) {
        var pr = pricingRank(a.pricingTier) - pricingRank(b.pricingTier);
        if (pr !== 0) return pr;
        return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
      });
    } else {
      copy.sort(function (a, b) {
        if (!!b.featured !== !!a.featured) return a.featured ? -1 : 1;
        return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
      });
    }
    return copy;
  }

  function tierClass(tier) {
    if (tier === "Free") return "tier-free";
    if (tier === "Freemium") return "tier-freemium";
    return "tier-paid";
  }

  function cardHtml(listing, opts) {
    opts = opts || {};
    var url = resolveListingUrl(listing);
    var sponsored = isSponsored(listing);
    var rel = sponsored
      ? "nofollow sponsored noopener noreferrer"
      : "noopener noreferrer";
    var featuredBadge = listing.featured
      ? '<span class="badge badge-featured">Featured</span>'
      : "";
    var affiliateNote = sponsored
      ? '<span class="badge badge-affiliate">Affiliate link</span>'
      : "";

    return (
      '<article class="tool-card' +
      (opts.spotlight ? " tool-card-spotlight" : "") +
      '" data-id="' +
      escapeHtml(listing.id) +
      '">' +
      '<div class="tool-card-top">' +
      '<p class="tool-category">' +
      escapeHtml(listing.category) +
      "</p>" +
      '<div class="tool-badges">' +
      featuredBadge +
      '<span class="badge ' +
      tierClass(listing.pricingTier) +
      '">' +
      escapeHtml(listing.pricingTier) +
      "</span>" +
      affiliateNote +
      "</div>" +
      "</div>" +
      "<h3>" +
      escapeHtml(listing.name) +
      "</h3>" +
      '<p class="tool-desc">' +
      escapeHtml(listing.description) +
      "</p>" +
      '<p class="tool-best"><strong>Best for:</strong> ' +
      escapeHtml(listing.bestFor) +
      "</p>" +
      '<p class="tool-price">' +
      escapeHtml(listing.pricingNote) +
      "</p>" +
      '<a class="btn btn-primary btn-small" href="' +
      escapeHtml(url) +
      '" target="_blank" rel="' +
      rel +
      '">Visit ' +
      escapeHtml(listing.name) +
      "</a>" +
      "</article>"
    );
  }

  function renderFeatured() {
    var mount = $("#featured-grid");
    var section = $("#featured");
    if (!mount || !section) return;
    // Featured section stays visible with the curated featured set,
    // independent of search/filters, so the spotlight remains useful.
    var featured = state.all.filter(function (l) {
      return l.featured;
    });
    if (!featured.length) {
      section.hidden = true;
      return;
    }
    section.hidden = false;
    mount.innerHTML = featured.map(function (l) {
      return cardHtml(l, { spotlight: true });
    }).join("");
  }

  function renderResults() {
    var mount = $("#results-grid");
    var status = $("#results-status");
    var empty = $("#results-empty");
    if (!mount) return;
    var filtered = sortListings(state.all.filter(matches));
    var total = state.all.length;
    var shown = filtered.length;

    if (status) {
      var bits = [];
      if (state.category !== "All") bits.push(state.category);
      if (state.pricing !== "All") bits.push(state.pricing);
      var filterLabel = bits.length ? " in " + bits.join(" · ") : "";
      var qLabel = state.query.trim() ? ' matching “' + state.query.trim() + '”' : "";
      status.textContent =
        shown === 0
          ? "No tools" + filterLabel + qLabel + "."
          : "Showing " + shown + " of " + total + " tools" + filterLabel + qLabel + ".";
    }

    if (!shown) {
      mount.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    mount.innerHTML = filtered.map(function (l) {
      return cardHtml(l);
    }).join("");
  }

  function renderCategoryPills() {
    var mount = $("#category-pills");
    if (!mount) return;
    var cats = ["All"].concat(state.categories);
    mount.innerHTML = cats
      .map(function (cat) {
        var pressed = cat === state.category ? "true" : "false";
        return (
          '<button type="button" class="pill" data-category="' +
          escapeHtml(cat) +
          '" aria-pressed="' +
          pressed +
          '">' +
          escapeHtml(cat) +
          "</button>"
        );
      })
      .join("");
  }

  function setPressed(groupSel, attr, value) {
    document.querySelectorAll(groupSel).forEach(function (btn) {
      var on = btn.getAttribute(attr) === value;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function bindControls() {
    var search = $("#tool-search");
    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value;
        renderResults();
      });
    }

    var catMount = $("#category-pills");
    if (catMount) {
      catMount.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-category]");
        if (!btn) return;
        state.category = btn.getAttribute("data-category") || "All";
        setPressed("#category-pills [data-category]", "data-category", state.category);
        renderResults();
      });
    }

    var priceMount = $("#pricing-pills");
    if (priceMount) {
      priceMount.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-pricing]");
        if (!btn) return;
        state.pricing = btn.getAttribute("data-pricing") || "All";
        setPressed("#pricing-pills [data-pricing]", "data-pricing", state.pricing);
        renderResults();
      });
    }

    var sort = $("#sort-select");
    if (sort) {
      sort.addEventListener("change", function () {
        state.sort = sort.value;
        renderResults();
      });
    }

    var reset = $("#reset-filters");
    if (reset) {
      reset.addEventListener("click", function () {
        state.query = "";
        state.category = "All";
        state.pricing = "All";
        state.sort = "featured";
        if (search) search.value = "";
        if (sort) sort.value = "featured";
        setPressed("#category-pills [data-category]", "data-category", "All");
        setPressed("#pricing-pills [data-pricing]", "data-pricing", "All");
        renderResults();
        if (search) search.focus();
      });
    }
  }

  function setupSubmitSection() {
    var section = $("#submit-tool");
    if (!section || !window.SMT) return;
    var href = window.SMT.resolveLink("submit");
    var btnWrap = section.querySelector("[data-requires-link='submit']");
    if (!href || window.SMT.isPlaceholder(href)) {
      if (btnWrap) btnWrap.classList.add("cta-hidden");
      var pending = section.querySelector("[data-submit-pending]");
      if (pending) pending.hidden = false;
    } else {
      if (btnWrap) btnWrap.classList.remove("cta-hidden");
      var pending = section.querySelector("[data-submit-pending]");
      if (pending) pending.hidden = true;
    }
  }

  function fillPricingNote() {
    if (!state.pricingReviewed) return;
    document.querySelectorAll("[data-pricing-reviewed]").forEach(function (el) {
      el.textContent = state.pricingReviewed;
    });
  }

  function showLoadError(err) {
    var status = $("#results-status");
    var mount = $("#results-grid");
    if (status) {
      status.textContent =
        "We couldn't load the directory listings. Please refresh the page.";
    }
    if (mount) {
      mount.innerHTML =
        '<p class="load-error">The listings file did not load. If you are opening this page as a local file, serve the folder over http (for example, with GitHub Pages) so data/listings.json can be fetched.</p>';
    }
    console.error(err);
  }

  function init(data) {
    state.categories = data.categories || [];
    state.all = data.listings || [];
    state.pricingReviewed = data.pricingReviewed || "";
    renderCategoryPills();
    renderFeatured();
    renderResults();
    fillPricingNote();
    setupSubmitSection();
    bindControls();
  }

  function boot() {
    fetch(DATA_URL, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(init)
      .catch(showLoadError);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
