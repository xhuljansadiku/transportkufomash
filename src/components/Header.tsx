import { Phone } from "lucide-react";
import { site, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { Logo } from "./Logo";
import { DesktopNav, LanguageSwitcher, MobileNav, type NavItem } from "./Navigation";

export function Header({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const items: NavItem[] = [
    { href: "/services", label: t.nav.services },
    { href: "/coffins", label: t.nav.coffins },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];
  const languages = { sq: getContent("sq").langName, sv: getContent("sv").langName };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift"
      >
        {t.nav.skip}
      </a>
      <header className="sticky top-0 z-40 border-b border-navy-900/[0.07] bg-ivory-50/90 shadow-[0_10px_32px_-28px_rgba(20,19,50,.34)] backdrop-blur-xl supports-[backdrop-filter]:bg-ivory-50/85">
        <div className="container flex h-[4.5rem] items-center justify-between gap-3 sm:h-20 xl:gap-5">
          <Logo />
          <DesktopNav items={items} label={t.nav.mainNav} />
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div className="hidden sm:block">
              <LanguageSwitcher labels={languages} />
            </div>
            <a
              href={site.phone.href}
              className="hidden h-11 w-11 items-center justify-center rounded-full bg-navy-800 text-white transition-colors hover:bg-navy-900 sm:inline-flex xl:hidden"
              aria-label={`${t.common.call} ${site.phone.display}`}
            >
              <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
            </a>
            <a href={site.phone.href} className="btn-primary hidden whitespace-nowrap !px-4 !py-2.5 xl:inline-flex">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone.display}
            </a>
            <div className="sm:hidden">
              <LanguageSwitcher labels={languages} />
            </div>
            <MobileNav
              items={[{ href: "/", label: t.nav.home }, ...items]}
              languages={languages}
              labels={{
                menu: t.nav.menu,
                close: t.nav.close,
                nav: t.nav.mainNav,
                call: t.common.call,
                whatsapp: t.common.whatsapp,
                whatsappHref: whatsappHref(t.common.whatsappMessage),
              }}
            />
          </div>
        </div>
      </header>
    </>
  );
}
