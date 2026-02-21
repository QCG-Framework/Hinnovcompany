import Link from "next/link";

type CardProps = {
  title: string;
  body: string;
  href?: string;
  label?: string;
  actionLabel?: string;
};

export default function Card({
  title,
  body,
  href = "#contact",
  label,
  actionLabel = "Learn more ->"
}: CardProps) {
  return (
    <div className="surface flex flex-col gap-4 rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-neutral-300/80 dark:hover:border-neutral-700">
      <div className="space-y-3">
        {label ? (
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
            {label}
          </p>
        ) : null}
        <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
          {title}
        </h3>
        <p className="text-sm text-neutral-700 dark:text-neutral-300">{body}</p>
      </div>
      <Link
        href={href}
        className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
      >
        {actionLabel}
      </Link>
    </div>
  );
}
