// Business details used across the whole site. Change them here only.
export const site = {
  name: "Begravningsbyrå Kosova",
  url: "https://www.transportkufomash.se",
  phone: {
    href: "tel:+46729004077",
    display: "+46 72 900 40 77",
  },
  whatsapp: "https://wa.me/46729004077",
  email: "info@bgkosova.se",
  address: {
    street: "Borgmästaregatan 6",
    postalCode: "261 32",
    city: "Landskrona",
    country: "SE",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Borgm%C3%A4staregatan+6%2C+261+32+Landskrona",
  mapsEmbed: "https://www.google.com/maps?q=Borgm%C3%A4staregatan+6,+261+32+Landskrona&output=embed",
  facebook: "https://www.facebook.com/profile.php?id=61588189567756",
  // Company details required on the website (lag om elektronisk handel; aktiebolagslagen for an AB).
  legalName: "Begravningsbyrå Kosova AB",
  orgNumber: "559584-1007",
  // Registered seat (säte) of the AB.
  seat: "Landskrona",
  // Swedish VAT number (SE + org.nr + 01), verified in the EU VIES register on 2026-12-15.
  vatNumber: "SE559584100701",
} as const;

/** WhatsApp chat link, optionally with a pre-filled first message. */
export function whatsappHref(message?: string) {
  return message ? `${site.whatsapp}?text=${encodeURIComponent(message)}` : site.whatsapp;
}

export const fromCountries = ["SE", "NO", "DK", "FI"] as const;
export const toCountries = ["XK", "AL", "MK", "ME", "RS", "HR", "BA"] as const;
export type CountryCode = (typeof fromCountries)[number] | (typeof toCountries)[number];
