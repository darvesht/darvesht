import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/portfolio/section";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Darvesh T" },
    { name: "description", content: "Accuracy, discipline and confidentiality — Darvesh T’s professional background, languages and interests." },
    { property: "og:title", content: "About — Darvesh T" },
    { property: "og:description", content: "Accuracy, discipline and confidentiality — Darvesh T’s professional background, languages and interests." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return (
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
  );
}
