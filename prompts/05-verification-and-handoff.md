# Workstream 05: data model, tests and handoff

Findings: D-01 to D-04, B-09, B-10.
Depends on: nothing. Do this first.
Paste the master prompt (00) before this one.

## Prompt

Move the roadmap data out of positional arrays and into a named, checked schema, split the single file, and set up the test and handoff process that the other workstreams rely on. Change no visible behavior in this workstream. The page must look and work the same at the end.

### Part A: baseline

Run `npm install`, `npx playwright install chromium`, `npm test`. Save the passing output and the screenshots at 320, 390 and 1280px for every stage. These are the "before" set. If anything fails, stop and report.

### Part B: data file

Create `roadmap-data.js` (plain script that assigns `window.M2_ROADMAP`, so the page stays static and needs no build). Move out of `index.html`: the 24 stage records, the GST form data, `stageIds`, `executionOrder` and the section and group definitions.

Shape per stage:

```js
{
  id: "6.8",                 // stable, never changed
  section: "6",
  code: null,                // added in workstream 01
  label: "Import procurement & customs clearance",   // renamed in workstream 01
  status: "pending",         // replaced by derived status in workstream 04
  summary: "...",
  outcome: "...",            // split from `next` in workstream 02
  steps: [ { id: "6.8.1.1", label: "...", order: 2, kind: "terms", role: null } ],
  documents: [ { id: "6.8.2.1", label: "Commercial invoice", state: "Pending", sameAs: null } ],
  sources: [ { label: "...", url: "...", supports: "..." } ]
}
```

Rules:

- Every existing string moves across unchanged in this workstream. Renaming and rewording happen later.
- `order` replaces `executionOrder`. For now it reproduces the current order exactly.
- Add a `schema` check function that runs in the tests and throws a readable error: missing field, unknown field, duplicate ID, an `order` that is not a permutation.
- Add `lastUpdated` in one place.
- Keep `tests/task-refs.json` as the permanent ID inventory. Update the structure tests so they read the new file instead of regex-matching HTML. Keep every existing assertion's intent.

### Part C: split the page

Split `index.html` into `index.html`, `styles.css` and `app.js` plus the data file. Keep the page static, dependency-free and publishable from the repo root with the existing Pages workflow. Remove the dead CSS listed in B-10 only after the browser tests pass with it present, then again after it is removed, and report any difference.

Confirm the workflow still publishes the new files. Check the deployed site, not just the commit.

### Part D: new test categories

Add tests for the categories the old suite missed (D-03). Each later workstream adds its own cases to these files:

- `tests/schema.test.cjs`: schema, IDs, `sameAs` targets, inventory only grows.
- `tests/sequence.test.cjs`: `order` rules and edges (workstream 02).
- `tests/labels.test.cjs`: name convention, step badges, source rules (workstream 01).
- `tests/status.test.cjs`: status set, derived status, contrast, token rules (workstream 04).
- `tests/layout.test.cjs`: edges rendered, joins, nesting depth, controls (workstream 03).

Register them in `package.json` `scripts.test`. A test file with no assertions yet must contain one `test.todo` entry per planned check, so planned work is visible and cannot pass silently.

### Part E: fix log and handoff

Append this table to the end of `reviews/2026-12-07-roadmap-review.md` and keep it current. One row per finding ID, all rows start as Open.

```
## Fix log

| Finding | Status | Commit | Evidence | Notes |
|---|---|---|---|---|
| G-01 | Open | | | |
```

Statuses: Open, Fixed, Rejected, Needs owner. Fixed requires a commit hash, the name of the test that covers it and a note saying you looked at the screenshot. Rejected requires a written reason. Needs owner links to the question in the review.

Do not edit the text of any finding. If a finding is wrong, mark it Rejected and say why.

After the last workstream, add "Awaiting independent re-review" under the table. Do not edit the sign-off lines in `REVIEW.md` for Opus or Neon.

### Part F: commit protocol

- Commit subject: `type(IDs): what changed`. Types: `fix`, `refactor`, `test`, `docs`.
- Commit body: what changed, which tests were added, what you looked at, what you did not verify.
- Do not push if `npm test` fails or the pre-commit hook fails. Do not bypass the hook.
- After pushing, wait for the Pages workflow to finish, load the deployed URL, and check the release marker. Report the URL and what you saw. If you cannot check, say so.

### Examples

#### Example A: a schema failure that reads well

Right:

```
schema: stage 6.8 step 6.8.1.4 has order 7 but stage has 5 steps.
schema: duplicate id 7.1.2.3 in stages 7.1 and 6.7.
schema: unknown field "nxt" on stage 4.3 (did you mean "outcome"?).
```

Wrong:

```
TypeError: Cannot read properties of undefined (reading 'length')
```

#### Example B: a test for logic, not just structure

The old suite checks that `executionOrder` is a permutation. That passes even for the backwards marketplace order.

Right:

```js
test('registration step precedes verification and listing steps', () => {
  for (const id of ['8.1', '8.2', '8.3']) {
    const steps = roadmap.stage(id).steps.sort((a, b) => a.order - b.order);
    const create = steps.findIndex(s => s.kind === 'create-account');
    const later = steps.findIndex(s => s.kind === 'verify' || s.kind === 'list');
    assert.ok(create !== -1 && create < later, `${id}: create-account must come first`);
  }
});
```

Wrong: add an assertion that `order` equals the new array. It only proves you typed the array twice.

#### Example C: a fix log row

Right:

```
| L-01 | Fixed | a1b2c3d | tests/labels.test.cjs "step badges read 1..N"; looked at 320, 390, 1280px screenshots of 3.1, 7.1, 6.8 | Badge sits left of the muted ID. At 320px the ID wraps under the title in 6.8. |
```

Wrong:

```
| L-01 | Fixed | | | done |
```

#### Example D: a no-visible-change refactor

Right: after Part C the 24 "before" screenshots and the 24 "after" screenshots are compared, and the commit body says "no pixel difference at 1280px; 1px shift in the 6.x lane header at 320px, caused by removing the unused .panel rule, restored in styles.css line 212."

Wrong: "Refactor done, tests pass." The tests do not look at pixels.
