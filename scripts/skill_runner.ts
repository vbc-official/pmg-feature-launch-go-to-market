import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "260",
  "slug": "pmg-feature-launch-go-to-market",
  "title": "Coordinating Cross-Functional Feature Launches and Beta Rollouts",
  "description": "Orchestrates end-to-end feature launches across Product, Engineering, Design, Marketing, Sales, and Support using tiered launch sizing, staged rollout gates, enablement kits, and post-launch review criteria.",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Feature Summary & Target Segment",
      "detail": "What is shipping, who gets access (tiers/plans), and the core customer value proposition."
    },
    {
      "field": "Target GA Date & Rollout Constraints",
      "detail": "Desired launch window, marketing event tie-ins, or migration dependencies."
    },
    {
      "field": "Cross-Functional Stakeholders",
      "detail": "Named owners for Engineering, Design, Product Marketing, Sales Enablement, Support, and Legal/Security."
    },
    {
      "field": "Success & Guardrail Metrics",
      "detail": "Target adoption metrics and technical error/latency thresholds that trigger a rollout pause."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Classify Launch Tier and Ownership",
      "actions": [
        "Assign Tier 1 (new product/major revenue driver), Tier 2 (meaningful workflow upgrade), or Tier 3 (minor improvement/fix).",
        "Assign a single Launch DRI (Directly Responsible Individual) and confirm cross-functional owners."
      ]
    },
    {
      "stepTitle": "Define Staged Rollout and Gate Criteria",
      "actions": [
        "Sequence rollout phases: Internal Dogfood -> Private Beta (opt-in) -> 10% -> 50% -> 100% GA.",
        "Set quantitative promotion gates for each stage (e.g., error rate < 0.5%, p95 latency within SLA, zero Sev-1 bugs)."
      ]
    },
    {
      "stepTitle": "Prepare Enablement and GTM Assets",
      "actions": [
        "Draft internal enablement pack: 2-minute demo video, talk track, objection-handling FAQ, and pricing/packaging rules.",
        "Publish external assets: help center docs, in-app announcement banner, changelog entry, and blog/email copy."
      ]
    },
    {
      "stepTitle": "Run Go / No-Go Readiness Check",
      "actions": [
        "Hold a 15-minute Go/No-Go check 48 hours before GA covering QA sign-off, monitoring dashboards, support macros, and rollback readiness.",
        "Confirm billing, entitlement flags, and analytics events are verified in production."
      ]
    },
    {
      "stepTitle": "Execute Launch and Post-Launch Retro",
      "actions": [
        "Monitor live dashboards and support queues during the first 24 to 72 hours of ramp.",
        "Publish a Day-14 / Day-30 Launch Scorecard comparing actual adoption against targets and capturing process lessons."
      ]
    }
  ],
  "rules": [
    "Tiered Effort Rule: Tier 1 starts GTM prep 4-6 weeks pre-GA; Tier 2 starts 2 weeks pre-GA; Tier 3 needs only changelog + support note.",
    "48-Hour Freeze: Help docs, support macros, and billing entitlements must be live at least 48 hours before customer announcement.",
    "Flag-First Rule: Every Tier 1 and Tier 2 feature must ship behind a kill-switch feature flag.",
    "Post-Launch Ownership: The PM owns adoption tracking for 30 days post-GA before declaring launch success."
  ],
  "pitfalls": [
    "Announcing a hard external press date before Engineering has cleared beta stability gates.",
    "Treating every minor feature like a Tier 1 launch, burning out Marketing and numbing customers.",
    "Forgetting to train Support and Customer Success, causing ticket escalations on launch morning.",
    "Celebrating on launch day and never checking whether anyone actually adopted or retained on the feature."
  ],
  "checklist": [
    "Launch Tier classification and RACI stakeholder roster.",
    "Staged rollout schedule with quantitative health gates and rollback triggers.",
    "GTM & Enablement checklist (help docs, support FAQ, sales talk track, changelog, in-app comms).",
    "Go/No-Go readiness sign-off and Day-30 Launch Scorecard template."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
