// SIMULATED legal corpus — synthetic text, NOT actual law. Replace with a real ingested corpus later.
export type Tag =
  | "data_localization"
  | "supervised_access_exception"
  | "regulator_cross_border_access"
  | "transfer_mechanism"
  | "retention_minimum"
  | "erasure_right"
  | "erasure_exception_legal_hold"
  | "breach_notification"
  | "encryption_required"
  | "audit_logging"
  | "consent_required";

export interface Provision {
  id: string;
  frameworkId: string;
  section: string;
  title: string;
  text: string;
  version: string;
  effective: string;
  tags: Tag[];
  params?: { hours?: number; days?: number; region?: string; scope?: string };
}

export interface Framework {
  id: string;
  name: string;
  short: string;
  jurisdiction: string;
  updated: string;
  status: "available" | "partial" | "unavailable";
  sourceDoc: string;
}

export const JURISDICTIONS = ["European Union", "United States", "India", "United Kingdom", "Singapore", "Brazil"] as const;

export const FRAMEWORKS: Framework[] = [
  { id: "eu-sim", name: "SIM-EU Personal Data Framework", short: "SIM-EU PDF", jurisdiction: "European Union", updated: "2026-09-14", status: "available", sourceDoc: "sim-eu-pdf-v3.pdf" },
  { id: "in-sim", name: "SIM-IN Data Localisation Code", short: "SIM-IN DLC", jurisdiction: "India", updated: "2026-07-02", status: "available", sourceDoc: "sim-in-dlc-v2.pdf" },
  { id: "us-sim", name: "SIM-US Financial Records Act", short: "SIM-US FRA", jurisdiction: "United States", updated: "2026-05-21", status: "available", sourceDoc: "sim-us-fra-v4.pdf" },
  { id: "uk-sim", name: "SIM-UK Data Protection Code", short: "SIM-UK DPC", jurisdiction: "United Kingdom", updated: "2026-08-30", status: "available", sourceDoc: "sim-uk-dpc-v2.pdf" },
  { id: "sg-sim", name: "SIM-SG Personal Data Act", short: "SIM-SG PDA", jurisdiction: "Singapore", updated: "2026-03-11", status: "partial", sourceDoc: "sim-sg-pda-v1.pdf" },
  { id: "br-sim", name: "SIM-BR Data Protection Statute", short: "SIM-BR DPS", jurisdiction: "Brazil", updated: "2025-12-01", status: "unavailable", sourceDoc: "not ingested" },
];

const p = (o: Provision) => o;

export const PROVISIONS: Provision[] = [
  p({ id: "eu-sim:17(1)", frameworkId: "eu-sim", section: "§17(1)", title: "Right to erasure", text: "The data subject shall have the right to obtain from the controller the erasure of personal data concerning them without undue delay.", version: "v3.0", effective: "2025-01-01", tags: ["erasure_right"] }),
  p({ id: "eu-sim:17(3)(b)", frameworkId: "eu-sim", section: "§17(3)(b)", title: "Erasure exception — legal obligation", text: "Paragraph 1 shall not apply to the extent that processing is necessary for compliance with a legal obligation which requires retention, provided that processing is restricted to that purpose.", version: "v3.0", effective: "2025-01-01", tags: ["erasure_exception_legal_hold"] }),
  p({ id: "eu-sim:33(1)", frameworkId: "eu-sim", section: "§33(1)", title: "Breach notification", text: "In the case of a personal data breach, the controller shall notify the supervisory authority not later than 72 hours after having become aware of it.", version: "v3.0", effective: "2025-01-01", tags: ["breach_notification"], params: { hours: 72 } }),
  p({ id: "eu-sim:46(2)", frameworkId: "eu-sim", section: "§46(2)", title: "Transfers subject to safeguards", text: "A transfer of personal data to a third country may take place where the controller has provided approved contractual safeguards and enforceable data subject rights.", version: "v3.0", effective: "2025-01-01", tags: ["transfer_mechanism"] }),
  p({ id: "eu-sim:32(1)", frameworkId: "eu-sim", section: "§32(1)", title: "Security of processing", text: "The controller shall implement encryption of personal data at rest and in transit appropriate to the risk.", version: "v3.0", effective: "2025-01-01", tags: ["encryption_required"] }),

  p({ id: "in-sim:4(1)", frameworkId: "in-sim", section: "§4(1)", title: "Storage within territory", text: "Every regulated entity shall store all payment and personal financial data of residents only on systems located within the territory.", version: "v2.1", effective: "2024-04-01", tags: ["data_localization"], params: { region: "India" } }),
  p({ id: "in-sim:4(3)", frameworkId: "in-sim", section: "§4(3)", title: "Supervised inspection by foreign authority", text: "Nothing in sub-section (1) shall prevent a foreign authority from inspecting such data within the territory under the supervision of the designated regulator.", version: "v2.1", effective: "2024-04-01", tags: ["supervised_access_exception"] }),
  p({ id: "in-sim:9(2)", frameworkId: "in-sim", section: "§9(2)", title: "Incident reporting", text: "A regulated entity shall report a cyber security incident to the designated authority within 6 hours of noticing such incident.", version: "v2.1", effective: "2024-04-01", tags: ["breach_notification"], params: { hours: 6 } }),
  p({ id: "in-sim:11", frameworkId: "in-sim", section: "§11", title: "Audit trail", text: "Every regulated entity shall maintain a tamper-evident audit trail of all access to stored data.", version: "v2.1", effective: "2024-04-01", tags: ["audit_logging"] }),

  p({ id: "us-sim:3(a)", frameworkId: "us-sim", section: "§3(a)", title: "Record retention", text: "A covered institution shall retain all customer transaction records for a period of not less than seven years.", version: "v4.0", effective: "2023-10-01", tags: ["retention_minimum"], params: { days: 2555, scope: "Financial records" } }),
  p({ id: "us-sim:7(b)", frameworkId: "us-sim", section: "§7(b)", title: "Examiner access", text: "A covered institution shall make records available to the examining authority, including by transmission to the examining authority, within 30 days of a request.", version: "v4.0", effective: "2023-10-01", tags: ["regulator_cross_border_access"], params: { days: 30 } }),
  p({ id: "us-sim:8", frameworkId: "us-sim", section: "§8", title: "Access logging", text: "A covered institution shall log every access to customer records and retain such logs for the retention period.", version: "v4.0", effective: "2023-10-01", tags: ["audit_logging"] }),

  p({ id: "uk-sim:17(1)", frameworkId: "uk-sim", section: "§17(1)", title: "Right to erasure", text: "An individual shall have the right to require the controller to erase personal data concerning the individual without undue delay.", version: "v2.0", effective: "2024-06-01", tags: ["erasure_right"] }),
  p({ id: "uk-sim:33(1)", frameworkId: "uk-sim", section: "§33(1)", title: "Breach notification", text: "The controller shall notify a personal data breach to the Commissioner not later than 72 hours after becoming aware of it.", version: "v2.0", effective: "2024-06-01", tags: ["breach_notification"], params: { hours: 72 } }),

  p({ id: "sg-sim:13", frameworkId: "sg-sim", section: "§13", title: "Consent", text: "An organisation shall not collect, use or disclose personal data about an individual unless the individual gives consent.", version: "v1.0", effective: "2022-02-01", tags: ["consent_required"] }),
];
