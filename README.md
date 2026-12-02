# ai-agent-library

An open-source collection of reusable AI agents, skills, tools, and multi-agent workflows for personal and professional automation.

## Agent catalog

| Agent | Runtime | Purpose | Status |
| --- | --- | --- | --- |
| [Deep Research Studio](docs/deep-research.md) | Claude Code | Five specialized agents, research orchestration, claim ledger and independent audit | Advanced preview; live testing pending |
| [Research Analyst](.claude/agents/research-analyst.md) | Claude Code | Evidence-based research, comparisons, and reports | Initial release; runtime testing pending |

## Quick start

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

## Deep Research Studio (advanced)

Launch Claude Code from the cloned repository and enter:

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
