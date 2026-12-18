#!/usr/bin/env python3
"""Python runner and input validator for pmg-feature-launch-go-to-market."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
