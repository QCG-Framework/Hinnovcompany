"use client";

import { SUPPORTED_LANGS } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";

export default function LangSwitcher() {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      id="langSelect"
      className="lang-select"
      role="navigation"
      aria-label={t.nav.langAria}
    >
      {SUPPORTED_LANGS.map((code, index) => (
        <span key={code} className="inline-flex items-center gap-[0.45rem]">
          {index > 0 ? (
            <span className="lang-sep" aria-hidden="true">
              ·
            </span>
          ) : null}
          <button
            type="button"
            data-lang={code}
            className={`lang-link${lang === code ? " is-active" : ""}`}
            aria-current={lang === code ? "true" : "false"}
            onClick={() => setLang(code)}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
