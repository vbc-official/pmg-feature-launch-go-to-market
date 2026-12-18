# Coordinating Cross-Functional Feature Launches and Beta Rollouts (Điều phối ra mắt tính năng liên phòng ban và triển khai Beta theo giai đoạn)

> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-feature-launch-go-to-market` | **License:** MIT

- **EN:** Orchestrates end-to-end feature launches across Product, Engineering, Design, Marketing, Sales, and Support using tiered launch sizing, staged rollout gates, enablement kits, and post-launch review criteria.
- **VI:** **Điều phối ra mắt tính năng liên phòng ban và triển khai Beta theo giai đoạn** - Điều phối kế hoạch ra mắt tính năng từ đầu đến cuối giữa Product, Engineering, Design, Marketing, Sales và Support theo cấp độ ra mắt, cổng phát hành từng phần, tài liệu đào tạo và tiêu chí đánh giá sau ra mắt.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Coordinating Cross-Functional Feature Launches and Beta Rollouts** (**Điều phối ra mắt tính năng liên phòng ban và triển khai Beta theo giai đoạn**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing a major product launch or capability upgrade that requires Marketing, Sales, and Support readiness.
- Planning a phased rollout (internal dogfood -> private beta -> percentage ramp -> GA) to de-risk production.
- Ensuring customer-facing teams have accurate demos, FAQs, and escalation paths before flipping the flag.
- Standardizing launch checklists so releases stop slipping due to last-minute documentation or billing gaps.

**Sample Prompts (EN / VI):**
- *"Use `pmg-feature-launch-go-to-market` to execute Coordinating Cross-Functional Feature Launches and Beta Rollouts for my current project."*
- *"Áp dụng skill `pmg-feature-launch-go-to-market` (Điều phối ra mắt tính năng liên phòng ban và triển khai Beta theo giai đoạn) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Coordinating Cross-Functional Feature Launches and Beta Rollouts."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Right-size launch effort to customer impact using clear Launch Tiers (Tier 1 Major, Tier 2 Standard, Tier 3 Quiet).
- Decouple code deployment from feature release using feature flags and explicit health gates.
- Never ship a customer-facing change before Support and Sales know how it works, how it is priced, and how to troubleshoot it.
- A launch is not complete on release day: measure adoption and retention at Day 7 and Day 30.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Feature Summary & Target Segment** | What is shipping, who gets access (tiers/plans), and the core customer value proposition. |
| **Target GA Date & Rollout Constraints** | Desired launch window, marketing event tie-ins, or migration dependencies. |
| **Cross-Functional Stakeholders** | Named owners for Engineering, Design, Product Marketing, Sales Enablement, Support, and Legal/Security. |
| **Success & Guardrail Metrics** | Target adoption metrics and technical error/latency thresholds that trigger a rollout pause. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Feature Summary & Target Segment": "<What is shipping, who gets access (tiers/plans),>",
  "Target GA Date & Rollout Constraints": "<Desired launch window, marketing event tie-ins, >",
  "Cross-Functional Stakeholders": "<Named owners for Engineering, Design, Product Ma>",
  "Success & Guardrail Metrics": "<Target adoption metrics and technical error/late>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Classify Launch Tier and Ownership
  - Assign Tier 1 (new product/major revenue driver), Tier 2 (meaningful workflow upgrade), or Tier 3 (minor improvement/fix).
  - Assign a single Launch DRI (Directly Responsible Individual) and confirm cross-functional owners.

### Step 2: Define Staged Rollout and Gate Criteria
  - Sequence rollout phases: Internal Dogfood -> Private Beta (opt-in) -> 10% -> 50% -> 100% GA.
  - Set quantitative promotion gates for each stage (e.g., error rate < 0.5%, p95 latency within SLA, zero Sev-1 bugs).

### Step 3: Prepare Enablement and GTM Assets
  - Draft internal enablement pack: 2-minute demo video, talk track, objection-handling FAQ, and pricing/packaging rules.
  - Publish external assets: help center docs, in-app announcement banner, changelog entry, and blog/email copy.

### Step 4: Run Go / No-Go Readiness Check
  - Hold a 15-minute Go/No-Go check 48 hours before GA covering QA sign-off, monitoring dashboards, support macros, and rollback readiness.
  - Confirm billing, entitlement flags, and analytics events are verified in production.

### Step 5: Execute Launch and Post-Launch Retro
  - Monitor live dashboards and support queues during the first 24 to 72 hours of ramp.
  - Publish a Day-14 / Day-30 Launch Scorecard comparing actual adoption against targets and capturing process lessons.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Tiered Effort Rule: Tier 1 starts GTM prep 4-6 weeks pre-GA; Tier 2 starts 2 weeks pre-GA; Tier 3 needs only changelog + support note.
- 48-Hour Freeze: Help docs, support macros, and billing entitlements must be live at least 48 hours before customer announcement.
- Flag-First Rule: Every Tier 1 and Tier 2 feature must ship behind a kill-switch feature flag.
- Post-Launch Ownership: The PM owns adoption tracking for 30 days post-GA before declaring launch success.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Announcing a hard external press date before Engineering has cleared beta stability gates.
- [!] Treating every minor feature like a Tier 1 launch, burning out Marketing and numbing customers.
- [!] Forgetting to train Support and Customer Success, causing ticket escalations on launch morning.
- [!] Celebrating on launch day and never checking whether anyone actually adopted or retained on the feature.

### Verification Checklist
- [ ] Launch Tier classification and RACI stakeholder roster.
- [ ] Staged rollout schedule with quantitative health gates and rollback triggers.
- [ ] GTM & Enablement checklist (help docs, support FAQ, sales talk track, changelog, in-app comms).
- [ ] Go/No-Go readiness sign-off and Day-30 Launch Scorecard template.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pmg-feature-launch-go-to-market.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pmg-feature-launch-go-to-market` (Windows) or `~/.gemini/config/plugins/pmg-feature-launch-go-to-market` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pmg-feature-launch-go-to-market/` into `.agents/skills/pmg-feature-launch-go-to-market` or `.claude/skills/pmg-feature-launch-go-to-market`.

### Repository Layout / Cấu trúc tệp
```text
pmg-feature-launch-go-to-market/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pmg-feature-launch-go-to-market/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
