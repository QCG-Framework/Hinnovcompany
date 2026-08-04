import type { Metadata } from "next";
import { Inter } from "next/font/google";
import I18nProvider from "@/components/I18nProvider";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const description =
  "H INNOV LLC researches IAG and industrializes deterministic certification for evidence-gated, reproducible judgments. Operator of Florn. Delaware deep tech.";

export const metadata: Metadata = {
  title: "H INNOV LLC — Certification before autonomy",
  description,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"]
  },
  openGraph: {
    title: "H INNOV LLC",
    description,
    type: "website",
    siteName: "H INNOV LLC"
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://hinnovcompany.vercel.app"
  )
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
        <I18nProvider>
          {children}
          <CookieConsent />
        </I18nProvider>
      </body>
    </html>
  );
}
