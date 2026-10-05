import type { Locale } from "@/i18n/routing";
import { sq } from "./sq";
import { sv } from "./sv";

const dictionaries = { sq, sv } as const;

export function getContent(locale: Locale) {
  return dictionaries[locale];
}
