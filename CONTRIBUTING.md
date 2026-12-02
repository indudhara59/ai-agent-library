# Contributing

Each marketplace entry lives under `plugins/<name>/` and contains its own manifest, components, documentation and tests. Keep packages self-contained and use least-privilege tools. Do not introduce automatic execution or external services without documenting them.

For Deep Research Studio, the manual `.claude/` files and root validator are retained as source copies. When changing them, update their matching packaged copies; the skill differs by namespacing and plugin-root paths. Bump the plugin manifest version when publishing changes. Keep the marketplace entry name and plugin manifest name aligned.

Before publishing, run from the repository root:

```bash
node --test tests/validate-ledger.test.mjs
node --test tests/marketplace.test.mjs
node --test plugins/deep-research/tests/validate-ledger.test.mjs
claude plugin validate .
claude plugin validate ./plugins/deep-research
claude --plugin-dir ./plugins/deep-research
```

In that Claude Code session, invoke `/deep-research:deep-research mode=quick <public research question>` and verify actual worker calls, source citations, and permission behavior. Then test marketplace install from a separate project. Record actual results, not expected outcomes.

For UI/UX Design Studio, run `node --test plugins/ui-ux-design/tests/validate-design.test.mjs`, `node --test tests/ui-ux-marketplace.test.mjs`, and `claude plugin validate ./plugins/ui-ux-design`. Test with `claude --plugin-dir ./plugins/ui-ux-design` and invoke all three skills before a stable release. Do not claim accessibility conformance without full evaluation.

For Software Engineering Studio, run `node --test plugins/software-engineering/tests/validate-delivery.test.mjs`, `node --test tests/software-engineering-marketplace.test.mjs`, and `claude plugin validate ./plugins/software-engineering`. Test with `claude --plugin-dir ./plugins/software-engineering` in a disposable project; exercise all four workflows, pre-existing changes, denied permissions, regression failures and UI/UX handoff. No automated publishing or deployment.
