import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/portfolio/about-section";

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
