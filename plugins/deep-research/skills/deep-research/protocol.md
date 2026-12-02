# Evidence ledger contract

Use JSON with these required root fields: `question` (nonempty string), `mode` (quick, standard, deep), `as_of` (YYYY-MM-DD), `sources` (array), and `claims` (array). Optional extra fields are allowed.

Each source has:
- id: S followed by a positive integer; unique.
- title, publisher, independence_group: nonempty strings. A group represents the underlying publisher/organization or dataset; use the same group for copied/syndicated evidence.
- location: public HTTP(S) URL or a user-approved relative local path, never credentials or private absolute paths.
- kind: primary or secondary.
- inspected: boolean; false means not verified from source content.
- published: YYYY-MM-DD or null; accessed: YYYY-MM-DD (actual inspection date for inspected sources).

Each claim has:
- id: C followed by a positive integer; unique.
- text: nonempty factual statement or clearly labeled inference.
- question_id: Q followed by a positive integer.
- status: verified, tentative, disputed or unsupported.
- confidence: high, medium or low.
- evidence: array of objects with source_id, stance (supports, contradicts or context), locator (specific section/page/table), and note (paraphrase explaining relation).

Every verified claim requires an inspected supporting source. High confidence requires verified status, at least two independent inspected supporting groups, at least one primary supporting source and no inspected contradictory evidence. Disputed claims require inspected contradictory evidence; unsupported claims cannot have inspected supporting evidence. Tentative claims can have partial support. Unknown dates remain null instead of guesses. Cite claim IDs in the report so reviewers can connect narrative and ledger. Do not include secrets or sensitive personal data.

The validator checks these mechanical rules. It cannot establish whether a URL is real, a statement is accurate, or groups are truly independent. Human and model audit remain necessary.
