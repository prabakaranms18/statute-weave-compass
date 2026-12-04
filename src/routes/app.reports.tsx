import { createFileRoute } from "@tanstack/react-router";
import { Empty, PageHeader } from "@/components/lex/bits";

export const Route = createFileRoute("/app/reports")({ component: Page });

function Page() {
  return <div><PageHeader title="Reports" /><Empty title="Not built yet" desc="This section is still to come." /></div>;
}
