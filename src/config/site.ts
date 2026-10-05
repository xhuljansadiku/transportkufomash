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
  // Swedish organisation number – shown in the footer once filled in.
  orgNumber: "",
} as const;

// Fixed service prices in SEK, VAT (25 %) included.
export const servicePrices = {
  ceremony: 2500,
  preparation: 3500,
  coordination: 3500,
  graveSign: 1500,
} as const;

export type ServicePriceId = keyof typeof servicePrices;

export const fromCountries = ["SE", "NO", "DK", "FI"] as const;
export const toCountries = ["XK", "AL", "MK", "ME", "RS", "HR", "BA"] as const;
export type CountryCode = (typeof fromCountries)[number] | (typeof toCountries)[number];
