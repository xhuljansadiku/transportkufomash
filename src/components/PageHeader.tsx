import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  homeLabel: string;
  children?: React.ReactNode;
};

export function PageHeader({ eyebrow, title, lead, homeLabel, children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-navy-900/[0.06] bg-ivory-100">
      <Arch />
      <div className="container relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-ink-muted">
          <Link href="/" className="hover:text-navy-900">
            {homeLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-ink-soft">
            {eyebrow}
          </span>
        </nav>
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h-display mt-5">{title}</h1>
          <p className="lead mt-6 max-w-2xl">{lead}</p>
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
