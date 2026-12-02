import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-muted-foreground"><span className="h-px w-10 bg-primary" />{eyebrow}</p>
        <h1 className="mb-12 mt-6 max-w-3xl font-display text-3xl font-normal leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}

