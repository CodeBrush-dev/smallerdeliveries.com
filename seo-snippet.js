// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.smallerdeliveries.com",
    googleSiteVerification: "yOigGoyb3WBIU9712mG8gegkQyrj1p0IhTWvDPeC05M"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.smallerdeliveries.com/","title_tag":"Split & Same Day Deliveries | Smallerdeliveries.com","meta_description":"Same day split deliveries of gravel, bark, topsoil and rock in King & Snohomish County. No minimum orders. Local delivery service for small loads and short load deliveries."},{"page_url":"https://www.smallerdeliveries.com/split-deliveries","title_tag":"Split Deliveries | Smallerdeliveries.com","meta_description":"Get two materials separated in one trip. Split deliveries (up to 5 yards total) for small loads. $39 split fee; no minimum orders and same day delivery when available."},{"page_url":"https://www.smallerdeliveries.com/materials","title_tag":"Landscape Materials & Local Delivery | Smallerdeliveries.com","meta_description":"Topsoil, bark, rock, gravel and more. Local delivery service in King & Snohomish counties. No minimum orders, small loads deliveries and same day delivery when available."},{"page_url":"https://www.smallerdeliveries.com/our-trucks","title_tag":"Small Trucks & Short Load Deliveries | Smallerdeliveries.com","meta_description":"Smaller trucks that navigate tight spaces and protect driveways. Short load deliveries, small deliveries and same day service for topsoil, bark, rock and gravel."},{"page_url":"https://www.smallerdeliveries.com/delivery-photos","title_tag":"Delivery Photos of Small Deliveries | Smallerdeliveries.com","meta_description":"Gallery of our small trucks delivering topsoil, bark, rock and gravel. See split, short load and same day deliveries across King & Snohomish counties."},{"page_url":"https://www.smallerdeliveries.com/areas-serviced","title_tag":"King & Snohomish County Deliveries | Smallerdeliveries.com","meta_description":"Local delivery service in King & Snohomish counties. Same day small deliveries, no minimum orders for topsoil, bark, rock and gravel across our service area."},{"page_url":"https://www.smallerdeliveries.com/topsoil","title_tag":"Topsoil Delivery & Garden Mixes | Smallerdeliveries.com","meta_description":"Topsoil delivery for lawns, gardens and top dressing. No minimum orders, same day and short load deliveries in King & Snohomish counties."},{"page_url":"https://www.smallerdeliveries.com/bark","title_tag":"Bark Delivery & Mulch | Smallerdeliveries.com","meta_description":"Red, fine and black bark delivery. No minimum orders, split deliveries and same day options for small loads in King & Snohomish County."},{"page_url":"https://www.smallerdeliveries.com/rock","title_tag":"Rock & Gravel Delivery | Smallerdeliveries.com","meta_description":"Crushed rock, round rock, paver base and gravel delivery. Small deliveries, no minimums, same day local delivery service across King & Snohomish counties."}],"keywords":["split deliveries","same day delivery","landscape materials","topsoil delivery","bark delivery","rock delivery","gravel delivery","local delivery service","no minimum orders","king county deliveries","snohomish county deliveries","big roo","small loads deliveries","short load deliveries","small deliveries"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "name": "The Smaller Dump Trucks Co.",
  "url": "https://www.smallerdeliveries.com/",
  "telephone": "(206) 396-3469",
  "description": "Local, family owned delivery service of landscape materials (gravel, bark, topsoil, compost, drain rock, sand, play chips). Smaller trucks, no minimum orders, same-day delivery if called by 11AM when available. Serving King & Snohomish Counties.",
  "image": [
    "https://static.wixstatic.com/media/5755c6_e72dbd0404955874003f78a9a26d3bd4.png/v1/fill/w_899,h_344,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/5755c6_e72dbd0404955874003f78a9a26d3bd4.png",
    "https://static.wixstatic.com/media/5755c6_2e252e66791406980a9f6795d28e0ce7.jpg/v1/fill/w_147,h_110,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5755c6_2e252e66791406980a9f6795d28e0ce7.jpg",
    "https://static.wixstatic.com/media/5755c6_9940a8ee18d04b5d4512c5d182b74063.jpg/v1/fill/w_147,h_110,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5755c6_9940a8ee18d04b5d4512c5d182b74063.jpg"
  ],
  "areaServed": [
    "King County",
    "Snohomish County",
    "Snohomish",
    "Lake Stevens",
    "Monroe",
    "Sultan",
    "Duvall",
    "Carnation",
    "Sammamish",
    "Issaquah",
    "Newcastle",
    "Mercer Island",
    "Seattle",
    "Redmond",
    "Kirkland",
    "Woodinville",
    "Bothell",
    "Shoreline",
    "Lake City",
    "Edmonds",
    "Lynnwood",
    "Mukilteo",
    "Brier"
  ],
  "openingHours": [
    "Mo-Sa 07:00-17:00"
  ],
  "paymentAccepted": "Cash, Check, Debit Card, Credit Card",
  "priceRange": "$99 - $179",
  "service": [
    {
      "@type": "Service",
      "name": "Landscape material delivery",
      "serviceType": "Delivery of gravel, bark, topsoil, compost, drain rock, sand, play chips",
      "description": "Delivery of 1 to 10 yards depending on material. Smaller trucks access tighter areas and reduce driveway damage. Call/text/order online; call by 11AM for same-day delivery if available."
    },
    {
      "@type": "Service",
      "name": "Split Deliveries",
      "serviceType": "Split deliveries",
      "description": "Deliver 2 different materials separated in one trip. $39.00 extra. Total load cannot exceed 5 yards depending on material."
    }
  ],
  "makesOffer": [
    {
      "@type": "Product",
      "name": "3-Way Topsoil",
      "description": "Ready to plant mix (cow manure, alder sawdust, perk dirt, sand) customized for NW weather.",
      "url": "https://www.smallerdeliveries.com/topsoil",
      "offers": {
        "@type": "Offer",
        "price": "29.99",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "29.99",
          "priceCurrency": "USD",
          "unitText": "per yard"
        }
      }
    },
    {
      "@type": "Product",
      "name": "Screened Comp Mulch",
      "description": "Mixed with aged cow manure and sawdust; composted over a year.",
      "url": "https://www.smallerdeliveries.com/topsoil",
      "offers": {
        "@type": "Offer",
        "price": "64.99",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "64.99",
          "priceCurrency": "USD",
          "unitText": "per yard"
        }
      }
    },
    {
      "@type": "Product",
      "name": "Red Medium Bark",
      "description": "Hemlock/fir mix, deep rich red color; most popular bark.",
      "url": "https://www.smallerdeliveries.com/bark",
      "offers": {
        "@type": "Offer",
        "price": "49.99",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "49.99",
          "priceCurrency": "USD",
          "unitText": "per yard"
        }
      }
    },
    {
      "@type": "Product",
      "name": "Fine Red Bark",
      "description": "Half inch screened hemlock/fir for a consistent look.",
      "url": "https://www.smallerdeliveries.com/bark",
      "offers": {
        "@type": "Offer",
        "price": "59.99",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "59.99",
          "priceCurrency": "USD",
          "unitText": "per yard"
        }
      }
    },
    {
      "@type": "Product",
      "name": "Crushed Rock",
      "description": "Crushed rock in multiple sizes (1/4\" to 2\" and minus).",
      "url": "https://www.smallerdeliveries.com/rock",
      "offers": {
        "@type": "Offer",
        "price": "49.99",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "49.99",
          "priceCurrency": "USD",
          "unitText": "per yard (and up)"
        }
      }
    },
    {
      "@type": "Product",
      "name": "Washed Sand",
      "description": "Clean washed sand suitable for sandboxes, pastures, and filling low spots.",
      "url": "https://www.smallerdeliveries.com/rock",
      "offers": {
        "@type": "Offer",
        "price": "59.99",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "59.99",
          "priceCurrency": "USD",
          "unitText": "per yard"
        }
      }
    }
  ],
  "parentOrganization": {
    "@type": "Organization",
    "name": "The HANDYMAN Ltd."
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
