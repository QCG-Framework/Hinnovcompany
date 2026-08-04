"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import Footer from "@/components/Footer";
import CopyButton from "@/components/CopyButton";
import { useI18n } from "@/components/I18nProvider";

const CONTACT_EMAIL = "hinnovllc@gmail.com";

export default function Home() {
  const { t } = useI18n();
  const investorMail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    t.contact.mailSubject
  )}`;

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="glow">
        <Navbar />
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-12 sm:px-8">
          <section id="top" className="relative flex flex-col gap-12 pt-10 sm:pt-16">
            <div className="pointer-events-none absolute -left-24 top-12 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-400/10" />
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-400/10" />
            <div className="flex flex-col gap-6 fade-in">
              <p className="text-xs uppercase tracking-[0.32em] text-neutral-500 dark:text-neutral-400">
                {t.hero.eyebrow}
              </p>
              <h1 className="text-balance text-4xl font-semibold leading-[1.08] text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
                {t.hero.title}
              </h1>
              <p className="max-w-2xl text-base text-neutral-700 dark:text-neutral-300 sm:text-lg">
                {t.hero.lead}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={investorMail}
                  className="surface inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-neutral-900 transition hover:border-neutral-300 dark:text-neutral-100 dark:hover:border-neutral-600"
                >
                  {t.hero.ctaInvestor}
                </Link>
                <Link
                  href="https://www.florn.dev"
                  className="text-sm text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
                >
                  {t.hero.ctaProduct}
                </Link>
              </div>
            </div>

            <div className="grid gap-3 border-t border-neutral-200/80 pt-8 dark:border-neutral-800 sm:grid-cols-3">
              {[
                { k: t.hero.focusK, v: t.hero.focusV },
                { k: t.hero.productK, v: t.hero.productV },
                { k: t.hero.stanceK, v: t.hero.stanceV }
              ].map((item) => (
                <div key={item.k} className="fade-in-late">
                  <p className="text-[0.65rem] uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    {item.k}
                  </p>
                  <p className="mt-2 text-sm text-neutral-800 dark:text-neutral-200">{item.v}</p>
                </div>
              ))}
            </div>
          </section>

          <Section id="problem" title={t.problem.title} subtitle={t.problem.subtitle}>
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div className="max-w-2xl space-y-4 text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                <p>{t.problem.p1}</p>
                <p>{t.problem.p2}</p>
              </div>
              <ul className="surface space-y-4 rounded-2xl p-6 text-sm text-neutral-700 dark:text-neutral-300">
                {[t.problem.b1, t.problem.b2, t.problem.b3].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500/80" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section id="thesis" title={t.thesis.title} subtitle={t.thesis.subtitle}>
            <div className="surface rounded-2xl p-6 sm:p-8">
              <p className="max-w-3xl text-base text-neutral-800 dark:text-neutral-200 sm:text-lg">
                {t.thesis.body}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { title: t.thesis.t1, body: t.thesis.d1 },
                  { title: t.thesis.t2, body: t.thesis.d2 },
                  { title: t.thesis.t3, body: t.thesis.d3 }
                ].map((item) => (
                  <div key={item.title}>
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section id="research" title={t.research.title} subtitle={t.research.subtitle}>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: t.research.t1, body: t.research.d1 },
                { title: t.research.t2, body: t.research.d2 },
                { title: t.research.t3, body: t.research.d3 }
              ].map((item) => (
                <div key={item.title} className="surface rounded-2xl p-5">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="engine" title={t.engine.title} subtitle={t.engine.subtitle}>
            <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              <div className="surface flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
                <div className="space-y-4 text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                  <p>{t.engine.p1}</p>
                  <p>{t.engine.p2}</p>
                </div>
                <dl className="grid gap-4 sm:grid-cols-3">
                  {[
                    { term: t.engine.k1, def: t.engine.v1 },
                    { term: t.engine.k2, def: t.engine.v2 },
                    { term: t.engine.k3, def: t.engine.v3 }
                  ].map((item) => (
                    <div key={item.term}>
                      <dt className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                        {item.term}
                      </dt>
                      <dd className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
                        {item.def}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="surface rounded-2xl p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                  {t.engine.verdicts}
                </p>
                <ul className="mt-5 space-y-4 text-sm">
                  {[
                    { label: t.engine.cLabel, body: t.engine.cBody },
                    { label: t.engine.rLabel, body: t.engine.rBody },
                    { label: t.engine.aLabel, body: t.engine.aBody }
                  ].map((item) => (
                    <li key={item.label}>
                      <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                        {item.label}
                      </p>
                      <p className="mt-1 text-neutral-600 dark:text-neutral-400">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section id="product" title={t.product.title} subtitle={t.product.subtitle}>
            <div className="surface flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl space-y-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    {t.product.live}
                  </p>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    {t.product.name}
                  </h3>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                    {t.product.body}
                  </p>
                </div>
                <Link
                  href="https://www.florn.dev"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-neutral-700 transition hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  {t.product.link}
                </Link>
              </div>
              <div className="grid gap-4 border-t border-neutral-200/80 pt-6 dark:border-neutral-800 sm:grid-cols-3">
                {[t.product.f1, t.product.f2, t.product.f3].map((line) => (
                  <p key={line} className="text-sm text-neutral-600 dark:text-neutral-400">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </Section>

          <Section id="market" title={t.market.title} subtitle={t.market.subtitle}>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { title: t.market.t1, body: t.market.d1 },
                { title: t.market.t2, body: t.market.d2 },
                { title: t.market.t3, body: t.market.d3 },
                { title: t.market.t4, body: t.market.d4 }
              ].map((item) => (
                <div key={item.title} className="surface rounded-2xl p-5">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="signals" title={t.signals.title} subtitle={t.signals.subtitle}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: t.signals.t1, body: t.signals.d1 },
                { title: t.signals.t2, body: t.signals.d2 },
                { title: t.signals.t3, body: t.signals.d3 },
                { title: t.signals.t4, body: t.signals.d4 }
              ].map((item) => (
                <div key={item.title} className="surface rounded-2xl p-5">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="about" title={t.about.title} subtitle={t.about.subtitle}>
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <div className="max-w-3xl space-y-4 text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>
              <div className="surface rounded-2xl p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                  {t.about.entity}
                </p>
                <dl className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                  <div>
                    <dt className="text-neutral-500 dark:text-neutral-400">{t.about.legalName}</dt>
                    <dd className="mt-1 font-medium text-neutral-900 dark:text-neutral-100">
                      H INNOV LLC
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-500 dark:text-neutral-400">
                      {t.about.jurisdiction}
                    </dt>
                    <dd className="mt-1">{t.about.jurisdictionValue}</dd>
                  </div>
                  <div>
                    <dt className="text-neutral-500 dark:text-neutral-400">{t.about.address}</dt>
                    <dd className="mt-1">{t.about.addressValue}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Section>

          <Section id="contact" title={t.contact.title} subtitle={t.contact.subtitle}>
            <div className="surface flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    {t.contact.direct}
                  </p>
                  <Link
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-2 block text-lg font-medium text-neutral-900 hover:text-neutral-950 dark:text-neutral-100 dark:hover:text-neutral-200"
                  >
                    {CONTACT_EMAIL}
                  </Link>
                  <p className="mt-2 max-w-xl text-sm text-neutral-600 dark:text-neutral-400">
                    {t.contact.note}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <CopyButton value={CONTACT_EMAIL} />
                  <Link
                    href={investorMail}
                    className="surface inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:border-neutral-300 dark:text-neutral-100 dark:hover:border-neutral-600"
                  >
                    {t.contact.emailInvestors}
                  </Link>
                </div>
              </div>
              <div className="grid gap-4 border-t border-neutral-200/80 pt-6 text-sm dark:border-neutral-800 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    {t.contact.phone}
                  </p>
                  <Link
                    href="tel:+13024120346"
                    className="mt-2 inline-block text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                  >
                    +1 302 412 0346
                  </Link>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    {t.contact.address}
                  </p>
                  <p className="mt-2 text-neutral-700 dark:text-neutral-300">
                    {t.contact.addressValue}
                  </p>
                </div>
              </div>
            </div>
          </Section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
