import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export const SectionCard = ({ title, action, children }: SectionCardProps) => (
  <section className="rounded-lg border border-line bg-white shadow-sm">
    <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      {action}
    </div>
    <div className="p-4">{children}</div>
  </section>
);
