"use client";

import Link from "next/link";
import { useI18n } from "./I18nProvider";
import { openCookieSettings } from "./CookieConsent";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 pb-10 text-xs text-neutral-500 dark:text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>2024-2026 © H INNOV LLC</p>
      <div className="flex flex-wrap items-center gap-4">
        <Link href="/privacy" className="hover:text-neutral-900 dark:hover:text-neutral-200">
          {t.footer.privacy}
        </Link>
        <Link href="/terms" className="hover:text-neutral-900 dark:hover:text-neutral-200">
          {t.footer.terms}
        </Link>
        <button
          type="button"
          onClick={() => openCookieSettings()}
          className="hover:text-neutral-900 dark:hover:text-neutral-200"
        >
          {t.footer.cookies}
        </button>
      </div>
    </footer>
  );
}
