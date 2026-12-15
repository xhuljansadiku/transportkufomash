import { Info, Phone, Plane } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ScrollSpy } from "@/components/ScrollSpy";
import { site } from "@/config/site";
import { getContent } from "@/content";
import type { SiteContent } from "@/content/types";
import { coffinFamilies, zincCoffin, type Coffin } from "@/data/coffins";
import type { Locale } from "@/i18n/routing";
import { formatSek } from "@/lib/format";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/coffins", getContent(locale).coffins.meta);
}

export default async function CoffinsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const k = t.coffins;

  return (
    <>
      <PageHeader {...k.header} homeLabel={t.common.breadcrumbHome} href="/coffins">
        <ul className="mt-8 space-y-2.5">
          {k.notes.map((n) => (
            <li key={n} className="flex flex-col items-center gap-2 text-center text-[0.95rem] leading-relaxed text-ink-soft sm:flex-row sm:items-start sm:gap-2.5 sm:text-left">
              <Info className="mt-1 h-4 w-4 shrink-0 text-brass-500" aria-hidden="true" />
              <span className="whitespace-pre-line">{n}</span>
            </li>
          ))}
        </ul>
      </PageHeader>

      {/* The chip of the category in view is highlighted while scrolling (ScrollSpy). */}
      <nav
        id="coffin-nav"
        aria-label={k.jumpTo}
        className="sticky top-[4.5rem] z-30 border-b border-navy-900/[0.06] bg-ivory-50/90 backdrop-blur-md sm:top-20"
      >
        <div className="container flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] lg:flex-wrap lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          {coffinFamilies.map((f) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              className="shrink-0 rounded-full border border-navy-900/10 bg-white px-4 py-1.5 text-sm font-medium text-navy-900 transition hover:-translate-y-px hover:border-navy-900/30 data-[active]:border-navy-800 data-[active]:bg-navy-800 data-[active]:text-white"
            >
              {f.name[locale]}
            </a>
          ))}
          <a
            href="#zink"
            className="shrink-0 rounded-full border border-navy-900/10 bg-white px-4 py-1.5 text-sm font-medium text-navy-900 transition hover:-translate-y-px hover:border-navy-900/30 data-[active]:border-navy-800 data-[active]:bg-navy-800 data-[active]:text-white"
          >
            {k.zinc.title}
          </a>
        </div>
      </nav>
      <ScrollSpy navId="coffin-nav" />

      <div className="container space-y-20 py-16 sm:space-y-24 sm:py-20">
        {coffinFamilies.map((family) => (
          <section key={family.id} id={family.id} aria-labelledby={`${family.id}-title`} className="scroll-mt-40">
            <div data-reveal className="flex flex-col gap-4 border-b border-navy-900/10 pb-6 text-center sm:text-left lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 id={`${family.id}-title`} className="h-section">
                  {family.name[locale]}
                </h2>
                <ul className="mx-auto mt-3 max-w-3xl space-y-1 text-ink-soft sm:mx-0">
                  {/* One sentence per line. */}
                  {family.points[locale]
                    .flatMap((p) => p.split(/(?<=[.!?])\s+(?=\p{Lu})/u))
                    .map((sentence) => (
                      <li key={sentence}>{sentence}</li>
                    ))}
                </ul>
              </div>
              <p className="shrink-0 text-sm font-medium text-ink-muted">
                {family.coffins.length} {family.coffins.length === 1 ? k.model : k.models}
              </p>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {family.coffins.map((coffin, i) => (
                <li key={coffin.slug} data-reveal style={{ "--d": (i % 3) + 1 } as CSSProperties}>
                  <CoffinCard coffin={coffin} locale={locale} t={t} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section id="zink" aria-labelledby="zink-title" className="scroll-mt-40">
          <div data-reveal className="grid items-center gap-8 rounded-[2rem] bg-navy-900 p-8 text-center text-white sm:p-12 sm:text-left lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Plane className="mx-auto h-9 w-9 text-brass-300 sm:mx-0" strokeWidth={1.5} aria-hidden="true" />
              <h2 id="zink-title" className="h-section mt-5 !text-white">
                {k.zinc.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">{k.zinc.text}</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="font-sans text-5xl font-semibold">{formatSek(zincCoffin.price)}</p>
              <p className="mt-2 text-sm text-white/60">
                {t.common.vatIncluded} · {k.specs.article}: {zincCoffin.article}
              </p>
            </div>
          </div>
        </section>

        <section data-reveal className="card flex flex-col items-center justify-between gap-6 p-8 text-center sm:items-start sm:p-10 sm:text-left md:flex-row md:items-center">
          <div>
            <h2 className="text-[2rem] font-semibold">{k.ask.title}</h2>
            <p className="mt-2 text-ink-soft">{k.ask.text}</p>
          </div>
          <a href={site.phone.href} className="btn-primary shrink-0">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phone.display}
          </a>
        </section>
      </div>
    </>
  );
}

function CoffinCard({ coffin, locale, t }: { coffin: Coffin; locale: Locale; t: SiteContent }) {
  const k = t.coffins;
  const features = [
    coffin.linedLid ? k.features.linedFull : coffin.linedBottom ? k.features.lined : null,
    coffin.mattress ? k.features.mattress : null,
    coffin.hiddenScrews ? k.features.hiddenScrews : null,
  ].filter(Boolean) as string[];

  const handles =
    coffin.handles === "none"
      ? k.handles.none
      : `${k.handles[coffin.handles]}${coffin.handleCount ? `, ${coffin.handleCount} ${k.pieces}` : ""}`;

  const specs: [string, string][] = [
    [k.specs.article, coffin.article],
    [k.specs.finish, coffin.finish[locale]],
    [k.specs.length, `${coffin.lengthCm} cm`],
    [k.specs.width, `${coffin.widthCm} cm`],
    [k.specs.height, `${coffin.heightCm} cm`],
    [k.specs.weight, `${coffin.weightKg} kg`],
    [k.specs.wood, k.wood[coffin.wood]],
    [k.specs.handles, handles],
    [k.specs.interior, coffin.linedLid ? k.features.linedFull : coffin.linedBottom ? k.features.lined : k.interiorNone],
  ];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/[0.08] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="border-b border-navy-900/[0.05] bg-white">
        <Image
          src={`/images/kistor/${coffin.slug}.webp`}
          alt={`${coffin.name}, ${coffin.finish[locale]}`}
          width={960}
          height={540}
          sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
          className="w-full transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-sans text-lg font-semibold !text-navy-900">{coffin.name}</h3>
            <p className="text-sm text-ink-muted">{coffin.finish[locale]}</p>
          </div>
          <p className="shrink-0 text-right">
            <span className="whitespace-nowrap font-sans text-[1.65rem] font-semibold leading-none text-navy-900">
              {formatSek(coffin.price)}
            </span>
            <span className="mt-1 block text-[0.7rem] uppercase tracking-wider text-ink-muted">{t.common.vatIncluded}</span>
          </p>
        </div>
        {features.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {features.map((f) => (
              <li key={f} className="rounded-full bg-ivory-100 px-2.5 py-1 text-xs font-medium text-navy-800">
                {f}
              </li>
            ))}
          </ul>
        )}
        <details className="group/details mt-auto pt-5">
          <summary className="cursor-pointer list-none py-1 text-sm font-semibold text-navy-800 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
            <span className="group-open/details:hidden">+ </span>
            <span className="hidden group-open/details:inline">– </span>
            {k.specs.details}
          </summary>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
            {specs.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-ink-muted">{label}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </article>
  );
}
