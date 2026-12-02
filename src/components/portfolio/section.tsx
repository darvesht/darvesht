import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} data-page={id} className="editorial-section border-t border-border">
      <div className="editorial-inner relative mx-auto w-full px-6 lg:px-12">
        <div className="editorial-heading">
          <p className="eyebrow flex items-center gap-4 text-[11px] uppercase tracking-[0.3em]"><span className="h-px w-10 shrink-0" />{eyebrow}</p>
          <h1 className="mt-6 font-display text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        </div>
        <div className="editorial-content">{children}</div>
      </div>
    </section>
  );
}
