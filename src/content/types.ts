import type { CountryCode } from "@/config/site";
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
    coffins: string;
    faq: string;
    contact: string;
    privacy: string;
    menu: string;
    close: string;
    skip: string;
    language: string;
    mainNav: string;
    breadcrumb: string;
    /** Heading of the contact card in the phone menu. */
    needHelp: string;
  };
  common: {
    call: string;
    callNow: string;
    whatsapp: string;
    whatsappMessage: string;
    /** Read by screen readers on links that open in a new tab or app. */
    newTab: string;
    backToTop: string;
    email: string;
    writeUs: string;
    readMore: string;
    allServices: string;
    seeCoffins: string;
    vatIncluded: string;
    phone: string;
    address: string;
    breadcrumbHome: string;
  };
  countries: Record<CountryCode, string>;
  home: {
    meta: Meta;
    hero: {
      title: string;
      lead: string;
      badgeTitle: string;
      badgeText: string;
      imageAlt: string;
      note: string;
      writeLink: string;
    };
    steps: Omit<Header, "lead"> & { items: Item[] };
    services: Header;
    routes: Header & { fromLabel: string; toLabel: string; note: string };
    staff: Header & { text: string; imageAlt: string };
    pricing: Omit<Header, "eyebrow">;
    partner: { eyebrow: string; text: string; logoAlt: string };
    faq: { title: string; allLink: string };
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
      contactHint: string;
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
  footer: { about: string; navTitle: string; contactTitle: string; rights: string; orgNr: string; seat: string; vatNr: string };
  notFound: { title: string; text: string; back: string };
};
