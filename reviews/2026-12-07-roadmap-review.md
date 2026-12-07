# M2Commerce roadmap: review 01

Date: 7 December 2026
Commit reviewed: ce14d9e (main)
Reviewer: Claude, at the repo owner's request.
Status: findings open. Nothing in this file is a sign-off. The Opus and Neon reviews listed in REVIEW.md are still pending and are not replaced by this one.

## How this review was done

I read index.html (all 24 stage records, the render code and the CSS), AGENTS.md, REVIEW.md, roadmap.drawio, the test files and the pages workflow. Contrast ratios and hue angles were computed from the hex values in the CSS.

I did not run `npm test`, did not open the site in a browser and did not look at screenshots. Anything about how the page looks is inferred from code. The developer agent must confirm each visual finding with screenshots at 320, 390 and 1280px before fixing it.

I did not validate any legal, tax, customs or marketplace rule against official sources. Where a finding touches one, it says "verify". Applicability decisions (GST registration reason, local licences, import rules) belong to the owner and a qualified adviser.

## Verdict

The content is detailed and the stable-ID discipline is good. As a plan to execute it fails on five points, each of which the owner raised: the goal is not stated, labels are inconsistent, the sequence is wrong in several places, the branching is mostly prose instead of structure, and color carries too many meanings. There are also data-model problems that make all five hard to fix cleanly.

| Area | Prefix | P0 | P1 | P2 |
|---|---|---|---|---|
| Goal | G | 2 | 2 | 1 |
| Labels | L | 2 | 4 | 3 |
| Sequencing | S | 6 | 6 | 2 |
| Branching and collapse | B | 3 | 4 | 3 |
| Color and status | C | 2 | 3 | 2 |
| Data and tests | D | 0 | 2 | 2 |

P0 means the chart misleads or cannot be used for its purpose. P1 means a clear defect with a workaround. P2 means polish or maintenance.

Finding IDs below are for reference in commits and in the fix log. They are not task IDs and must not be added to the task inventory.

---

## Goal

### G-01 (P0) The goal is not defined anywhere

Evidence: the H1 is "M2Commerce – Business Roadmap" and the caption is a list of attributes: "India · Sole proprietorship · Domestic trading · China imports · E-commerce". There is no outcome, no success measure, no target date, no budget limit and no definition of "launched".

Why it matters: without a goal there is no way to judge whether a stage is needed, late or finished. It also explains why product selection, research and launch are scattered.

Fix: add a short goal block at the top of the chart with these fields: outcome statement, launch definition, target date, budget cap, hard gates (what must be true before money is spent on stock). Values the owner has not given stay empty and render as "Not set. Owner to define." The agent drafts the outcome sentence from the caption and marks it "Draft, awaiting owner confirmation". It must not invent dates, budgets or targets.

Test: goal block renders; every empty field shows the not-set text; no numeric target appears unless it is present in data and flagged as owner-confirmed.

### G-02 (P0) No exit criteria, so "Completed" means nothing fixed

Evidence: stage status is a hand-set string ("done", "now", "pending"). Stages 1.1, 2.1 and 2.2 are Completed while each holds a "Not verified" item: 1.1 "Trademark/name availability", 2.1 "Active Aadhaar-linked mobile / authentication access", 2.2 "Address and ownership particulars match application". The 1.1 summary itself says the name selection "does not establish trademark ownership".

Fix: each stage gets exit criteria (a short list of checkable statements). Stage status is derived from its items. See C-04.

### G-03 (P1) No owner, date or effort per stage, and roles are unclear

Evidence: the legal applicant is "the family proprietor", the premises owner signs a consent (2.3), and someone operates the business. The chart never says which role does what. No stage has a due date, an owner role or an effort estimate.

Fix: add a role field per step using roles, not names (applicant, premises owner, operator, adviser). The repo is public, so no personal names.

### G-04 (P1) Research and decision-making are not connected to the business flow

Evidence: 3.1.6 (independent research, legacy scout findings, IR.1 to IR.6) sits inside stage 3.1, which is about HSN codes. Product choice is the decision that drives HSN, compliance, sourcing and channel, yet no go/no-go node exists. The research branch has its own gates (metrics-first, test cap) that the business chart does not use.

Fix: add a decision node "Product shortlist approved" fed by the research branch with an "informs" edge, and make 3.1, 6.1 and 4.1 depend on it. See S-05.

