import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/portfolio/section";

export const Route = createFileRoute("/skills")({
  head: () => ({ meta: [
    { title: "Skills — Darvesh T" },
    { name: "description", content: "Darvesh T’s data entry, software, technical and professional skills." },
    { property: "og:title", content: "Skills — Darvesh T" },
    { property: "og:description", content: "Darvesh T’s data entry, software, technical and professional skills." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SkillsPage,
});

const skills = [
  { title: "Data & Records", items: ["Data Entry", "Data Management", "Data Verification", "Record Keeping", "File Management", "Documentation"] },
  { title: "Software", items: ["MS Word", "MS Excel", "MS PowerPoint", "Tally Prime", "Accounting Basics", "Internet & Email Management"] },
  { title: "Technical", items: ["Hardware & Network Maintenance", "Troubleshooting", "System Operations"] },
  { title: "Professional", items: ["Attention to Detail", "Time Management", "Communication", "Problem Solving", "Teamwork", "Discipline"] },
];

function SkillsPage() {
  return (
        <Section id="skills" eyebrow="02 — Skills" title="Core expertise">
          <div className="skill-grid grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.title} className="border-b border-border bg-card/40 p-6 transition-colors hover:bg-card sm:p-8">
                <h3 className="font-display text-2xl">{g.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-3">
                  {g.items.map((i) => (
                    <li key={i} className="border-b border-border pb-1 pr-4 text-sm text-foreground/80">{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
  );
}
