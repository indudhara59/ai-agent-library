# Design contract v1

A JSON object for a proposed target design, not proof of implementation. Fields:

- schema_version: 1; title: nonempty string.
- requirements: array of {id:"R1", text, basis:"observed"|"user-stated"|"assumption"}.
- tokens: array of {id:"color.text", value: nonempty string}; use resolved values (no aliases in this contract). At least one.
- components: array of {id:"C1", name, interactive: boolean, states:[...], token_ids:[...]}; include default, focus and disabled for interactive components; document other relevant states in report.
- screens: array of {id:"S1", name, kind:"static"|"data", requirement_ids:[...], component_ids:[...], states:[...], layouts:{narrow,wide}}. Each screen needs default; data screens also need loading, empty, error. If a state is not applicable, explain in the narrative and classify a genuinely static screen appropriately.
- contrast_checks: array of {id:"K1", foreground_token, background_token, kind:"normal-text"|"large-text"|"non-text", minimum?}. Tokens must resolve to opaque #RRGGBB or #RGB. Optional minimum can be stricter than the relevant 4.5 or 3 baseline; not weaker. Include at least one pair. This mechanical target intentionally does not encode WCAG exceptions.
- acceptance_tests: array of {id:"T1", requirement_id, screen_id, text}. Each requirement must link to at least one screen and acceptance test; test screen must link back to its requirement.
- issues: array of {id:"I1", severity:"blocker"|"major"|"minor", status:"open"|"resolved", text}. Empty if no issues were identified, not proof of no issues.
- review_status: "pass"|"revise"|"incomplete". A pass cannot have unresolved blocker or major issues. Actual review/verification coverage must be stated in the accompanying report.

All IDs must be unique within their collections. No personal data, credentials or sensitive content. Add optional extra fields as necessary for motion, content, flows, audit evidence and decisions. The mechanical validator cannot determine whether user needs are genuine, token values match actual rendering, issues were actually resolved or tests were executed.
