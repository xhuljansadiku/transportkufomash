import { ChevronRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  homeLabel: string;
  children?: React.ReactNode;
};

export async function PageHeader({ eyebrow, title, lead, homeLabel, children }: Props) {
  const t = getContent((await getLocale()) as Locale);
  return (
    <section className="hero-surface relative overflow-hidden border-b border-navy-900/[0.06]">
      <Arch />
      <div className="container relative py-14 sm:py-20">
        <nav aria-label={t.nav.breadcrumb} className="mb-8 flex items-center justify-center gap-1.5 text-sm text-ink-muted sm:justify-start">
          <Link href="/" className="hover:text-navy-900">
            {homeLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-ink-soft">
            {eyebrow}
          </span>
        </nav>
        <div className="mx-auto max-w-3xl animate-fade-up text-center sm:mx-0 sm:text-left">
          {/* The page name is already in the breadcrumb above, so no eyebrow label is repeated here. */}
          <h1 className="h-display">{title}</h1>
          <p className="lead mx-auto mt-6 max-w-2xl whitespace-pre-line sm:mx-0">{lead}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Soft arch outline – echoes the arched hero image. */
function Arch() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 500"
      className="pointer-events-none absolute -right-24 top-1/2 hidden h-[140%] -translate-y-1/2 text-navy-900/[0.05] md:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M40 500V200a160 160 0 0 1 320 0v300" />
      <path d="M80 500V205a120 120 0 0 1 240 0v295" />
      <path d="M120 500V210a80 80 0 0 1 160 0v290" />
    </svg>
  );
}
