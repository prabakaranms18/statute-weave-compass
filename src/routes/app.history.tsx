import { createFileRoute } from "@tanstack/react-router";
import { Empty, PageHeader } from "@/components/lex/bits";

export const Route = createFileRoute("/app/history")({ component: Page });

function Page() {
  return <div><PageHeader title="Analysis History" /><Empty title="Not built yet" desc="This section is still to come." /></div>;
}
