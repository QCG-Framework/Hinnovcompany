export type PrivacyZone = "eu" | "ca" | "other" | "unknown";

export const PRIVACY_ZONE_COOKIE = "hinnov_privacy_zone";
export const COOKIE_CONSENT_KEY = "hinnov_cookie_consent";
export const COOKIE_CONSENT_VERSION = "1";

/** EU/EEA + UK + Switzerland — GDPR-style consent UX. */
export const GDPR_COUNTRIES = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IS",
  "IT",
  "LV",
  "LI",
  "LT",
  "LU",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "GB",
  "CH"
]);

export type CookieConsentState = {
  version: string;
  necessary: true;
  analytics: boolean;
  updatedAt: string;
};

export function resolvePrivacyZone(country?: string | null, region?: string | null): PrivacyZone {
  const c = (country || "").toUpperCase();
  const r = (region || "").toUpperCase();
  if (!c) return "unknown";
  if (GDPR_COUNTRIES.has(c)) return "eu";
  if (c === "US" && r === "CA") return "ca";
  return "other";
}

export function zoneNeedsConsent(zone: PrivacyZone): boolean {
  return zone === "eu" || zone === "ca" || zone === "unknown";
}

export function readConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookieConsentState;
    if (parsed?.version !== COOKIE_CONSENT_VERSION) return null;
    if (parsed.necessary !== true) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean): CookieConsentState {
  const state: CookieConsentState = {
    version: COOKIE_CONSENT_VERSION,
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent("hinnov-cookie-consent", { detail: state }));
  return state;
}
