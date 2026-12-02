# UI/UX Design Studio

Version 0.1.0 · Advanced preview · MIT

A design-focused Claude Code plugin with seven read-only agents, three manually invoked skills, a structured design contract, reusable handoff template and a deterministic Node.js validator.

## Install

In a terminal with Claude Code installed and authorized:

```bash
claude plugin marketplace add indudhara59/ai-agent-library
claude plugin install ui-ux-design@ai-agent-library --scope user
```

If the marketplace is already registered, update it using `claude plugin marketplace update ai-agent-library` instead of adding it again. Restart Claude Code or reload plugins when needed.

Open your own project in Claude Code and use:

| Command | Purpose |
| --- | --- |
| `/ui-ux-design:design-studio mode=deep <brief>` | End-to-end research, IA, visual design, critical review and handoff |
| `/ui-ux-design:ux-audit <scope>` | Existing-interface heuristic and accessibility review |
| `/ui-ux-design:design-system <brief>` | Tokens, components, themes and migration specification |

The design workflow supports quick, standard and deep modes. See [examples](examples/workflows.md), [design contract](references/design-contract.md), [accessibility guide](references/accessibility.md) and [handoff template](templates/handoff.md).

## Architecture

```mermaid
flowchart TD
 U[Design brief] --> O[Main session coordinator]
 O --> R[UX researcher]
 R --> IA[Information architect]
 IA --> V[Visual designer]
 IA --> D[Design system architect]
 V --> A[Accessibility auditor]
 D --> A
 V --> C[Usability critic]
 D --> C
 A --> Q{Review}
 C --> Q
 Q -->|Repair within limit| V
 Q -->|Deliver or mark incomplete| H[Design handoff engineer]
 H --> J[Markdown and JSON]
 J --> X[Optional validator]
```

The main session directs workers; workflow ordering is model-directed, not a hard scheduler. Parallel execution depends on runtime. The workers inspect approved project files but do not modify them. The template and validator are bundled; no hooks, MCP server, Figma account or extra package is installed. Actual Figma editing, visual rendering, browser testing and frontend implementation require separate authorized tools or requests.

## Validate

Node.js 18+ is optional for validation. From the plugin source directory:

```bash
node tools/validate-design.mjs examples/dashboard-contract.json
node --test tests/validate-design.test.mjs
```

The synthetic fixture is not a real design audit. The validator checks resolved contrast pairs, required states/layouts, references, acceptance coverage and unresolved review issues. It cannot certify WCAG conformance, measure rendered layouts or establish user satisfaction. See [W3C WCAG 2.2 reference](https://www.w3.org/WAI/WCAG22/quickref/).

## Updates

```bash
claude plugin marketplace update ai-agent-library
claude plugin update ui-ux-design@ai-agent-library --scope user
```

To remove, run `claude plugin uninstall ui-ux-design@ai-agent-library --scope user`.

## Release status

Initial preview. Structural and in-memory JavaScript checks performed during publication; Node CLI and live Claude Code installation/execution pending. Review all deliverables before implementation.
