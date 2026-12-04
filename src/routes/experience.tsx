import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/portfolio/experience-section";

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
