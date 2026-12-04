import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore, type Analysis } from "@/lib/store";

export function useAnalysisPicker() {
  const analyses = useStore((s) => s.analyses);
  const [id, setId] = useState<string>();
  const current: Analysis | undefined = analyses.find((a) => a.id === id) ?? analyses[0];
  const picker = analyses.length ? (
    <Select value={current?.id ?? ""} onValueChange={setId}>
      <SelectTrigger className="w-full sm:w-72"><SelectValue placeholder="Select analysis" /></SelectTrigger>
      <SelectContent>{analyses.map((a) => <SelectItem key={a.id} value={a.id}>{a.id} · {a.input.featureName}</SelectItem>)}</SelectContent>
    </Select>
  ) : null;
  return { current, picker };
}
