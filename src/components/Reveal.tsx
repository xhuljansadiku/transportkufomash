"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Soft entrance for elements marked data-reveal as they scroll into view (styles in globals.css).
 * Progressive: without JS, or with reduced motion, nothing is hidden. Elements already on screen
 * when the page opens are shown at once, so nothing the visitor has seen ever blinks out.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible", "animate-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of pending) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-visible");
      else io.observe(el);
    }
    root.classList.add("reveal-on");

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
