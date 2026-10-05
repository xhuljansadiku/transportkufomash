import {
  ArrowRight,
  Check,
  HeartHandshake,
  Languages,
  Layers,
  MapPin,
  Plane,
  ShieldCheck,
  Tag,
  Timer,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import doves from "@/assets/doves.jpg";
import imam from "@/assets/imam.jpg";
import partnerLogo from "@/assets/partner-atdheu.png";
import { CallButtons } from "@/components/CallButtons";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { fromCountries, servicePrices, toCountries } from "@/config/site";
import { getContent } from "@/content";
import { lowestCoffinPrice } from "@/data/coffins";
import { Link } from "@/i18n/navigation";
import { formatSek } from "@/lib/format";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  return { ...pageMetadata(locale, "/", t.home.meta), title: { absolute: `${t.home.meta.title} | Begravningsbyrå Kosova` } };
}

const whyIcons: LucideIcon[] = [Timer, Layers, HeartHandshake, Tag, Languages, ShieldCheck];

export default async function HomePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const h = t.home;
  const homeServices = t.services.items.filter((s) => s.id !== "nordic");
  const [general, transport] = t.faq.groups;
  const faqTeaser = [general.items[1], transport.items[2], transport.items[3], transport.items[4]];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory-100">
        <div className="container grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
          <div className="animate-fade-up lg:col-span-7">
            <p className="eyebrow">{h.hero.eyebrow}</p>
            <h1 className="h-display mt-5">{h.hero.title}</h1>
            <p className="lead mt-6 max-w-xl">{h.hero.lead}</p>
            <CallButtons callLabel={t.common.callNow} whatsappLabel={t.common.whatsapp} className="mt-9" />
            <ul className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-7">
              {h.hero.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[0.95rem] text-ink-soft">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-800/[0.07] text-navy-800">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-5">
            {/* Arch: the top radius equals half the max width, so CSS doesn't scale the bottom corners away. */}
            <div className="relative mx-auto aspect-[3/2] overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-black/5 lg:aspect-[4/5] lg:max-w-md lg:rounded-t-[14rem]">
              <Image
                src={doves}
                alt={t.about.imageAlt}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 448px, 100vw"
                className="object-cover object-[22%_50%]"
              />
            </div>
            <div className="absolute -bottom-6 left-4 flex max-w-[17rem] items-center gap-3.5 rounded-2xl bg-white p-4 pr-5 shadow-lift ring-1 ring-black/5 sm:left-8 lg:-left-6 lg:bottom-12">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass-400 text-navy-950">
                <Timer className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-navy-900">{h.hero.badgeTitle}</span>
                <span className="mt-0.5 block text-sm leading-snug text-ink-muted">{h.hero.badgeText}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* What happens now */}
      <section className="container py-20 sm:py-28">
        <SectionHeading eyebrow={h.steps.eyebrow} title={h.steps.title} lead={h.steps.lead} />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.steps.items.map((step, i) => (
            <li key={step.title} className="card relative flex gap-5 p-6 sm:block sm:p-7">
              <span className="font-serif text-4xl font-semibold leading-none text-brass-400 sm:text-5xl">0{i + 1}</span>
              <div>
                <h3 className="font-sans text-lg font-semibold !text-navy-900 sm:mt-5">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft sm:mt-2.5">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Services */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} lead={h.services.lead} />
            <Link href="/services" className="btn-outline shrink-0 self-start lg:self-auto">
              {t.common.allServices}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((s) => (
              <Link
                key={s.id}
                href={{ pathname: "/services", hash: s.anchor }}
                className="group flex flex-col rounded-3xl border border-navy-900/[0.08] bg-ivory-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-navy-900/15 hover:bg-white hover:shadow-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-white">
                  <ServiceIcon id={s.id} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-[1.6rem] font-semibold leading-tight">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                  {t.common.readMore}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Routes */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-white/[0.04]">
          <defs>
            <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.3" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
        <div className="container relative grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={h.routes.eyebrow} title={h.routes.title} lead={h.routes.lead} light />
            <p className="mt-6 text-white/60">{h.routes.note}</p>
          </div>
          <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto_1fr] lg:col-span-7">
            <CountryCard label={h.routes.fromLabel} countries={fromCountries.map((c) => t.countries[c])} />
            <div className="flex items-center justify-center sm:flex-col">
              <span className="h-px w-10 border-t border-dashed border-brass-300/60 sm:h-10 sm:w-px sm:border-l sm:border-t-0" />
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brass-400 text-navy-950 shadow-lift">
                <Plane className="h-6 w-6 rotate-90 sm:rotate-0" aria-hidden="true" />
              </span>
              <span className="h-px w-10 border-t border-dashed border-brass-300/60 sm:h-10 sm:w-px sm:border-l sm:border-t-0" />
            </div>
            <CountryCard label={h.routes.toLabel} countries={toCountries.map((c) => t.countries[c])} highlight />
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="container py-20 sm:py-28">
        <SectionHeading eyebrow={h.why.eyebrow} title={h.why.title} lead={h.why.lead} align="center" />
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {h.why.items.map((item, i) => {
            const Icon = whyIcons[i];
            return (
              <div key={item.title} className="border-t border-navy-900/10 pt-7">
                <Icon className="h-8 w-8 text-brass-500" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Staff */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -inset-3 -z-0 rounded-[2.4rem] bg-ivory-200 sm:-inset-4" aria-hidden="true" />
              <Image
                src={imam}
                alt={h.staff.imageAlt}
                placeholder="blur"
                sizes="(min-width: 1024px) 420px, 90vw"
                className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={h.staff.eyebrow} title={h.staff.title} />
            <p className="lead mt-6">{h.staff.text}</p>
            <ul className="mt-8 space-y-4">
              {h.staff.points.map((p) => (
                <li key={p} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brass-400/20 text-brass-700">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-[1.05rem] text-ink">{p}</span>
                </li>
              ))}
            </ul>
            <Link
              href={{ pathname: "/services", hash: t.services.items.find((s) => s.id === "ceremonies")!.anchor }}
              className="link-arrow mt-9"
            >
              {t.common.readMore}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={h.pricing.eyebrow} title={h.pricing.title} lead={h.pricing.lead} />
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/prices" className="btn-primary">
                {t.common.seePrices}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/coffins" className="btn-outline">
                {t.common.seeCoffins}
              </Link>
            </div>
          </div>
          <div className="card p-3 sm:p-4 lg:col-span-7">
            <ul className="divide-y divide-navy-900/[0.07]">
              {(Object.keys(servicePrices) as (keyof typeof servicePrices)[]).map((id) => (
                <li key={id} className="flex items-baseline justify-between gap-6 px-4 py-5">
                  <span>
                    <span className="block font-semibold text-navy-900">{t.prices.items[id].title}</span>
                    <span className="mt-1 block text-sm text-ink-muted">{t.prices.items[id].text}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-serif text-2xl font-semibold text-navy-900">
                    {formatSek(servicePrices[id])}
                  </span>
                </li>
              ))}
              <li className="flex items-baseline justify-between gap-6 rounded-2xl bg-ivory-100 px-4 py-5">
                <span className="font-semibold text-navy-900">{h.pricing.coffinsFrom}</span>
                <span className="shrink-0 whitespace-nowrap font-serif text-2xl font-semibold text-navy-900">
                  {formatSek(lowestCoffinPrice)}
                </span>
              </li>
            </ul>
            <p className="px-4 pb-2 pt-3 text-sm text-ink-muted">{t.prices.note}</p>
          </div>
        </div>
      </section>

      {/* Partner */}
      <section className="border-y border-navy-900/[0.06] bg-white">
        <div className="container flex flex-col items-center gap-6 py-12 text-center md:flex-row md:gap-12 md:text-left">
          <p className="eyebrow shrink-0">{h.partner.eyebrow}</p>
          <Image
            src={partnerLogo}
            alt="ATDHEU – Transport kufomash, Bestattungen & Überführungen"
            className="h-auto w-56 shrink-0"
          />
          <p className="max-w-xl text-ink-soft">{h.partner.text}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="container py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={h.faq.eyebrow} title={h.faq.title} />
            <Link href="/faq" className="link-arrow mt-8">
              {t.nav.faq}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqTeaser} />
          </div>
        </div>
      </section>

      <CtaBand title={h.cta.title} text={h.cta.text} callLabel={t.common.callNow} whatsappLabel={t.common.whatsapp} />
    </>
  );
}

function CountryCard({ label, countries, highlight = false }: { label: string; countries: string[]; highlight?: boolean }) {
  return (
    <div className={`rounded-3xl p-7 ${highlight ? "bg-white text-navy-900" : "border border-white/15 bg-white/[0.04]"}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${highlight ? "text-brass-600" : "text-brass-300"}`}>
        {label}
      </p>
      <ul className="mt-5 space-y-2.5">
        {countries.map((c) => (
          <li key={c} className="flex items-center gap-2.5 text-[1.05rem] font-medium">
            <MapPin className={`h-4 w-4 shrink-0 ${highlight ? "text-navy-400" : "text-white/40"}`} aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
