import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const description =
  "H INNOV LLC is a US-based holding company operating across industrial engineering, digital platforms, and autonomous intelligence systems.";

export const metadata: Metadata = {
  title: "H INNOV LLC",
  description,
  openGraph: {
    title: "H INNOV LLC",
    description,
    type: "website",
    siteName: "H INNOV LLC"
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.hinnov.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
