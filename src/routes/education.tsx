import { createFileRoute } from "@tanstack/react-router";
import { EducationPage } from "@/components/portfolio/education-section";

export const Route = createFileRoute("/education")({
  head: () => ({ meta: [
    { title: "Education — Darvesh T" },
    { name: "description", content: "Darvesh T’s qualifications and certifications in computer applications, hardware, programming and accounting." },
    { property: "og:title", content: "Education — Darvesh T" },
    { property: "og:description", content: "Darvesh T’s qualifications and certifications in computer applications, hardware, programming and accounting." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EducationPage,
});
