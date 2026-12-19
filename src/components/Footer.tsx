import { Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { AppPathname, Locale } from "@/i18n/routing";
import { FacebookIcon, WhatsAppIcon } from "./BrandIcons";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const links: { href: AppPathname; label: string }[] = [
    { href: "/services", label: t.nav.services },
    { href: "/coffins", label: t.nav.coffins },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 pb-24 text-white/75 lg:pb-0">
      <div className="container grid gap-12 py-16 text-center md:grid-cols-12 md:text-left lg:py-20">
        <div className="flex flex-col items-center md:col-span-5 md:items-start">
          <Logo light />
          <p className="mt-6 max-w-sm leading-relaxed">{t.footer.about}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.facebook}
              target="_blank" aria-describedby="new-tab-note"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-white/40 hover:text-white"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={whatsappHref(t.common.whatsappMessage)}
              target="_blank" aria-describedby="new-tab-note"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-white/40 hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav aria-label={t.footer.navTitle} className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.16em] !text-white">{t.footer.navTitle}</h2>
          {/* Phones: links flow side by side (3 rows instead of 5); md+: a column. */}
          <ul className="mt-4 flex flex-wrap justify-center gap-x-5 md:block md:space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.16em] !text-white">{t.footer.contactTitle}</h2>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={site.phone.href} className="flex items-start justify-center gap-3 transition hover:text-white md:justify-start">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass-300" aria-hidden="true" />
                <span className="text-lg font-semibold text-white">{site.phone.display}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-start justify-center gap-3 transition hover:text-white md:justify-start">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-brass-300" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank" aria-describedby="new-tab-note"
                rel="noopener noreferrer"
                className="flex items-start justify-center gap-3 transition hover:text-white md:justify-start"
              >
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-brass-300" aria-hidden="true" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center gap-5 py-8 text-center text-sm text-white/50 sm:flex-row sm:justify-between sm:gap-3 sm:py-6 sm:text-left lg:pr-24">
          <div className="min-w-0 space-y-4 sm:space-y-1">
            <p>
              {/* Phones: company name on its own line, the rights line below it. */}
              <span className="block font-medium text-white/70 sm:inline sm:font-normal sm:text-white/50">
                © {year} {site.legalName}.
              </span>{" "}
              <span className="mt-0.5 block sm:mt-0 sm:inline">{t.footer.rights}</span>
            </p>
            {/* Legal company details (each shown once filled in src/config/site.ts).
                Phones: a small label/value table; wider screens: one line. */}
            <dl className="mx-auto w-full max-w-[17rem] space-y-1.5 border-y border-white/10 py-3 sm:mx-0 sm:flex sm:max-w-none sm:flex-wrap sm:gap-x-4 sm:gap-y-1 sm:space-y-0 sm:border-0 sm:py-0">
              {(
                [
                  { label: t.footer.orgNr, value: site.orgNumber },
                  { label: t.footer.seat, value: site.seat, colon: true },
                  { label: t.footer.vatNr, value: site.vatNumber },
                ] as { label: string; value: string; colon?: boolean }[]
              )
                .filter((item) => item.value)
                .map(({ label, value, colon }) => (
                  <div key={label} className="flex justify-between gap-6 whitespace-nowrap sm:block">
                    <dt className={`inline ${colon ? "sm:after:content-[':']" : ""}`}>{label}</dt>{" "}
                    <dd className="inline tabular-nums text-white/70 sm:text-white/50">{value}</dd>
                  </div>
                ))}
            </dl>
          </div>
          <Link href="/privacy" className="inline-block py-1.5 transition hover:text-white">
            {t.nav.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
