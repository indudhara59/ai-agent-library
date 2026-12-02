# Deep Research Studio

A multi-agent research workflow for Claude Code. The original Research Analyst is still available for lightweight tasks.

## Architecture

```mermaid
flowchart TD
    U[User request] --> C[Deep Research skill - main session]
    C --> P[Research strategist]
    P --> C
    C --> A[Primary source researcher]
    C --> B[Independent researcher]
    A --> C
    B --> C
    C --> S[Research synthesizer]
    S --> C
    C --> E[Evidence auditor]
    E --> C
    C -->|Bounded repair| A
    C --> R[Report and evidence ledger]
    R --> V[Optional deterministic validator]
```

The coordinator is a manually invoked skill and workers are project subagents, not nested agents. This avoids depending on experimental agent teams. The coordinator attempts parallel collection where supported; model behavior and permissions can affect execution. Workers use an inherited model, scoped tools, no shell and no write access. The main conversation retains its normal permissions; workflow instructions are not a security sandbox.

## What makes this more advanced

- Explicit research decomposition and bounded modes.
- Independent source collection and counterevidence search.
- Structured claim-level evidence and independence tracking.
- Separate synthesis and adversarial audit, bounded repair and incomplete outcome.
- Deterministic validation and regression fixtures without extra dependencies.
- Transparent execution log and no fabricated tool or validation claims.

## Plugin installation

Install from any terminal:

```bash
claude plugin marketplace add indudhara59/ai-agent-library
claude plugin install deep-research@ai-agent-library --scope user
```

Start Claude Code in your own project and use `/deep-research:deep-research mode=deep <question>`. Plugin workers use the `deep-research:` namespace. The bundled validator is referenced by its installed plugin path rather than by the user's current project directory. [Plugin guide](../plugins/deep-research/README.md).

## Manual installation (alternative)

Clone the entire repository and run Claude Code from its root; invoke `/deep-research`. For another project, copy all five new worker Markdown files into its `.claude/agents/` and the complete `deep-research` folder into its `.claude/skills/`. Copy `tools/validate-ledger.mjs` if local validation is desired. Review files and avoid overwriting existing names. For personal installation use the corresponding directories under `~/.claude/`; the validator can be run from wherever you saved it. Restart Claude Code if components are not discovered.

## Requirements and limitations

Claude Code with authorized model access, Agent tool and web tool availability for external research. Node.js 18+ only for optional validation. No keys or paid data subscriptions bundled. Multi-agent runs may use significantly more context, time and model usage than a single agent. The workflow is not an autonomous hosted application, a guaranteed deterministic scheduler or a factual verification service. Runtime evaluation in Claude Code is pending.

See [usage and evaluation](../examples/deep-research.md), [ledger contract](../.claude/skills/deep-research/protocol.md), and official [Claude Code documentation](https://code.claude.com/docs/en/overview).
