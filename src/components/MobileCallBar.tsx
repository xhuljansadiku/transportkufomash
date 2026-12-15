import { Phone } from "lucide-react";
import { getLocale } from "next-intl/server";
import { site, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { WhatsAppIcon } from "./BrandIcons";
import { CallBarShell } from "./CallBarShell";

// Call/WhatsApp bar on phones – most families reach us in a hurry. CallBarShell keeps it from
// doubling up with the call buttons already on screen.
export async function MobileCallBar({ callLabel, whatsappLabel }: { callLabel: string; whatsappLabel: string }) {
  const t = getContent((await getLocale()) as Locale);
  return (
    <CallBarShell>
      <div className="mx-auto grid max-w-lg grid-cols-[1.6fr_1fr] gap-2.5">
        <a href={site.phone.href} className="btn-primary !px-4 !py-3">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {callLabel}
        </a>
        <a href={whatsappHref(t.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-4 !py-3">
          <WhatsAppIcon className="h-4 w-4" />
          {whatsappLabel}
        </a>
      </div>
    </CallBarShell>
  );
}
