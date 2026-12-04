import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/portfolio/contact-section";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — Darvesh T" },
    { name: "description", content: "Contact Darvesh T in Lakshadweep by email or phone." },
    { property: "og:title", content: "Contact — Darvesh T" },
    { property: "og:description", content: "Contact Darvesh T in Lakshadweep by email or phone." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});
