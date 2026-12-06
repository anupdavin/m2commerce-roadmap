# M2Commerce repository memory — mandatory development rules

## Product and layout contract
- The site is the interactive business flowchart only. Do not introduce dashboards, landing pages or unrelated UI.
- Preserve the main SVG layout, current-stage markers, content, official references and interaction unless explicitly requested.
- Every stage's internal process uses the same nested visual grammar as the user-approved 6 Dec 2026 reference: black background, thin neutral rounded cards, centered text, vertical centered down arrows, and a restrained blue group outline. Use shared .flow-group, .flow-node and .flow-arrow classes. Never render process steps as left-aligned numbered rows, tables or accordion lists with no connectors.
- Place the process first; place supporting documents and references in secondary collapsible sections. Status colors mean actual status. Never imply unverified progress. Keep mobile readability, keyboard interaction and wrapping.
- REG-01 tabs remain interactive nested flow nodes; HSN directory stays a direct link within the HSN flow. Preserve every field and official URL.
- No private identifiers, consent letters, tax documents or credentials in this public repo.

## Development and verification hook
1. Read this file before modifying the roadmap. Inspect the existing stage data and SVG hit indices.
2. Run npm install, then npx playwright install chromium, then npm test. Run npm run preview for local review.
3. Install the tracked local hook with npm run hooks:install. The pre-commit hook runs the same tests; CI is the mandatory independent gate even for API commits.
4. Review mobile and desktop screenshots generated in test-results/ for every stage (not only newly modified stages). Verify the live deployment and never mistake a successful commit for a successful release. Test every stage, next/previous, keyboard open/close, REG-01 expansion, HSN link and absence of overflow.
5. Never publish if tests fail. Confirm GitHub Pages workflow success before reporting the new site as live.
