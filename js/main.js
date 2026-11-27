(function () {
  "use strict";

  const cfg = window.AFROPODEROSAS_SITE || {};

  function applyServiceToggles() {
    const map = {
      "estilismo-afro-rizado": cfg.services?.estilismoAfroRizado !== false,
      trenzas: cfg.services?.trenzasAfricanas === true,
      depilacion: cfg.services?.depilacionCorporal === true,
      "cejas-pestanas": cfg.services?.tintadoCejasPestanas === true,
      manicure: cfg.services?.manicurePedicure === true,
    };

    document.querySelectorAll("[data-service-id]").forEach((el) => {
      const id = el.getAttribute("data-service-id");
      const show = map[id];
      if (show === false) {
        el.classList.add("d-none");
        el.setAttribute("aria-hidden", "true");
      } else {
        el.classList.remove("d-none");
        el.removeAttribute("aria-hidden");
      }
    });

    let n = 1;
    document.querySelectorAll("[data-service-id]:not(.d-none) .service-index").forEach((badge) => {
      badge.textContent = String(n).padStart(2, "0");
      n += 1;
    });
  }

  function applyPriceToggles() {
    const showTrenzas = cfg.priceCards?.trenzas === true;
    document.querySelectorAll('[data-price-card="trenzas"]').forEach((el) => {
      el.classList.toggle("d-none", !showTrenzas);
    });
  }

  function applyFaqToggles() {
    const showTrenzas = cfg.faqTopics?.trenzas === true;
    document.querySelectorAll('[data-faq-topic="trenzas"]').forEach((el) => {
      el.classList.toggle("d-none", !showTrenzas);
    });
  }

  function applyHomeCopy() {
    if (!cfg.homeCopy?.hideMentionHiddenServices) return;
    const hero = document.querySelector("[data-copy-hero]");
    if (hero) {
      hero.innerHTML =
        "Somos un espacio donde el cuidado y belleza es esencial, ofrecemos estilismo rizado/afro, tratamientos y cortes especializados.";
    }
    const exclusivos = document.querySelector("[data-copy-servicios-exclusivos]");
    if (exclusivos) {
      exclusivos.textContent =
        "Peinados protectores, cortes de vanguardia, coloración y tratamientos capilares profesionales para cabello texturizado y afro.";
    }
  }

  function initNav() {
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    document.querySelectorAll("#mainNav a[data-nav]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href === path || (path === "" && href === "/") || (path.endsWith(href) && href !== "/")) {
        a.classList.add("active");
      }
    });
  }

  function visibleTikTokCount() {
    if (window.innerWidth >= 992) return 3;
    if (window.innerWidth >= 576) return 2;
    return 1;
  }

  function initTikTokCarousel() {
    const root = document.getElementById("tiktokCarousel");
    if (!root) return;
    const track = root.querySelector(".tiktok-track");
    const prev = root.querySelector(".tiktok-nav-btn.prev");
    const next = root.querySelector(".tiktok-nav-btn.next");
    if (!track || !prev || !next) return;

    let index = 0;
    const cards = () => [...track.querySelectorAll(".tiktok-card")];

    function update() {
      const list = cards();
      const visible = visibleTikTokCount();
      const maxIndex = Math.max(0, list.length - visible);
      index = Math.min(index, maxIndex);
      const card = list[0];
      if (!card) return;
      const gap = 24;
      const shift = index * (card.getBoundingClientRect().width + gap);
      track.style.transform = `translateX(-${shift}px)`;
      prev.disabled = index <= 0;
      next.disabled = index >= maxIndex;
    }

    prev.addEventListener("click", () => {
      index -= 1;
      update();
    });
    next.addEventListener("click", () => {
      index += 1;
      update();
    });
    window.addEventListener("resize", () => {
      update();
    });
    update();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyServiceToggles();
    applyPriceToggles();
    applyFaqToggles();
    applyHomeCopy();
    initNav();
    initTikTokCarousel();
  });
})();