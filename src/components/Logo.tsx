import Image from "next/image";
import logoMark from "@/assets/logo-mark.png";
import { Link } from "@/i18n/navigation";

export function Logo({ tagline, light = false }: { tagline: string; light?: boolean }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Begravningsbyrå Kosova">
      <Image
        src={logoMark}
        alt=""
        width={48}
        height={48}
        priority
        className="h-11 w-11 rounded-xl shadow-soft ring-1 ring-black/5 sm:h-12 sm:w-12"
      />
      <span className="leading-none">
        <span
          className={`block max-w-[9.5rem] font-serif text-[1.2rem] font-semibold leading-[1.05] tracking-tight sm:max-w-none sm:text-[1.45rem] ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          Begravningsbyrå Kosova
        </span>
        <span
          className={`mt-1 hidden whitespace-nowrap text-[0.7rem] font-medium uppercase tracking-[0.14em] sm:block ${
            light ? "text-white/60" : "text-ink-muted"
          }`}
        >
          {tagline}
        </span>
      </span>
    </Link>
  );
}
