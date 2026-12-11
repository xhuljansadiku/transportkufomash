import { NextResponse } from "next/server";

export const runtime = "nodejs";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The form sends well under 6 KB; anything much larger is not a real message.
const MAX_BODY_BYTES = 16 * 1024;

// Simple per-IP limit: 5 messages per 10 minutes. Kept in memory, so it applies per
// server instance – enough to stop a script hammering the form and running up email costs.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Drop stale entries now and then so the map cannot grow without bound.
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return false;
}

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return NextResponse.json({ ok: false }, { status: 413 });
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("not an object");
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const str = (key: string, max: number) => (typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "");
  const name = str("name", 120).replace(/[\r\n]+/g, " ");
  const phone = str("phone", 40);
  const email = str("email", 160);
  const topic = str("topic", 120);
  const message = str("message", 4000);
  const locale = str("locale", 5) === "sv" ? "sv" : "sq";

  // Bots fill the hidden field, skip the timer the form sends, or submit implausibly
  // fast – pretend it worked. A missing or non-numeric `elapsed` counts as a bot.
  const elapsed = Number(body.elapsed);
  if (str("company", 200) || !Number.isFinite(elapsed) || elapsed < 2500) {
    return NextResponse.json({ ok: true });
  }

  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ ok: false, reason: "rate-limited" }, { status: 429 });
  }

  if (!name || !message || (!phone && !email) || (email && !EMAIL_RE.test(email))) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, reason: "not-configured" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Emri / Namn", name],
    ["Telefoni / Telefon", phone || "–"],
    ["Email / E-post", email || "–"],
    ["Tema / Ärende", topic || "–"],
    ["Gjuha / Språk", locale === "sv" ? "Svenska" : "Shqip"],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#23222f">
      <h2 style="color:#292761;margin:0 0 16px">Mesazh i ri nga transportkufomash.se</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td style="color:#6e6c7c">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
      </table>
      <p style="margin:20px 0 6px;color:#6e6c7c">Mesazhi / Meddelande:</p>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
    </div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Transport Kufomash <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || "info@bgkosova.se"],
      reply_to: email || undefined,
      subject: `Mesazh i ri nga faqja: ${name}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
