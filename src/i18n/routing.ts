import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["sq", "sv"],
  defaultLocale: "sq",
  localePrefix: "as-needed",
  // Many Albanian families in Sweden browse with a Swedish browser language,
  // so never auto-redirect: Albanian is always at "/", Swedish at "/sv".
  localeDetection: false,
  // The locale comes from the URL only, so the NEXT_LOCALE cookie would be unused: keep the site cookie-free.
  localeCookie: false,
  pathnames: {
    "/": "/",
    "/services": { sq: "/sherbimet", sv: "/tjanster" },
    "/about": { sq: "/rreth-nesh", sv: "/om-oss" },
    "/coffins": { sq: "/arkivolet", sv: "/kistor" },
    "/faq": { sq: "/pyetje", sv: "/fragor-och-svar" },
    "/contact": { sq: "/kontakt", sv: "/kontakt" },
    "/privacy": { sq: "/privatesia", sv: "/integritetspolicy" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
