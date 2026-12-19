"use client";

import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import type { SiteContent } from "@/content/types";
import { Link } from "@/i18n/navigation";

type Labels = SiteContent["contact"]["form"];
type Status = "idle" | "sending" | "success" | "error" | "notConfigured" | "invalid";

const field =
  "mt-2 block w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-[1rem] text-ink shadow-sm transition placeholder:text-ink-muted/70 focus:border-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-600/20 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-200";
const label = "text-sm font-semibold text-navy-900";
const req = "ml-1.5 text-xs font-normal text-ink-muted";

export function ContactForm({ labels, locale }: { labels: Labels; locale: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(Date.now());
  const [missing, setMissing] = useState<Set<string>>(new Set());
  const successRef = useRef<HTMLDivElement>(null);

  // The thank-you box is shorter than the form it replaces: bring it into view so the
  // visitor on a phone does not end up looking at the map below.
  useEffect(() => {
    if (status === "success") successRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const empty = new Set<string>();
    if (!data.name?.trim()) empty.add("name");
    if (!data.phone?.trim() && !data.email?.trim()) empty.add("phone").add("email");
    if (!data.message?.trim()) empty.add("message");
    setMissing(empty);
    if (empty.size) {
      setStatus("invalid");
      // Take the visitor straight to the first field that needs filling in.
      const first = ["name", "phone", "message"].find((k) => empty.has(k));
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale, elapsed: Date.now() - startedAt.current }),
      });
      if (res.ok) {
        form.reset();
        setStatus("success");
      } else if (res.status === 503) {
        setStatus("notConfigured");
      } else if (res.status === 400) {
        setStatus("invalid");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} role="status" className="flex animate-fade-up flex-col items-center rounded-2xl bg-ivory-100 px-6 py-12 text-center">
        <CircleCheck className="h-12 w-12 text-whatsapp" strokeWidth={1.5} aria-hidden="true" />
        <p className="mt-4 font-sans text-2xl font-semibold text-navy-900">{labels.success}</p>
        <p className="mt-2 max-w-sm text-ink-soft">{labels.successText}</p>
      </div>
    );
  }

  const message =
    status === "error"
      ? labels.error
      : status === "notConfigured"
        ? labels.notConfigured
        : status === "invalid"
          ? labels.invalid
          : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      {/* Honeypot – hidden from people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="cf-name" className={label}>
          {labels.name}
          <span className={req}>({labels.required})</span>
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={missing.has("name") || undefined}
          maxLength={120}
          className={field}
        />
      </div>

      {/* Phone or e-mail: either one is enough, so the pair is grouped with the rule as its legend. */}
      <fieldset>
        <legend className="text-sm text-ink-soft">{labels.contactHint}</legend>
        <div className="mt-3 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-phone" className={label}>
              {labels.phone}
            </label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={missing.has("phone") || undefined}
              maxLength={40}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="cf-email" className={label}>
              {labels.email}
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={missing.has("email") || undefined}
              maxLength={160}
              className={field}
            />
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="cf-topic" className={label}>
          {labels.topic}
        </label>
        <select id="cf-topic" name="topic" className={field} defaultValue={labels.topics[0]}>
          {labels.topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className={label}>
          {labels.message}
          <span className={req}>({labels.required})</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          aria-invalid={missing.has("message") || undefined}
          rows={5}
          maxLength={4000}
          placeholder={labels.messagePlaceholder}
          className={`${field} resize-y`}
        />
      </div>

      {message && (
        <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {message}
            {/* When sending failed, the number to call is one tap away. */}
            {(status === "error" || status === "notConfigured") && (
              <>
                {" "}
                <a href={site.phone.href} className="whitespace-nowrap font-semibold underline underline-offset-2">
                  {site.phone.display}
                </a>
              </>
            )}
          </span>
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-muted">
          {labels.privacy}{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-navy-900">
            {labels.privacyLink}
          </Link>
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-primary shrink-0 disabled:opacity-60">
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "sending" ? labels.sending : labels.submit}
        </button>
      </div>
    </form>
  );
}
