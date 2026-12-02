import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const pages = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Experience", to: "/experience" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/contact" },
  { label: "AI Studio", to: "/design-advisor" },
] as const;

export function PortfolioNavigation() {
  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-6 lg:px-10">
      <Button asChild variant="ghost" className="h-11 rounded-none px-0 font-display text-2xl hover:bg-transparent hover:text-primary">
        <Link to="/" aria-label="Darvesh T home">Darvesh <span className="italic text-primary">T.</span></Link>
      </Button>
      <nav aria-label="Main navigation" className="flex w-full min-w-0 flex-wrap gap-x-5 gap-y-1 text-[11px] uppercase text-muted-foreground md:w-auto lg:gap-x-8">
        {pages.map(({ label, to }) => (
          <Button asChild variant="ghost" key={to} className="h-11 rounded-none border-b border-transparent px-0 text-[11px] font-normal uppercase tracking-[0.2em] hover:bg-transparent hover:text-foreground">
            <Link to={to} activeOptions={{ exact: true }} activeProps={{ className: "border-primary text-primary", "aria-current": "page" }}>{label}</Link>
          </Button>
        ))}
      </nav>
    </header>
  );
}
