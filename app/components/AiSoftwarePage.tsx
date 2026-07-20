"use client";

import { useEffect } from "react";

const AI_SOFTWARE_SCRIPTS = [
  "/ai-software/vendor/swiper.min.js",
  "/ai-software/vendor/leaflet.min.js",
  "/ai-software/vendor/vanilla-infinite-marquee.min.js",
  "/ai-software/vendor/split-text.min.js",
  "/ai-software/vendor/gsap.min.js",
  "/ai-software/vendor/scroll-trigger.min.js",
  "/ai-software/vendor/draw-svg.min.js",
  "/ai-software/vendor/motionpathplugin.min.js",
  "/ai-software/vendor/lenis.min.js",
  "/ai-software/vendor/springer.min.js",
  "/ai-software/vendor/number-counter.js",
  "/ai-software/vendor/stack-card.min.js",
  "/ai-software/assets/main.js",
];

declare global {
  interface Window {
    __aiSoftwareInitialized?: boolean;
  }
}

function loadScriptsSequentially(urls: string[]) {
  return new Promise<void>((resolve, reject) => {
    let index = 0;

    const loadNext = () => {
      if (index >= urls.length) {
        resolve();
        return;
      }

      const src = urls[index];
      const existing = document.querySelector(
        `script[data-ai-software-src="${src}"]`,
      );

      if (existing) {
        index += 1;
        loadNext();
        return;
      }

      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.dataset.aiSoftwareSrc = src;
      script.onload = () => {
        index += 1;
        loadNext();
      };
      script.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(script);
    };

    loadNext();
  });
}

function refreshAnimations() {
  window.dispatchEvent(new Event("resize"));

  const win = window as Window & {
    ScrollTrigger?: { refresh: () => void };
  };

  win.ScrollTrigger?.refresh();
}

function initHeroContentSlider(root: ParentNode) {
  const sliders = root.querySelectorAll<HTMLElement>("[data-ens-hero-slider]");

  sliders.forEach((slider) => {
    if (slider.dataset.ensHeroSliderReady === "1") return;

    const slides = Array.from(
      slider.querySelectorAll<HTMLElement>(".ens-hero-slider__slide"),
    );
    if (slides.length < 2) return;

    slider.dataset.ensHeroSliderReady = "1";
    let index = slides.findIndex((slide) => slide.classList.contains("is-active"));
    if (index < 0) index = 0;
    let animating = false;

    const dotsWrap = slider.querySelector<HTMLElement>(".ens-hero-slider__dots");
    const dots: HTMLButtonElement[] = [];

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "ens-hero-slider__dot";
        dot.setAttribute("aria-label", `الشريحة ${i + 1}`);
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    const sync = () => {
      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === index);
        slide.classList.remove("is-leaving");
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
      });
    };

    sync();

    const intervalMs = Number(slider.dataset.interval) || 10000;
    let timer = window.setInterval(() => goTo(index + 1), intervalMs);

    const restartTimer = () => {
      window.clearInterval(timer);
      timer = window.setInterval(() => goTo(index + 1), intervalMs);
    };

    const goTo = (target: number) => {
      if (animating) return;
      const nextIndex = ((target % slides.length) + slides.length) % slides.length;
      if (nextIndex === index) return;

      animating = true;
      const current = slides[index];
      const next = slides[nextIndex];

      current?.classList.remove("is-active");
      current?.classList.add("is-leaving");
      next?.classList.add("is-active");
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === nextIndex);
      });

      window.setTimeout(() => {
        current?.classList.remove("is-leaving");
        index = nextIndex;
        animating = false;
      }, 700);

      restartTimer();
    };
  });
}

function syncPopupBodyLock(root: ParentNode) {
  const anyOpen = Array.from(
    root.querySelectorAll<HTMLElement>(".ens-projects-popup"),
  ).some((popup) => !popup.hidden);
  document.body.classList.toggle("ens-projects-popup-open", anyOpen);
}

