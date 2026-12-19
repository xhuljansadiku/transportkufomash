import { MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import documents from "@/assets/documents.jpg";
import imam from "@/assets/imam.jpg";
import planeSunset from "@/assets/plane-sunset.jpg";
import planeTakeoff from "@/assets/plane-takeoff.jpg";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/ServiceIcon";
import { toCountries } from "@/config/site";
import { getContent } from "@/content";
import type { ServiceId } from "@/content/types";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/services", getContent(locale).services.meta);
}

const images: Partial<Record<ServiceId, { src: StaticImageData; position?: string }>> = {
  transport: { src: planeSunset },
  ceremonies: { src: imam, position: "object-top" },
  documents: { src: documents },
  nordic: { src: planeTakeoff },
};

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const s = t.services;

  return (
    <>
      <PageHeader {...s.header} homeLabel={t.common.breadcrumbHome} href="/services">
        {/* Phones: one swipeable row edge to edge. Larger screens: wrapped chips. */}
        <nav
          aria-label={s.header.eyebrow}
          className="-mx-5 mt-9 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {s.items.map((item) => (
            <a
              key={item.id}
              href={`#${item.anchor}`}
              className="shrink-0 rounded-full border border-navy-900/10 bg-white px-4 py-2 text-sm font-medium text-navy-900 transition hover:-translate-y-px hover:border-navy-900/30 hover:shadow-soft"
            >
              {item.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container space-y-6 py-16 sm:space-y-8 sm:py-24">
        {s.items.map((item, i) => {
          const image = images[item.id];
          const reversed = i % 2 === 1;
          return (
            <section
              key={item.id}
              id={item.anchor}
              aria-labelledby={`${item.anchor}-title`}
              data-reveal
              className="card group grid scroll-mt-28 overflow-hidden lg:grid-cols-2"
            >
              <div className={`relative min-h-[15rem] sm:min-h-[20rem] ${reversed ? "lg:order-2" : ""}`}>
                {image ? (
                  <Image
                    src={image.src}
                    alt={s.imageAlt[item.id] ?? ""}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 580px, 100vw"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${image.position ?? ""}`}
                  />
                ) : (
                  <IconPanel id={item.id} />
                )}
              </div>
              {/* Left-aligned on every screen: several paragraphs read badly when centred. */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                {/* Without a photo the icon panel already shows the icon, so it is not repeated here. */}
                {image && (
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-ivory-100 text-navy-800 transition-colors duration-300 group-hover:bg-navy-800 group-hover:text-white">
                    <ServiceIcon id={item.id} className="h-5 w-5" />
                  </span>
                )}
                <h2 id={`${item.anchor}-title`} className="text-[2rem] font-semibold leading-tight sm:text-[2.3rem]">
                  {item.title}
                </h2>
                <div className="prose-body mt-5 leading-relaxed text-ink-soft">
                  {item.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
                {item.id === "transport" && (
                  <div className="mt-8 rounded-2xl bg-ivory-100 p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brass-700">{s.countriesTitle}</p>
                    <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {toCountries.map((c) => (
                        <li key={c} className="flex items-center gap-2 font-medium text-navy-900">
                          <MapPin className="h-4 w-4 text-navy-400" aria-hidden="true" />
                          {t.countries[c]}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-ink-muted">{s.countriesNote}</p>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand title={t.home.cta.title} text={t.home.cta.text} callLabel={t.common.callNow} whatsappLabel={t.common.whatsapp} />
    </>
  );
}

function IconPanel({ id }: { id: ServiceId }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-navy-800">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 500"
        className="absolute h-[130%] text-white/[0.07]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M40 500V200a160 160 0 0 1 320 0v300" />
        <path d="M80 500V205a120 120 0 0 1 240 0v295" />
        <path d="M120 500V210a80 80 0 0 1 160 0v290" />
      </svg>
      <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-brass-300/40 bg-white/[0.04] text-brass-300">
        <ServiceIcon id={id} className="h-10 w-10" />
      </span>
    </div>
  );
}
