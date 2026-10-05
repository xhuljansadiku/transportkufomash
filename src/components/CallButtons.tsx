import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { WhatsAppIcon } from "./BrandIcons";

type Props = {
  callLabel: string;
  whatsappLabel: string;
  variant?: "default" | "dark";
  className?: string;
};

export function CallButtons({ callLabel, whatsappLabel, variant = "default", className = "" }: Props) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={site.phone.href} className={variant === "dark" ? "btn-brass" : "btn-primary"}>
        <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
        <span>
          {callLabel}: <span className="whitespace-nowrap">{site.phone.display}</span>
        </span>
      </a>
      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
        <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
        {whatsappLabel}
      </a>
    </div>
  );
}
