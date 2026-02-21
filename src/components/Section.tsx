import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="fade-in flex flex-col gap-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 sm:text-xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="text-sm text-neutral-600 dark:text-neutral-400">{subtitle}</p>
          ) : null}
        </div>
        <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800 sm:ml-6" />
      </div>
      {children}
    </section>
  );
}
