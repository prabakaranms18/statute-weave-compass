import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, CitationBlock } from "@/components/lex/bits";
import { PROVISIONS } from "@/lib/corpus";
import { verifyCitation } from "@/lib/engine";

export const Route = createFileRoute("/app/sources")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  component: Sources,
});

function Sources() {
  const { q } = Route.useSearch();
  const t = q.toLowerCase();
  const list = PROVISIONS.filter((p) => !t || `${p.id} ${p.section} ${p.title} ${p.text}`.toLowerCase().includes(t));
  return (
    <div>
      <PageHeader title="Regulatory Frameworks" desc={q ? `Results for "${q}"` : "Simulated statutory corpus"} />
      <div className="space-y-2">{list.map((p) => <CitationBlock key={p.id} c={verifyCitation({ provisionId: p.id, quote: p.text }, PROVISIONS)} />)}</div>
    </div>
  );
}
