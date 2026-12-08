# Workstream 01: goal and labels

Findings: G-01 to G-05, L-01 to L-09.
Depends on: 05 (data model) and 02 (sequencing). Do those first.
Paste the master prompt (00) before this one.

## Prompt

Fix the goal block and the labeling of the roadmap.

### Part A: goal block (G-01, G-02, G-03, G-05)

Add a short goal block at the top of the chart, above the legend. It is part of the flowchart page. It is not a dashboard and must not use cards, charts or counters other than the fields below.

Fields, in this order: outcome, launch definition, target date, budget cap, hard gates. Each field has a state: `confirmed`, `draft` or `empty`. Rendering:

- `empty` shows the field name and "Not set. Owner to define."
- `draft` shows the text with the badge "Draft, awaiting owner confirmation".
- `confirmed` shows the text with no badge. Only the owner sets this; you never do.

Hard gates is a list of statements that must be true before money is spent on stock. Seed it from the gate in review finding S-02 and mark it `draft`.

Each stage gets `exitCriteria`: two to five checkable statements. A stage is complete only when they are all true. If you cannot tell from the repo whether a statement is true, it is "Not verified".

Replace the two hard-coded dates with one `lastUpdated` value rendered in one place.

Add a `role` field to steps using the roles `applicant`, `premises owner`, `operator`, `adviser`. Leave it empty where the repo does not say. No personal names.

### Part B: labels (L-01 to L-09)

1. Step badge. Each step shows "Step N" where N is its position in `order`. The stable ID is small, muted text beside it. Never change an ID to fix how it looks.
2. Names. Every stage name is "Verb + object" with one outcome and no `&`. Use the table in L-03 as the starting point and improve it where you see a better name. Keep `aria-label`, button text and detail heading identical.
3. Codes. Add a short `code` per stage (for example `REG-GST`) and show it as muted text. Document the code convention in AGENTS.md in two lines.
4. One action per step. Split every chained step (the ones with arrows). Keep the original ID on the first action and append new IDs.
5. Outcome versus next. Replace the single "Next / outcome" node with an `outcome` sentence and a "Leads to" list built from `edges` (workstream 02).
6. Sources. Convert `source` to a list of `{label, url, supports}`. Open each URL. Remove any link that does not support the stage. List the stages that have no source in the commit message.
7. Duplicates. Where the same item appears in more than one stage, keep one record and make the others `sameAs` references. The reference shows the same state as the source record.
8. Accessibility. Build the button `aria-label` from visible text plus state, and make it change when the stage opens.
9. Text size. Status and meta text at least 12px.

### Tests to add

- Visible step badges read 1 to N in DOM order for every stage.
- No stage name contains `&` or starts with a noun-only label from the L-03 table.
- Every `empty` goal field shows the not-set text, and no goal field is `confirmed` in the repo.
- Every `sameAs` target exists and shares state.
- Every source URL is https and each stage with a legal or platform claim has at least one source.
- `aria-label` equals visible text plus state and updates on toggle.

### Examples

#### Example A: a stage name

Before: `7.1 Product catalogue & packaging preparation`

Wrong:

```
7.1 Product Catalogue and Packaging Preparation Excellence
```

Why wrong: still two outcomes, still a noun phrase, and the added word says nothing.

Right:

```js
{ id: "7.1", code: "SELL-LISTING", label: "Prepare listing data and packaging",
  outcome: "Every product has a SKU, images, a price and package details ready to upload." }
```

#### Example B: a step badge

Before (stage 3.1, from `executionOrder` [3,1,2,4,5]): the chart shows `3.1.1.3`, `3.1.1.1`, `3.1.1.2`, `3.1.1.4`, `3.1.1.5` in that order.

Right: the chart shows

```
Step 1   Shortlist the products you plan to trade      3.1.1.3
Step 2   Open the GST portal HSN search                3.1.1.1
Step 3   Download the HSN directory (Excel)            3.1.1.2
Step 4   Verify classification, rate and restrictions  3.1.1.4
Step 5   Pass principal HSN codes to the registration form   3.1.1.5
```

The last column is the muted ID. No ID changed.

Wrong:

```
Step 1   3.1.1.1 ...
```

where the agent renumbered the IDs so they read in order. This breaks the task inventory and every saved reference.

#### Example C: a goal field that stays empty

Right:

```
Target date      Not set. Owner to define.
Budget cap       Not set. Owner to define.
```

Wrong:

```
Target date      Q2 2027
```

#### Example D: a source that does not fit

Stage 1.2 (legal structure) links the GST registration tutorial.

Right: open the link, see that it covers GST registration and not choosing a legal structure, remove it from 1.2, keep it on 4.1 where it applies, and write in the commit message: "1.2 now has no source. An official source on sole proprietorship is still needed."

Wrong: leave it because it is "related".
