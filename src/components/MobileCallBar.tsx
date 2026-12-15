import { Phone } from "lucide-react";
import { getLocale } from "next-intl/server";
import { site, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { WhatsAppIcon } from "./BrandIcons";
import { CallBarShell } from "./CallBarShell";

// Call/WhatsApp pill on phones – most families reach us in a hurry, and seeing the number itself
// is reassuring. CallBarShell keeps it from doubling up with the call buttons already on screen.
export async function MobileCallBar({ callLabel, whatsappLabel }: { callLabel: string; whatsappLabel: string }) {
  const t = getContent((await getLocale()) as Locale);
  return (
    <CallBarShell>
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-1.5 rounded-full bg-navy-800 p-1.5 shadow-[0_14px_32px_-10px_rgba(20,19,50,.6)] ring-1 ring-white/10">
        <a
          href={site.phone.href}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-full py-1 pl-1 pr-3 text-white outline-none transition active:bg-white/10 focus-visible:ring-2 focus-visible:ring-brass-300"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-brass-300">
            <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/65">{callLabel}</span>
            <span className="truncate text-[15px] font-semibold tabular-nums">{site.phone.display}</span>
          </span>
        </a>
        <a
          href={whatsappHref(t.common.whatsappMessage)}
          target="_blank" aria-describedby="new-tab-note"
          rel="noopener noreferrer"
          aria-label={whatsappLabel}
          title={whatsappLabel}
          className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-whatsapp text-white outline-none transition active:brightness-110 focus-visible:ring-2 focus-visible:ring-white"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </CallBarShell>
  );
}
