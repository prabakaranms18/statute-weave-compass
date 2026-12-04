import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader, Panel } from "@/components/lex/bits";
import { actions, DEMO_INPUT } from "@/lib/store";

export const Route = createFileRoute("/app/new")({ component: NewAnalysis });

function NewAnalysis() {
  const nav = useNavigate();
  return (
    <div>
      <PageHeader title="New Regulatory Analysis" desc="The full multi-step form is not finished yet. You can run the demo scenario." />
      <Panel><p className="text-sm text-muted-foreground">{DEMO_INPUT.productName} — {DEMO_INPUT.featureName}</p>
        <Button className="mt-4" onClick={() => { actions.addAnalysis(DEMO_INPUT); toast.success("Analysis complete (rule-based demo)"); void nav({ to: "/app/matrix" }); }}>Analyze Regulatory Conflicts</Button></Panel>
    </div>
  );
}
