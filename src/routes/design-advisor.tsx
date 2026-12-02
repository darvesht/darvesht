import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sculpture } from "@/components/portfolio/sculpture";
import { designBriefSchema, portfolioPages, type DesignSuggestion } from "@/lib/design-advisor";
import { suggestDesign } from "@/lib/design-advisor.functions";

export const Route = createFileRoute("/design-advisor")({
  head: () => ({ meta: [
    { title: "AI Design Advisor — Darvesh T" },
    { name: "description", content: "Explore personalized color palettes and premium 3D design directions for Darvesh T’s portfolio." },
    { property: "og:title", content: "AI Design Advisor — Darvesh T" },
    { property: "og:description", content: "Personalized palettes, sculptural ideas, materials and motion inspired by your visual style." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DesignAdvisorPage,
});

function DesignAdvisorPage() {
  const [page, setPage] = useState<string>("Home");
  const [style, setStyle] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ page: string; suggestion: DesignSuggestion } | null>(null);
  const [copied, setCopied] = useState("");
  const inFlight = useRef(false);
  const generate = useServerFn(suggestDesign);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const parsed = designBriefSchema.safeParse({ page, style });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check your description."); return; }
    inFlight.current = true;
    setBusy(true); setError(""); setCopied("");
    try {
      const response = await generate({ data: parsed.data });
      if (response.ok) setResult({ page: parsed.data.page, suggestion: response.suggestion });
      else setError(response.error);
    } catch {
      setError("The advisor couldn’t be reached. Your description is preserved; please try again when ready.");
    } finally { inFlight.current = false; setBusy(false); }
  }

  async function copy(text: string, id: string) {
    try { await navigator.clipboard.writeText(text); setCopied(id); }
    catch { setError("Copy isn’t available in this browser. You can select and copy the colors below."); }
  }

  return (
    <section className="border-t border-border">
      <div className="advisor-heading relative overflow-hidden">
        <Sculpture kind="about" />
        <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <p className="text-xs uppercase tracking-[0.2em] text-sculpture-teal">06 — Creative studio</p>
          <h1 className="mt-5 max-w-xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">Your design<br /><span className="italic text-primary">direction.</span></h1>
          <p className="mt-6 text-sm text-muted-foreground">A personal palette. A sculptural point of view.</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-border px-6 py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-10">
        <form onSubmit={submit} className="min-w-0 space-y-7">
          <div>
            <label htmlFor="advisor-page" className="mb-3 block text-xs uppercase tracking-[0.15em]">Portfolio page</label>
            <select id="advisor-page" value={page} onChange={e => setPage(e.target.value)} disabled={busy} className="h-12 w-full rounded-md border border-input bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {portfolioPages.map(name => <option key={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="advisor-style" className="mb-3 block text-xs uppercase tracking-[0.15em]">Visual style</label>
            <Textarea id="advisor-style" value={style} onChange={e => setStyle(e.target.value)} disabled={busy} maxLength={1000} placeholder="Emerald glass, brushed silver, architectural forms, calm and cinematic…" className="min-h-40 resize-y rounded-md p-4 text-sm" />
            <p className="mt-2 text-right text-xs text-muted-foreground">{style.length} / 1,000</p>
          </div>
          <Button type="submit" disabled={busy || !style.trim()} className="h-12 w-full whitespace-normal rounded-md px-4">
            {busy ? <LoaderCircle className="animate-spin" /> : <Sparkles />}{busy ? "Creating your direction…" : "Suggest a design"}{!busy && <ArrowUpRight />}
          </Button>
          <p className="text-xs leading-relaxed text-muted-foreground">AI-generated concept · Your portfolio remains unchanged.</p>
          {error && <p role="alert" className="border-l-2 border-destructive pl-4 text-sm text-foreground">{error}</p>}
        </form>
        <div className="min-w-0" aria-live="polite" aria-busy={busy}>
          {busy && <p role="status" className="mb-6 flex items-center gap-3 text-sm text-primary"><LoaderCircle className="size-4 animate-spin" />Considering palette, form, light and motion…</p>}
          {result ? <>
            <p className="text-xs uppercase tracking-[0.2em] text-sculpture-teal">{result.page} · Design concept</p>
            <h2 className="mt-3 break-words font-display text-3xl">{result.suggestion.title}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{result.suggestion.direction}</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
              {result.suggestion.palette.map((color, index) => <div key={index} className="min-w-0">
                <div className="advisor-swatch aspect-[4/3] rounded-md border border-border" ref={el => { el?.style.setProperty("--palette-color", color.hex); }} />
                <p className="mt-3 break-words text-sm font-medium">{color.name}</p>
                <Button variant="ghost" size="sm" title={`Copy ${color.hex}`} aria-label={`Copy ${color.name} color ${color.hex}`} className="mt-1 h-auto max-w-full flex-wrap justify-start gap-1 px-0 py-1 font-mono text-xs text-primary" onClick={() => copy(color.hex, String(index))}>{color.hex}{copied === String(index) ? <Check /> : <Copy />}</Button>
                <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{color.role}</p>
              </div>)}
            </div>
            <div className="mt-8 divide-y divide-border border-t border-border">
              {[
                ["3D composition", result.suggestion.sculpture],
                ["Materials & lighting", result.suggestion.materials],
                ["Motion", result.suggestion.motion],
              ].map(([title, text]) => <div key={title} className="py-5"><h3 className="text-xs uppercase tracking-[0.15em] text-primary">{title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p></div>)}
            </div>
            <Button variant="outline" className="mt-4" onClick={() => copy(JSON.stringify(result, null, 2), "all")}>{copied === "all" ? <Check /> : <Copy />}{copied === "all" ? "Copied" : "Copy design brief"}</Button>
          </> : !busy && <div className="flex min-h-72 flex-col justify-center border-l border-border pl-6">
            <Sparkles className="size-6 text-sculpture-teal" />
            <h2 className="mt-6 font-display text-3xl">A new perspective.</h2>
            <p className="mt-4 text-sm text-muted-foreground">Your palette and 3D direction will appear here.</p>
          </div>}
        </div>
      </div>
    </section>
  );
}