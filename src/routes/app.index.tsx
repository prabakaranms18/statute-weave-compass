import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHeader, Panel, Pill, SimBadge } from "@/components/lex/bits";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/app/")({ component: Overview });

function Overview() {
  const analyses = useStore((s) => s.analyses);
  const conflicts = analyses.flatMap((a) => a.result.conflicts);
  const stats = [["Total Analyses", analyses.length], ["Regulations Analyzed", new Set(analyses.flatMap((a) => a.input.frameworkIds)).size], ["Conflicts Detected", conflicts.length], ["Resolved Conflicts", conflicts.filter((c) => c.verification === "Verified").length], ["Pending Updates", 1]] as const;
  return (
    <div>
      <PageHeader title="Overview" desc="Demonstration data"><SimBadge /><Button asChild><Link to="/app/new">New Analysis</Link></Button></PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{stats.map(([l, v]) => <Panel key={l}><p className="text-xs text-muted-foreground">{l}</p><p className="mt-2 text-3xl font-semibold">{v}</p></Panel>)}</div>
      <Panel className="mt-6"><p className="font-medium">Recent analyses</p><ul className="mt-3 space-y-2 text-sm">{analyses.map((a) => <li key={a.id} className="flex flex-wrap gap-2"><span className="font-mono text-accent-cyan">{a.id}</span>{a.input.featureName}<span className="ml-auto flex gap-1">{a.result.conflicts.map((c) => <Pill key={c.id} v={c.type} />)}</span></li>)}</ul></Panel>
    </div>
  );
}
