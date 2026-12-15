import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { FacebookIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHeader } from "@/components/PageHeader";
import { site, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/contact", getContent(locale).contact.meta);
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const c = t.contact;

  const channels = [
    { href: site.phone.href, icon: Phone, label: t.common.phone, value: site.phone.display, external: false },
    { href: whatsappHref(t.common.whatsappMessage), icon: WhatsAppIcon, label: t.common.whatsapp, value: site.phone.display, external: true },
    { href: `mailto:${site.email}`, icon: Mail, label: t.common.email, value: site.email, external: false },
    {
      href: site.mapsUrl,
      icon: MapPin,
      label: t.common.address,
      value: `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
      external: true,
    },
  ];

  return (
    <>
      <PageHeader {...c.header} homeLabel={t.common.breadcrumbHome} href="/contact" />

      <div className="container grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-5">
          <a
            href={site.phone.href}
            data-call-cta="first"
            className="group block rounded-[2rem] bg-navy-900 p-7 text-center text-white transition duration-300 hover:-translate-y-0.5 hover:bg-navy-950 hover:shadow-lift sm:p-8 sm:text-left"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brass-300">{c.urgent.title}</p>
            <p className="mt-4 flex items-center justify-center gap-2.5 whitespace-nowrap font-sans text-[1.6rem] font-semibold leading-none min-[400px]:text-[1.9rem] sm:justify-start sm:gap-3 sm:text-[2.3rem]">
              <Phone className="h-6 w-6 shrink-0 origin-center text-brass-300 group-hover:animate-ring sm:h-7 sm:w-7" aria-hidden="true" />
              {site.phone.display}
            </p>
            <p className="mt-4 text-white/70">{c.urgent.text}</p>
          </a>

          <div data-call-cta="" className="card p-3">
            <h2 className="px-5 pb-1 pt-4 text-center font-sans text-sm sm:text-left font-semibold uppercase tracking-[0.14em] !text-ink-muted">
              {c.detailsTitle}
            </h2>
            <ul>
              {channels.map((ch) => (
                <li key={ch.label}>
                  <a
                    href={ch.href}
                    {...(ch.external ? { target: "_blank", rel: "noopener noreferrer", "aria-describedby": "new-tab-note" } : {})}
                    className="group flex items-center gap-4 rounded-2xl px-5 py-4 transition hover:bg-ivory-100"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory-100 text-navy-800 transition-colors duration-300 group-hover:bg-navy-800 group-hover:text-white">
                      <ch.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-ink-muted">{ch.label}</span>
                      <span className="block font-semibold text-navy-900">{ch.value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.facebook}
                  target="_blank" aria-describedby="new-tab-note"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl px-5 py-4 transition hover:bg-ivory-100"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory-100 text-navy-800 transition-colors duration-300 group-hover:bg-navy-800 group-hover:text-white">
                    <FacebookIcon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold text-navy-900">Facebook</span>
                </a>
              </li>
            </ul>
            <p className="flex items-center justify-center gap-2 px-5 pb-4 pt-2 text-sm text-ink-muted sm:justify-start">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {c.responseTime}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div data-reveal style={{ "--d": 1 } as CSSProperties} className="card p-7 sm:p-10">
            <h2 className="text-center text-[2rem] font-semibold sm:text-left">{c.form.title}</h2>
            <p className="mb-8 mt-2 text-center text-ink-soft sm:text-left">{c.form.lead}</p>
            <ContactForm labels={c.form} locale={locale} />
          </div>
        </div>
      </div>

      <section className="container pb-20 sm:pb-28">
        <div data-reveal>
          <h2 className="mb-6 text-center text-[2rem] font-semibold sm:text-left">{c.map.title}</h2>
          <MapEmbed labels={c.map} />
        </div>
      </section>
    </>
  );
}
