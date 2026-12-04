import { Section } from "@/components/portfolio/section";
import { Button } from "@/components/ui/button";

export function ContactPage() {
  return (
        <Section id="contact" eyebrow="05 — Contact" title="Let’s work together">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              { label: "Email", value: "daru94730@gmail.com", href: "mailto:daru94730@gmail.com" },
              { label: "Phone", value: "+91 9188559712", href: "tel:+919188559712" },
              { label: "Location", value: "Lakshadweep, India" },
            ].map((c) => (
              <div key={c.label} className="min-w-0 border-t border-border py-6">
                <p className="text-xs uppercase tracking-[0.25em] text-primary">{c.label}</p>
                {c.href ? (
                  <a href={c.href} className="mt-3 block break-words font-display text-2xl hover:text-primary">{c.value}</a>
                ) : (
                  <p className="mt-3 font-display text-2xl">{c.value}</p>
                )}
              </div>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-10 h-auto max-w-full whitespace-normal rounded-none border-primary px-6 py-4 text-center text-sm font-normal uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground"><a href="mailto:daru94730@gmail.com">Send me an email</a></Button>
        </Section>
  );
}
