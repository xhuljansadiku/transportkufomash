import { Phone } from "lucide-react";
import { getLocale } from "next-intl/server";
import { site, whatsappHref } from "@/config/site";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { WhatsAppIcon } from "./BrandIcons";

type Props = {
  callLabel: string;
  whatsappLabel: string;
  variant?: "default" | "dark";
  className?: string;
};

export async function CallButtons({ callLabel, whatsappLabel, variant = "default", className = "" }: Props) {
  const t = getContent((await getLocale()) as Locale);
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={site.phone.href} className={variant === "dark" ? "btn-brass" : "btn-primary"}>
        <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
        {/* The icon says "call"; the label stays for screen readers only. */}
        <span className="sr-only">{callLabel}:</span>
        <span className="whitespace-nowrap">{site.phone.display}</span>
      </a>
      {/* Pre-filled first message: a grieving family shouldn't have to think how to start. */}
      <a href={whatsappHref(t.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
        <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
        {whatsappLabel}
      </a>
    </div>
  );
}
