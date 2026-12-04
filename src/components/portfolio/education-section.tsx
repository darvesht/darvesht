import { Section } from "@/components/portfolio/section";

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

export function EducationPage() {
  return (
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
                  <li key={c.name} className="border-l border-primary/60 py-2 pl-6">
                    <h3 className="font-display text-xl">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.org} · {c.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
  );
}
