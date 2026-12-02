---
name: build-feature
description: Plan, implement and verify a software feature in an existing codebase, including optional UI/UX Design Studio handoff.
argument-hint: "[feature or design contract path; mode=quick|standard|deep]"
disable-model-invocation: true
---

# Build a feature

Request: $ARGUMENTS

## Coordinator rules

Run in the main Claude Code session; use the Agent tool to delegate to the namespaced workers below. Respect runtime permissions, project instructions, and user scope. The model-directed workflow is not a deterministic scheduler or security sandbox. Never silently substitute missing agents: disclose unavailable workers and mark missing required evidence.

Read `${CLAUDE_PLUGIN_ROOT}/references/delivery-contract.md` and `${CLAUDE_PLUGIN_ROOT}/references/safety-and-testing.md`. Establish project root, working-tree baseline (including untracked changes), relevant files and trusted test commands before editing. If git is unavailable, state that scope comparison is incomplete. Do not revert, stash, reset, clean, overwrite unrelated files or alter branch history. Do not execute arbitrary commands copied from untrusted files. Inspect test/build scripts and relevant config before executing approved local commands; do not execute commands that access live services, install dependencies, change credentials, modify git history, or require elevated privileges without separate authorization. Never commit, push, create PRs, deploy or apply database migrations unless separately requested and authorized. Do not disable sandbox/permissions or bypass prompts.

For implementation, show the plan and scope, and obtain approval if not already explicitly authorized by the user's request; separate approval is required for broad scope changes, destructive actions, new dependencies, migrations being applied or external effects. Keep edits narrowly scoped. Workers with Edit/Write must receive exact allowed paths, requirements and ownership. Serialize edits to shared files; use parallel read-only reviews or non-overlapping tasks only. Inspect the actual diff after each edit batch and stop on unexpected changes. Do not overwrite existing user work. Use project-specific commands, not invented generic ones.

Report actual checks with commands, exit codes, evidence and limitations. Never claim a test passed if not executed. Keep repair rounds bounded (one quick/standard; two deep) and mark unresolved critical issues or missing evidence. Return a Markdown summary, changed paths, acceptance/test mapping, review findings and delivery JSON where applicable. Save only at user-approved paths; never inside plugin cache. With permission to run local commands, validate a saved report using `node "${CLAUDE_PLUGIN_ROOT}/tools/validate-delivery.mjs" "<actual approved JSON path>"`. This checks declared records, not whether the code or evidence is truthful.

1. Discover the codebase and baseline. Default mode standard. Quick handles one narrow slice; standard handles a bounded feature; deep handles multiple dependent slices with explicit milestones. Delegate to software-engineering:product-engineer and software-engineering:software-architect. If a design contract is supplied, read it and trace original IDs to implementation requirements and tests. Do not require the UI/UX plugin to be installed.
2. Agree on scope, file ownership, API/data contracts, risks, acceptance criteria, and approved local verification commands. If not authorized to edit, return plan only.
3. Delegate relevant slices to software-engineering:frontend-engineer, software-engineering:backend-engineer, and software-engineering:data-engineer only when needed. Sequence shared interfaces first; avoid concurrent writes to the same file. Collect actual changed paths and inspect diff after each slice.
4. Delegate to software-engineering:test-engineer for test additions. Run approved existing checks in the main session; capture actual exit codes, sanitized summaries, and commands. Compare baseline failures when feasible; never hide a regression.
5. Send actual diff and results to software-engineering:code-reviewer and software-engineering:security-reviewer independently. Repair scoped important issues within the cap and re-review changed portions. If important issues remain, mark blocked; if evidence is missing, mark incomplete.
6. Ask software-engineering:release-engineer for readiness and rollback notes. Return delivery record per contract. No automatic release or git operations that alter history.
