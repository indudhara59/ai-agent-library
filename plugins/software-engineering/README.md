# Software Engineering Studio

Version 0.1.0 · Advanced preview · MIT

A Claude Code software delivery team with ten specialized agents, four manually invoked workflows, engineering templates, and a dependency-free delivery-record validator. Unlike read-only design plugins, explicitly authorized build/fix workflows can edit scoped source files and tests through Claude Code tools.

## Install

```bash
claude plugin marketplace add indudhara59/ai-agent-library
claude plugin install software-engineering@ai-agent-library --scope user
```

Already registered? Run `claude plugin marketplace update ai-agent-library` instead of adding it again. Restart or reload plugins if needed. Open your own project in Claude Code.

| Command | Purpose |
| --- | --- |
| `/software-engineering:build-feature mode=deep <brief>` | Plan, implement, test and review a feature |
| `/software-engineering:fix-bug <bug>` | Reproduce, diagnose, fix and add regression tests |
| `/software-engineering:review-code <scope>` | Independent read-only code/security review |
| `/software-engineering:release-check <scope>` | Readiness, migration/recovery planning, no deployment |

## Architecture

```mermaid
flowchart TD
 U[Feature request or design handoff] --> O[Main session coordinator]
 O --> P[Product engineer]
 P --> A[Software architect]
 A --> F[Frontend engineer]
 A --> B[Backend engineer]
 A --> D[Data engineer when needed]
 F --> T[Test engineer]
 B --> T
 D --> T
 T --> X[Coordinator runs approved tests]
 X --> C[Code reviewer]
 X --> S[Security reviewer]
 C --> Q{Quality gate}
 S --> Q
 Q -->|Scoped repair| A
 Q -->|Ready or incomplete| R[Release engineer]
 R --> H[Delivery report and JSON]
 H --> V[Optional validator]
```

Debugging specialist supports bug diagnosis. Main session coordinates; workers operate with scoped tools. Write-capable agents lack shell access. Only the coordinator runs approved local tests, and permission prompts still apply. Ordering and path restrictions are model-directed, not an OS sandbox or a hard scheduler.

## Integration with UI/UX Design Studio

Supply an approved design contract JSON or Markdown handoff (for example docs/design-contract.json) as part of the build-feature prompt. Product and architecture agents preserve original requirement/screen/component/acceptance IDs, map them to engineering acceptance criteria and translate designs into actual code using the existing project stack. No plugin dependency or Figma account is required; the handoff must be available to the user.

## Safety and verification

Inspect actual project and working-tree baseline. Preserve user changes. Scope edits, serialize shared-file changes, review actual diffs and run authorized tests. No automatic installs, migrations, commits, pushes, PRs or deployments. Release-check is advisory, not a deployment workflow. The plugin does not add hooks, external MCP servers or credentials.

The optional Node.js 18+ validator checks declared path scope, requirement-to-test traceability, test exit-code consistency, review status and unresolved issues. It does not inspect the actual diff or verify that tests ran, so compare evidence with real tool results. The example is synthetic.

```bash
node tools/validate-delivery.mjs examples/delivery-record.json
node --test tests/validate-delivery.test.mjs
```

[Delivery contract](references/delivery-contract.md) · [Safety and testing](references/safety-and-testing.md) · [Implementation plan template](templates/implementation-plan.md) · [Review template](templates/review.md) · [Examples](examples/workflows.md)

## Update or uninstall

```bash
claude plugin marketplace update ai-agent-library
claude plugin update software-engineering@ai-agent-library --scope user
```

To remove: `claude plugin uninstall software-engineering@ai-agent-library --scope user`.

## Release status

Initial preview. Structural and in-memory JavaScript checks performed during publication; Node CLI and live Claude Code install/execution require separate testing. Do not use as a guarantee of production readiness.
