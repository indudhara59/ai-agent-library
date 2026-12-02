---
name: deep-research
description: Coordinate a multi-agent, evidence-audited deep research project. Use for complex comparisons, technical due diligence, public market research, or a decision-ready evidence report.
argument-hint: "[research question; optional mode=quick|standard|deep]"
disable-model-invocation: true
---

# Deep Research Studio

Research request: $ARGUMENTS

Run this skill in the main Claude Code conversation, not in a subagent. Use the Agent tool to delegate to the five project subagents by their exact names: `deep-research:research-strategist`, `deep-research:primary-source-researcher`, `deep-research:independent-researcher`, `deep-research:research-synthesizer`, `deep-research:evidence-auditor`. Do not silently substitute generic agents; if a worker is unavailable, state that and perform a clearly labeled reduced workflow or stop if essential evidence cannot be verified.

## 1. Scope and budget

Default to standard. Ask only if a missing constraint materially affects the result; otherwise declare assumptions. Never send private user data or local file content to public search engines. Do not use shell, write files, install software, invoke MCP services or contact people unless the user separately authorizes that action.

| Mode | Question limit | Target inspected sources | Audit | Repair rounds |
| --- | ---: | ---: | --- | ---: |
| quick | 3 | 3–6 | high-impact claims | 1 |
| standard | 5 | 6–12 | high-impact plus sample | 1 |
| deep | 8 | 12–20 | all material claims | 2 |

These are soft evidence targets and hard caps on repair rounds, not guaranteed model/tool budgets. Stop early if further searching cannot materially improve the answer; never fabricate sources to meet a target.

## 2. Plan

Delegate to deep-research:research-strategist. Obtain a brief with question IDs, criteria, evidence priorities and counter-hypotheses. Give each collector the relevant questions, date bounds, mode and expected response fields. If the task is too broad, narrow it transparently.

## 3. Collect independently

Run deep-research:primary-source-researcher and deep-research:independent-researcher in parallel when the runtime permits. Do not give the second collector the first collector's conclusions until initial results are returned. Ask both for source metadata, locators, paraphrases, limitations and gaps. If a collector fails, retry once if useful, otherwise record the missing coverage.

## 4. Synthesize

Send the research brief and both collectors' actual findings to deep-research:research-synthesizer. Require the report and structured evidence ledger following [protocol](${CLAUDE_PLUGIN_ROOT}/skills/deep-research/protocol.md). Include the most important competing interpretations. For sensitive or high-stakes subjects, include appropriate limits, not definitive professional advice.

## 5. Audit and bounded repair

Send the report and ledger to deep-research:evidence-auditor with the scope and original source records. For each blocker or major issue, route targeted verification to the relevant collector if justified, then have the synthesizer revise. Repeat within the selected mode's cap. If unresolved blockers remain, label the result INCOMPLETE and downgrade or remove affected claims. Do not present an unaudited draft as verified.

## 6. Deliver

Return a Markdown report with an executive summary, scope/method, findings, citations adjacent to claims, comparisons where useful, contradictory evidence, confidence/limitations, and audit outcome. Provide the structured ledger as a JSON code block or, only if the user requests saving, a user-approved file. Include a short execution log: mode, workers actually invoked, source count, repair rounds, and outstanding gaps.

A separate deterministic validator is available in the repository. It checks ledger structure and confidence rules, not source truth. If the user authorizes saving a ledger and running a local command, use `node "${CLAUDE_PLUGIN_ROOT}/tools/validate-ledger.mjs" "<approved ledger path>"` using the expanded plugin path, replacing the placeholder with the actual saved JSON path and report the actual result. Otherwise label validation as not run. Never claim a tool call, review or validation that did not occur.

Do not write inside the installed plugin cache. Do not modify the repository, create side effects, or override normal Claude Code permission prompts as part of this workflow. The skill is a model-directed coordinator, not a hard workflow engine.
