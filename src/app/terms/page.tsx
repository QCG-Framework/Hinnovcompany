import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for the H INNOV LLC corporate website — acceptable use, intellectual property, liability, and governing law.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Use · H INNOV LLC",
    description:
      "Terms of Use for the H INNOV LLC corporate website, including acceptable use and governing law.",
    url: "/terms"
  },
  robots: { index: true, follow: true }
};

export default function TermsPage() {
  return <LegalShell kind="terms" />;
}
