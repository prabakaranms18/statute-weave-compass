import { createFileRoute } from "@tanstack/react-router";
import { CitationBlock, Empty, PageHeader, Panel, Pill } from "@/components/lex/bits";
import { useAnalysisPicker } from "@/components/lex/analysis-picker";

export const Route = createFileRoute("/app/matrix")({ component: Matrix });

function Matrix() {
  const { current, picker } = useAnalysisPicker();
  if (!current) return <Empty title="No analyses" desc="Run an analysis first." />;
  return (
    <div>
      <PageHeader title="Conflict Matrix">{picker}</PageHeader>
      <div className="space-y-4">{current.result.conflicts.map((c) => (
        <Panel key={c.id}>
          <div className="flex flex-wrap items-center gap-2"><span className="font-mono text-accent-cyan">{c.id}</span><Pill v={c.type} /><Pill v={c.severity} /><Pill v={c.verification} /></div>
          <div className="mt-3 grid gap-2 md:grid-cols-2"><CitationBlock c={c.a} /><CitationBlock c={c.b} /></div>
          {c.exception && <div className="mt-2"><CitationBlock c={c.exception} /></div>}
          <p className="mt-3 text-sm">{c.explanation}</p>
          <p className="mt-2 text-sm text-muted-foreground">Resolution: {c.resolution}</p>
        </Panel>
      ))}</div>
    </div>
  );
}
