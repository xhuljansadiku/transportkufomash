import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { getContent } from "@/content";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Begravningsbyrå Kosova – Transport kufomash";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

async function loadSerif(text: string) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null; // fall back to the built-in sans font when offline
  }
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getContent(locale === "sv" ? "sv" : "sq");
  const title = t.home.hero.title;
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const serif = await loadSerif(
    `Begravningsbyrå Kosova${title}${t.meta.tagline.toUpperCase()}${site.phone.display}transportkufomash.se`,
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "linear-gradient(135deg, #1f1d4b 0%, #292761 60%, #322f6c 100%)",
        color: "white",
        fontFamily: serif ? "Serif" : undefined,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo.toString("base64")}`}
          width={104}
          height={104}
          style={{ borderRadius: 22 }}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 50 }}>Begravningsbyrå Kosova</div>
          <div style={{ fontSize: 22, color: "#dcc398", letterSpacing: 4, textTransform: "uppercase", marginTop: 6 }}>
            {t.meta.tagline}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 70, lineHeight: 1.08, maxWidth: 980 }}>{title}</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "rgba(255,255,255,.8)" }}>
        <span>{site.phone.display}</span>
        <span>transportkufomash.se</span>
      </div>
    </div>,
    { ...size, fonts: serif ? [{ name: "Serif", data: serif, weight: 600, style: "normal" }] : undefined },
  );
}
