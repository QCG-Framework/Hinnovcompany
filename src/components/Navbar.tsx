"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import LangSwitcher from "./LangSwitcher";
import { useI18n } from "./I18nProvider";

export default function Navbar() {
  const { t } = useI18n();

  const navItems = [
    { label: t.nav.problem, href: "#problem" },
    { label: t.nav.thesis, href: "#thesis" },
    { label: t.nav.research, href: "#research" },
    { label: t.nav.engine, href: "#engine" },
    { label: t.nav.product, href: "#product" },
    { label: t.nav.contact, href: "#contact" }
  ];

  const investorMail = `mailto:hinnovllc@gmail.com?subject=${encodeURIComponent(
    t.contact.mailSubject
  )}`;

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 pt-8 sm:px-8">
      <Link
        href="#top"
        className="shrink-0 text-sm font-semibold tracking-[0.18em] text-neutral-900 dark:text-neutral-200"
      >
        H INNOV LLC
      </Link>
      <nav className="hidden items-center gap-5 text-sm text-neutral-600 dark:text-neutral-400 xl:flex">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="hover:text-neutral-900 dark:hover:text-neutral-200"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <LangSwitcher />
        <ThemeToggle />
        <Link
          href={investorMail}
          className="surface hidden rounded-full px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:border-neutral-300 dark:text-neutral-100 dark:hover:border-neutral-600 sm:inline-flex"
        >
          {t.nav.investors}
        </Link>
      </div>
    </header>
  );
}
