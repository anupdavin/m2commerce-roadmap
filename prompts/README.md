# Prompts for the developer agent

These prompts turn the findings in `reviews/2026-12-07-roadmap-review.md` into work the developer agent can do and be checked on.

How to use them:

1. Give the agent `00-master-developer-prompt.md` in full.
2. Give it one workstream prompt. Wait for its report and check the fix log before giving it the next.
3. Recommended order: 05, 02, 01, 04, 03.

| File | Workstream | Findings |
|---|---|---|
| 00-master-developer-prompt.md | Rules, method, reporting, examples of expected behavior | all |
| 05-verification-and-handoff.md | Data model, file split, new test categories, fix log | D-01 to D-04, B-09, B-10 |
| 02-sequencing-and-dependencies.md | Step order, edges, gates, derived readiness | S-01 to S-14, G-04, L-05 |
| 01-goal-and-labels.md | Goal block, names, step badges, sources, duplicates | G-01 to G-05, L-01 to L-09 |
| 04-status-and-color.md | Status set, color tokens, legend, contrast | C-01 to C-07, L-07 |
| 03-branching-and-collapse.md | Phases, edge drawing, nesting, collapse controls | B-01 to B-10, S-06 |

Each prompt has "Wrong" and "Right" examples. The agent should treat the Wrong examples as the specific mistakes to avoid, because they are the ones this repo has already made or is likely to make.

Items only the owner can answer are listed at the end of the review under "Open questions only the owner can answer". The agent leaves those fields empty.
