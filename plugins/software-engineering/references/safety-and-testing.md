# Engineering safety and verification

- Inspect the repository's actual language, scripts, dependencies, conventions and instructions. Do not invent a stack.
- Establish baseline using read-only git status/diff when available. Pre-existing modified or untracked files belong to the user; do not overwrite or reset them. Compare actual post-edit changes against the agreed scope. A path-only comparison cannot identify content overlap in a pre-existing changed file; inspect diffs and stop if ownership is unclear.
- Review test, lint, build and package scripts before executing them. Use existing tooling and local fixtures. Ask before dependency installation, network access, migrations, external actions, or commands with potentially destructive side effects. Keep secrets out of output and logs.
- Test observable behavior; prefer small deterministic tests, regression reproduction, negative cases, boundary conditions and permissions. Do not weaken assertions to obtain green tests. Baseline failures and unavailable dependencies are limitations, not passes.
- For database changes, produce migration source only if approved; plan compatibility and recovery. No execution against any database without separate authorization.
- For UI/UX handoff, accept the supplied JSON contract v1 or Markdown spec, preserve IDs in the traceability map and translate proposed design states into actual component and acceptance tests. A proposed design is not proof of implementation.
- Independent review must inspect actual changes. Prioritize correctness, security and operational issues over style. Resolve important issues before declaring ready, and re-review repaired changes. Never treat a mechanical validator as proof of quality.
- No automatic release, commit, push, branch creation, deployment, external scan, or publishing. The main session retains ordinary Claude Code permissions; worker instructions and tool lists are not an OS-level sandbox.
