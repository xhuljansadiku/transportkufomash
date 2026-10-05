"use client";

import { Menu, Phone, X } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname, Locale } from "@/i18n/routing";
import { WhatsAppIcon } from "./BrandIcons";

export type NavItem = { href: AppPathname; label: string };

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[0.94rem] font-medium transition-colors ${
                  active ? "text-navy-900" : "text-ink-soft hover:text-navy-900"
                }`}
              >
                {item.label}
                {active && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brass-400" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function LanguageSwitcher({ labels, light = false }: { labels: Record<Locale, string>; light?: boolean }) {
  const pathname = usePathname();
  const current = useLocale();
  return (
    <div className="flex items-center gap-1 text-sm" role="group">
      {(Object.keys(labels) as Locale[]).map((l, i) => {
        const active = l === current;
        const tone = light
          ? active
            ? "font-semibold text-white"
            : "text-white/60 hover:text-white"
          : active
            ? "font-semibold text-navy-900"
            : "text-ink-muted hover:text-navy-900";
        return (
          <span key={l} className="flex items-center gap-1">
            {i > 0 && <span className={light ? "text-white/30" : "text-ink-muted/50"}>/</span>}
            <Link
              href={pathname}
              locale={l}
              hrefLang={l}
              lang={l}
              aria-current={active ? "true" : undefined}
              className={`rounded px-1.5 py-0.5 transition-colors ${tone}`}
            >
              {labels[l]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}

type MobileNavProps = {
  items: NavItem[];
  labels: { menu: string; close: string; call: string; whatsapp: string };
  languages: Record<Locale, string>;
};

export function MobileNav({ items, labels, languages }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/10 bg-white text-navy-900"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">{labels.menu}</span>
      </button>

      {/* Portalled to <body>: the sticky header's backdrop-filter would otherwise trap position:fixed. */}
      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={labels.menu}
            className={`fixed inset-0 z-50 flex flex-col bg-navy-950 text-white transition-opacity duration-200 ${
              open ? "opacity-100" : "pointer-events-none invisible opacity-0"
            }`}
          >
            <div className="container flex h-[4.5rem] items-center justify-between">
              <LanguageSwitcher labels={languages} light />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">{labels.close}</span>
              </button>
            </div>
            <nav aria-label="Mobile" className="container flex-1 overflow-y-auto pb-6 pt-4">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`flex items-center justify-between py-4 font-serif text-[1.7rem] ${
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
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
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
