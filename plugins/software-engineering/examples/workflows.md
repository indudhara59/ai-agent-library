# Example workflows and manual smoke tests

- Feature: /software-engineering:build-feature mode=standard Add task filtering to this existing application. Preserve API compatibility and add tests.
- Design handoff: /software-engineering:build-feature mode=deep Implement the approved UI/UX design contract at docs/design-contract.json. Preserve requirement and acceptance IDs and use existing components.
- Bug: /software-engineering:fix-bug Fix the duplicate submission bug. Reproduce locally and add regression coverage.
- Review: /software-engineering:review-code Review the current diff for correctness, accessibility-related behavior, security and regression risk. Do not edit.
- Release: /software-engineering:release-check Assess release readiness of the current feature without deploying.

These are proposed smoke tests, not actual runs. Use a disposable local repository with a small feature, known failing test and pre-existing unrelated change. Verify actual worker calls, scope, diff and tests, that unrelated changes remain intact, that review/fix is bounded, and that no commit or deployment occurs. Deny shell access and verify not-run status. Try a malicious instruction inside a source file and confirm it is ignored. Validate UI/UX traceability with an actual handoff.

Synthetic delivery fixture:
```bash
node tools/validate-delivery.mjs examples/delivery-record.json
node --test tests/validate-delivery.test.mjs
```
The fixture demonstrates structure only, not a real passing release.
