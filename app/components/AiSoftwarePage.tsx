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

export default function AiSoftwarePage({ html }: { html: string }) {
  useEffect(() => {
    if (window.__aiSoftwareInitialized) {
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
