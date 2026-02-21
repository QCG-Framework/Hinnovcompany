import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 pb-10 text-xs text-neutral-500 dark:text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>2024-2026 © H INNOV LLC</p>
      <div className="flex items-center gap-4">
        <Link href="/privacy" className="hover:text-neutral-900 dark:hover:text-neutral-200">
          Privacy
        </Link>
        <Link href="/terms" className="hover:text-neutral-900 dark:hover:text-neutral-200">
          Terms
        </Link>
      </div>
    </footer>
  );
}
