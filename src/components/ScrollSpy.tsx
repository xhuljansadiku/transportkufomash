"use client";

import { useEffect } from "react";

/**
 * Marks the in-page link (href="#…") inside the element with id `navId` whose section is in view,
 * with data-active, and keeps it visible in a sideways-scrolling chip row.
 */
export function ScrollSpy({ navId }: { navId: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const byId = new Map(links.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const targets = Array.from(byId.keys())
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    let current: string | null = null;
    const setActive = (id: string | null) => {
      if (id === current) return;
      current = id;
      for (const [key, a] of byId) {
        if (key === id) {
          a.setAttribute("data-active", "");
          a.setAttribute("aria-current", "location");
          // Bring the chip into view inside the row only; never scroll the page.
          const row = a.parentElement;
          if (row && row.scrollWidth > row.clientWidth) {
            const offset = a.getBoundingClientRect().left - row.getBoundingClientRect().left;
            row.scrollTo({ left: row.scrollLeft + offset - row.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
          }
        } else {
          a.removeAttribute("data-active");
          a.removeAttribute("aria-current");
        }
      }
    };

    // A section is current while it crosses a band just below the sticky bars.
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    targets.forEach((t) => io.observe(t));

    // Above the first section nothing is current.
    const onScroll = () => {
      if (targets[0] && targets[0].getBoundingClientRect().top > window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [navId]);

  return null;
}
