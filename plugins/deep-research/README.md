# Deep Research Studio

Version 0.1.0 · Advanced preview · MIT

A manually invoked research workflow plus six specialized Claude Code agents (five coordinated workers and one lightweight analyst). The workflow plans research, gathers independent evidence, synthesizes an evidence ledger, audits conclusions and repairs issues within a bounded loop.

## Install from any terminal

Requires [Claude Code](https://code.claude.com/docs/en/quickstart) and authorized model access.

```bash
claude plugin marketplace add indudhara59/ai-agent-library
claude plugin install deep-research@ai-agent-library --scope user
```

Open your own project with `claude`, then run:

```text
/deep-research:deep-research mode=standard Compare deployment options for my application.
```

To invoke just the lightweight analyst, mention `@agent-deep-research:research-analyst` and give it a task. Modes: quick, standard, deep. The skill is explicitly invoked, not automatically selected.

## Updates and removal

From a terminal:

```bash
claude plugin marketplace update ai-agent-library
claude plugin update deep-research@ai-agent-library --scope user
claude plugin uninstall deep-research@ai-agent-library --scope user
```

Run only the commands you intend (the last removes the plugin). Start a new session or run `/reload-plugins` after changes.

## Optional local evidence validation

The skill can locate its bundled validator through the installed plugin path, and run it only with your authorization. Node.js 18+ is required for this optional check. From a source checkout of this plugin directory:

```bash
node tools/validate-ledger.mjs examples/fixtures/deep-research-ledger.json
node --test tests/validate-ledger.test.mjs
```

The fixture is synthetic. Validation checks structure and confidence rules, not factual accuracy. No hooks, automatic shell commands, external MCP servers, extra packages or bundled API keys are installed. Workers have scoped read/research tools; the main session retains its normal permission settings.

## Status

Preview: package structure and references checked; live Claude Code install, official CLI validation and multi-agent execution require runtime testing. Review results, sources and permissions before relying on them.

[Full documentation](https://github.com/indudhara59/ai-agent-library/blob/main/docs/deep-research.md)
