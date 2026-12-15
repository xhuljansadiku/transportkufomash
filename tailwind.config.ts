import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  // hover: styles only on devices with a real hover (mouse, trackpad): on phones and tablets a tap
  // otherwise leaves cards lifted until the next tap elsewhere.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        // Brand navy taken from the Begravningsbyrå Kosova logo (#292761)
        navy: {
          50: "#f1f1f8",
          100: "#e2e2f0",
          200: "#c6c5e2",
          300: "#9d9bc9",
          400: "#6f6ca9",
          500: "#4f4c8e",
          600: "#3d3a7a",
          700: "#322f6c",
          800: "#292761",
          900: "#1f1d4b",
          950: "#141332",
        },
        ivory: {
          50: "#fcfbf8",
          100: "#f7f3ec",
          200: "#eee6d8",
          300: "#e0d2bb",
        },
        brass: {
          300: "#dcc398",
          400: "#caa870",
          500: "#b58f52",
          600: "#977440",
          700: "#795c33",
        },
        ink: {
          DEFAULT: "#23222f",
          soft: "#4d4b5c",
          // Darkened from #6e6c7c: 4.8:1 or better on every ivory background (WCAG AA).
          muted: "#64626f",
        },
        // WhatsApp green, darkened from #1f9e57 so white button text reaches 4.7:1 (WCAG AA).
        whatsapp: "#188449",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20,19,50,.04), 0 8px 24px -12px rgba(20,19,50,.12)",
        lift: "0 2px 4px rgba(20,19,50,.05), 0 18px 40px -18px rgba(20,19,50,.28)",
      },
      keyframes: {
        // A phone that rings once: a short, damped wobble.
        ring: {
          "0%, 100%": { rotate: "0deg" },
          "15%": { rotate: "-14deg" },
          "30%": { rotate: "11deg" },
          "45%": { rotate: "-8deg" },
          "60%": { rotate: "5deg" },
          "75%": { rotate: "-2deg" },
        },
        settle: {
          from: { scale: "1.06" },
          to: { scale: "1" },
        },
        nudge: {
          "0%, 100%": { transform: "translateY(-2px)" },
          "50%": { transform: "translateY(3px)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s cubic-bezier(.2,.7,.2,1) both",
        nudge: "nudge 2.4s ease-in-out 1.5s 4",
        settle: "settle 2.6s cubic-bezier(.2,.7,.2,1) both",
        ring: "ring .9s ease-in-out",
      },
    },
  },
  plugins: [
    // short: desktop windows with little height (laptops at 720-800px), where full-screen sections need tighter spacing.
    // A variant rather than a screen, so min-[…]/max-[…] variants keep working.
    plugin(({ addVariant }) => {
      addVariant("short", "@media (min-width: 1024px) and (max-height: 820px)");
    }),
  ],
};

export default config;
