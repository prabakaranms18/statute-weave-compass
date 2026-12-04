import { createFileRoute } from "@tanstack/react-router";
import { Empty, PageHeader } from "@/components/lex/bits";

export const Route = createFileRoute("/app/settings")({ component: Page });

function Page() {
  return <div><PageHeader title="Settings" /><Empty title="Not built yet" desc="This section is still to come." /></div>;
}
