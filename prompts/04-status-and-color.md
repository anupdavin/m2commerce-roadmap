# Workstream 04: status and color

Findings: C-01 to C-07, L-07, G-02.
Depends on: 05 (data model), 02 (derived readiness).
Paste the master prompt (00) before this one.

## Prompt

Replace the ad hoc colors and status words with one status system and one separate phase marker. Status colors mean status and nothing else.

### Part A: the status set

Define exactly these statuses once, in the data file, with a label, an icon, a text colour token and a background token. Use them on nodes, details, the legend and the aria-labels. No other status words appear on the page.

| Status | Meaning | Icon | Source |
|---|---|---|---|
| Complete | All required items verified | ✓ | derived |
| Complete, verification open | Steps done, at least one item Not verified | ✓ plus ! | derived |
| In progress | Started, not finished | ◷ | set by owner |
| Ready to start | Nothing blocks it, not started | ▷ | derived from edges |
| Waiting | A blocking source is incomplete | ⏸ | derived from edges |
| Blocked | A named item is stopping it | ■ | set by owner |
| Conditional | Only applies in some cases | ◇ | set in data |
| Not verified | Claimed but evidence not seen | ? | set in data |

Rules:

- Stage status is computed. The hand-set `status` field is removed. A stage cannot show Complete while any required item is Not verified.
- Item status (documents, steps) uses the same set where it applies.
- Every status has its own icon and its own word. Color is never the only signal.
- Stage 2.3 must render as Blocked (signed consent and OTP access are not confirmed), not as a generic current stage.

### Part B: colors

1. Status palette. Keep the existing green and amber (#29965a family, #d97706 family) for Complete and In progress so current screenshots stay familiar. Add a red family for Blocked. Waiting and Ready to start use two clearly different neutral or cool tones. Conditional uses purple with a dashed border. Not verified uses a text-and-icon treatment that does not reuse amber.
2. Phase marker. Remove per-section hue. Phases and sections use a neutral outline and a text badge ("Phase B"). If you keep any phase hue, use four values that are at least 40 degrees apart in hue, and none of them may be green, amber, red or purple.
3. The AI branch uses a neutral dashed outline and the text "Separate branch". It does not use the Conditional purple.
4. Define all colors as CSS custom properties in one block. No raw hex values outside that block.
5. Contrast: every text and icon color against its background at least 4.5:1, at least 7:1 for text under 14px. Compute it in a test.
6. Text sizes: status and meta text 12px minimum.

### Part C: legend

The legend lists every status that appears on the page, with icon, word and one line of meaning. It is generated from the same definitions, so it cannot go out of date. Place it directly above the chart, below the goal block.

### Tests to add

- The set of status classes in CSS equals the set in the data. No other status class exists.
- No two statuses share an icon. No two statuses share a color token.
- Phase tokens are not equal to, and not within 40 degrees of hue of, any status token.
- Contrast check for every foreground and background pair, computed from the tokens.
- No stage renders Complete while it has an item in Not verified.
- 2.3 renders Blocked.
- The legend contains one entry for each status used in the DOM and none for unused statuses.
- No raw hex value appears in CSS outside the token block.

### Examples

#### Example A: derived status

Data:

```js
stage 2.1  steps all done; documents: PAN Ready, Aadhaar Ready, photo Ready, "Aadhaar-linked mobile access" Not verified
```

Wrong: show green "Completed" because every step is done.

Right: show "✓! Complete, verification open" with the line "1 item not verified: Aadhaar-linked mobile access".

#### Example B: removing a color clash

Before: Document collection border #b69af4, AI branch border #b69af4, Conditional document border #b58ad8, all described as different things.

Right:

```css
:root{
  --status-conditional:#b58ad8;       /* only Conditional uses purple */
  --phase-outline:#4b5563;            /* all phases and sections */
}
.section{ border-color:var(--phase-outline) }
.ai-branch{ border:1px dashed var(--phase-outline) }
```

Wrong: pick a fourth purple for the AI branch. It is still purple.

#### Example C: a state that color alone would hide

Before: Pending, Not verified and Conditional all render "○" and differ only by text color.

Right:

```
◇ Conditional      ? Not verified      ⏸ Waiting on 4.3
```

Each has its own icon and word.

#### Example D: contrast test, written so it can fail

Right:

```js
for (const [fg, bg] of pairs) {
  const ratio = contrast(token(fg), token(bg));
  assert.ok(ratio >= (fontPx(fg) < 14 ? 7 : 4.5), `${fg} on ${bg} is ${ratio.toFixed(2)}`);
}
```

Wrong: a test that only checks the tokens exist.
