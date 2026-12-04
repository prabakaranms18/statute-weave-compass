import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, HelpCircle, ShieldAlert, XCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { SOURCE_UNAVAILABLE, type VerifiedCitation } from "@/lib/engine";

export const DISCLAIMER = "LexForge provides AI-assisted compliance-engineering analysis and technical architecture recommendations. Its outputs are drafts for informational and engineering purposes only and do not constitute formal legal advice, legal opinions, or a substitute for qualified legal counsel. All statutory interpretations and proposed solutions must be reviewed by appropriately qualified legal professionals.";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2 font-semibold tracking-tight", className)}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <rect width="32" height="32" rx="8" className="fill-primary/15" />
        <path d="M9 8v16h12" className="stroke-primary" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M15 8l8 8-8 8" className="stroke-accent-cyan" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
      <span>LexForge</span>
    </Link>
  );
}

export function SimBadge({ className }: { className?: string }) {
  return <span className={cn("inline-flex items-center gap-1 rounded border border-warning/40 bg-warning/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-warning", className)}><ShieldAlert className="size-3" />Simulated — not actual law</span>;
}

export function Term({ children, tip }: { children: React.ReactNode; tip: string }) {
  return (
    <Tooltip>
      <TooltipTrigger className="cursor-help border-b border-dotted border-muted-foreground">{children}</TooltipTrigger>
      <TooltipContent className="max-w-xs">{tip}</TooltipContent>
    </Tooltip>
  );
}

const tone: Record<string, string> = {
  Verified: "border-success/40 bg-success/10 text-success",
  Unresolved: "border-destructive/40 bg-destructive/10 text-destructive",
  "Insufficient evidence": "border-warning/40 bg-warning/10 text-warning",
  Critical: "border-destructive/40 bg-destructive/10 text-destructive",
  High: "border-warning/40 bg-warning/10 text-warning",
  Medium: "border-primary/40 bg-primary/10 text-primary",
  Low: "border-border bg-muted text-muted-foreground",
  Direct: "border-destructive/40 bg-destructive/10 text-destructive",
  Conditional: "border-primary/40 bg-primary/10 text-primary",
  Potential: "border-border bg-muted text-muted-foreground",
};
export function Pill({ v }: { v: string }) {
  const Icon = v === "Verified" ? CheckCircle2 : v === "Unresolved" ? XCircle : v === "Insufficient evidence" ? HelpCircle : null;
  return <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium", tone[v] ?? tone["Low"])}>{Icon && <Icon className="size-3" />}{v}</span>;
}

export function CitationBlock({ c }: { c: VerifiedCitation }) {
  if (!c.verified || !c.provision) {
    return <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"><AlertTriangle className="mt-0.5 size-4 shrink-0" />{SOURCE_UNAVAILABLE}</div>;
  }
  return (
    <details className="group rounded-md border bg-background/40 p-3 text-sm">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-accent-cyan">{c.framework?.short} {c.provision.section}</span>
        <span className="text-foreground">{c.provision.title}</span>
        <SimBadge className="ml-auto" />
      </summary>
      <blockquote className="mt-3 border-l-2 border-primary pl-3 font-serif italic text-foreground/90">"{c.provision.text}"</blockquote>
      <div className="mt-2 font-mono text-[11px] text-muted-foreground">id {c.provision.id} · {c.provision.version} · effective {c.provision.effective} · source {c.framework?.sourceDoc} · verbatim match ✓</div>
    </details>
  );
}

export function PageHeader({ title, desc, children }: { title: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0"><h1 className="text-2xl font-semibold tracking-tight">{title}</h1>{desc && <p className="mt-1 text-sm text-muted-foreground">{desc}</p>}</div>
      {children && <div className="flex shrink-0 flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Panel({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-xl border bg-card p-5 shadow-panel", className)}>{children}</div>;
}

export function Empty({ title, desc, action }: { title: string; desc: string; action?: React.ReactNode }) {
  return <div className="rounded-xl border border-dashed p-10 text-center"><p className="font-medium">{title}</p><p className="mt-1 text-sm text-muted-foreground">{desc}</p>{action && <div className="mt-4">{action}</div>}</div>;
}
