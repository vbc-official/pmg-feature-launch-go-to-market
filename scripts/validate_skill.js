#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
