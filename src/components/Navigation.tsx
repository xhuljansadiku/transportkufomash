"use client";

import { Menu, Phone, X } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname, Locale } from "@/i18n/routing";
import { WhatsAppIcon } from "./BrandIcons";

export type NavItem = { href: AppPathname; label: string };

export function DesktopNav({ items, label }: { items: NavItem[]; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-[0.9rem] font-medium transition-colors ${
                  active ? "bg-white/10 text-white" : "text-white/75 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Official flag artwork from the flag-icons package (MIT), served from /public/flags.
const flags: Record<Locale, string> = { sq: "/flags/al.svg", sv: "/flags/se.svg" };

/** Two-flag toggle: tapping it switches to the other locale on the same page. */
export function LanguageSwitcher({ labels, light = false }: { labels: Record<Locale, string>; light?: boolean }) {
  const pathname = usePathname();
  const current = useLocale() as Locale;
  const locales = Object.keys(labels) as Locale[];
  const next = locales.find((l) => l !== current) ?? current;
  const activeIndex = Math.max(0, locales.indexOf(current));
  return (
    <Link
      href={pathname}
      locale={next}
      hrefLang={next}
      lang={next}
      aria-label={labels[next]}
      title={labels[next]}
      className={`relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full p-1 transition-colors ${
        light ? "bg-white/10 ring-1 ring-white/20 hover:bg-white/15" : "border border-navy-900/10 bg-white hover:border-navy-900/25"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full shadow transition-transform duration-300 ${
          light ? "bg-white/90" : "bg-navy-900/10"
        }`}
        style={{ transform: `translate(${activeIndex * 1.75}rem, -50%)` }}
      />
      {locales.map((l) => {
        const active = l === current;
        return (
          <span key={l} className="relative z-10 flex h-7 w-7 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={flags[l]}
              alt=""
              width={20}
              height={20}
              className={`h-5 w-5 rounded-full transition-opacity ${active ? "opacity-100" : "opacity-50"}`}
            />
          </span>
        );
      })}
    </Link>
  );
}

type MobileNavProps = {
  items: NavItem[];
  labels: { menu: string; close: string; nav: string; call: string; whatsapp: string; whatsappHref: string };
  languages: Record<Locale, string>;
};

export function MobileNav({ items, labels, languages }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  // Move focus into the menu when it opens and back to the menu button when it closes.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      closeButton.current?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      openButton.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      // Keep Tab inside the dialog while it is open.
      if (e.key !== "Tab" || !dialog.current) return;
      const focusable = dialog.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={openButton}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">{labels.menu}</span>
      </button>

      {/* Portalled to <body>: the sticky header's backdrop-filter would otherwise trap position:fixed. */}
      {mounted &&
        createPortal(
          <div
            ref={dialog}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={labels.menu}
            inert={!open}
            className={`fixed inset-0 z-50 flex flex-col bg-navy-950 text-white transition-opacity duration-200 ${
              open ? "opacity-100" : "pointer-events-none invisible opacity-0"
            }`}
          >
            <div className="container flex h-[4.5rem] items-center justify-between">
              <LanguageSwitcher labels={languages} light />
              <button
                ref={closeButton}
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">{labels.close}</span>
              </button>
            </div>
            <nav aria-label={labels.nav} className="container flex-1 overflow-y-auto pb-6 pt-4">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`flex items-center justify-between py-4 font-sans text-[1.7rem] ${
                        pathname === item.href ? "text-brass-300" : "text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="container grid gap-3 pb-8">
              <a href={site.phone.href} className="btn-brass">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {labels.call}: {site.phone.display}
              </a>
              <a href={labels.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                {labels.whatsapp}
              </a>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
