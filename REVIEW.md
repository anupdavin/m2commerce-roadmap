# M2Commerce revision 5 — independent review handoff

Reviewers: Opus and Neon (independent review requested; not yet performed).

## Scope
- All nine sections, 24 stages, permanent task IDs and explicit process/document group labels.
- Confirm names, execution order, parallel paths and prerequisite accuracy, including pre-launch tax obligations.
- Challenge compound steps, duplication, missing documents, regulatory assumptions, status semantics and misleading completion labels.
- Verify GST form fields and any legal or marketplace requirements against current official sources; this revision is a logical review, not fresh legal validation.
- Run npm test and inspect mobile/desktop screenshots; check live Pages revision marker and accessibility.
- Use stable reference IDs when reporting findings; cite evidence, severity, proposed fix and test.

## Change decisions
Stable IDs retained; executionOrder separates display sequence from identity. International supplier evaluation and approval, domestic purchase order, import order and shipping documentation, catalogue details and banking preparation expanded. No business status changed. Existing source links retained. Draw.io is a legacy overview; verify it against the interactive chart and identify remaining differences.

## Sign-off
Opus: pending. Neon: pending. CI and deployment: see GitHub Actions. No reviewer sign-off implied.

## Review 01 (7 December 2026)

Claude reviewed commit ce14d9e at the owner's request. Findings, severity, proposed fixes and the owner questions are in `reviews/2026-12-07-roadmap-review.md`. Prompts for the developer agent are in `prompts/`. This is a source and data review only; no browser tests were run and no legal or platform rule was validated. It does not replace the Opus and Neon reviews above, which are still pending.
