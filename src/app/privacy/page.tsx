import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 pb-20 pt-16 sm:px-8">
        <h1 className="text-3xl font-semibold">Privacy</h1>
        <p className="text-sm text-neutral-700 dark:text-neutral-300">
          This page is a placeholder. Please check back for our privacy policy.
        </p>
        <Link
          href="/"
          className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
        >
          Back to home
        </Link>
      </main>
    </div>
  );
}
