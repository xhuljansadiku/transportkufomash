import type { CountryCode, ServicePriceId } from "@/config/site";
import type { WoodQuality } from "@/data/coffins";

export type ServiceId = "burial" | "transport" | "preparation" | "ceremonies" | "documents" | "advice" | "nordic";

type Meta = { title: string; description: string };
type Header = { eyebrow: string; title: string; lead: string };
type Item = { title: string; text: string };
export type Faq = { q: string; a: string };

export type SiteContent = {
  langName: string;
  meta: { siteName: string; tagline: string; defaultDescription: string };
  nav: {
    home: string;
    services: string;
    about: string;
    prices: string;
    coffins: string;
    faq: string;
    contact: string;
    privacy: string;
    menu: string;
    close: string;
    skip: string;
    language: string;
  };
  common: {
    call: string;
    callNow: string;
    whatsapp: string;
    email: string;
    writeUs: string;
    readMore: string;
    allServices: string;
    seePrices: string;
    seeCoffins: string;
    vatIncluded: string;
    onRequest: string;
    fromPrice: string;
    phone: string;
    address: string;
    breadcrumbHome: string;
  };
  countries: Record<CountryCode, string>;
  home: {
    meta: Meta;
    hero: { eyebrow: string; title: string; lead: string; points: string[]; badgeTitle: string; badgeText: string };
    steps: Header & { items: Item[] };
    services: Header;
    routes: Header & { fromLabel: string; toLabel: string; note: string };
    why: Header & { items: Item[] };
    staff: Header & { text: string; points: string[]; imageAlt: string };
    pricing: Header & { coffinsFrom: string };
    partner: { eyebrow: string; text: string };
    faq: Header;
    cta: { title: string; text: string };
  };
  services: {
    meta: Meta;
    header: Header;
    items: { id: ServiceId; anchor: string; title: string; short: string; paragraphs: string[]; bullets?: string[] }[];
    countriesTitle: string;
    countriesNote: string;
    imageAlt: Partial<Record<ServiceId, string>>;
  };
  about: {
    meta: Meta;
    header: Header;
    highlights: string[];
    whoTitle: string;
    paragraphs: string[];
    quote: string;
    values: Header & { items: Item[] };
    fixedPrice: Item;
    imageAlt: string;
  };
  prices: {
    meta: Meta;
    header: Header;
    intro: string;
    servicesTitle: string;
    items: Record<ServicePriceId, Item>;
    transport: Item;
    zinc: Item;
    coffins: Item & { cta: string };
    note: string;
  };
  coffins: {
    meta: Meta;
    header: Header;
    notes: string[];
    jumpTo: string;
    models: string;
    model: string;
    specs: {
      article: string;
      finish: string;
      length: string;
      width: string;
      height: string;
      weight: string;
      wood: string;
      handles: string;
      interior: string;
      details: string;
    };
    handles: { none: string; wood: string; metal: string };
    wood: Record<WoodQuality, string>;
    features: { mattress: string; lined: string; linedFull: string; hiddenScrews: string };
    interiorNone: string;
    pieces: string;
    zinc: Item;
    ask: Item;
  };
  faq: {
    meta: Meta;
    header: Header;
    groups: { title: string; items: Faq[] }[];
    stillQuestions: Item;
  };
  contact: {
    meta: Meta;
    header: Header;
    urgent: Item;
    detailsTitle: string;
    responseTime: string;
    form: {
      title: string;
      lead: string;
      name: string;
      phone: string;
      email: string;
      topic: string;
      topics: string[];
      message: string;
      messagePlaceholder: string;
      required: string;
      optional: string;
      submit: string;
      sending: string;
      success: string;
      successText: string;
      error: string;
      notConfigured: string;
      invalid: string;
      privacy: string;
      privacyLink: string;
    };
    map: { title: string; show: string; notice: string; open: string };
  };
  privacy: {
    meta: Meta;
    header: Header;
    updated: string;
    sections: { title: string; body: string[] }[];
  };
  footer: { about: string; navTitle: string; contactTitle: string; rights: string; orgNr: string };
  notFound: { title: string; text: string; back: string };
};