### G-05 (P2) Date strings disagree

Evidence: the caption says "Updated 6 December 2026"; the release label says "revision 5 + independent research memory · 7 December 2026". Both are hard-coded.

Fix: one `lastUpdated` value in data, rendered once.

---

## Labels

### L-01 (P0) Step numbers on screen read out of order

Evidence: the render loop prints the stable ID (`stageIds[i]+".1."+(j+1)`) while iterating in `executionOrder`. Visible results: stage 3.1 shows 3.1.1.3, 3.1.1.1, 3.1.1.2, 3.1.1.4, 3.1.1.5. Stage 7.1 shows .3, .4, .1, .5, .2. Stage 6.8 shows .3, .1, .4, .2. Eleven stages have a non-identity order.

Why it matters: a reader sees "3" before "1" and cannot tell sequence from identity. This is the most visible labeling failure.

Fix: show a position badge ("Step 1", "Step 2") as the primary label and the stable ID as small muted text. Never renumber IDs (AGENTS.md rule stays).

Test: for every stage, the visible position badges read 1..N in DOM order, and the stable IDs match the `order` data.

### L-02 (P0) The ID scheme encodes node type in the third segment

Evidence: X.Y.1.N is a step, X.Y.2.N a document, X.Y.3 the outcome, X.Y.4.N and X.Y.5.N HSN extras, and 3.1.6 the research group. So "3.1.6" reads as step 6 of 3.1 but is a research branch, and "3.1.1.5" and "3.1.5.1" are unrelated. Four more namespaces exist: REG-01, SCOUT, IR.1 to IR.6, AI.*.

Fix: keep every existing ID (renumbering is forbidden) and add a readable layer on top: a short `code` per stage and a plain `label` per step, with the old ID kept as an alias shown in muted text. Example codes: FND-NAME, REG-GST, SRC-IMPORT. Document the convention once.

### L-03 (P1) Stage titles mix nouns, artifacts, activities and wait states

