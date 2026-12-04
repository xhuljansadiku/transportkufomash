import { Phone } from "lucide-react";
import { getLocale } from "next-intl/server";
import { site, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { WhatsAppIcon } from "./BrandIcons";

// Always-visible call/WhatsApp bar on phones – most families reach us in a hurry.
export async function MobileCallBar({ callLabel, whatsappLabel }: { callLabel: string; whatsappLabel: string }) {
  const t = getContent((await getLocale()) as Locale);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgba(20,19,50,.25)] backdrop-blur md:hidden">
      <div className="grid grid-cols-[1.6fr_1fr] gap-2.5">
        <a href={site.phone.href} className="btn-primary !px-4 !py-3">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {callLabel}
        </a>
        <a href={whatsappHref(t.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-4 !py-3">
          <WhatsAppIcon className="h-4 w-4" />
          {whatsappLabel}
        </a>
      </div>
    </div>
  );
}
