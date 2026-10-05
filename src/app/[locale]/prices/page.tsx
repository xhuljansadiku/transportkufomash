import { ArrowRight, Info, Plane, Truck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { servicePrices, type ServicePriceId } from "@/config/site";
import { getContent } from "@/content";
import { coffinCount, coffinFamilies, lowestCoffinPrice, zincCoffin } from "@/data/coffins";
import { Link } from "@/i18n/navigation";
import { formatSek } from "@/lib/format";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/prices", getContent(locale).prices.meta);
}

const previewSlugs = ["sandholm-natur", "kullamark-duvbla", "hogtorn-mahogny"];

export default async function PricesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const p = t.prices;
  const preview = coffinFamilies.flatMap((f) => f.coffins).filter((c) => previewSlugs.includes(c.slug));

  return (
    <>
      <PageHeader {...p.header} homeLabel={t.common.breadcrumbHome} />

      <section className="container py-16 sm:py-24">
        <p className="max-w-3xl text-[1.06rem] leading-relaxed text-ink-soft">{p.intro}</p>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h-section">{p.servicesTitle}</h2>
            <ul className="card mt-8 divide-y divide-navy-900/[0.07] p-2 sm:p-3">
              {(Object.keys(servicePrices) as ServicePriceId[]).map((id) => (
                <li
                  key={id}
                  className="flex flex-col gap-2 px-4 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-5"
                >
                  <div>
                    <h3 className="font-sans text-lg font-semibold !text-navy-900">{p.items[id].title}</h3>
                    <p className="mt-1.5 max-w-md text-[0.95rem] leading-relaxed text-ink-muted">{p.items[id].text}</p>
                  </div>
                  <p className="shrink-0 whitespace-nowrap sm:text-right">
                    <span className="font-serif text-[1.9rem] font-semibold text-navy-900">{formatSek(servicePrices[id])}</span>
                    <span className="block text-xs uppercase tracking-wider text-ink-muted">{t.common.vatIncluded}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-start gap-2 text-sm text-ink-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {p.note}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-5 lg:pt-[4.6rem]">
            <div className="rounded-3xl bg-navy-900 p-8 text-white">
              <Truck className="h-8 w-8 text-brass-300" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 text-[1.9rem] font-semibold !text-white">{p.transport.title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{p.transport.text}</p>
              <p className="mt-6 inline-flex rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brass-300">
                {t.common.onRequest}
              </p>
            </div>
            <div className="card p-8">
              <div className="flex items-start justify-between gap-4">
                <Plane className="h-8 w-8 text-brass-500" strokeWidth={1.5} aria-hidden="true" />
                <p className="text-right">
                  <span className="font-serif text-[1.9rem] font-semibold text-navy-900">{formatSek(zincCoffin.price)}</span>
                  <span className="block text-xs text-ink-muted">Art. {zincCoffin.article}</span>
                </p>
              </div>
              <h3 className="mt-4 text-[1.7rem] font-semibold">{p.zinc.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.zinc.text}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">{t.nav.coffins}</p>
            <h2 className="h-section mt-4">{p.coffins.title}</h2>
            <p className="lead mt-5">{p.coffins.text}</p>
            <p className="mt-6 font-semibold text-navy-900">
              {coffinCount} {t.coffins.models} · {t.common.fromPrice} {formatSek(lowestCoffinPrice)}
            </p>
            <Link href="/coffins" className="btn-primary mt-8">
              {p.coffins.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {preview.map((c) => (
              <li key={c.slug} className="overflow-hidden rounded-3xl border border-navy-900/[0.07] bg-white">
                <Image src={`/images/kistor/${c.slug}.webp`} alt={c.name} width={480} height={270} className="w-full" />
                <div className="border-t border-navy-900/[0.06] px-5 py-4">
                  <p className="font-semibold text-navy-900">{c.name}</p>
                  <p className="text-sm text-ink-muted">{formatSek(c.price)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={t.home.cta.title} text={t.home.cta.text} callLabel={t.common.callNow} whatsappLabel={t.common.whatsapp} />
    </>
  );
}
