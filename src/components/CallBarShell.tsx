"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * The phone call bar: exactly one pair of call/WhatsApp buttons on screen at a time.
 * The bar slides away while an in-page pair (marked data-call-cta) is in view, and while the
 * visitor types in a form, so it never covers the fields above the keyboard.
 * Before this runs, globals.css keeps the bar down on pages that open with a pair in view
 * (data-call-cta="first"), so it does not flash in and out on load.
 */
export function CallBarShell({ children }: { children: React.ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const inView = new Set<Element>();
    let typing = false;

    const update = () => {
      const hidden = inView.size > 0 || typing;
      el.dataset.hidden = String(hidden);
      el.dataset.typing = String(typing); // the back-to-top button steps aside too (globals.css)
      el.inert = hidden;
      document.documentElement.classList.add("callbar-ready");
    };

    // The strip the bar itself covers does not count: a pair hidden behind it is not "in view".
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? inView.add(e.target) : inView.delete(e.target);
        update();
      },
      { rootMargin: "0px 0px -88px 0px" },
    );
    const targets = document.querySelectorAll("[data-call-cta]");
    targets.forEach((t) => io.observe(t));
    if (targets.length === 0) update();

    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, textarea, select");
    const onFocusIn = (e: FocusEvent) => {
      if (isField(e.target)) (typing = true), update();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (isField(e.target)) (typing = false), update();
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    return () => {
      io.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [pathname]);

  return (
    <div
      ref={bar}
      // The bar itself lets taps through: only the floating pill inside it is clickable.
      className="callbar pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      {children}
    </div>
  );
}
