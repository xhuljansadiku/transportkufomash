import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  MapPin,
  Phone,
  Plane,
  Timer,
} from "lucide-react";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import doveSky from "@/assets/white-dove-sky.jpg";
import imam from "@/assets/imam.jpg";
import partnerLogo from "@/assets/partner-atdheu.png";
import heroPhoto from "@/assets/doves.jpg";
// doves.jpg with softly extended sky above and below, so both birds fit the tall desktop crop.
import heroPhotoTall from "@/assets/doves-hero.jpg";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { CallButtons } from "@/components/CallButtons";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { fromCountries, site, toCountries, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  return { ...pageMetadata(locale, "/", t.home.meta), title: { absolute: `${t.home.meta.title} | Begravningsbyrå Kosova` } };
}


export default async function HomePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const h = t.home;
  const homeServices = t.services.items.filter((s) => s.id !== "nordic");
  const [general, transport] = t.faq.groups;
  // New information only: price and speed are already covered higher up on the page.
  const faqTeaser = [general.items[0], transport.items[3], general.items[2], transport.items[5]];

  return (
    <>
      {/* Hero: doves photo on the right (both birds visible), fading into ivory behind the text. */}
      <section className="screen relative isolate overflow-hidden bg-ivory-50">
        {/* Desktop photo: fills the right ~62%; the left and bottom edges fade into the page so the text stays clean
            and the next section follows on without a hard line. */}
        <div aria-hidden="true" className="absolute inset-y-0 left-[38%] right-0 -z-10 hidden animate-settle lg:block">
          <Image
            src={heroPhotoTall}
            alt=""
            fill
            loading="eager"
            placeholder="blur"
            // React preloads eager images on every screen: below lg (where this photo is hidden) the 1px size picks the tiniest file.
            sizes="(min-width: 1024px) 62vw, 1px"
            className="object-cover object-[60%_50%]"
          />
          <div className="absolute inset-y-0 -left-px w-1/3 bg-gradient-to-r from-ivory-50 via-ivory-50/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ivory-50 to-transparent" />
        </div>

        <div className="container grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:flex-1 lg:grid-cols-12 lg:pb-24 lg:pt-16 short:lg:!pb-16 short:lg:!pt-8">
          {/* Entrance in reading order: eyebrow, title, lead, buttons, notes. */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="eyebrow eyebrow-center animate-fade-up lg:after:hidden">
              <span>
                {site.name}
                <span className="hidden sm:inline"> · {site.address.city}</span>
              </span>
            </p>
            <h1 className="h-display mt-5 animate-fade-up [animation-delay:90ms] xl:text-[4.5rem] short:!text-[3.5rem]">{h.hero.title}</h1>
            {/* whitespace-pre-line: a "\n" in the content starts a new line. */}
            <p className="lead mx-auto mt-6 max-w-xl animate-fade-up whitespace-pre-line [animation-delay:180ms] lg:mx-0">{h.hero.lead}</p>
            <CallButtons
              first
              callLabel={t.common.callNow}
              whatsappLabel={t.common.whatsapp}
              className="mt-8 animate-fade-up [animation-delay:270ms] sm:justify-center lg:justify-start" />
            <ul className="mt-6 flex animate-fade-up flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-navy-900 [animation-delay:360ms] lg:justify-start">
              {h.hero.note.split(" · ").map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-brass-600" strokeWidth={2.5} aria-hidden="true" />
                  {item}
                </li>
              ))}
              {/* For families who would rather write than call: the form on the contact page. */}
              <li className="basis-full sm:basis-auto">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-1 py-1 font-semibold text-navy-800 underline underline-offset-4 decoration-navy-800/25 hover:decoration-navy-800"
                >
                  {h.hero.writeLink}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Below lg the photo sits under the text as a panel; from lg only the badge shows, over the background photo. */}
          <div className="relative lg:col-span-5 lg:col-start-8 lg:self-end">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-black/5 sm:aspect-[2/1] lg:hidden">
              <Image
                src={heroPhoto}
                alt={h.hero.imageAlt}
                fill
                // Often the largest thing on a phone's first screen (LCP): load it straight away, not lazily.
                loading="eager"
                placeholder="blur"
                // Hidden from lg up, so there the 1px size picks the tiniest file.
                sizes="(min-width: 1024px) 1px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2.5rem)"
                className="object-cover object-[50%_45%]"
              />
            </div>
            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-4 text-left shadow-lift ring-1 ring-black/5 lg:static lg:ml-auto lg:w-max lg:translate-x-0 lg:animate-fade-up lg:[animation-delay:650ms]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass-400 text-navy-950">
                <Timer className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="whitespace-nowrap leading-tight">
                <span className="block text-[0.95rem] font-semibold text-navy-900">{h.hero.badgeTitle}</span>
                <span className="mt-0.5 block text-xs text-ink-muted">{h.hero.badgeText}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Desktop: the hero fills the screen, so a quiet cue shows there is more below. */}
        <a
          href="#steps"
          aria-label={h.steps.eyebrow}
          className="absolute bottom-7 left-[calc(50%-1.375rem)] hidden h-11 w-11 animate-fade-up items-center justify-center rounded-full border border-navy-900/15 bg-white/70 text-navy-800 backdrop-blur transition [animation-delay:1s] hover:border-navy-900/30 hover:bg-white lg:flex"
        >
          <ChevronDown className="h-5 w-5 animate-nudge" aria-hidden="true" />
        </a>
      </section>

      {/* What happens now */}
      <section id="steps" className="screen container py-16 sm:py-28 lg:py-16">
        <SectionHeading eyebrow={h.steps.eyebrow} title={h.steps.title} />
        {/* Timeline: vertical on small screens, horizontal from lg. Each step draws the line to the next one. */}
        {/* Phones: centred steps joined by a short line. sm: vertical timeline on the left. lg: horizontal. */}
        {/* Desktop hover: steps up to the one under the mouse fill in gold, one after another (globals.css, .steps). */}
        <ol className="steps mt-12 grid gap-4 sm:gap-8 lg:mt-16 lg:grid-cols-4">
          {h.steps.items.map((step, i) => {
            const first = i === 0;
            const last = i === h.steps.items.length - 1;
            return (
              <li
                key={step.title}
                data-reveal
                style={{ "--i": i, "--d": i + 1 } as CSSProperties}
                className="relative flex flex-col items-center text-center sm:flex-row sm:items-start sm:gap-5 sm:text-left lg:block"
              >
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-6 left-[23.5px] top-14 hidden w-px bg-brass-300/70 sm:block lg:-right-6 lg:bottom-auto lg:left-[4.5rem] lg:top-8 lg:h-px lg:w-auto"
                  >
                    <span className="step-fill absolute inset-0 hidden bg-brass-500 lg:block" />
                  </span>
                )}
                <span
                  className={`step-dot relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-sans text-lg font-semibold lg:h-16 lg:w-16 lg:text-xl ${
                    first ? "bg-brass-400 text-navy-950" : "bg-white text-navy-900 ring-1 ring-brass-300"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="step-body mt-4 max-w-sm sm:mt-0 sm:max-w-none sm:pt-2.5 lg:mt-7 lg:pt-0 lg:pr-6">
                  <h3 className="font-sans text-lg font-semibold !text-navy-900 lg:text-xl">{step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft lg:mt-2.5 lg:text-[1.05rem]">{step.text}</p>
                  {/* Step 1 is the family's only task, so it carries the number to act on. */}
                  {first && (
                    <a
                      href={site.phone.href}
                      className="mt-3 inline-flex items-center gap-2 whitespace-nowrap font-semibold text-navy-800 underline-offset-4 hover:underline"
                    >
                      <Phone className="h-4 w-4 text-brass-600" aria-hidden="true" />
                      {site.phone.display}
                    </a>
                  )}
                </div>
                {!last && <span aria-hidden="true" className="mt-4 h-8 w-px bg-brass-300/70 sm:hidden" />}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Services */}
      <section className="screen bg-white py-20 sm:py-28 lg:py-14 short:!py-6">
        <div className="container">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} lead={h.services.lead} />
            <Link href="/services" className="btn-outline shrink-0 self-center sm:self-start lg:self-auto">
              {t.common.allServices}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 short:!mt-6">
            {homeServices.map((s, i) => (
              <Link
                key={s.id}
                href={{ pathname: "/services", hash: s.anchor }}
                data-reveal
                style={{ "--d": (i % 3) + 1 } as CSSProperties}
                className="group flex flex-col rounded-3xl border border-navy-900/[0.08] bg-ivory-50 p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-navy-900/15 hover:bg-white hover:shadow-lift sm:p-7 sm:text-left short:!p-5"
              >
                {/* Phones: icon above the title. Desktop: icon beside the title so both rows fit one screen. */}
                <span className="flex flex-col items-center gap-4 sm:block lg:flex lg:flex-row lg:items-center lg:gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy-800 text-white transition-colors duration-300 group-hover:bg-brass-400 group-hover:text-navy-950 sm:h-12 sm:w-12">
                    <ServiceIcon id={s.id} className="h-6 w-6" />
                  </span>
                  <h3 className="text-[1.35rem] font-semibold leading-tight sm:mt-6 sm:text-[1.6rem] lg:mt-0 lg:text-[1.4rem]">{s.title}</h3>
                </span>
                <p className="mt-3 flex-1 whitespace-pre-line leading-relaxed text-ink-soft">{s.short}</p>
                <span className="mt-5 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-navy-800 sm:justify-start short:!mt-3">
                  {t.common.readMore}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Routes, with the Balkan partner who receives the deceased at the other end */}
      <section className="screen relative overflow-hidden bg-navy-900 text-white">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-white/[0.04]">
          <defs>
            <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.3" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
        <div className="container relative py-20 sm:py-28 lg:py-16">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={h.routes.eyebrow} title={h.routes.title} lead={h.routes.lead} light />
              <p data-reveal style={{ "--d": 1 } as CSSProperties} className="mt-6 text-center text-white/60 sm:text-left">
                {h.routes.note}
              </p>
            </div>
            <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto_1fr] lg:col-span-7">
              <CountryCard label={h.routes.fromLabel} countries={fromCountries.map((c) => t.countries[c])} delay={1} />
              <div data-reveal style={{ "--d": 2 } as CSSProperties} className="flex items-center justify-center sm:flex-col">
                <span className="h-px w-10 border-t border-dashed border-brass-300/60 sm:h-10 sm:w-px sm:border-l sm:border-t-0" />
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brass-400 text-navy-950 shadow-lift">
                  <Plane className="h-6 w-6 rotate-90 sm:rotate-0" aria-hidden="true" />
                </span>
                <span className="h-px w-10 border-t border-dashed border-brass-300/60 sm:h-10 sm:w-px sm:border-l sm:border-t-0" />
              </div>
              <CountryCard label={h.routes.toLabel} countries={toCountries.map((c) => t.countries[c])} highlight delay={3} />
            </div>
          </div>

          {/* Partner: part of the route story, so it closes this section instead of standing alone. */}
          <div data-reveal className="mt-16 flex flex-col items-center gap-6 border-t border-white/10 pt-10 text-center md:flex-row md:gap-10 md:text-left">
            <p className="eyebrow eyebrow-light shrink-0">{h.partner.eyebrow}</p>
            <span className="shrink-0 rounded-2xl bg-white px-5 py-3">
              <Image src={partnerLogo} alt={h.partner.logoAlt} className="h-auto w-48" />
            </span>
            <p className="max-w-xl text-white/70">{h.partner.text}</p>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="screen bg-white py-20 sm:py-28 lg:py-16 short:!py-8">
        <div className="container grid items-center gap-10 sm:grid-cols-12 lg:gap-16">
          <div className="sm:col-span-5">
            {/* Offset warm shape behind the photo gives depth without a heavy frame. */}
            <div data-reveal className="group relative mx-auto max-w-[18rem] sm:max-w-none">
              <div
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-ivory-200 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"
                aria-hidden="true"
              />
              <Image
                src={imam}
                alt={h.staff.imageAlt}
                placeholder="blur"
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 40vw, 18rem"
                className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top shadow-soft"
              />
            </div>
          </div>
          <div className="text-center sm:col-span-7 sm:text-left lg:max-w-2xl">
            <SectionHeading eyebrow={h.staff.eyebrow} title={h.staff.title} />
            <p data-reveal style={{ "--d": 1 } as CSSProperties} className="lead mt-6 whitespace-pre-line">
              {h.staff.text}
            </p>
            <Link
              href={{ pathname: "/services", hash: t.services.items.find((s) => s.id === "ceremonies")!.anchor }}
              className="link-arrow mt-8"
            >
              {t.common.readMore}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Personal fixed-price offer (no price list on the site) */}
      <section className="screen container py-14 sm:py-28 lg:py-10 short:!py-6">
        <div className="grid overflow-hidden rounded-[2rem] bg-ivory-100 lg:flex-1 lg:grid-cols-12">
          {/* Desktop: a quiet photo fills the left of the full-screen panel. */}
          <div data-reveal="zoom" className="relative hidden lg:col-span-5 lg:block">
            <Image
              src={doveSky}
              alt=""
              fill
              placeholder="blur"
              sizes="460px"
              className="object-cover object-[50%_70%]"
            />
          </div>
          <div className="grid gap-10 p-8 sm:p-12 lg:col-span-7 lg:content-center lg:p-16 xl:px-20 short:!gap-6 short:!py-10">
            <SectionHeading title={h.pricing.title} lead={h.pricing.lead} className="lg:[&_h2]:text-[3.25rem] short:[&_h2]:!text-[2.75rem]" />
            {/* Contact card: equal-width buttons, then the coffin catalogue as its own row. */}
            <div
              data-reveal
              data-call-cta=""
              style={{ "--d": 2 } as CSSProperties}
              className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-navy-900/[0.05] sm:p-6 lg:w-full lg:max-w-md"
            >
              <a href={site.phone.href} className="btn-primary w-full">
                <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
                <span className="sr-only">{t.common.callNow}:</span>
                <span className="whitespace-nowrap">{site.phone.display}</span>
              </a>
              <a
                href={whatsappHref(t.common.whatsappMessage)}
                target="_blank" aria-describedby="new-tab-note"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-3 w-full"
              >
                <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
                {t.common.whatsapp}
              </a>
              <Link
                href="/coffins"
                className="group mt-5 flex items-center gap-4 border-t border-navy-900/[0.07] px-1 pt-5 text-navy-900"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory-100 text-brass-600">
                  <BookOpen className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
                </span>
                <span className="flex-1 font-semibold">{t.common.seeCoffins}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="screen container pb-4 pt-6 sm:pb-8 sm:pt-28 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="text-center sm:text-left lg:col-span-4">
            <SectionHeading title={h.faq.title} />
            <Link href="/faq" className="link-arrow mt-8">
              {h.faq.allLink}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div data-reveal style={{ "--d": 1 } as CSSProperties} className="lg:col-span-8">
            <FaqList items={faqTeaser} />
          </div>
        </div>
      </section>

      <CtaBand title={h.cta.title} text={h.cta.text} callLabel={t.common.callNow} whatsappLabel={t.common.whatsapp} />
    </>
  );
}

function CountryCard({
  label,
  countries,
  highlight = false,
  delay = 0,
}: {
  label: string;
  countries: string[];
  highlight?: boolean;
  delay?: number;
}) {
  return (
    <div
      data-reveal
      style={{ "--d": delay } as CSSProperties}
      className={`rounded-3xl p-7 text-center sm:text-left ${highlight ? "bg-white text-navy-900" : "border border-white/15 bg-white/[0.04]"}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${highlight ? "text-brass-700" : "text-brass-300"}`}>
        {label}
      </p>
      <ul className="mx-auto mt-5 w-max max-w-full space-y-2.5 text-left sm:mx-0 sm:w-auto">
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
