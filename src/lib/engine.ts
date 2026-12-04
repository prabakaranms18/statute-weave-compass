// Deterministic rule-based demo engine. It reasons only over retrieved corpus passages;
// it is NOT AI processing and its outputs are compliance-engineering drafts.
import { FRAMEWORKS, PROVISIONS, type Framework, type Provision, type Tag } from "./corpus";

export interface AnalysisInput {
  productName: string;
  productDescription: string;
  featureName: string;
  featureDescription: string;
  sector: string;
  dataTypes: string[];
  users: string;
  regions: string;
  jurisdictions: string[];
  frameworkIds: string[];
  storage: string;
  processingLocations: string;
  transfers: string;
  audit: string;
  retention: string;
  integrations: string;
  security: string;
}

export interface Citation { provisionId: string; quote: string }
export interface VerifiedCitation extends Citation { verified: boolean; provision?: Provision; framework?: Framework }

export type ConflictType = "Direct" | "Conditional" | "Potential";
export type Severity = "Critical" | "High" | "Medium" | "Low";
export type Verification = "Verified" | "Unresolved" | "Insufficient evidence";

export interface Conflict {
  id: string;
  a: VerifiedCitation;
  b: VerifiedCitation;
  exception?: VerifiedCitation;
  explanation: string;
  type: ConflictType;
  severity: Severity;
  resolution: string;
  verification: Verification;
  assumptions: string[];
}

export interface CompatNote { id: string; title: string; detail: string; citations: VerifiedCitation[] }
export interface ArchRec { component: string; obligation: string; citation: VerifiedCitation; recommendation: string; category: string }
export interface AgentLog { agent: string; tasks: string[]; warnings: string[]; sources: number }

export interface AnalysisResult {
  retrieved: VerifiedCitation[];
  conflicts: Conflict[];
  compat: CompatNote[];
  architecture: ArchRec[];
  unresolved: string[];
  agents: AgentLog[];
  corpusVersion: string;
}

export const SOURCE_UNAVAILABLE = "Source unavailable — legal claim not verified.";

/** Verification: a citation is valid only if the passage exists in the corpus and the quote matches verbatim. */
export function verifyCitation(c: Citation, corpus: Provision[]): VerifiedCitation {
  const provision = corpus.find((x) => x.id === c.provisionId);
  const framework = provision ? FRAMEWORKS.find((f) => f.id === provision.frameworkId) : undefined;
  const verified = !!provision && provision.text === c.quote && framework?.status !== "unavailable";
  return { ...c, verified, ...(provision ? { provision } : {}), ...(framework ? { framework } : {}) };
}

const cite = (p: Provision, corpus: Provision[]) => verifyCitation({ provisionId: p.id, quote: p.text }, corpus);
const has = (p: Provision, t: Tag) => p.tags.includes(t);
const fw = (p: Provision) => FRAMEWORKS.find((f) => f.id === p.frameworkId)!;

