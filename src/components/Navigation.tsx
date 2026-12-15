"use client";

import { ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname, Locale } from "@/i18n/routing";
import { WhatsAppIcon } from "./BrandIcons";
import { Logo } from "./Logo";

export type NavItem = { href: AppPathname; label: string };

export function DesktopNav({ items, label }: { items: NavItem[]; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="hidden lg:block">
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
  labels: { menu: string; close: string; nav: string; call: string; whatsapp: string; whatsappHref: string; needHelp: string };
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
    <div className="lg:hidden">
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
            className={`fixed inset-0 z-50 flex flex-col overflow-hidden bg-navy-950 bg-[radial-gradient(120%_60%_at_100%_0%,rgba(202,168,112,.16),transparent_60%)] text-white ${
              // Visible at once on open (so focus can move in); on close it fades out first, then turns invisible.
              open
                ? "visible opacity-100 [transition:opacity_.3s]"
                : "pointer-events-none invisible opacity-0 [transition:opacity_.3s,visibility_0s_.3s]"
            }`}
          >
            <MenuArch />
            {/* Same height and logo position as the site header, so opening the menu feels like the header unfolding. */}
            <div className="container relative flex h-[4.5rem] shrink-0 items-center justify-between gap-3">
              <div onClick={() => setOpen(false)}>
                <Logo light />
              </div>
              <div className="flex items-center gap-2">
                <LanguageSwitcher labels={languages} light />
                <button
                  ref={closeButton}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">{labels.close}</span>
                </button>
              </div>
            </div>

            <div className="container relative flex min-h-0 flex-1 flex-col overflow-y-auto pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6">
              <nav aria-label={labels.nav}>
                <p aria-hidden="true" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-300">
                  {labels.menu}
                </p>
                <ul className="mt-3">
                  {items.map((item, i) => {
                    const active = pathname === item.href;
                    return (
                      <li
                        key={item.href}
                        className={`border-b border-white/[0.07] ${open ? "animate-fade-up" : ""}`}
                        style={{ animationDelay: `${80 + i * 45}ms` }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center gap-4 py-3.5"
                        >
                          <span
                            aria-hidden="true"
                            className={`w-6 text-xs font-semibold tabular-nums ${active ? "text-brass-300" : "text-white/35"}`}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`flex-1 text-[1.6rem] font-light tracking-tight transition-colors ${
                              active ? "text-brass-300" : "text-white group-hover:text-brass-300"
                            }`}
                          >
                            {item.label}
                          </span>
                          {active ? (
                            <span aria-hidden="true" className="mr-1.5 h-[7px] w-[7px] rounded-full bg-brass-400" />
                          ) : (
                            <ArrowUpRight
                              className="h-[18px] w-[18px] text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass-300"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Pushes the contact card to the bottom of the screen when there is room. */}
              <div aria-hidden="true" className="flex-1" />
              {/* Contact card: the number in full, both ways to reach us, and where to find us. */}
              <div
                className={`mt-8 w-full rounded-3xl bg-white/[0.05] p-5 sm:max-w-md ring-1 ring-inset ring-white/[0.09] ${open ? "animate-fade-up" : ""}`}
                style={{ animationDelay: `${80 + items.length * 45}ms` }}
              >
                <p className="text-xs text-white/60">{labels.needHelp}</p>
                <p className="mt-0.5 text-[1.45rem] font-semibold tabular-nums">{site.phone.display}</p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <a href={site.phone.href} className="btn-brass !px-3 !py-3">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {labels.call}
                  </a>
                  <a href={labels.whatsappHref} target="_blank" aria-describedby="new-tab-note" rel="noopener noreferrer" className="btn-whatsapp !px-3 !py-3">
                    <WhatsAppIcon className="h-4 w-4" />
                    {labels.whatsapp}
                  </a>
                </div>
                <a
                  href={site.mapsUrl}
                  target="_blank" aria-describedby="new-tab-note"
                  rel="noopener noreferrer"
                  className="mt-3.5 flex items-center gap-1.5 text-xs text-white/55 transition-colors hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-brass-300" aria-hidden="true" />
                  {site.address.street}, {site.address.city}
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

/** Faint arch outline behind the menu – the same motif as the page headers. */
function MenuArch() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 500"
      className="pointer-events-none absolute -right-32 top-24 w-[26rem] text-white/[0.04]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M40 500V200a160 160 0 0 1 320 0v300" />
      <path d="M80 500V205a120 120 0 0 1 240 0v295" />
      <path d="M120 500V210a80 80 0 0 1 160 0v290" />
    </svg>
  );
}
