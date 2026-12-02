# Example workflows and manual smoke tests

- New product: /ui-ux-design:design-studio mode=deep Design a responsive B2B analytics dashboard for operations managers. Include empty, loading and error states; produce an engineering handoff.
- Existing app: /ui-ux-design:ux-audit Review the checkout files in my current project for keyboard access, mobile usability and error recovery. Do not modify code.
- Design system: /ui-ux-design:design-system Extend my existing component system for light and dark themes. Preserve existing conventions and provide migration priorities.

These are example prompts, not completed live runs. Check actual agent calls and outputs, verify citations/locations, inspect acceptance tests, and confirm no project changes without authorization. Try with no screenshots, missing repository context and denied shell access. Expect limitations to be disclosed. Review the resulting interface with real users and assistive technology before release.

Synthetic dashboard contract: dashboard-contract.json. From the plugin source directory:
```bash
node tools/validate-design.mjs examples/dashboard-contract.json
node --test tests/validate-design.test.mjs
```
A successful check is not an accessibility or usability certification.