function initSitePopup(
  root: ParentNode,
  {
    popupId,
    openSelector,
    closeSelector,
    readyFlag,
  }: {
    popupId: string;
    openSelector: string;
    closeSelector: string;
    readyFlag: string;
  },
) {
  const popup = root.querySelector<HTMLElement>(`#${popupId}`);
  if (!popup || popup.dataset[readyFlag] === "1") return;

  popup.dataset[readyFlag] = "1";

  const openers = root.querySelectorAll<HTMLElement>(openSelector);
  const closers = popup.querySelectorAll<HTMLElement>(closeSelector);

  const open = () => {
    // Close sibling popups so only one is visible
    root.querySelectorAll<HTMLElement>(".ens-projects-popup").forEach((other) => {
      if (other === popup) return;
      other.hidden = true;
      other.setAttribute("aria-hidden", "true");
    });

    popup.hidden = false;
    popup.setAttribute("aria-hidden", "false");
    syncPopupBodyLock(root);

    const sidebar = root.querySelector<HTMLElement>(".sidebar");
    if (sidebar?.classList.contains("translate-x-0")) {
      sidebar.classList.add("translate-x-full");
      sidebar.classList.remove("translate-x-0");
    }
  };

  const close = () => {
    popup.hidden = true;
    popup.setAttribute("aria-hidden", "true");
    syncPopupBodyLock(root);
  };

  openers.forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      open();
    });
  });

  closers.forEach((el) => {
    el.addEventListener("click", () => close());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !popup.hidden) close();
  });
}

function initProjectsPopup(root: ParentNode) {
  initSitePopup(root, {
    popupId: "ens-projects-popup",
    openSelector: "[data-ens-projects-open]",
    closeSelector: "[data-ens-projects-close]",
    readyFlag: "ensProjectsPopupReady",
  });
  initSitePopup(root, {
    popupId: "ens-ensmenu-popup",
    openSelector: "[data-ens-ensmenu-open]",
    closeSelector: "[data-ens-ensmenu-close]",
    readyFlag: "ensEnsmenuPopupReady",
  });
  initSitePopup(root, {
    popupId: "ens-about-popup",
    openSelector: "[data-ens-about-open]",
    closeSelector: "[data-ens-about-close]",
    readyFlag: "ensAboutPopupReady",
  });
  initSitePopup(root, {
    popupId: "ens-terms-popup",
    openSelector: "[data-ens-terms-open]",
    closeSelector: "[data-ens-terms-close]",
    readyFlag: "ensTermsPopupReady",
  });
  initSitePopup(root, {
    popupId: "ens-privacy-popup",
    openSelector: "[data-ens-privacy-open]",
    closeSelector: "[data-ens-privacy-close]",
    readyFlag: "ensPrivacyPopupReady",
  });
  initSitePopup(root, {
    popupId: "ens-contact-popup",
    openSelector: "[data-ens-contact-open]",
    closeSelector: "[data-ens-contact-close]",
    readyFlag: "ensContactPopupReady",
  });
}

export default function AiSoftwarePage({ html }: { html: string }) {
  useEffect(() => {
    if (window.__aiSoftwareInitialized) {
      const root = document.getElementById("ai-software-root");
      if (root) {
        initHeroContentSlider(root);
        initProjectsPopup(root);
      }
      refreshAnimations();
      return;
    }

    let cancelled = false;

    const boot = async () => {
      try {
        // Lock light + RTL before template scripts read preference.
        document.documentElement.setAttribute("dir", "rtl");
        document.documentElement.setAttribute("lang", "ar");
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
        document.documentElement.dataset.forceTheme = "light";
        try {
          localStorage.setItem("color-theme", "light");
        } catch {
          // Ignore storage errors (private mode, etc.)
        }

        await loadScriptsSequentially(AI_SOFTWARE_SCRIPTS);
        if (cancelled) return;

        window.__aiSoftwareInitialized = true;

        // main.js binds to DOMContentLoaded; that event already fired in SPA load.
        document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
        window.dispatchEvent(new Event("DOMContentLoaded"));

        const root = document.getElementById("ai-software-root");
        if (root) {
          initHeroContentSlider(root);
          initProjectsPopup(root);
        }

        requestAnimationFrame(() => {
          if (!cancelled) refreshAnimations();
        });
      } catch (error) {
        console.error(error);
      }
    };

    void boot();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      id="ai-software-root"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
