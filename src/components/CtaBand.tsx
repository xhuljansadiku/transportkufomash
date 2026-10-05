import Image from "next/image";
import doves from "@/assets/doves.jpg";
import { CallButtons } from "./CallButtons";

type Props = { title: string; text: string; callLabel: string; whatsappLabel: string };

export function CtaBand({ title, text, callLabel, whatsappLabel }: Props) {
  return (
    <section className="container py-16 sm:py-24">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
        <Image
          src={doves}
          alt=""
          fill
          sizes="(min-width: 1200px) 1150px, 100vw"
          className="-z-10 object-cover object-[80%_40%] opacity-[0.16] mix-blend-luminosity"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/40" />
        <div className="max-w-2xl">
          <h2 className="h-section !text-white">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{text}</p>
          <CallButtons callLabel={callLabel} whatsappLabel={whatsappLabel} variant="dark" className="mt-9" />
        </div>
      </div>
    </section>
  );
}
