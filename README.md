# ai-agent-library

An open-source collection of reusable AI agents, skills, tools, and multi-agent workflows for personal and professional automation.

## Agent catalog

| Agent | Runtime | Purpose | Status |
| --- | --- | --- | --- |
| [Deep Research Studio](docs/deep-research.md) | Claude Code | Five specialized agents, research orchestration, claim ledger and independent audit | Advanced preview; live testing pending |
| [UI/UX Design Studio](plugins/ui-ux-design/README.md) | Claude Code | Seven design agents, three workflows, accessibility and structured handoff | Advanced preview; live testing pending |
| [Software Engineering Studio](plugins/software-engineering/README.md) | Claude Code | Ten engineering agents, four workflows, implementation and quality gates | Advanced preview; live testing pending |
| [Research Analyst](.claude/agents/research-analyst.md) | Claude Code | Evidence-based research, comparisons, and reports | Initial release; runtime testing pending |

## Recommended installation — Claude Code plugin

Run these commands in your terminal (not inside a Claude Code chat):

```bash
claude plugin marketplace add indudhara59/ai-agent-library
claude plugin install deep-research@ai-agent-library --scope user
```

Then open any existing project with `claude` and invoke:

```text
/deep-research:deep-research mode=standard Compare Google ADK and Claude Agent SDK for a production multi-agent application.
```

For a single lightweight worker, mention `@agent-deep-research:research-analyst`. Inside an interactive session you can alternatively use `/plugin marketplace add indudhara59/ai-agent-library`, then `/plugin install deep-research@ai-agent-library` and confirm installation in the panel. Start a new session or use `/reload-plugins` if needed.

Install with `--scope project` instead of `--scope user` to share the plugin configuration with a project. No additional hosting or publisher API key is required; users supply their own authorized Claude access.

[Plugin documentation](plugins/deep-research/README.md) · [Marketplace catalog](.claude-plugin/marketplace.json)

### UI/UX Design Studio

Install separately after registering the marketplace (update the marketplace if already registered):

```bash
claude plugin marketplace update ai-agent-library
claude plugin install ui-ux-design@ai-agent-library --scope user
```

Open your project and use:

```text
/ui-ux-design:design-studio mode=deep Design a responsive dashboard with accessible interactions and developer handoff.
```

Other workflows: `/ui-ux-design:ux-audit` and `/ui-ux-design:design-system`. [Plugin guide](plugins/ui-ux-design/README.md). Preview: live runtime tests pending.

### Software Engineering Studio

After registering or updating the marketplace:

```bash
claude plugin marketplace update ai-agent-library
claude plugin install software-engineering@ai-agent-library --scope user
```

In your own project:

```text
/software-engineering:build-feature mode=deep Implement the approved design handoff at docs/design-contract.json.
```

Other workflows: `/software-engineering:fix-bug`, `/software-engineering:review-code`, and `/software-engineering:release-check`. [Plugin guide](plugins/software-engineering/README.md). Preview: live runtime tests pending.

### Update or uninstall

```bash
claude plugin marketplace update ai-agent-library
claude plugin update deep-research@ai-agent-library --scope user
```

To uninstall instead, run `claude plugin uninstall deep-research@ai-agent-library --scope user`. Use the same scope as installation. Reload or restart Claude Code after changes.

The plugin is version 0.1.0 (preview); live installation and agent execution have not yet been tested in Claude Code.

## Alternative: manual installation / source checkout

You need a working [Claude Code installation](https://code.claude.com/docs/en/quickstart) and authorized model access. The agent definition is free to download; model usage may incur costs or count toward your plan's limits.

Clone the library and launch Claude Code in its directory:

```bash
git clone https://github.com/indudhara59/ai-agent-library.git
cd ai-agent-library
claude
```

Ask Claude:

> Use the research-analyst agent to compare Google ADK and the Claude Agent SDK using official documentation.

The project-level agent is discovered from `.claude/agents/`. If it is not available, restart Claude Code from the repository root.

### Install for all projects

On macOS, Linux, or WSL, from the cloned repository:

```bash
mkdir -p ~/.claude/agents
cp -i .claude/agents/research-analyst.md ~/.claude/agents/
```

On Windows PowerShell, from the cloned repository:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\agents" | Out-Null
Copy-Item -Path ".claude\agents\research-analyst.md" -Destination "$HOME\.claude\agents\research-analyst.md" -Confirm
```

Review the agent before installing. Restart Claude Code if necessary. To install into a single existing project instead, copy the file to that project's `.claude/agents/` directory.

## Deep Research Studio (manual checkout)

For the unbundled project-level skill in a cloned repository, launch Claude Code and enter:

```text
/deep-research mode=standard Compare Google ADK and Claude Agent SDK for a production multi-agent application.
```

The skill coordinates five workers for planning, independent research, synthesis and evidence audit. Choose quick, standard or deep mode. A structured ledger and optional Node.js validator are included. No extra dependencies for the agent workflow; Node.js 18+ for the validator.

[Architecture and installation](docs/deep-research.md) · [Examples and evaluation](examples/deep-research.md)

## Research Analyst

The agent inherits your configured model and uses a restricted set of read and research tools. It does not include shell or file-writing tools. Web research depends on tool availability and your permission settings. It is not a standalone service and does not bundle an AI model or API credentials.

See [example prompts and manual checks](examples/research-analyst.md) for ways to try the agent.

## Contributing

Open an issue or submit a pull request with a clear use case, documented requirements, minimal necessary permissions, and example prompts. Never commit secrets, API keys, private files, or personal data.

## License

See [LICENSE](LICENSE).
