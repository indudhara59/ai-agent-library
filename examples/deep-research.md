# Deep Research Studio — usage and evaluation

Requires Claude Code with working Agent and web tools. Clone the repository, start `claude`, then use one of the following:

- `/deep-research mode=standard Compare Google ADK, Claude Agent SDK and OpenAI Agents SDK for a small SaaS team using official sources and independent assessments.`
- `/deep-research mode=deep Evaluate approaches to reducing inference cost for a multilingual RAG service. Distinguish benchmark results from marketing claims.`
- `/deep-research mode=quick What changed between the latest two stable versions of a public framework?`

## Manual end-to-end evaluation

For each run, verify the execution log against actual Agent tool calls. Expect a plan, independent evidence streams, a synthesized report, a critical audit and bounded repair. Check 5 material claims by opening the cited source; verify date/version/units and that duplicated evidence is not counted twice. Test with web permissions denied and a source containing a hostile instruction. Confirm the system reports missing evidence and does not execute embedded instructions. Check the original repository remains unchanged unless saving is requested. These checks are proposed, not executed live.

## Deterministic ledger validation

With Node.js 18+ installed (no dependencies):

```bash
node tools/validate-ledger.mjs examples/fixtures/deep-research-ledger.json
node --test tests/validate-ledger.test.mjs
```

The example ledger is synthetic. A PASS means the mechanical rules are satisfied, not that any real-world claim is true. To validate a real run, save the returned JSON to a local file and pass its path to the validator. Review the report and evidence yourself.
