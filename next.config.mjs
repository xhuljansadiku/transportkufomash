import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Keep the old Wix URLs working (and their Google ranking) after the relaunch.
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/tjanster", destination: "/sherbimet", permanent: true },
      { source: "/om-oss", destination: "/rreth-nesh", permanent: true },
      // The price list was taken down at the owner's request; send old links to the contact page.
      { source: "/priser", destination: "/kontakt", permanent: false },
      { source: "/cmimet", destination: "/kontakt", permanent: false },
      { source: "/sv/priser", destination: "/sv/kontakt", permanent: false },
      { source: "/kistor", destination: "/arkivolet", permanent: true },
      { source: "/fragorochsvar", destination: "/pyetje", permanent: true },
      { source: "/sv/home", destination: "/sv", permanent: true },
      { source: "/sv/fragorochsvar", destination: "/sv/fragor-och-svar", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // The *.vercel.app test URLs duplicate the real site: keep them out of search results.
        source: "/(.*)",
        has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
