import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getContent } from "@/content";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

const UPDATED = "2026-12-14";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/privacy", getContent(locale).privacy.meta);
}

export default async function PrivacyPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  const p = t.privacy;

  return (
    <>
      <PageHeader {...p.header} homeLabel={t.common.breadcrumbHome} href="/privacy" />
      <div className="container py-16 sm:py-24">
        <div className="max-w-3xl space-y-12">
          {p.sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-[1.8rem] font-semibold">{s.title}</h2>
              <div className="prose-body mt-3 leading-relaxed text-ink-soft">
                {s.body.map((b) => (
                  <p key={b.slice(0, 32)}>{b}</p>
                ))}
              </div>
            </section>
          ))}
          <p className="text-sm text-ink-muted">
            {p.updated}{" "}
            <time dateTime={UPDATED}>{new Date(UPDATED).toLocaleDateString(locale === "sv" ? "sv-SE" : "sq-AL")}</time>
          </p>
        </div>
      </div>
    </>
  );
}
