import { ChevronRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { AppPathname, Locale } from "@/i18n/routing";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/seo";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  homeLabel: string;
  /** The page's route, for the BreadcrumbList structured data. */
  href: AppPathname;
  children?: React.ReactNode;
};

export async function PageHeader({ eyebrow, title, lead, homeLabel, href, children }: Props) {
  const locale = (await getLocale()) as Locale;
  const t = getContent(locale);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeLabel, item: absoluteUrl(locale, "/") },
      { "@type": "ListItem", position: 2, name: eyebrow, item: absoluteUrl(locale, href) },
    ],
  };
  return (
    <section className="hero-surface relative overflow-hidden border-b border-navy-900/[0.06]">
      <Arch />
      <JsonLd data={breadcrumbs} />
      <div className="container relative py-14 sm:py-20">
        <nav aria-label={t.nav.breadcrumb} className="mb-8 flex animate-fade-up items-center justify-center gap-1.5 text-sm text-ink-muted sm:justify-start">
          <Link href="/" className="py-1 hover:text-navy-900">
            {homeLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-ink-soft">
            {eyebrow}
          </span>
        </nav>
        <div className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left">
          {/* The page name is already in the breadcrumb above, so no eyebrow label is repeated here. */}
          <h1 className="h-display animate-fade-up [animation-delay:90ms]">{title}</h1>
          <p className="lead mx-auto mt-6 max-w-2xl animate-fade-up whitespace-pre-line [animation-delay:180ms] sm:mx-0">{lead}</p>
          {children && <div className="animate-fade-up [animation-delay:270ms]">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** Soft arch outline – echoes the arched hero image. Each line draws itself in, outer to inner (globals.css, .arch-draw). */
function Arch() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 500"
      className="arch-draw pointer-events-none absolute -right-24 top-1/2 hidden h-[140%] -translate-y-1/2 text-navy-900/[0.05] md:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path pathLength={1} d="M40 500V200a160 160 0 0 1 320 0v300" />
      <path pathLength={1} d="M80 500V205a120 120 0 0 1 240 0v295" />
      <path pathLength={1} d="M120 500V210a80 80 0 0 1 160 0v290" />
    </svg>
  );
}
