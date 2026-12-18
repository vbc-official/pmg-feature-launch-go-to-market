<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-feature-launch-go-to-market.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-feature-launch-go-to-market'
)

$ErrorActionPreference = 'Stop'
$SkillId = '260'
$SkillSlug = 'pmg-feature-launch-go-to-market'
$RepoUrl = 'https://github.com/vbc-official/pmg-feature-launch-go-to-market.git'

$RequiredInputs = @(
    @{ Field = 'Feature Summary & Target Segment'; Detail = 'What is shipping, who gets access (tiers/plans), and the core customer value proposition.' },
    @{ Field = 'Target GA Date & Rollout Constraints'; Detail = 'Desired launch window, marketing event tie-ins, or migration dependencies.' },
    @{ Field = 'Cross-Functional Stakeholders'; Detail = 'Named owners for Engineering, Design, Product Marketing, Sales Enablement, Support, and Legal/Security.' },
    @{ Field = 'Success & Guardrail Metrics'; Detail = 'Target adoption metrics and technical error/latency thresholds that trigger a rollout pause.' }
)
$Checklist = @(
    'Launch Tier classification and RACI stakeholder roster.',
    'Staged rollout schedule with quantitative health gates and rollback triggers.',
    'GTM & Enablement checklist (help docs, support FAQ, sales talk track, changelog, in-app comms).',
    'Go/No-Go readiness sign-off and Day-30 Launch Scorecard template.'
)

$WorkflowSteps = @(
    @{ Step = 'Classify Launch Tier and Ownership'; Actions = @('Assign Tier 1 (new product/major revenue driver), Tier 2 (meaningful workflow upgrade), or Tier 3 (minor improvement/fix).', 'Assign a single Launch DRI (Directly Responsible Individual) and confirm cross-functional owners.') },
    @{ Step = 'Define Staged Rollout and Gate Criteria'; Actions = @('Sequence rollout phases: Internal Dogfood -> Private Beta (opt-in) -> 10% -> 50% -> 100% GA.', 'Set quantitative promotion gates for each stage (e.g., error rate < 0.5%, p95 latency within SLA, zero Sev-1 bugs).') },
    @{ Step = 'Prepare Enablement and GTM Assets'; Actions = @('Draft internal enablement pack: 2-minute demo video, talk track, objection-handling FAQ, and pricing/packaging rules.', 'Publish external assets: help center docs, in-app announcement banner, changelog entry, and blog/email copy.') },
    @{ Step = 'Run Go / No-Go Readiness Check'; Actions = @('Hold a 15-minute Go/No-Go check 48 hours before GA covering QA sign-off, monitoring dashboards, support macros, and rollback readiness.', 'Confirm billing, entitlement flags, and analytics events are verified in production.') },
    @{ Step = 'Execute Launch and Post-Launch Retro'; Actions = @('Monitor live dashboards and support queues during the first 24 to 72 hours of ramp.', 'Publish a Day-14 / Day-30 Launch Scorecard comparing actual adoption against targets and capturing process lessons.') }
)
$Rules = @(
    'Tiered Effort Rule: Tier 1 starts GTM prep 4-6 weeks pre-GA; Tier 2 starts 2 weeks pre-GA; Tier 3 needs only changelog + support note.',
    '48-Hour Freeze: Help docs, support macros, and billing entitlements must be live at least 48 hours before customer announcement.',
    'Flag-First Rule: Every Tier 1 and Tier 2 feature must ship behind a kill-switch feature flag.',
    'Post-Launch Ownership: The PM owns adoption tracking for 30 days post-GA before declaring launch success.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Coordinating Cross-Functional Feature Launches and Beta Rollouts'
            Category = 'Product Management & Agile'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
