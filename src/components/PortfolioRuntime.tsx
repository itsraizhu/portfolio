"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    ScrollTrigger?: { refresh: (safe?: boolean) => void };
  }
}

const SCRIPT_CHAIN = [
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollToPlugin.min.js",
  "/js/translations.js",
  "/js/projects.js",
  "/js/main.js",
  "/js/ghost-cursor.js",
];

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = (err) => reject(err);
    document.body.appendChild(el);
  });
}

export function PortfolioRuntime() {
  useEffect(() => {
    let cancelled = false;

    async function boot() {
      try {
        for (const src of SCRIPT_CHAIN) {
          if (cancelled) return;
          await loadScriptOnce(src);
        }
        if (cancelled) return;

        const refresh = () => window.ScrollTrigger?.refresh();
        if (document.fonts?.ready) {
          document.fonts.ready.then(refresh);
        }
        setTimeout(refresh, 120);
        setTimeout(refresh, 450);
      } catch (err) {
        console.error("Failed to initialize portfolio runtime scripts:", err);
      }
    }

    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
