# Workstream 03: branching and collapse

Findings: B-01 to B-10, S-06, G-04 (display side).
Depends on: 05 (data model), 02 (edges), 04 (status colors).
Paste the master prompt (00) before this one.

## Prompt

Redraw the chart so that dependencies and parallel work are visible, and rework expand and collapse so a reader can see state without opening 24 stages.

Keep the page static and dependency-free. Keep everything inline in normal document flow. No dialogs, popovers or overlays.

### Part A: structure

1. Top level is four phases: A Decide, B Register, C Source, D Sell. The nine existing sections sit inside them as sub-groups with their existing section numbers. A phase header shows its letter, its name and "n of m complete".
2. Draw edges by type, using only CSS and the existing flow classes (`.flow-group`, `.flow-node`, `.flow-arrow`) plus new classes you document:
   - `blocks`: solid arrow.
   - `informs`: dashed arrow.
   - `parallel`: lanes side by side with one shared start and one shared join.
   - `either`: a small decision node with labelled branches.
   - Joins: show "All of" or "At least one of" on a node that has more than one incoming `blocks` edge.
3. Draw the real parallel structure the data now has: research beside 2.3, banking beside GST, domestic beside import, three channels, and compliance (9.2) running beside everything after 4.3. Edges that cross lanes are drawn as a small "Needs 5.1" tag on the target node, not as long lines across the page.
4. The research branch (3.1.6, IR.x, legacy scout) is its own supporting node with an `informs` edge into the product shortlist decision. Stage 3.1 shows only the HSN process.
5. The goal block and the decision and gate nodes from workstream 01 and 02 render in the same node style as stages, with a distinct shape cue (not color alone).

### Part B: nesting

Maximum three levels: phase, stage, stage detail. Inside a stage detail, steps, documents, exit criteria and GST form fields are a flat list in the same node style. No second border level. The GST form tree and HSN reference groups may keep one level of disclosure inside the detail, and no more.

Measure the usable text width of a step node at 320px and write the number in the commit body. If it is below 240px, reduce padding until it is not.

### Part C: collapsed node content

Each collapsed stage node shows, in this order: position or code, name, status, then one summary line: open item count, what it waits on, and the next action. Example: "2 of 4 verified · Waits on 2.3 · Next: sign consent letter".

Phase and section headers show "n of m complete". The current stage is visibly distinct by shape and text as well as color.

### Part D: controls and state

Controls, in this order: Jump to current, Expand current path, Expand all, Collapse all. Collapse all closes stages and sections. Expand all opens both. They are inverses.

Default on load: current stage open, completed sections collapsed, everything else collapsed. Store open state in the URL hash or `sessionStorage`. It must contain only stage codes, nothing private.

Heading text and the expand indicator are separate elements. State is carried by `aria-expanded`, not by text. Remove the `slice(0,-3)` label trick.

Sourcing and marketplace grids: opening a stage must not change the grid. The detail opens below its node inside its own lane, or below the whole parallel block. Use named grid areas instead of the `grid-row:5` rule.

### Part E: cleanup and files

Remove CSS that no markup uses (`.hit rect`, `.panel`, `.panel-head`, `.close`, `.expand-icon` and similar). Rename `hit` when you touch the markup. Run the browser tests before and after and report any difference.

Decide the draw.io question (B-09): regenerate `roadmap.drawio` from the same data so it shows four phases and the same stages, or delete it and remove the sync rule from AGENTS.md. Say which you chose and why. Do not leave it out of date.

### Tests to add

- Every `blocks` edge is rendered (an arrow or a "Needs X" tag exists in the DOM for it).
- A node with more than one incoming `blocks` edge shows a join label.
- Collapsed nodes show an open-item count and a "Waits on" or "Ready" line.
- Collapse all then Expand all returns to the same DOM state as the first Expand all.
- Opening any stage in a lane does not change the bounding box of the other lane.
- On load, only the current stage is open, and its section is open.
- No element nests deeper than three disclosure levels (count by `aria-controls` chain).
- No horizontal overflow at 320, 390 and 1280px with everything expanded.
- Keyboard: Enter and Space toggle; focus stays on the control.

### Examples

#### Example A: a collapsed node

Before:

```
2.3
Owner consent & authorization
◷ Current · confirmation needed
＋ Expand details
```

Right:

```
REG-CONSENT · 2.3
Get premises owner consent
In progress · 1 of 3 items verified
Next: sign the consent letter
Leads to: Register the GST application
＋ Expand
```

Wrong: add a progress bar and a percentage. They hide the blocker and the next action.

#### Example B: a join

Right, at the GST application node:

```
Register the GST application
All of:
  2.1 identity documents
  2.2 premises proof
  2.3 owner consent
  Product shortlist (HSN codes)
```

The header line reads "All of". The marketplace node for 9.1 reads "At least one of: Amazon, Meesho, Flipkart".

Wrong: draw four arrows into the node with no label. The reader cannot tell whether one or all are needed.

#### Example C: a cross-lane dependency without a long line

Right: on the IEC node in the import lane, a tag reads "Needs 5.1 bank account". Clicking the tag moves focus to the 5.1 node and opens it.

Wrong: an SVG line from the import lane across the page to 5.1. It breaks at 320px and cannot be read by a screen reader.

#### Example D: collapse controls

Right:

```
[ Jump to current ] [ Expand current path ] [ Expand all ] [ Collapse all ]
```

Collapse all closes every stage and every section. Expand all opens both. Pressing Collapse all after Expand all restores the first state.

Wrong: Collapse all closes stages but leaves sections open, so the page does not return to its first state.
