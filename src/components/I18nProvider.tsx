"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  isLang,
  resolveLang,
  type Lang
} from "@/lib/i18n";
import { getDictionary, type Dictionary } from "@/locales";

type I18nContextValue = {
  lang: Lang;
  ready: boolean;
  dictionary: Dictionary;
  setLang: (lang: Lang) => void;
  t: Dictionary;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function applyDocumentLang(lang: Lang, dictionary: Dictionary) {
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  document.title = dictionary.meta.title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", dictionary.meta.description);
}

export default function I18nProvider({ children }: { children: ReactNode }) {
  // Start English for SSR; resolve browser / saved preference after mount.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const next = resolveLang();
    setLangState(next);
    setReady(true);
    try {
      sessionStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    if (!isLang(next)) return;
    setLangState(next);
    try {
      sessionStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const dictionary = useMemo(() => getDictionary(lang), [lang]);

  useEffect(() => {
    if (!ready) return;
    applyDocumentLang(lang, dictionary);
  }, [lang, dictionary, ready]);

  const value = useMemo(
    () => ({
      lang,
      ready,
      dictionary,
      setLang,
      t: dictionary
    }),
    [lang, ready, dictionary, setLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}
