# Workstream 02: sequencing and dependencies

Findings: S-01 to S-14, G-04, L-05, B-01 (data side only).
Depends on: 05 (data model).
Paste the master prompt (00) before this one.

## Prompt

Correct the order of steps inside stages, and replace the prose dependencies between stages with structured edges. Do not change how edges are drawn in this workstream. Drawing is workstream 03.

### Rules for ordering

Apply these in this order when deciding any sequence:

1. A step cannot be verified, reviewed or reconciled before the thing it checks exists.
2. A decision comes before the spending or commitment it controls.
3. Terms of an order (Incoterms, payment terms, delivery terms) are settled before the order is issued.
4. A hard prerequisite is an edge in data, never a sentence in `outcome` or `summary`.

### Part A: step order inside stages

Set `order` for these stages. Positions are written as the existing step numbers (the last digit of the ID) in the new order. Where a step is split (workstream 01), the new steps slot in by the same rule. If you disagree with one of these, say so in the commit message and explain; do not silently differ.

| Stage | Current order | Required order | Reason |
|---|---|---|---|
| 8.1, 8.3 | 2,3,1 | 1,2,3 (after split: create account first) | S-01 |
| 8.2 | 2,1,3 | category and route check, then create account, then the rest | S-01 |
| 6.8 | 3,1,4,2 | 1,3,4,2 | S-03: Incoterms and freight before PO |
| 6.6 | 4,2,1,3 | 4,1,2,3 | S-09: receive, then reconcile invoice |
| 7.1 | 3,4,1,5,2 | 1,3,5,4,2 | S-10: compliance check first, price after channel fees |
| 9.1 | 2,3,1 | confirm settings, readiness review, go live, verify visible, first order | S-11 |

For stages not in the table, check the order against the rules and leave it if it passes.

### Part B: structural fixes to the step lists

- S-03: append steps for supplier payment and cargo insurance in 6.8, marked "Verify applicability". Merge 6.8.1.2 and 6.8.1.4 so there is one customs step and one reconcile step.
- S-04: reorder the import path to compliance assessment, then IEC and supplier evaluation in parallel, then supplier and product approval, then order. Make 6.3.1.1 point to 6.7.1.1 with `sameAs` instead of repeating it.
- S-05: retitle 3.1.1.5 as a hand-off ("Pass principal HSN codes to the registration form"). Append the data-entry action to 4.1. Append a 4.1 task "Decide registration reason and commencement date" marked Verify, no source until you have opened one.
- S-08: end 4.1 at submission and ARN. Move tracking and notices to 4.2.
- S-09: mark 6.6.1.1 and 6.6.1.3 as the same action and append a "pay supplier" step.
- S-11: append "Publish listings" and "Fulfil the first order and record the outcome" to 9.1.
- S-12: bring domestic and import paths to one pattern (assess, shortlist, evaluate, approve, order, receive). Do this by ordering and `sameAs`, not by deleting IDs.
- S-13: add one "Applicability checks" group listing the items in S-13, each state "Owner to confirm". Do not mark any as required.

### Part C: edges

Create `edges` in the data file. Each edge: `from`, `to`, `type` (`blocks`, `informs`, `parallel`, `either`), optional `join` (`all` or `any`) on the target, optional `note`.

Add the nodes the review calls NEW: the goal and go/no-go node, the product shortlist decision, and the channel and category go/no-go gate. Give each a new stage-level ID appended after the existing ones (for example `0.1`, `3.2`, `6.9` are not allowed because they would look like existing sections; use a separate prefix such as `GATE-1`, `DEC-1` and document it). Existing stage IDs and section numbers do not move.

Implement the dependency map in the appendix of the review. Specifically:

- 5.1 starts after 1.2 and 2.1. Its GST bank update step waits for 4.3.
- 9.2 starts at 4.3.
- 6.5 needs 5.1.
- 8.1, 8.2, 8.3 need 4.3 and 5.1.
- 9.1 needs 7.1, received stock and at least one active channel (`join: any` over 8.x).
- The gate blocks 6.6 and 6.8.
- The research branch informs the product shortlist decision.

