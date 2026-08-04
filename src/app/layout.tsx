import type { Metadata } from "next";
import { Inter } from "next/font/google";
import I18nProvider from "@/components/I18nProvider";
import CookieConsent from "@/components/CookieConsent";
import JsonLd from "@/components/JsonLd";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL
} from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: SITE_KEYWORDS,
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fr: "/",
      "x-default": "/"
    }
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION
  }
};

const langBootstrap = `
(function () {
  try {
    var key = "hinnov_ui_lang";
    var saved = null;
    try { saved = sessionStorage.getItem(key); } catch (e) {}
    var lang = (saved === "fr" || saved === "en") ? saved : null;
    if (!lang) {
      var tags = [];
      try {
        if (navigator.languages && navigator.languages.length) {
          tags = tags.concat(Array.prototype.slice.call(navigator.languages));
        }
        if (navigator.language) tags.push(navigator.language);
      } catch (e) {}
      lang = "en";
      for (var i = 0; i < tags.length; i++) {
        var primary = String(tags[i] || "").toLowerCase().split("-")[0];
        if (primary === "fr") { lang = "fr"; break; }
      }
    }
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootstrap }} />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <JsonLd />
        <I18nProvider>
          {children}
          <CookieConsent />
        </I18nProvider>
      </body>
    </html>
  );
}
