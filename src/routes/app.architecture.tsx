import { createFileRoute } from "@tanstack/react-router";
import { Empty, PageHeader } from "@/components/lex/bits";

export const Route = createFileRoute("/app/architecture")({ component: Page });

function Page() {
  return <div><PageHeader title="Architecture Recommendations" /><Empty title="Not built yet" desc="This section is still to come." /></div>;
}
