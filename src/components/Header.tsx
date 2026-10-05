import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { FacebookIcon } from "./BrandIcons";
import { Logo } from "./Logo";
import { DesktopNav, LanguageSwitcher, MobileNav, type NavItem } from "./Navigation";

export function Header({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const items: NavItem[] = [
    { href: "/services", label: t.nav.services },
    { href: "/prices", label: t.nav.prices },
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
      <div className="hidden bg-navy-950 text-[0.83rem] text-white/75 md:block">
        <div className="container flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
              <MapPin className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
              {site.address.street}, {site.address.postalCode} {site.address.city}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
              {site.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <LanguageSwitcher labels={languages} light />
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="Facebook">
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-navy-900/[0.06] bg-ivory-50/90 backdrop-blur-md supports-[backdrop-filter]:bg-ivory-50/75">
        <div className="container flex h-[4.5rem] items-center justify-between gap-4 sm:h-20">
          <Logo tagline={t.meta.tagline} />
          <DesktopNav items={items} />
          <div className="flex items-center gap-2">
            <a href={site.phone.href} className="btn-primary hidden whitespace-nowrap !px-5 !py-3 sm:inline-flex">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone.display}
            </a>
            <a
              href={site.phone.href}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 text-white sm:hidden"
              aria-label={`${t.common.call} ${site.phone.display}`}
            >
              <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
            </a>
            <MobileNav
              items={[{ href: "/", label: t.nav.home }, ...items]}
              languages={languages}
              labels={{ menu: t.nav.menu, close: t.nav.close, call: t.common.call, whatsapp: t.common.whatsapp }}
            />
          </div>
        </div>
      </header>
    </>
  );
}
