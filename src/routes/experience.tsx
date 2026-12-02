import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/portfolio/section";

export const Route = createFileRoute("/experience")({
  head: () => ({ meta: [
    { title: "Experience — Darvesh T" },
    { name: "description", content: "Darvesh T’s professional experience at QUBIT Computer Centre and Aashraya Common Service Centre." },
    { property: "og:title", content: "Experience — Darvesh T" },
    { property: "og:description", content: "Darvesh T’s professional experience at QUBIT Computer Centre and Aashraya Common Service Centre." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ExperiencePage,
});

const experience = [
  { role: "Computer Operator", org: "QUBIT Computer Centre, Kavaratti, Lakshadweep", dates: "Jan 2025 – Dec 2025",
    points: ["Handled day-to-day computer operations, data entry and document processing", "Maintained accurate records and organized digital and physical files"] },
  { role: "Data Entry Operator", org: "Aashraya Common Service Centre, South Kavaratti, Lakshadweep", dates: "May 2021 – Jan 2025 · 3 yrs 8 mos",
    points: ["Performed data entry and record maintenance with a high level of accuracy", "Assisted customers with government and online services", "Ensured accurate and timely processing of documents"] },
];

function ExperiencePage() {
  return (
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
  );
}
