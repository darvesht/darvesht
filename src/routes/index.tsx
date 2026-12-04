import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AboutPage } from "@/components/portfolio/about-section";
import { SkillsPage } from "@/components/portfolio/skills-section";
import { ExperiencePage } from "@/components/portfolio/experience-section";
import { EducationPage } from "@/components/portfolio/education-section";
import { ContactPage } from "@/components/portfolio/contact-section";
import portrait from "@/assets/darvesh_portrait.png.asset.json";
import cv from "@/assets/darvesh_cv.pdf.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Darvesh T — Data Entry Operator" },
      { name: "description", content: "Darvesh T, Data Entry Operator from Lakshadweep with 4+ years of experience in accurate data entry, record management and office operations." },
      { property: "og:title", content: "Darvesh T — Data Entry Operator" },
      { property: "og:description", content: "Accuracy, discipline and confidentiality — 4 years 8 months of data entry experience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "4y 8m", label: "Years of experience" },
  { value: "5", label: "Qualifications" },
  { value: "3", label: "Certifications" },
];


function Index() {
  return (
        <>
        <section id="home" aria-label="Darvesh T portfolio" className="home-portfolio relative overflow-hidden border-t border-border">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-6 lg:grid-cols-12 lg:px-10 lg:pb-24">
            <div className="relative z-10 min-w-0 lg:col-span-7 lg:pb-16 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-8 duration-1000">
              <p className="mb-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
                <span className="h-px w-12 bg-primary" /> Lakshadweep · India
              </p>
              <h1 className="whitespace-nowrap font-display text-5xl font-normal leading-[1.05] sm:text-7xl lg:text-[5rem] xl:text-[6rem]">
                Darvesh <span className="italic text-primary">T.</span>
              </h1>
              <h2 className="mt-10 text-sm uppercase tracking-[0.35em] text-foreground/80">Data Entry Operator</h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                4 years and 8 months of accurate data entry, record management, document handling and office
                operations — delivered with discipline and confidentiality.
              </p>
              <div className="mt-12 flex flex-wrap items-center gap-8">
                <Button asChild className="group h-12 rounded-sm border border-primary px-6 text-xs font-medium uppercase shadow-none transition-colors hover:bg-primary/90">
                  <a href={cv.url} download="Darvesh_T_CV.pdf">
                    Download CV <Download aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-y-0.5" />
                  </a>
                </Button>
                <Button asChild variant="ghost" className="group h-11 rounded-none border-b border-primary px-0 text-sm font-normal uppercase tracking-[0.25em] hover:bg-transparent hover:text-primary"><a href="#experience">
                  View My Work <span className="transition-transform group-hover:translate-x-1">→</span>
                </a></Button>
                <Button asChild variant="ghost" className="h-11 rounded-none px-0 text-sm font-normal uppercase tracking-[0.25em] text-muted-foreground hover:bg-transparent hover:text-foreground"><a href="#contact">Contact Me</a></Button>
              </div>
              <dl className="mt-12 grid grid-cols-3 gap-4 lg:mt-16 lg:gap-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-display text-3xl text-sculpture-teal">{s.value}</dt>
                    <dd className="mt-1 break-words text-[11px] uppercase tracking-normal text-muted-foreground sm:tracking-[0.1em]">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="relative min-w-0 lg:col-span-5 lg:mr-12 motion-safe:animate-in motion-safe:fade-in duration-1000">
              <div className="absolute -right-6 -top-6 hidden h-40 w-40 border-r border-t border-primary/60 lg:block" aria-hidden />
              <div className="portrait-surface relative aspect-[4/5] overflow-hidden bg-card">
                <img
                  src={portrait.url}
                  alt="Portrait of Darvesh T in a black suit"
                  width={1020}
                  height={816}
                  fetchPriority="high"
                  className="h-full w-full scale-105 object-cover object-[50%_15%] contrast-105 transition-transform duration-[2000ms] hover:scale-100"
                />
              </div>
              <figcaption className="mt-5 flex justify-between text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                <span>Portfolio</span><span>Kavaratti</span>
              </figcaption>
              <span className="absolute -left-10 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[11px] uppercase tracking-[0.5em] text-primary xl:block">Since 2021</span>
            </figure>
          </div>
        </section>
        <AboutPage />
        <SkillsPage />
        <ExperiencePage />
        <EducationPage />
        <ContactPage />
        </>

  );
}
