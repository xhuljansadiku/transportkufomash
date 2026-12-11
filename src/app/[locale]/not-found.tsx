import type { Metadata } from "next";
import { useLocale } from "next-intl";
import { getLocale } from "next-intl/server";
import { site } from "@/config/site";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

// Without this the 404 page would inherit the home page title from the layout.
export async function generateMetadata(): Promise<Metadata> {
  const t = getContent((await getLocale()) as Locale);
  return { title: { absolute: `${t.notFound.title} | ${site.name}` } };
}

export default function NotFound() {
  const t = getContent(useLocale() as Locale);
  return (
    <section className="container flex min-h-[55vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow eyebrow-center justify-center">404</p>
      <h1 className="h-section mt-4">{t.notFound.title}</h1>
      <p className="lead mt-4 max-w-md">{t.notFound.text}</p>
      <Link href="/" className="btn-primary mt-8">
        {t.notFound.back}
      </Link>
    </section>
  );
}
