import { useSyncExternalStore } from "react";
import { PROVISIONS, type Provision } from "./corpus";
import { runAnalysis, diffResults, type AnalysisInput, type AnalysisResult, type Diff } from "./engine";

export interface Revision { at: string; label: string; amendedProvisionId: string; originalText: string; amendedText: string; result: AnalysisResult; diff: Diff }
export interface Analysis { id: string; createdAt: string; input: AnalysisInput; result: AnalysisResult; revisions: Revision[] }
interface State { analyses: Analysis[]; demoUser: { name: string; email: string } | null }

export const DEMO_INPUT: AnalysisInput = {
  productName: "Northwind Pay",
  productDescription: "Cross-border consumer payments app.",
  featureName: "Unified transaction history",
  featureDescription: "Shows users their full payment history across all regions with export.",
  sector: "Financial services",
  dataTypes: ["Personal identifiers", "Financial transactions"],
  users: "Retail consumers",
  regions: "EU, India, United States, United Kingdom",
  jurisdictions: ["European Union", "India", "United States", "United Kingdom"],
  frameworkIds: ["eu-sim", "in-sim", "us-sim", "uk-sim"],
  storage: "Multi-region object storage + Postgres",
  processingLocations: "Frankfurt, Mumbai, Virginia",
  transfers: "Nightly sync to US analytics",
  audit: "US examiner requests",
  retention: "7 years for transactions",
  integrations: "Card processor, KYC vendor",
  security: "Encryption at rest, SSO",
};

const seed = (): State => ({
  analyses: [{ id: "AN-1001", createdAt: "2026-11-28T10:12:00Z", input: DEMO_INPUT, result: runAnalysis(DEMO_INPUT), revisions: [] }],
  demoUser: null,
});

let state: State = seed();
const subs = new Set<() => void>();
let loaded = false;
const KEY = "lexforge-demo-v1";

function emit() {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(state));
  subs.forEach((s) => s());
}
function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { state = JSON.parse(raw) as State; subs.forEach((s) => s()); }
  } catch { /* ignore corrupt storage */ }
}

export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore(
    (cb) => { subs.add(cb); queueMicrotask(load); return () => subs.delete(cb); },
    () => sel(state),
    () => sel(seed()),
  );
}

export const actions = {
  signIn(name: string, email: string) { state = { ...state, demoUser: { name, email } }; emit(); },
  signOut() { state = { ...state, demoUser: null }; emit(); },
  addAnalysis(input: AnalysisInput): Analysis {
    const a: Analysis = { id: `AN-${1001 + state.analyses.length + Math.floor(Date.now() % 1000)}`, createdAt: new Date().toISOString(), input, result: runAnalysis(input), revisions: [] };
    state = { ...state, analyses: [a, ...state.analyses] }; emit(); return a;
  },
  deleteAnalysis(id: string) { state = { ...state, analyses: state.analyses.filter((a) => a.id !== id) }; emit(); },
  reevaluate(id: string, provisionId: string, amendedText: string, params: Provision["params"]) {
    const a = state.analyses.find((x) => x.id === id);
    const orig = PROVISIONS.find((p) => p.id === provisionId);
    if (!a || !orig) return;
    const corpus = PROVISIONS.map((p) => (p.id === provisionId ? { ...p, text: amendedText, version: `${p.version}-SIM`, params: { ...p.params, ...params } } : p));
    const prev = a.revisions.at(-1)?.result ?? a.result;
    const result = runAnalysis(a.input, corpus, `simulated amendment to ${orig.section}`);
    const rev: Revision = { at: new Date().toISOString(), label: `SIMULATED amendment — ${orig.frameworkId} ${orig.section}`, amendedProvisionId: provisionId, originalText: orig.text, amendedText, result, diff: diffResults(prev, result) };
    state = { ...state, analyses: state.analyses.map((x) => (x.id === id ? { ...x, revisions: [...x.revisions, rev] } : x)) };
    emit(); return rev;
  },
  reset() { state = seed(); emit(); },
};
