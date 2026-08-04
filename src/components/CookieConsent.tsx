"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  PRIVACY_ZONE_COOKIE,
  readConsent,
  writeConsent,
  zoneNeedsConsent,
  type PrivacyZone
} from "@/lib/privacy-zone";
import { useI18n } from "./I18nProvider";

function readZoneFromCookie(): PrivacyZone {
  if (typeof document === "undefined") return "unknown";
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${PRIVACY_ZONE_COOKIE}=`));
  const value = match?.split("=")[1] as PrivacyZone | undefined;
  if (value === "eu" || value === "ca" || value === "other" || value === "unknown") {
    return value;
  }
  return "unknown";
}

export default function CookieConsent() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const [zone, setZone] = useState<PrivacyZone>("unknown");
  const [openPrefs, setOpenPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const currentZone = readZoneFromCookie();
    setZone(currentZone);
    const existing = readConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setVisible(false);
      return;
    }
    setVisible(zoneNeedsConsent(currentZone));
  }, []);

  useEffect(() => {
    const open = () => {
      const existing = readConsent();
      setAnalytics(existing?.analytics ?? false);
      setOpenPrefs(true);
      setVisible(true);
    };
    window.addEventListener("hinnov-open-cookie-settings", open);
    return () => window.removeEventListener("hinnov-open-cookie-settings", open);
  }, []);

  if (!visible) return null;

  const isCalifornia = zone === "ca";
  const title = isCalifornia ? t.cookie.titleCa : t.cookie.titleEu;
  const body = isCalifornia ? t.cookie.bodyCa : t.cookie.bodyEu;

  const save = (nextAnalytics: boolean) => {
    writeConsent(nextAnalytics);
    setAnalytics(nextAnalytics);
    setVisible(false);
    setOpenPrefs(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6">
      <div className="surface mx-auto max-w-3xl rounded-2xl p-5 shadow-2xl shadow-black/30 sm:p-6">
        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {title}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">{body}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              <Link href="/privacy" className="underline underline-offset-2 hover:text-neutral-800 dark:hover:text-neutral-200">
                {t.footer.privacy}
              </Link>
              {" · "}
              <Link href="/terms" className="underline underline-offset-2 hover:text-neutral-800 dark:hover:text-neutral-200">
                {t.footer.terms}
              </Link>
            </p>
          </div>

          {openPrefs ? (
            <div className="space-y-3 rounded-xl border border-neutral-200/70 p-4 dark:border-neutral-800">
              <label className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300">
                <input type="checkbox" checked disabled className="mt-1" />
                <span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    {t.cookie.necessary}
                  </span>
                  <span className="mt-1 block text-neutral-500 dark:text-neutral-400">
                    {t.cookie.necessaryHelp}
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(event) => setAnalytics(event.target.checked)}
                  className="mt-1"
                />
                <span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    {t.cookie.analytics}
                  </span>
                  <span className="mt-1 block text-neutral-500 dark:text-neutral-400">
                    {t.cookie.analyticsHelp}
                  </span>
                </span>
              </label>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => save(analytics)}
                  className="surface rounded-full px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100"
                >
                  {t.cookie.save}
                </button>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => save(true)}
              className="surface rounded-full px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100"
            >
              {t.cookie.acceptAll}
            </button>
            <button
              type="button"
              onClick={() => save(false)}
              className="rounded-full px-4 py-2 text-xs font-semibold text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
            >
              {isCalifornia ? t.cookie.doNotSell : t.cookie.rejectOptional}
            </button>
            <button
              type="button"
              onClick={() => setOpenPrefs((value) => !value)}
              className="rounded-full px-4 py-2 text-xs font-semibold text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
            >
              {openPrefs ? t.cookie.hidePrefs : t.cookie.customize}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("hinnov-open-cookie-settings"));
  }
}
