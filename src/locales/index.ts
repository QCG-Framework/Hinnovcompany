import type { Lang } from "@/lib/i18n";
import en, { type Dictionary } from "./en";
import fr from "./fr";

const dictionaries: Record<Lang, Dictionary> = { en, fr };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang] ?? en;
}

export type { Dictionary };