Evidence and proposed names (final wording is the agent's call; the convention is the point):

| ID | Current | Problem | Proposed |
|---|---|---|---|
| 1.1 | Business name selection | OK, but trademark check is the real work | Choose and check the trade name |
| 1.2 | Legal business structure | Noun, no action | Confirm the legal structure |
| 2.1 | Proprietor identity documents | Artifact | Prepare identity documents |
| 2.2 | Business premises documentation | Artifact | Prepare premises proof |
| 2.3 | Owner consent & authorization | Two things | Get premises owner consent |
| 3.1 | Product selection & HSN classification | Two things | Classify the chosen products (HSN) |
| 4.3 | GST registration approval | A wait state, little for the owner to do | Receive and check the GST certificate |
| 6.7 | Import compliance & supplier approval | Two outcomes | Clear import compliance |
| 6.8 | Import procurement & customs clearance | Two outcomes | Import the first stock |
| 7.1 | Product catalogue & packaging preparation | Two outcomes | Prepare listing data and packaging |
| 8.1 to 8.3 | Amazon / Meesho / Flipkart seller registration | Brand-led | Open the Amazon seller account (and equivalents) |
| 9.2 | Ongoing tax & operational compliance | Placed last but starts at 4.3 | Run GST and operational compliance |

Convention: "Verb + object" for the name, one outcome per stage, `&` not allowed in a stage name. Where a stage truly has two outcomes, split it by appending a new stage ID.

### L-04 (P1) Several steps chain three or four actions with arrows

Evidence: 8.1.1.1 "Register → verify tax details → configure shipping → add products."; 8.2.1.1 "Register on Supplier Panel → verify details → upload catalogue."; 8.3.1.1 "Register → verify seller profile → configure dispatch → list products."; 6.5.1.1 "Create DGFT account → fill IEC application → validate bank details → submit."; 4.1.1.1 to 4.1.1.3 hide eleven Part B tabs in three steps (the GST form flow covers fields, but the step list does not).

Why it matters: a chained step cannot have its own status, owner or order, and it forces the order errors in S-01.

Fix: split into one action per step. Keep the original ID on the first action and append new IDs for the rest (AGENTS.md: append, never reassign).

### L-05 (P1) "Next / outcome" mixes a deliverable with a pointer, and dependencies live in prose

Evidence: the node shows the `next` string. Examples: 6.3 "6.5 · IEC registration and 6.7 · compliance assessment; evaluate suppliers in parallel"; 3.1 "4.1 · GST registration application"; 2.3 "3.1 · ...; research may run in parallel"; 5.1 "6.1 · Sourcing strategy; research can start earlier". These strings cannot be tested or drawn.

Fix: split into `outcome` (what exists when the stage is done) and structured `edges` (see S-06, B-01). Render "Leads to" from edges.

### L-06 (P1) Source links do not always support the stage

Evidence: 1.2 (legal structure) links the GST registration tutorial; 5.1 (banking) and 4.3 link the gst.gov.in home page. Nine stages have no source at all: 1.1, 6.1, 6.2, 6.3, 6.4, 6.6, 6.8, 7.1, 9.1.

Fix: sources become a list of `{label, url, supports}`. Each stage that makes a legal or platform claim needs at least one relevant source. Links that cannot be justified are removed, not kept as filler. Verify each URL against the live page.

### L-07 (P2) Seven status words with no specification

Evidence: legend shows Completed, Current stage, Pending. Detail header shows "You are here". The 2.3 node shows "Current · confirmation needed". Documents use Ready, Pending, Not verified, Conditional. GST forms use "Partially ready".

Fix: one status vocabulary, defined once (see C-03 to C-05), used on nodes, details, legend and aria-labels.

### L-08 (P2) Accessible names and small text

Evidence: each stage button has `aria-label="... View details"` while it toggles in place, the visible text says "Expand details", and the label never changes to a collapse wording. Status and meta text is 10 to 11px in several rules.

Fix: aria-label should be built from visible text plus state. Raise status text to at least 12px.

### L-09 (P2) The same item appears in several stages with its own status

Evidence: signed consent and OTP access in 2.3 and 4.1; identity documents in 2.1 and 4.1; EB bill in 2.2 and 4.1; cancelled cheque in 5.1 and 6.5; quotation in 6.2 and 6.4; HS/HSN classification in 3.1, 6.3, 6.7 and 7.1. Each copy has its own state, so they can disagree.

Fix: one source of truth per item. Repeats become references (`sameAs`) that show the same state. IDs of the repeats are kept.

---

## Sequencing

Order rules used in this section: a step cannot be verified before it is done, a decision comes before the spending it controls, and a hard prerequisite must be drawn as a dependency, not mentioned in a sentence.

### S-01 (P0) Marketplace steps run backwards

Evidence: `executionOrder` for 8.1 and 8.3 is [2,3,1]. That puts "Confirm seller identity and applicable category approval" and "Validate bank and pickup details; review listing readiness" ahead of "Register → verify → configure → add products". Registration comes last. 8.2 is [2,1,3]: category check first is defensible as research, but bank, pickup and listing readiness come after "upload catalogue", which already sits inside step 1.

Fix: after splitting compound steps (L-04) the order for each channel is: check category and route rules, create account, submit tax and identity details, confirm payout and pickup, set shipping, add first listings, readiness review.

Test: in 8.1, 8.2 and 8.3 the "create account" step has a lower position than every verification and listing step.

### S-02 (P0) Stock is bought before the channel and category are known to be viable

Evidence: the chain is 6.6 or 6.8 (buy stock) → 7.1 → 8.x. The check "labelling, brand permissions and category approvals" is 7.1.1.1, after purchase. Category approval is in 8.x, also after purchase. Marketplace fees and GST TCS are only known per channel, yet margin is recorded at 6.1.1.3 and calculated at 7.1.1.4, before the channel is chosen.

Fix: add a gate "Channel and category go/no-go" before 6.6 and 6.8. It requires: category allowed on at least one chosen channel, brand permission if needed, landed or local cost known, margin positive after channel fees. Allow a test-quantity purchase before a full order. The research branch already has a test cap; reuse that idea.

### S-03 (P0) Incoterms are agreed after the purchase order is issued

Evidence: 6.8 order is [3,1,4,2]: issue PO and agree payment terms, then confirm Incoterms and freight. Incoterms and payment terms are part of the order terms and belong before the PO. Steps 6.8.1.2 ("Clear customs and reconcile...") and 6.8.1.4 ("...arrange customs clearance...") overlap. The stage has no step for paying the foreign supplier (remittance through the bank), cargo insurance, a customs broker or customs portal registration. Verify which of these apply.

Fix: order becomes Incoterms and freight → PO and payment terms → shipping documents and clearance → clear, reconcile. Add steps for supplier payment and insurance as appended IDs, marked "verify applicability".

### S-04 (P0) Import compliance is checked after IEC, and supplier approval is split

Evidence: the chain is 6.3 → 6.5 (IEC) → 6.7 (compliance) → 6.8. Whether a product can be imported at all (HS code, restrictions, BIS/QCO, WPC, Legal Metrology) decides whether obtaining an IEC is worthwhile. 6.3.1.1 "Identify HS code and check import restrictions before committing funds" repeats 6.7.1.1 "Check product-specific rules before ordering or shipping". Supplier evaluation is 6.3.1.4 while supplier approval is 6.7.1.3; the domestic side has a clean evaluation stage (6.4).

Fix: compliance assessment first, then IEC and supplier evaluation in parallel, then supplier and product approval, then order. Remove the duplicate check by pointing one to the other.

### S-05 (P0) Product selection happens twice and not at the root

Evidence: 3.1 "Shortlist actual product types" and 6.1.1.1 "Choose product categories" are the same decision at two points, one before GST and one after bank setup. Stage 3 sits after document collection although the product choice should drive HSN, compliance and sourcing. 3.1.1.5 "Enter the principal goods in REG-01 Part B" is a form-filling action that belongs to 4.1, and 4.1 lists "Exact jurisdiction and principal HSN codes" as a Pending document with no task that produces the jurisdiction or the commencement date.

Fix: one product decision node near the start, fed by research, feeding 3.1, 4.1, 6.1 and the S-02 gate. Keep 3.1.1.5's ID but retitle it as a hand-off ("Pass principal HSN codes to the registration form") and append a new step in 4.1 for the actual data entry. Add a task for "Decide registration reason and commencement date" in 4.1 (verify the rules with an adviser).

### S-06 (P0) Parallel work is drawn as one serial chain

Evidence: the page text says research can run parallel to 2.3, banking preparation can start early, marketplace preparation overlaps, and GST compliance "begins from registration, not from first sale" (9.2 summary). The chart draws 2.3 → 3.1 → 4.1 → 4.2 → 4.3 → 5.1 → 6.1 as a straight line. 5.1 sits after GST approval although its own summary says it "may be arranged earlier in parallel" and 4.1 has a bank tab. 9.2 sits after launch although it starts at 4.3.

Fix: model these as tracks with edges, not as prose (see B-01). Minimum corrections: 5.1 starts after 1.2 and 2.1 and finishes after 4.3; 9.2 starts at 4.3; 3.1 and its research run beside 2.3.

### S-07 (P1) Hard prerequisites exist in the data but are not drawn

Evidence: 6.5 IEC documents include "Cancelled cheque / bank certificate", so 6.5 depends on 5.1. Marketplace stages need a GSTIN and a bank account (8.x documents), so they depend on 4.3 and 5.1. Neither edge exists. 4.1 also needs a registration-applicability decision that is not a task. Verify with an adviser whether registration is compulsory or voluntary for the planned sales.

Fix: edges for each, typed as blocking. Add the decision task from S-05.

### S-08 (P1) 4.1 and 4.2 overlap

Evidence: 4.1.1.3 "Submit declaration and follow authentication instructions; track ARN" and 4.2.1.1 "Follow the portal's OTP or biometric/document verification instructions"; 4.2.1.2 "Track the application and respond to any official notice" repeats the tracking half of 4.1.1.3.

Fix: 4.1 ends at submission and ARN. 4.2 owns authentication, tracking and notices.

### S-09 (P1) Domestic receiving order and duplicate steps

Evidence: 6.6 order is [4,2,1,3]: place PO, reconcile invoice, check goods, record stock. Reconciling the invoice before goods are received skips the receipt match. 6.6.1.1 "record inventory" and 6.6.1.3 "Record accepted stock" are the same action. No step for paying the supplier.

Fix: order PO → receive and inspect → reconcile invoice to PO and receipt → record accepted stock and defects → pay supplier. Merge the duplicate by keeping both IDs and marking one as `sameAs` the other.

### S-10 (P1) Catalogue stage is ordered and placed wrongly

Evidence: 7.1 order is [3,4,1,5,2]: SKU master, price and margin, compliance check, images, platform fields. The compliance check should be first because it can stop the work. Price depends on channel fees, which are not known yet. Platform-specific listing fields are prepared in 7.1, and 8.x step 1 also says "add products". Packaging materials are never sourced. Legal Metrology appears in both 6.7 and 7.1.1.1.

Fix: compliance and permission check → SKU master → images and descriptions and package data → price after channel fees are known → platform listing fields. Run 7.1 beside sourcing, after the channel choice, not between purchase and registration.

### S-11 (P1) Launch has no go-live step and no join rule

Evidence: 9.1 order is [2,3,1] and ends with "Verify listing is visible and order fulfillment is ready", which cannot be verified before listings go live. No step publishes listings, fulfils a first order or records the outcome. The three channels feed 9.1 with the text "when this channel is ready", so it is unclear whether one channel or all are needed.

Fix: add steps for go-live and first-order fulfilment, order readiness review before go-live, visibility check after it. Draw the join as "at least one channel active", not "all".

### S-12 (P1) Domestic and import paths are structured differently

Evidence: domestic is discover (6.2), evaluate (6.4), buy (6.6). Import is discover with evaluation inside (6.3), IEC (6.5), compliance with approval (6.7), buy (6.8). 6.2.1.1 "Compare prices, reliability and product compliance" duplicates 6.4.1.1. 6.2 documents "Quotation / product catalogue" and 6.4 documents "Supplier quotation" are the same item.

Fix: both paths follow the same pattern: assess, shortlist, evaluate, approve, order, receive. Import adds IEC, compliance and customs as inserted steps.

### S-13 (P2) Items to assess that the chart does not mention

These are prompts for the owner and an adviser, not claims that each is required:

- Budget and funding plan, and a cap for the first order.
- Bookkeeping and invoicing setup, and whether to engage an accountant.
- Local trade licence or shop establishment check for the premises.
- Whether to file for trademark protection of the brand.
- Returns handling and logistics partners.
- Packaging materials sourcing.
- Optional registrations that some banks or platforms ask for.

Fix: add a single "Applicability checks" task group with each item marked "Owner to confirm". Do not mark any as required without a source.

### S-14 (P2) Structure before name

Evidence: 1.1 (name) comes before 1.2 (structure). The legal applicant fixes the PAN name used in every registration; the trade name follows from it. Low impact. Owner decision; leave the order unless the owner asks.

---

## Branching and collapse

### B-01 (P0) The chart has two branches and no dependency semantics

Evidence: real branching exists only in 6.x (two lanes) and 8.x (three columns). Everywhere else the structure is one column of nine groups joined by identical arrows. The arrow means "recommended order" only. There is no decision node, no join node, and no difference between a blocking dependency, a soft dependency, a parallel start and an either/or choice.

Fix: define four edge types and draw them differently:

- blocks: solid arrow. Target cannot finish (or start) until the source is complete.
- informs: dashed arrow. Source output is input but does not block.
- parallel: lanes side by side with a shared start and a shared join.
- either: a small decision node with labelled outgoing branches (6.1 to domestic or import or both).

Add an AND join (all inputs) and an ANY join (at least one input) where the chart merges. Edges live in data. The renderer draws them. Tests read the same data.

### B-02 (P0) Four nested expand levels, three visual grammars

Evidence: section group (colored border, toggle) → stage node (expand) → inline detail (left border plus blue flow-group) → `details` for documents, HSN and GST forms → fields. Each level adds indentation and a border: at desktop `.inline-detail` has margin-left 18px, a 2px border and 12px padding, and `.flow-group` adds 12px padding and a 1px border; the narrow rule reduces these but nesting stays. GST forms nest `details` inside the flow group again.

Fix: cap at three levels (phase, stage, detail). Documents and form fields render in the same node style as steps, as a flat list inside the stage detail, with no extra border level. Verify the width taken at 320px and report it.

### B-03 (P0) A collapsed stage shows nothing useful

Evidence: the node shows ID, title and a status word. The progress bar ("x / y core items ready") exists only inside the expanded detail. Section headers show no rollup. The reader must open 24 nodes to find what is blocked or open.

Fix: collapsed node shows one summary line, for example "2 of 4 verified · Blocked by 2.3 · Next: sign consent letter". Section headers show "n of m complete". The current stage is visually distinct and its next action is visible without opening anything.

### B-04 (P1) "Expand all" is too blunt and nothing remembers state

Evidence: Expand all opens all 24 stages including the GST form tree and research logs. Collapse all closes stages but not sections, so the two buttons are not inverses. Completed stages 1.1 to 2.2 sit above the current stage 2.3 with equal weight. There is no jump to current and no remembered state.

Fix: default view opens the current stage and collapses completed sections. Controls: Jump to current, Expand current path, Expand all, Collapse all (symmetrical, covers sections and stages). Store open state in the URL hash or session storage. No private data goes into either.

### B-05 (P1) Stage 3.1 carries four unrelated payloads

Evidence: 3.1 holds the HSN process, 3.1.4 official references, 3.1.5 candidate chapters, the independent research memory (IR.1 to IR.6) and the legacy Rambo findings. The node's collapsed line shows research counts, not HSN progress.

Fix: move research to its own supporting node with an informs edge into the product decision (G-04). Keep every ID. 3.1 shows the HSN process only.

### B-06 (P1) Section toggle implementation is brittle

Evidence: the `h2` contains a button whose label is rebuilt with `toggle.textContent.slice(0,-3)` and a string suffix. Renaming a section or changing the indicator text will break it. The "  − Collapse section" suffix is part of the heading text.

Fix: heading text and indicator are separate elements. Use aria-expanded, not text, to carry state.

### B-07 (P1) Open verification items are hidden

Evidence: process comes first, documents sit in a collapsed `details`. The documents are where "Not verified" and "Pending" live and they decide whether the stage is done.

Fix: surface the count and the first open item on the collapsed node (B-03). Inside the detail, open items come first.

### B-08 (P2) Sourcing and marketplace grids rearrange when a stage opens

Evidence: `.sourcing-grid:has(.inline-detail:not([hidden]))` switches the grid to a single column when any stage inside is open, so opening one lane changes both lanes and loses the parallel picture. `.lane:last-child{grid-row:5}` is a positional hack.

Fix: open details inside their own lane, or below the whole parallel block, without changing the grid. Replace the row hack with named areas.

### B-09 (P2) draw.io and the web chart have different information architecture

Evidence: roadmap.drawio uses four phases (01 Foundation, 02 GST & Banking, 03 Sourcing, 04 Sell & Operate) and 24 node shapes with different titles ("Purchase local stock", "Import stock", "M2Commerce – Go Live"). index.html uses nine sections. The draw.io has no node for product classification (3.1). AGENTS.md says to keep draw.io in sync; it has drifted.

Fix: pick one structure. A four-phase top level with the nine sections as sub-groups matches both files and shortens the page. Regenerate the draw.io from the same data, or drop it if it cannot be kept in sync.

### B-10 (P2) Dead CSS and leftover names

Evidence: `.hit rect`, `.panel`, `.panel-head`, `.close` and `.expand-icon` rules come from the removed SVG and modal design. The stage buttons still use the class `hit`. AGENTS.md says there are no modals.

Fix: remove unused rules and rename classes when the markup is touched. Run the browser tests before and after to confirm no change.

---

## Color and status

### C-01 (P0) One color carries several meanings

Evidence: purple #b69af4 is the Document collection border, the AI branch dashed border and link, and (as #b58ad8) the Conditional document border. Amber is the Sourcing heading (#e4b77a), the Current stage (#d97706, #ffbf6b) and the "Not verified" text (#eda84d). The page hint says "green means completed, amber current, slate pending, purple conditional" while section outlines also use amber and purple.

Fix: status colors are reserved for status and used nowhere else. Section and phase markers use neutral outlines plus a text badge, or a small separate palette that excludes green, amber, red, purple and slate.

### C-02 (P0) Section colors are not distinguishable and mean nothing

Evidence: nine sections, eight distinct values: sections 3 and 7 share #60c8d6. Sections 1 (#829cf4, hue 226) and 4 (#7daeff, hue 217) are 9 degrees apart; sections 2 (#b69af4, hue 259) and 5 (#c4a3e8, hue 269) are 10 degrees apart; section 9 (#a2aab9, hue 219) is a grey-blue next to them. Contrast against #08090c is fine for all nine (7.6:1 to 10.8:1). The problem is meaning and distinguishability, not legibility. The color does not map to anything (phase, owner, risk).

Fix: drop per-section hue. If hue stays, map it to four phases, make the four values clearly different and test that.

### C-03 (P1) Status is color-only for three document states and the legend is incomplete

Evidence: documents render `state==="Ready"?"✓":"○"`, so Pending, Not verified and Conditional all show "○" and differ only by text color. The legend lists three states; the data has at least seven.

Fix: each status has its own icon, its own text and its own color. The legend lists every status in use. Color is never the only signal.

### C-04 (P1) Completion is asserted, not derived

Evidence: see G-02. Green nodes contain unverified items, and REVIEW.md already lists "misleading completion labels" as an open question.

Fix: stage status is computed from item states. Add an explicit state "Complete, verification open" (green outline, amber badge) for stages whose steps are done but whose evidence is not verified. A stage cannot show plain Completed while any required item is Not verified.

### C-05 (P1) All pending stages look the same

Evidence: every pending node uses one slate style. The reader cannot tell what can start now, what is waiting on something, what is blocked, and what is optional. 2.3 is a real blocker but there is no blocked state.

Fix: add Ready to start, Waiting (on named stages), Blocked, and Optional or Conditional. Derive Waiting and Ready from the edges (S-06, B-01).

### C-06 (P2) Small status text

Evidence: status and meta text uses 10 to 11px; reference text 12px.

Fix: 12px minimum, 14px for the node status on mobile.

### C-07 (P2) Section hue is the only section cue

Evidence: group outline color is the visual separator between sections; the heading text carries no phase label.

Fix: add a phase label ("Phase B: Register") so the section is identifiable without color.

---

## Data and tests

### D-01 (P1) Data is positional arrays and prose

Evidence: `const data=[[title,status,summary,docs,steps,next,source], ...]`. Steps are plain strings. Order is a permutation map. Dependencies are strings. Tests read it with regexes such as `JSON.parse(html.match(/const data=(\[\[.*?\]\]);/s)[1])`, so any change to the data shape breaks the tests.

Fix: move data to a separate file with named fields (id, code, label, phase, track, exitCriteria, steps with id, label, role, order, state; documents with id, label, state, sameAs; edges; sources; lastUpdated). Add a schema check. Update the tests in the same change. Keep tests/task-refs.json as the ID inventory.

### D-02 (P1) One 63 KB file holds data, CSS, dead CSS and four renderers

Evidence: index.html embeds stage data, GST form data, HSN rendering, research and scout rendering and the whole stylesheet.

Fix: split into data, styles and scripts. Keep the page static and dependency-free. Pages workflow and `.nojekyll` still work as is.

### D-03 (P2) Tests do not check logic

Evidence: the tests check IDs, inventory, that `executionOrder` is a permutation, inline behavior and overflow. None checks that the order makes sense, that dependencies exist, that status is derived, that names follow a convention or that colors are unique and meet contrast.

Fix: add the checks listed in prompts/05-verification-and-handoff.md.

### D-04 (P2) AGENTS.md has grown by appending

Evidence: each revision is appended as a new contract. Some rules now work against the current requests (single column of nine groups, "do not introduce dashboards", "Next / outcome" node).

Fix: consolidate into one current contract, record each amendment with its reason, and keep the ID and privacy rules unchanged.

---

## Contract amendments the owner is requesting

The owner's complaints conflict with some AGENTS.md rules. The developer agent should treat the following amendments as authorized and record them in AGENTS.md under a new heading, "Revision 6", with a one-line reason each. No other rule may be changed.

1. A goal block above the chart is allowed (current rule: no dashboards or unrelated UI). It is part of the flowchart page, not a separate dashboard.
2. The top level may become four phases containing the nine sections, and arrows may carry types (current rule: keep the outer nine groups and arrows).
3. A visible position badge may replace the visible stable ID as the primary step label, with the ID kept as secondary text. `executionOrder` may be superseded by an `order` field in the new data file.
4. The status model and legend may change.
5. 3.1.1.5 may be retitled as a hand-off and the form-filling action appended as a new step in 4.1.
6. Repeated items may become references to one source of truth.

Rules that stay exactly as they are: stable IDs are never renumbered or reused; new IDs are appended; no private identifiers, consent letters, tax documents or credentials in this public repo; no dialogs or overlays; browser tests at 320, 390 and 1280px; no fabricated completion or figures; nothing is marked verified without evidence; CI must pass and the deployed site must be checked before reporting it live; the AI branch and the 3.1.6 research agents keep their own contracts.

## Open questions only the owner can answer

The developer agent must not guess these. It leaves the field empty and renders "Owner to define".

1. Outcome statement, launch definition, target date and budget cap.
2. Which channels are in scope for the first launch (Amazon, Meesho, Flipkart, any subset).
3. Whether domestic, import or both is the first sourcing route.
4. Who the roles are (applicant, premises owner, operator), without names in this repo.
5. Whether 1.2 should come before 1.1 (S-14).
6. Which applicability checks in S-13 are required, after adviser input.

## Appendix: proposed dependency map

For the developer agent to implement as data. The owner confirms before it is treated as the plan. IDs are existing stage IDs; "NEW" marks a node to append.

Phase A, Decide
- NEW goal and go/no-go criteria (owner).
- Research branch (3.1.6) informs NEW product shortlist decision.
- 1.2 then 1.1.

Phase B, Register
- 2.1, 2.2 and 2.3 in parallel; all block 4.1.
- NEW product shortlist decision blocks 3.1; 3.1 blocks 4.1 (principal HSN codes).
- 4.1 then 4.2 then 4.3.
- 5.1 starts after 1.2 and 2.1; its GST bank update step waits for 4.3.
- 9.2 starts at 4.3 and runs in parallel to everything after.

Phase C, Source
- NEW product shortlist decision blocks 6.1.
- 6.1 branches: domestic (6.2 then 6.4), import (6.3 then 6.7, with 6.5 IEC beside 6.7 after 5.1), or both.
- NEW channel and category go/no-go gate: needs at least one channel path open (8.x category rules), compliance cleared (6.7 or 7.1 checks), and positive margin after channel fees.
- Gate blocks 6.6 and 6.8.

Phase D, Sell
- 8.1, 8.2, 8.3 in parallel; each needs 4.3 and 5.1.
- 7.1 starts after the channel choice; its compliance check runs first.
- 9.1 needs 7.1, stock received (6.6 or 6.8) and at least one 8.x channel active.
- 9.2 continues.

## Fix log

Maintained by the developer agent. Statuses: Open, Fixed, Rejected, Needs owner. Fixed needs a commit hash, the covering test and a note that the screenshots were checked. Finding text above is not edited.

| Finding | Status | Commit | Evidence | Notes |
|---|---|---|---|---|
| G-01 | Open | See linked review PR | Goal structure and browser assertions added | Implementation proposed; baseline and screenshot verification pending; launch definition, date, budget and gate approval need owner. Awaiting independent re-review. |
| G-02 | Open | | | |
| G-03 | Open | | | |
| G-04 | Open | | | |
| G-05 | Open | | | |
| L-01 | Open | | | |
| L-02 | Open | | | |
| L-03 | Open | | | |
| L-04 | Open | | | |
| L-05 | Open | | | |
| L-06 | Open | | | |
| L-07 | Open | | | |
| L-08 | Open | | | |
| L-09 | Open | | | |
| S-01 | Open | | | |
| S-02 | Open | | | |
| S-03 | Open | | | |
| S-04 | Open | | | |
| S-05 | Open | | | |
| S-06 | Open | | | |
| S-07 | Open | | | |
| S-08 | Open | | | |
| S-09 | Open | | | |
| S-10 | Open | | | |
| S-11 | Open | | | |
| S-12 | Open | | | |
| S-13 | Open | | | |
| S-14 | Open | | | |
| B-01 | Open | | | |
| B-02 | Open | | | |
| B-03 | Open | | | |
| B-04 | Open | | | |
| B-05 | Open | | | |
| B-06 | Open | | | |
| B-07 | Open | | | |
| B-08 | Open | | | |
| B-09 | Open | | | |
| B-10 | Open | | | |
| C-01 | Open | | | |
| C-02 | Open | | | |
| C-03 | Open | | | |
| C-04 | Open | | | |
| C-05 | Open | | | |
| C-06 | Open | | | |
| C-07 | Open | | | |
| D-01 | Open | | | |
| D-02 | Open | | | |
| D-03 | Open | | | |
| D-04 | Open | | | |

