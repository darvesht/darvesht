import { createFileRoute } from "@tanstack/react-router";
import { SkillsPage } from "@/components/portfolio/skills-section";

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