Delete every dependency sentence from `outcome` and `summary`. The text keeps only what the stage produces.

### Part D: derived readiness

Compute, from the edges and item states, whether each stage is `waiting` (a blocking source is incomplete), `ready` (all blocking sources complete, not started) or `blocked` (an item or edge is marked blocked). Expose the result as data. Workstream 04 colors it.

### Tests to add

- Every edge endpoint exists. No cycles in `blocks` edges.
- Topological order of `blocks` edges is consistent with the section order, except where an edge is explicitly marked parallel.
- For every stage, `order` is a permutation of the step numbers and the "create or register" step has a lower position than any "verify", "review" or "list" step in the same stage (match by `kind` field, not by words).
- No `outcome` or `summary` string contains the words "parallel", "before", "after" or a stage ID. Dependencies live in edges.
- 9.2 has an edge from 4.3. 5.1 has an edge from 1.2. 6.5 has an edge from 5.1.
- 6.6 and 6.8 each have an incoming edge from the gate.
- The inventory in `tests/task-refs.json` still contains every original ID and only appended new ones.

### Examples

#### Example A: moving a dependency out of prose

Before:

```js
["Business bank account setup", "pending", "Open or confirm an appropriate account; it may be arranged earlier in parallel.", ..., "6.1 · Sourcing strategy; research can start earlier"]
```

Wrong: keep the prose and add an edge as well, so the two can disagree.

Right: the stage record keeps only what the stage produces, and the edges live in one list.

```js
{ id: "5.1", label: "Open the business bank account",
  outcome: "A business account is open and verified on the GST portal." }

edges: [
  { from: "1.2", to: "5.1",     type: "blocks", note: "applicant and structure known" },
  { from: "2.1", to: "5.1",     type: "blocks", note: "identity documents ready" },
  { from: "4.3", to: "5.1.1.2", type: "blocks", note: "GSTIN needed for the portal bank update" }
]
```

#### Example B: a corrected order, shown as the reader sees it

6.8 before (as shown today):

```
3.  Issue purchase order after import readiness checks and agree payment terms
1.  Confirm Incoterms and freight arrangements
4.  Obtain shipping documents and arrange customs clearance
2.  Clear customs and reconcile landed cost and stock
```

Right:

```
Step 1  Confirm Incoterms and freight arrangements        6.8.1.1
Step 2  Issue purchase order and agree payment terms      6.8.1.3
Step 3  Pay the supplier                                  6.8.1.5   (new, Verify)
Step 4  Obtain shipping documents; arrange clearance      6.8.1.4
Step 5  Clear customs                                     6.8.1.2   (narrowed)
Step 6  Reconcile landed cost and stock                   6.8.1.6   (new)
```

Wrong: renumber so the IDs read 6.8.1.1 to 6.8.1.6 in display order.

#### Example C: a gate

Right:

```js
{ id: "GATE-1", kind: "gate", label: "Channel and category go/no-go",
  criteria: [
    "Category is allowed on at least one chosen channel",
    "Brand permission obtained if the category needs it",
    "Landed or local cost is known",
    "Margin is positive after channel fees" ],
  state: "empty" }
edges: [{ from: "GATE-1", to: "6.6", type: "blocks" }, { from: "GATE-1", to: "6.8", type: "blocks" }]
```

Wrong: put a fee percentage or a margin target in `criteria`. The repo has none, and the owner has not given one.

#### Example D: stating a rule you have not verified

Right (4.1 task "Decide registration reason and commencement date"):

```js
{ id: "4.1.1.5", label: "Decide registration reason and commencement date", state: "verify",
  sources: [], note: "Applicability depends on the planned sales. Confirm with an adviser." }
```

Wrong:

```js
note: "GST registration is mandatory for all e-commerce sellers."
```
