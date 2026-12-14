import Image from "next/image";
import logoMark from "@/assets/logo-mark.png";
import { Link } from "@/i18n/navigation";

export function Logo({ light = false }: { light?: boolean }) {
  // Both lines share one colour: white on the navy header and footer, navy on light backgrounds.
  const color = light ? "text-white" : "text-navy-900";
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Begravningsbyrå Kosova">
      {/* Gold-and-silver dove emblem (transparent PNG). The silver fades on light backgrounds, so it is only used on navy. */}
      <Image src={logoMark} alt="" width={52} height={52} priority className="h-12 w-12 shrink-0 sm:h-[3.25rem] sm:w-[3.25rem]" />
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
