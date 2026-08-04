import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Problem", href: "#problem" },
  { label: "Thesis", href: "#thesis" },
  { label: "Research", href: "#research" },
  { label: "Engine", href: "#engine" },
  { label: "Product", href: "#product" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-8">
      <Link
        href="#top"
        className="text-sm font-semibold tracking-[0.18em] text-neutral-900 dark:text-neutral-200"
      >
        H INNOV LLC
      </Link>
      <nav className="hidden items-center gap-5 text-sm text-neutral-600 dark:text-neutral-400 xl:flex">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="hover:text-neutral-900 dark:hover:text-neutral-200"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link
          href={`mailto:hinnovllc@gmail.com?subject=${encodeURIComponent(
            "H INNOV LLC — investor inquiry"
          )}`}
          className="surface hidden rounded-full px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:border-neutral-300 dark:text-neutral-100 dark:hover:border-neutral-600 sm:inline-flex"
        >
          Investors
        </Link>
      </div>
    </header>
  );
}
