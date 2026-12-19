import { BadgeCheck, Eye, Heart, Quote, Timer, Users, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import doves from "@/assets/doves.jpg";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { getContent } from "@/content";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/about", getContent(locale).about.meta);
}

const valueIcons: LucideIcon[] = [Heart, Timer, Eye, Users];

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const a = t.about;

  return (
    <>
      <PageHeader {...a.header} homeLabel={t.common.breadcrumbHome} href="/about">
        <ul className="mt-9 grid gap-3 sm:grid-cols-3">
          {a.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start justify-center gap-2.5 rounded-2xl bg-white/70 p-4 sm:justify-start text-[0.95rem] font-medium text-navy-900 ring-1 ring-navy-900/[0.06]"
            >
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass-500" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="container grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        {/* Left-aligned on phones too: four long paragraphs read badly when centred. */}
        <div data-reveal className="lg:col-span-7">
          <h2 className="h-section">{a.whoTitle}</h2>
          <div className="prose-body mt-8 text-[1.06rem] leading-relaxed text-ink-soft">
            {a.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="space-y-6 lg:col-span-5">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft">
            <Image
              src={doves}
              alt={a.imageAlt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </div>
          <figure data-reveal style={{ "--d": 1 } as CSSProperties} className="rounded-[2rem] bg-navy-900 p-8 text-center text-white sm:text-left">
            <Quote className="mx-auto h-8 w-8 text-brass-300 sm:mx-0" aria-hidden="true" />
            <blockquote className="mt-4 font-sans text-[1.7rem] font-medium leading-snug">{a.quote}</blockquote>
          </figure>
          <div data-reveal style={{ "--d": 2 } as CSSProperties} className="card p-8 text-center sm:text-left">
            <h3 className="text-2xl font-semibold">{a.fixedPrice.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{a.fixedPrice.text}</p>
          </div>
        </aside>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow={a.values.eyebrow} title={a.values.title} align="center" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <div
                  key={v.title}
                  data-reveal
                  style={{ "--d": i + 1 } as CSSProperties}
                  className="group rounded-3xl bg-ivory-100 p-7 text-center transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift sm:text-left"
                >
                  <Icon className="mx-auto h-7 w-7 text-brass-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 sm:mx-0" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-semibold">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand title={t.home.cta.title} text={t.home.cta.text} callLabel={t.common.callNow} whatsappLabel={t.common.whatsapp} />
    </>
  );
}
