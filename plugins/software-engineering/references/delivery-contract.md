# Engineering delivery record v1

A JSON object for build/fix verification or release readiness. It declares evidence; it does not prove execution.

- schema_version: 1; title: nonempty string; status: ready|blocked|incomplete.
- scope: {allowed_paths:[project-relative file paths or directories ending /], changed_paths:[actual task-changed project-relative files]}. Use forward slashes, no absolute paths, backslashes, dot segments, glob patterns or parent traversal. Do not include unrelated pre-existing changes. Do not use the entire project as an implicit scope. A directory prefix is boundary-aware.
- requirements: [{id:"R1", text, acceptance_ids:["A1"], origin?: "design R2/S1/T3 or other source"}].
- acceptance: [{id:"A1", requirement_id:"R1", text, check_ids:["K1"], status:"pass"|"fail"|"not-run"}]. Each requirement and acceptance must reference each other.
- checks: [{id:"K1", kind:"test"|"lint"|"typecheck"|"build"|"manual", required:boolean, command: nonempty string (use a manual procedure description for manual checks), status:"pass"|"fail"|"not-run", exit_code: integer or null, evidence: nonempty string for executed checks}]. For non-manual executed checks pass requires 0 and fail requires nonzero; not-run requires null. For manual checks use null. Never fabricate evidence or exit codes.
- reviews: [{role:"code"|"security", status:"pass"|"revise"|"not-run", evidence: nonempty string for performed reviews}]. Both roles are required for ready.
- issues: [{id:"I1", severity:"blocker"|"major"|"minor", status:"open"|"resolved", text}].
- recovery: nonempty string explaining rollback or forward recovery; limitations: array of strings.
- Every ready record needs all acceptance passed, every required check passed, at least one executed required test/manual check, both reviews passed, no open blocker/major, and no failed checks. Ready means the declared scope only; a release still requires user approval. A pass acceptance needs at least one linked check and all linked checks passed. Missing checks/unknown results must not be relabeled as pass.

Use unique IDs. Additional fields allowed for design mapping, migration plan or observed diff metadata. Never include credentials, private logs, or personal data. For review-only workflows a full delivery record is optional. Do not invent a changed file list when none exists.
