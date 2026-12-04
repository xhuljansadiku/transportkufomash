import { useLocale } from "next-intl";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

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
