# Accessibility review guide

Default web design target: WCAG 2.2 AA. Primary reference: https://www.w3.org/WAI/WCAG22/quickref/

- 1.4.3: contrast for text normally 4.5:1; large-scale text normally 3:1. Determine large text from actual size and weight and consider criterion exceptions.
- 1.4.11: required non-text visual information normally 3:1 against adjacent colors; evaluate applicable exceptions.
- 1.4.10: reflow; inspect at appropriate equivalent viewport sizes, allow criterion exceptions.
- 2.1.1 and 2.1.2: keyboard access and no keyboard trap. 2.4.3, 2.4.7 and 2.4.11: meaningful focus order, visible focus, focus not entirely hidden.
- 2.5.8: minimum target size of 24 by 24 CSS pixels or qualifying spacing/other exceptions. Do not treat every smaller target as a definite failure.
- 3.3.1, 3.3.2 and 3.3.3: identify errors, provide labels/instructions and appropriate correction suggestions.
- 4.1.2: name, role and value; 4.1.3: status messages. Inspect semantic implementation and assistive technology where possible.
- Also consider language, alternative text, reading order, motion, zoom, cognitive load, device input and accessible authentication as applicable.

Use a matrix of criterion, evidence, outcome (observed-pass, observed-fail, proposed, not-tested, not-applicable), rationale and verification method. Never infer implementation compliance from text specifications or screenshots. Actual conformance requires comprehensive evaluation. The included contrast calculator handles only opaque sRGB hex pairs. Gradients, alpha, images, actual typography and rendering need further checks. This is a technical design guide, not legal certification.
