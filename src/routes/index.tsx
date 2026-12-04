import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, Boxes, FileSearch, GitCompareArrows, Layers, Network, RefreshCcw, Scale, ShieldCheck, Sparkles, Table2, Target, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DISCLAIMER, Logo } from "@/components/lex/bits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LexForge — Navigate Regulatory Complexity. Engineer Compliance." },
      { name: "description", content: "Multi-agent platform that detects cross-jurisdictional regulatory conflicts and generates traceable, compliant technical architectures." },
      { property: "og:title", content: "LexForge — Engineer Compliance" },
      { property: "og:description", content: "Trace every legal claim to statutory evidence and engineer compliant architectures." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const nav = [["Home", "#top"], ["Platform", "#platform"], ["How It Works", "#how"], ["Features", "#features"], ["About", "#about"]] as const;

const steps = [
  [Target, "Define Product Feature", "Describe the feature, data types, users and regions in plain language."],
  [FileSearch, "Retrieve Relevant Laws", "Pull exact sections and subsections from the ingested statutory corpus."],
  [Scale, "Analyze Obligations", "Map mandatory obligations and rights per jurisdiction."],
  [GitCompareArrows, "Detect Legal Conflicts", "Check exceptions, scope and lawful mechanisms before declaring a conflict."],
  [Boxes, "Generate Compliant Architecture", "Turn verified obligations into storage, access, audit and deletion designs."],
  [RefreshCcw, "Re-evaluate Changes", "Inject amendments and see exactly which conclusions change."],
] as const;

const features = [
  [Workflow, "Multi-Agent Legal Analysis", "Seven specialised agents, each with a narrow, auditable responsibility."],
  [BookOpenCheck, "Statute-Grounded Citations", "Every claim links to a verbatim passage with version and retrieval metadata."],
  [GitCompareArrows, "Regulatory Conflict Detection", "Direct, conditional and potential conflicts — never just 'looks different'."],
  [Table2, "Formal Conflict Matrix", "A structured, exportable record of every obligation pair examined."],
  [Layers, "Compliance Architecture", "Components tied to the exact obligation and source they satisfy."],
  [RefreshCcw, "Amendment Monitoring", "Versioned re-evaluation preserves the original analysis for audit."],
] as const;

function HeroVisual() {
  const fws = [["EU", 70, 70], ["IN", 330, 60], ["US", 360, 250], ["UK", 60, 260], ["SG", 210, 330]] as const;
  return (
    <svg viewBox="0 0 420 400" className="w-full max-w-md" aria-label="Legal frameworks connected through LexForge agents">
      <defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0" className="[stop-color:var(--primary)]" stopOpacity=".5" /><stop offset="1" className="[stop-color:var(--primary)]" stopOpacity="0" /></radialGradient></defs>
      <circle cx="210" cy="190" r="150" fill="url(#g)" />
      {fws.map(([, x, y], i) => <line key={i} x1="210" y1="190" x2={x} y2={y} className="stroke-primary/60 animate-dash" strokeWidth="1.5" />)}
      <line x1="330" y1="60" x2="360" y2="250" className="stroke-destructive/70" strokeWidth="1.5" strokeDasharray="3 4" />
      <circle cx="345" cy="155" r="9" className="fill-background stroke-destructive" strokeWidth="1.5" />
      <text x="345" y="159" textAnchor="middle" className="fill-destructive font-mono text-[10px]">!</text>
      <circle cx="210" cy="190" r="44" className="fill-card stroke-primary" strokeWidth="1.5" />
      <circle cx="210" cy="190" r="58" className="fill-none stroke-accent-cyan/40" strokeDasharray="2 6" />
      <text x="210" y="186" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">7 Agents</text>
      <text x="210" y="202" textAnchor="middle" className="fill-muted-foreground font-mono text-[9px]">verify · resolve</text>
      {fws.map(([l, x, y]) => (
        <g key={l}><rect x={x - 26} y={y - 16} width="52" height="32" rx="8" className="fill-card stroke-border" /><text x={x} y={y + 4} textAnchor="middle" className="fill-accent-cyan font-mono text-[11px]">{l}</text></g>
      ))}
    </svg>
  );
}

function Landing() {
  return (
    <div id="top" className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            {nav.map(([l, h]) => <a key={l} href={h} className="transition-colors hover:text-foreground">{l}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/login">Sign In</Link></Button>
            <Button asChild size="sm"><Link to="/signup">Get Started</Link></Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute inset-0 bg-hero" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground"><Sparkles className="size-3 text-accent-cyan" />Regulatory intelligence for global enterprises</span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-gradient sm:text-6xl">Navigate Regulatory Complexity. Engineer Compliance.</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">An intelligent multi-agent regulatory conflict resolution platform that transforms complex legal obligations into actionable, traceable, and compliant technical architectures.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="shadow-glow"><Link to="/app/new">Start Regulatory Analysis <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><a href="#platform">Explore Platform</a></Button>
            </div>
          </div>
          <div className="flex justify-center"><HeroVisual /></div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">The problem</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">One feature. Dozens of overlapping laws.</h2>
            <p className="mt-4 text-muted-foreground">A single product change can trigger data localisation rules in one country, record-retention mandates in another and erasure rights in a third. Teams translate statutes into engineering decisions by hand — slowly, inconsistently and without a traceable link back to the source text.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["Contradictory-looking rules", "Many apparent conflicts dissolve under exceptions; some don't."], ["Untraceable decisions", "Architecture choices lose their legal rationale over time."], ["Constant amendments", "Laws change; prior analyses silently go stale."], ["Mandatory rights at risk", "Business shortcuts can erode non-derogable protections."]].map(([t, d]) => (
              <div key={t} className="rounded-xl border bg-card p-5 shadow-panel"><p className="font-medium">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="border-y bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">How LexForge works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">From feature brief to defensible architecture</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(([Icon, t, d], i) => (
              <li key={t} className="rounded-xl border bg-card p-6 shadow-panel">
                <div className="flex items-center justify-between"><Icon className="size-5 text-primary" /><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div>
                <p className="mt-4 font-medium">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">Key features</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Built for statutory accuracy</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, t, d]) => (
            <div key={t} className="bg-card p-6"><Icon className="size-5 text-accent-cyan" /><p className="mt-4 font-medium">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>

      <section id="platform" className="border-y bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">Technology architecture</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Every conclusion has a source</h2>
          <div className="mt-10 grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1.4fr_auto_1fr]">
            <ArchCol title="Ingestion" items={["PDF parsing", "Section-level indexing", "Version & effective dates", "Embedding index"]} icon={FileSearch} />
            <Arrow />
            <div className="rounded-xl border border-primary/40 bg-card p-5 shadow-glow">
              <div className="flex items-center gap-2 font-medium"><Network className="size-4 text-primary" />Agent orchestration</div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                {["Feature Understanding", "Legal Retrieval", "Jurisdiction Analysis", "Conflict Detection", "Legal Verification", "Architecture Generation", "Re-evaluation"].map((a) => <div key={a} className="rounded-md border bg-background/50 px-2 py-1.5 font-mono">{a}</div>)}
              </div>
            </div>
            <Arrow />
            <ArchCol title="Outputs" items={["Conflict matrix", "Architecture specs", "Policy specifications", "PDF / JSON reports"]} icon={ShieldCheck} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="rounded-xl border border-warning/30 bg-warning/5 p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-warning">Legal disclaimer</p>
          <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-4 sm:px-6">
          <div><Logo /><p className="mt-3 text-sm text-muted-foreground">Navigate Regulatory Complexity. Engineer Compliance.</p></div>
          <FooterCol title="Product" links={[["Platform", "#platform"], ["How it works", "#how"], ["Features", "#features"]]} />
          <FooterCol title="Company" links={[["About", "#about"], ["Contact", "mailto:hello@lexforge.example"]]} />
          <FooterCol title="Legal" links={[["Privacy", "#top"], ["Terms", "#top"]]} />
        </div>
        <p className="border-t py-6 text-center text-xs text-muted-foreground">© 2026 LexForge. Compliance-engineering drafts, not legal advice.</p>
      </footer>
    </div>
  );
}

function ArchCol({ title, items, icon: Icon }: { title: string; items: string[]; icon: typeof FileSearch }) {
  return <div className="rounded-xl border bg-card p-5 shadow-panel"><div className="flex items-center gap-2 font-medium"><Icon className="size-4 text-accent-cyan" />{title}</div><ul className="mt-4 space-y-2 text-sm text-muted-foreground">{items.map((i) => <li key={i}>· {i}</li>)}</ul></div>;
}
function Arrow() { return <div className="hidden items-center text-muted-foreground lg:flex"><ArrowRight /></div>; }
function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return <div><p className="text-sm font-medium">{title}</p><ul className="mt-3 space-y-2 text-sm text-muted-foreground">{links.map(([l, h]) => <li key={l}><a href={h} className="hover:text-foreground">{l}</a></li>)}</ul></div>;
}
