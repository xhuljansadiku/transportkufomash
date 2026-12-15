import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { Inter } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { RevealObserver } from "@/components/Reveal";
import { fromCountries, site } from "@/config/site";
import { getContent } from "@/content";
import { routing } from "@/i18n/routing";
import { resolveLocale, type LocaleParams } from "@/lib/params";
import { absoluteUrl } from "@/lib/seo";
import "../globals.css";

const inter = Inter({
  // Albanian (ë, ç) and Swedish (å, ä, ö) are all in the "latin" subset; "latin-ext" was an extra 83 KB preload on every page.
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getContent(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.home.meta.title, template: `%s | ${site.name}` },
    description: t.meta.defaultDescription,
    applicationName: site.name,
    formatDetection: { telephone: false, address: false, email: false },
    // Carried over from the old site so Search Console / Bing stay verified.
    verification: {
      google: "eGR1lYeaht8WfwwVPuIgRzELCGvxmmpjrjZSPJ3lo5U",
      other: { "msvalidate.01": "21F905922983A7C0EEBD504E33FC17F2" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#292761",
};

export default async function LocaleLayout({ children, params }: LocaleParams & { children: React.ReactNode }) {
  const locale = await resolveLocale(params);
  const t = getContent(locale);

  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    alternateName: "Transport Kufomash",
    description: t.meta.defaultDescription,
    url: absoluteUrl(locale, "/"),
    logo: `${site.url}/logo.png`,
    image: `${site.url}/logo.png`,
    telephone: "+46729004077",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    hasMap: site.mapsUrl,
    areaServed: fromCountries.map((c) => ({ "@type": "Country", name: t.countries[c] })),
    knowsLanguage: ["sq", "sv"],
    sameAs: [site.facebook],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: "Transport Kufomash",
    url: absoluteUrl(locale, "/"),
    inLanguage: locale,
    publisher: { "@id": `${site.url}/#business` },
  };

  return (
    <html lang={locale} className={inter.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider>
          <Header locale={locale} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} />
          <MobileCallBar callLabel={t.common.call} whatsappLabel={t.common.whatsapp} />
          <BackToTop label={t.common.backToTop} />
          <RevealObserver />
          {/* Description for every link that opens a new tab (aria-describedby="new-tab-note"). */}
          <span id="new-tab-note" hidden>
            {t.common.newTab}
          </span>
        </NextIntlClientProvider>
        <JsonLd data={business} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}
