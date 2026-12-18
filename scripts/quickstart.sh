#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="260"
SKILL_SLUG="pmg-feature-launch-go-to-market"
REPO_URL="https://github.com/vbc-official/pmg-feature-launch-go-to-market.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Feature Summary & Target Segment" "What is shipping, who gets access (tiers/plans), and the core customer value proposition."
  printf '  - %s: %s\n' "Target GA Date & Rollout Constraints" "Desired launch window, marketing event tie-ins, or migration dependencies."
  printf '  - %s: %s\n' "Cross-Functional Stakeholders" "Named owners for Engineering, Design, Product Marketing, Sales Enablement, Support, and Legal/Security."
  printf '  - %s: %s\n' "Success & Guardrail Metrics" "Target adoption metrics and technical error/latency thresholds that trigger a rollout pause."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Launch Tier classification and RACI stakeholder roster."
  printf '%s\n' "2. [ ] Staged rollout schedule with quantitative health gates and rollback triggers."
  printf '%s\n' "3. [ ] GTM & Enablement checklist (help docs, support FAQ, sales talk track, changelog, in-app comms)."
  printf '%s\n' "4. [ ] Go/No-Go readiness sign-off and Day-30 Launch Scorecard template."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
