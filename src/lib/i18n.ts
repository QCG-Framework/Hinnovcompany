export const SUPPORTED_LANGS = ["en", "fr"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];
export const DEFAULT_LANG: Lang = "en";
export const LANG_STORAGE_KEY = "hinnov_ui_lang";

export function isLang(value: string | null | undefined): value is Lang {
  return value === "en" || value === "fr";
}

export function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return DEFAULT_LANG;
  try {
    const candidates = [
      ...(navigator.languages || []),
      navigator.language
    ].filter(Boolean);
    for (const tag of candidates) {
      const primary = String(tag).toLowerCase().split("-")[0];
      if (primary === "fr") return "fr";
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_LANG;
}

export function resolveLang(): Lang {
  if (typeof window === "undefined") return DEFAULT_LANG;
  try {
    const saved = sessionStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* ignore */
  }
  const fromDom = document.documentElement.dataset.lang;
  if (isLang(fromDom)) return fromDom;
  return detectBrowserLang();
}
