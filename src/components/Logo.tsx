import Image from "next/image";
import logoMark from "@/assets/logo-mark.png";
import { Link } from "@/i18n/navigation";

export function Logo({ light = false }: { light?: boolean }) {
  // Both lines share one colour: navy on light backgrounds, white in the footer.
  const color = light ? "text-white" : "text-navy-900";
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Begravningsbyrå Kosova">
      <Image
        src={logoMark}
        alt=""
        width={48}
        height={48}
        priority
        className="h-11 w-11 rounded-xl ring-1 ring-black/5 sm:h-12 sm:w-12"
      />
      <span aria-hidden="true" className="inline-block w-max font-sans text-[1.2rem] leading-[1.1] sm:text-[1.35rem]">
        <span className={`block font-light tracking-tight ${color}`}>Begravningsbyrå</span>
        {/* Letters spread across the full width so both lines line up exactly. */}
        <span className={`flex justify-between font-bold ${color}`}>
          {Array.from("KOSOVA").map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </span>
      </span>
    </Link>
  );
}
