import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy of H INNOV LLC — how we collect, use, and protect information on the corporate site, including EU/UK/Swiss and California notices.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy · H INNOV LLC",
    description:
      "Privacy Policy of H INNOV LLC for the corporate website, including GDPR and California privacy notices.",
    url: "/privacy"
  },
  robots: { index: true, follow: true }
};

export default function PrivacyPage() {
  return <LegalShell kind="privacy" />;
}
