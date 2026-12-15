import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CallButtons } from "@/components/CallButtons";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { getContent } from "@/content";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/faq", getContent(locale).faq.meta);
}

export default async function FaqPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const f = t.faq;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: f.groups.flatMap((g) =>
      g.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    ),
  };

  return (
    <>
      <PageHeader {...f.header} homeLabel={t.common.breadcrumbHome} href="/faq" />

      <div className="container grid gap-14 py-16 sm:py-24 lg:grid-cols-12">
        <div className="space-y-16 lg:col-span-8">
          {f.groups.map((group, gi) => (
            <section key={group.title} aria-labelledby={`faq-${gi}`} data-reveal>
              <h2 id={`faq-${gi}`} className="mb-4 text-center text-[2rem] font-semibold sm:text-left">
                {group.title}
              </h2>
              <FaqList items={group.items} defaultOpen={gi === 0 ? 0 : -1} />
            </section>
          ))}
        </div>
        <aside className="lg:col-span-4">
          <div
            data-reveal
            style={{ "--d": 1 } as CSSProperties}
            className="rounded-[2rem] bg-navy-900 p-8 text-center text-white sm:text-left lg:sticky lg:top-28"
          >
            <h2 className="text-[1.9rem] font-semibold !text-white">{f.stillQuestions.title}</h2>
            <p className="mt-3 leading-relaxed text-white/75">{f.stillQuestions.text}</p>
            <CallButtons
              callLabel={t.common.call}
              whatsappLabel={t.common.whatsapp}
              variant="dark"
              className="mt-7 !flex-col [&>a]:w-full"
            />
          </div>
        </aside>
      </div>

      <JsonLd data={faqSchema} />
    </>
  );
}