export function runAnalysis(input: AnalysisInput, corpus: Provision[] = PROVISIONS, corpusVersion = "baseline"): AnalysisResult {
  const frameworks = FRAMEWORKS.filter((f) => input.frameworkIds.includes(f.id));
  const unresolved: string[] = [];
  const retrievalWarnings: string[] = [];
  for (const f of frameworks) {
    if (f.status === "unavailable") {
      unresolved.push(`${f.name}: ${SOURCE_UNAVAILABLE}`);
      retrievalWarnings.push(`${f.short} not in corpus — no obligations retrieved`);
    } else if (f.status === "partial") {
      retrievalWarnings.push(`${f.short} only partially ingested — coverage incomplete`);
    }
  }
  const pool = corpus.filter((p) => frameworks.some((f) => f.id === p.frameworkId && f.status !== "unavailable"));
  const retrieved = pool.map((p) => cite(p, corpus));
  const conflicts: Conflict[] = [];
  const compat: CompatNote[] = [];
  const handlesFinancial = input.dataTypes.some((d) => /financ|payment|transaction/i.test(d));
  let n = 1;
  const nextId = () => `CF-${String(n++).padStart(3, "0")}`;

  // Rule 1: localisation vs cross-border regulator access
  for (const loc of pool.filter((p) => has(p, "data_localization"))) {
    for (const acc of pool.filter((p) => has(p, "regulator_cross_border_access") && p.frameworkId !== loc.frameworkId)) {
      const exc = pool.find((p) => p.frameworkId === loc.frameworkId && has(p, "supervised_access_exception"));
      const a = cite(loc, corpus), b = cite(acc, corpus);
      const ex = exc ? cite(exc, corpus) : undefined;
      const allVerified = a.verified && b.verified && (!ex || ex.verified);
      conflicts.push({
        id: nextId(), a, b, ...(ex ? { exception: ex } : {}),
        explanation: ex
          ? `${fw(loc).short} ${loc.section} requires in-territory storage, while ${fw(acc).short} ${acc.section} requires records to be made available to a foreign examiner. ${fw(loc).short} ${exc!.section} permits supervised in-territory inspection, so both can be satisfied if access is provided without transferring the data — provided the examiner accepts in-territory access instead of transmission.`
          : `${fw(loc).short} ${loc.section} requires in-territory storage, while ${fw(acc).short} ${acc.section} requires transmission to a foreign examiner. No exception or lawful mechanism was retrieved from the corpus.`,
        type: ex ? "Conditional" : "Direct",
        severity: ex ? "Medium" : "Critical",
        resolution: ex
          ? "Keep the primary copy in-region and provide a supervised in-region audit enclave for the foreign examiner; no data export."
          : "No legally defensible workaround found in the corpus. Escalate to qualified counsel.",
        verification: !allVerified ? "Insufficient evidence" : ex ? "Verified" : "Unresolved",
        assumptions: ["The examiner accepts in-territory inspection as satisfying the 'make available' obligation (interpretative)."],
      });
    }
  }

  // Rule 2: minimum retention vs erasure right
  for (const ret of pool.filter((p) => has(p, "retention_minimum"))) {
    for (const er of pool.filter((p) => has(p, "erasure_right") && p.frameworkId !== ret.frameworkId)) {
      const exc = pool.find((p) => p.frameworkId === er.frameworkId && has(p, "erasure_exception_legal_hold"));
      const a = cite(ret, corpus), b = cite(er, corpus);
      const ex = exc ? cite(exc, corpus) : undefined;
      const allVerified = a.verified && b.verified && (!ex || ex.verified);
      const type: ConflictType = !handlesFinancial ? "Potential" : ex ? "Conditional" : "Direct";
      conflicts.push({
        id: nextId(), a, b, ...(ex ? { exception: ex } : {}),
        explanation: !handlesFinancial
          ? `${fw(ret).short} ${ret.section} applies to ${ret.params?.scope ?? "specific records"}; the feature's declared data types do not clearly include them, so overlap with ${fw(er).short} ${er.section} is uncertain.`
          : ex
            ? `Retention of ${Math.round((ret.params?.days ?? 0) / 365)} years under ${fw(ret).short} ${ret.section} overlaps with erasure under ${fw(er).short} ${er.section}. ${fw(er).short} ${exc!.section} disapplies erasure where retention is legally required, but only if processing is restricted to that purpose. The erasure right still applies to all data outside the retention scope.`
            : `Retention under ${fw(ret).short} ${ret.section} and erasure under ${fw(er).short} ${er.section} cannot both be met for the same records and no exception was retrieved.`,
        type,
        severity: type === "Direct" ? "Critical" : type === "Conditional" ? "High" : "Low",
        resolution: ex
          ? "Split records: erase everything outside the retention scope on request; place in-scope records under a restricted legal hold, then erase when the retention period ends."
          : type === "Potential" ? "Confirm with counsel whether the feature processes in-scope records." : "No defensible resolution in corpus. Escalate to qualified counsel.",
        verification: !allVerified ? "Insufficient evidence" : type === "Direct" && !ex ? "Unresolved" : "Verified",
        assumptions: handlesFinancial ? ["Records retained are limited to those the retention provision names."] : ["Declared data types are complete."],
      });
    }
  }

  // Rule 3: differing breach deadlines are NOT a conflict — the strictest satisfies all.
  const breaches = pool.filter((p) => has(p, "breach_notification") && p.params?.hours);
  if (new Set(breaches.map((b) => b.params?.hours)).size > 1) {
    const min = Math.min(...breaches.map((b) => b.params!.hours!));
    compat.push({ id: "NC-001", title: "Breach notification deadlines differ but are compatible", detail: `Deadlines range from ${min}h to ${Math.max(...breaches.map((b) => b.params!.hours!))}h. Notifying every authority within ${min}h satisfies all of them, so this is not classified as a conflict. No deadline is weakened.`, citations: breaches.map((b) => cite(b, corpus)) });
  }

  // Architecture from verified obligations only
  const map: Partial<Record<Tag, { component: string; category: string; rec: (p: Provision) => string }>> = {
    data_localization: { component: "Regional data store", category: "Storage", rec: (p) => `Pin primary and backup storage to ${p.params?.region ?? "the required region"}; block replication outside it at the infrastructure policy layer.` },
    supervised_access_exception: { component: "Supervised audit enclave", category: "Cross-border controls", rec: () => "Read-only in-region workspace for foreign examiners; sessions supervised and logged, export disabled." },
    regulator_cross_border_access: { component: "Regulator request workflow", category: "Cross-border controls", rec: (p) => `Track examiner requests with a ${p.params?.days ?? 30}-day SLA; route to the audit enclave where localisation applies.` },
    transfer_mechanism: { component: "Transfer safeguard registry", category: "Cross-border controls", rec: () => "Allow transfers only to destinations with a recorded, approved contractual safeguard." },
    retention_minimum: { component: "Retention vault with legal hold", category: "Retention", rec: (p) => `Immutable storage for ${p.params?.scope ?? "in-scope records"} for ${p.params?.days ?? "the required"} days; restricted access during hold.` },
    erasure_right: { component: "Erasure workflow", category: "Deletion", rec: () => "Process erasure requests across all stores and processors; out-of-scope data erased without undue delay." },
    erasure_exception_legal_hold: { component: "Legal-hold restriction flag", category: "Deletion", rec: () => "Mark held records as purpose-restricted; schedule erasure at hold expiry." },
    breach_notification: { component: "Incident notification pipeline", category: "Breach response", rec: (p) => `Notify the authority within ${p.params?.hours ?? "the required"}h; the pipeline uses the strictest deadline across jurisdictions.` },
    encryption_required: { component: "Key management service", category: "Security", rec: () => "AES-256 at rest, TLS 1.3 in transit, region-scoped keys." },
    audit_logging: { component: "Tamper-evident audit log", category: "Audit", rec: () => "Append-only, hash-chained log of every data access, retained for the longest retention period." },
    consent_required: { component: "Consent ledger", category: "Access control", rec: () => "Record consent per purpose before collection; block processing without it." },
  };
  const architecture: ArchRec[] = [];
  for (const c of retrieved) {
    if (!c.verified || !c.provision) continue;
    for (const t of c.provision.tags) {
      const m = map[t];
      if (m) architecture.push({ component: m.component, category: m.category, obligation: c.provision.title, citation: c, recommendation: m.rec(c.provision) });
    }
  }
  for (const c of conflicts) if (c.verification === "Unresolved") unresolved.push(`${c.id}: ${c.explanation}`);

  const failed = retrieved.filter((r) => !r.verified).length;
  const agents: AgentLog[] = [
    { agent: "Feature Understanding", tasks: [`Parsed feature "${input.featureName}"`, `${input.dataTypes.length} data types, ${input.jurisdictions.length} jurisdictions`], warnings: [], sources: 0 },
    { agent: "Legal Retrieval", tasks: [`Retrieved ${retrieved.length} provisions from ${frameworks.length} frameworks`], warnings: retrievalWarnings, sources: retrieved.length },
    { agent: "Jurisdiction Analysis", tasks: [`Mapped obligations across ${new Set(pool.map((p) => p.frameworkId)).size} frameworks`], warnings: [], sources: pool.length },
    { agent: "Conflict Detection", tasks: [`${conflicts.length} candidate conflicts, ${compat.length} compatible differences`], warnings: [], sources: conflicts.length * 2 },
    { agent: "Legal Verification", tasks: [`${retrieved.length - failed}/${retrieved.length} citations matched verbatim`], warnings: failed ? [`${failed} citation(s) rejected`] : [], sources: retrieved.length },
    { agent: "Architecture Generation", tasks: [`${architecture.length} recommendations from verified obligations`], warnings: [], sources: architecture.length },
    { agent: "Regulatory Re-evaluation", tasks: [`Baseline recorded against corpus "${corpusVersion}"`], warnings: [], sources: 0 },
  ];
  return { retrieved, conflicts, compat, architecture, unresolved, agents, corpusVersion };
}

