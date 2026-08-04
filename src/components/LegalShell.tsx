"use client";

import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useI18n } from "./I18nProvider";
import type { LegalDoc } from "@/locales/legal/en";
import { privacyEn, termsEn } from "@/locales/legal/en";
import { privacyFr, termsFr } from "@/locales/legal/fr";

type LegalKind = "privacy" | "terms";

function pickDoc(kind: LegalKind, lang: string): LegalDoc {
  if (kind === "privacy") return lang === "fr" ? privacyFr : privacyEn;
  return lang === "fr" ? termsFr : termsEn;
}

export default function LegalShell({ kind }: { kind: LegalKind }) {
  const { lang, t } = useI18n();
  const doc = pickDoc(kind, lang);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="glow">
        <Navbar />
        <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 pb-20 pt-12 sm:px-8">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
              H INNOV LLC
            </p>
            <h1 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-50">
              {doc.title}
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{doc.updated}</p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
              {doc.intro}
            </p>
          </div>

          <div className="space-y-8">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              href="/"
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              ← {t.legal.backHome}
            </Link>
            <Link
              href={kind === "privacy" ? "/terms" : "/privacy"}
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              {kind === "privacy" ? t.footer.terms : t.footer.privacy}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
