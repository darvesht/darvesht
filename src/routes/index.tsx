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


function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
        <h2 className="mb-12 mt-4 font-display text-4xl sm:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

const skills = [
  { title: "Data & Records", items: ["Data Entry", "Data Management", "Data Verification", "Record Keeping", "File Management", "Documentation"] },
  { title: "Software", items: ["MS Word", "MS Excel", "MS PowerPoint", "Tally Prime", "Accounting Basics", "Internet & Email Management"] },
  { title: "Technical", items: ["Hardware & Network Maintenance", "Troubleshooting", "System Operations"] },
  { title: "Professional", items: ["Attention to Detail", "Time Management", "Communication", "Problem Solving", "Teamwork", "Discipline"] },
];

const experience = [
  { role: "Computer Operator", org: "QUBIT Computer Centre, Kavaratti, Lakshadweep", dates: "Jan 2025 – Dec 2025",
    points: ["Handled day-to-day computer operations, data entry and document processing", "Maintained accurate records and organized digital and physical files"] },
  { role: "Data Entry Operator", org: "Aashraya Common Service Centre, South Kavaratti, Lakshadweep", dates: "May 2021 – Jan 2025 · 3 yrs 8 mos",
    points: ["Performed data entry and record maintenance with a high level of accuracy", "Assisted customers with government and online services", "Ensured accurate and timely processing of documents"] },
];

const education = [
  { name: "Diploma in Computer Operator and Programming Assistant (NSQF)", place: "Dr. B. R. Ambedkar ITI, Kavaratti", date: "Aug 2025 – Aug 2026" },
  { name: "Diploma in Computer Hardware and Network Maintenance (NSQF)", place: "Dr. B. R. Ambedkar ITI, Kavaratti", date: "Aug 2021 – Jul 2022" },
  { name: "Diploma in Computer Application (DCA)", place: "G-Tec Computer Education, Kavaratti", date: "Aug 2020" },
  { name: "Higher Secondary (Plus Two)", place: "Govt Senior Secondary School, Kavaratti", date: "Mar 2021" },
  { name: "SSLC", place: "Govt Senior Secondary School, Kavaratti", date: "May 2019" },
];

const certs = [
  { name: "Certified LLM Security Expert (CLLMSE)", org: "Red Team Leaders", date: "Jul 2026" },
  { name: "AI Fundamentals and Advanced Computing with Python", org: "Parivartan Skill Academy, ITI Kavaratti", date: "Apr – Jun 2026" },
  { name: "Tally Prime (3 Months)", org: "Jan Shikshan Sansthan Kavaratti", date: "Aug – Dec 2024" },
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
              <a href="#contact" className="rounded-full border border-border px-7 py-3 text-sm font-medium transition-colors hover:bg-secondary">Contact Me</a>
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

        <Section id="about" eyebrow="01 — About" title="Accuracy, discipline and confidentiality">
          <div className="grid gap-10 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-foreground/85">
              Detail-oriented Data Entry Operator with 4 years and 8 months of experience in accurate data entry,
              record management, document handling and office operations.
            </p>
            <div className="space-y-6 text-muted-foreground">
              <p>Proficient in MS Office, Tally Prime and computer applications, with strong data verification, time management and organizational skills.</p>
              <p>Reliable, disciplined and committed to accuracy and confidentiality while delivering high-quality work.</p>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-primary">Languages</p>
                <p className="mt-2 text-foreground/85">English (Professional) · Malayalam (Native) · Hindi (Limited) · Tamil (Limited)</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-primary">Interests</p>
                <p className="mt-2 text-foreground/85">Fitness Training · Travel · Social Activities · Reading</p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="02 — Skills" title="Core expertise">
          <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.title} className="bg-background p-8 transition-colors hover:bg-card">
                <h3 className="font-display text-2xl">{g.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <li key={i} className="rounded-full border border-border px-3 py-1 text-sm text-foreground/80">{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="03 — Experience" title="Professional journey">
          <ol className="border-l border-border">
            {experience.map((e) => (
              <li key={e.role + e.org} className="relative pb-12 pl-8 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
                <p className="text-xs uppercase tracking-[0.25em] text-primary">{e.dates}</p>
                <h3 className="mt-2 font-display text-3xl">{e.role}</h3>
                <p className="mt-1 text-muted-foreground">{e.org}</p>
                <ul className="mt-4 space-y-2 text-foreground/80">
                  {e.points.map((p) => <li key={p}>— {p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" eyebrow="04 — Education" title="Education & certifications">
          <div className="grid gap-12 md:grid-cols-2">
            <ul className="divide-y divide-border border-y border-border">
              {education.map((e) => (
                <li key={e.name} className="py-5">
                  <h3 className="font-medium">{e.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{e.place} · {e.date}</p>
                </li>
              ))}
            </ul>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">Certifications</p>
              <ul className="space-y-4">
                {certs.map((c) => (
                  <li key={c.name} className="border border-border bg-card p-6">
                    <h3 className="font-display text-xl">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.org} · {c.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" eyebrow="05 — Contact" title="Let’s work together">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { label: "Email", value: "daru94730@gmail.com", href: "mailto:daru94730@gmail.com" },
              { label: "Phone", value: "+91 9188559712", href: "tel:+919188559712" },
              { label: "Location", value: "Lakshadweep, India" },
            ].map((c) => (
              <div key={c.label} className="border border-border p-8">
                <p className="text-xs uppercase tracking-[0.25em] text-primary">{c.label}</p>
                {c.href ? (
                  <a href={c.href} className="mt-3 block break-words font-display text-2xl hover:text-primary">{c.value}</a>
                ) : (
                  <p className="mt-3 font-display text-2xl">{c.value}</p>
                )}
              </div>
            ))}
          </div>
          <a href="mailto:daru94730@gmail.com" className="mt-10 inline-block rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground">Send me an email</a>
        </Section>
      </main>
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">© Darvesh T</footer>
    </div>
  );
}