export interface Diff { added: string[]; removed: string[]; changed: string[]; outdatedArch: string[] }
const sig = (c: Conflict) => `${c.a.provisionId}|${c.b.provisionId}`;
export function diffResults(before: AnalysisResult, after: AnalysisResult): Diff {
  const b = new Map(before.conflicts.map((c) => [sig(c), c]));
  const a = new Map(after.conflicts.map((c) => [sig(c), c]));
  const added = [...a.keys()].filter((k) => !b.has(k)).map((k) => `${a.get(k)!.a.provision?.section} ↔ ${a.get(k)!.b.provision?.section}`);
  const removed = [...b.keys()].filter((k) => !a.has(k)).map((k) => `${b.get(k)!.a.provision?.section} ↔ ${b.get(k)!.b.provision?.section}`);
  const changed = [...a.keys()].filter((k) => b.has(k) && (b.get(k)!.type !== a.get(k)!.type || b.get(k)!.explanation !== a.get(k)!.explanation)).map((k) => `${a.get(k)!.id}: ${b.get(k)!.type} → ${a.get(k)!.type}`);
  const bArch = new Set(before.architecture.map((r) => r.recommendation));
  const aArch = new Set(after.architecture.map((r) => r.recommendation));
  const outdatedArch = [...bArch].filter((r) => !aArch.has(r));
  return { added, removed, changed, outdatedArch };
}
