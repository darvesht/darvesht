import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/darvesh_portrait.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Darvesh T — Data Entry Operator" },
      { name: "description", content: "Darvesh T, Data Entry Operator from Lakshadweep with 4+ years of experience in accurate data entry, record management and office operations." },
      { property: "og:title", content: "Darvesh T — Data Entry Operator" },
      { property: "og:description", content: "Accuracy, discipline and confidentiality — 4 years 8 months of data entry experience." },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "4y 8m", label: "Years of experience" },
  { value: "5", label: "Qualifications" },
  { value: "3", label: "Certifications" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <span className="font-display text-xl tracking-wide">Darvesh<span className="text-primary">.</span>T</span>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          {["About", "Skills", "Experience", "Education", "Contact"].map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="transition-colors hover:text-foreground">{n}</a>
          ))}
        </nav>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-[1.1fr_1fr] lg:px-10 lg:pt-12">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-10 bg-primary" /> Portfolio · Lakshadweep, India
            </p>
            <h1 className="font-display text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
              Darvesh <em className="text-primary">T</em>
            </h1>
            <h2 className="mt-5 text-2xl font-light text-foreground/90 sm:text-3xl">Data Entry Operator</h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              Detail-oriented professional with 4 years and 8 months of experience in accurate data entry,
              record management, document handling and office operations — committed to accuracy and confidentiality.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#experience" className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">View My Work</a>
              <a href="mailto:daru94730@gmail.com" className="rounded-full border border-border px-7 py-3 text-sm font-medium transition-colors hover:bg-secondary">Contact Me</a>
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl text-foreground">{s.value}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-in fade-in zoom-in-95 duration-1000">
            <div className="absolute -inset-4 rounded-sm border border-primary/30" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-card">
              <img
                src={portrait.url}
                alt="Portrait of Darvesh T in a black suit"
                width={1020}
                height={816}
                className="h-full w-full object-cover object-[50%_20%]"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-primary">Darvesh T</p>
                <p className="mt-1 text-sm text-foreground/80">Kavaratti, Lakshadweep</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
