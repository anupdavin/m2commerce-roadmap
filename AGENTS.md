# M2Commerce repository memory — mandatory development rules

## Product and layout contract
- The site is the interactive business flowchart only. Do not introduce dashboards, landing pages or unrelated UI.
- Preserve the numbered grouped roadmap, current-stage markers, content, official references and interaction. The nine section outlines use category colors; only actual completion uses green, current amber, pending slate, conditional purple.
- Every stage's internal process uses the same nested visual grammar as the user-approved 6 Dec 2026 reference: black background, thin neutral rounded cards, centered text, vertical centered down arrows, and a restrained blue group outline. Use shared .flow-group, .flow-node and .flow-arrow classes. Never render process steps as left-aligned numbered rows, tables or accordion lists with no connectors.
- Place the process first; place supporting documents and references in secondary collapsible sections. Status colors mean actual status. Never imply unverified progress. Keep mobile readability, keyboard interaction and wrapping.
- REG-01 tabs remain interactive nested flow nodes; HSN directory stays a direct link within the HSN flow. Preserve every field and official URL.
- No private identifiers, consent letters, tax documents or credentials in this public repo.

## Development and verification hook
1. Read this file before modifying the roadmap. Inspect the existing stage data and permanent task IDs.
2. Run npm install, then npx playwright install chromium, then npm test. Run npm run preview for local review.
3. Install the tracked local hook with npm run hooks:install. The pre-commit hook runs the same tests; CI is the mandatory independent gate even for API commits.
4. Review mobile and desktop screenshots generated in test-results/ for every stage (not only newly modified stages). Verify the live deployment and never mistake a successful commit for a successful release. Test every stage, inline expand/collapse, independent multiple open stages, group collapse/restore, keyboard activation, REG-01 expansion, HSN link and absence of overflow.
5. Never publish if tests fail. Confirm GitHub Pages workflow success before reporting the new site as live.

## Permanent task-reference contract
- IDs 1.1, 1.2, 2.1, 2.2, 2.3, 3.1, 4.1, 4.2, 4.3, 5.1, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 7.1, 8.1, 8.2, 8.3, 9.1, 9.2 are stable stage identifiers, never reuse or renumber them. Section numbers are fixed. Append new IDs without shifting existing references.
- Stage X.Y process steps use X.Y.1.N, documents X.Y.2.N, outcome X.Y.3, GST form fields X.Y.1.N.M. Existing sub-item IDs must not be reassigned; append new items or retain retired placeholders. All user requests and test cases should cite these IDs.
- Keep the outer nine groups, arrows and parallel sourcing / marketplace branches. Validate every ID and status in structural and browser checks before release. Update draw.io representation when changing graph structure.

## Inline interaction contract (mandatory)
- No dialogs, pop-ups, overlays or modal detail navigation. Every stage expands immediately below its own node in normal document flow; repeated activation collapses it. Multiple stages may stay open independently.
- Section heading toggles its entire group without resetting child state. Show explicit expand/collapse indicators and maintain aria-expanded/aria-controls. Preserve all IDs, links and status colors.
- Browser tests at 320, 390 and 1280px must cover every stage, group toggle, keyboard, simultaneous expansion, no duplicate DOM IDs, no horizontal overflow, and GST nested fields. Existing pre-commit and Pages CI must run the updated tests.

- Revision 3 visual contract: expanded details are continuous graph branches, not dialog-shaped panels. No repeated detail heading or nested panel border. Add a visible release marker and global expand/collapse controls. Verify actual deployed URL and run post-deployment browser smoke test, not just local file tests.

## Revision 4 — task inventory gate
- tests/task-refs.json is the permanent reference inventory. Every rendered stage must match it exactly, including hidden document and GST field references. Never remove or reassign IDs; additions require explicit inventory updates and review. Preserve old process steps when appending finer-grained actions.
- HSN official references use 3.1.4.N and candidate chapters use 3.1.5.N. Unverified checklist items count toward outstanding requirements. All stages must have at least two actionable process steps.

## Revision 5 — semantic and sequence gate
- Task identity is independent of execution order. Preserve historical IDs, use executionOrder permutations to correct sequencing, and test the visible order. Never renumber a task to make its display order look consecutive.
- Stage names must identify a business action or outcome, not merely a brand. Keep button titles, accessibility labels and detail data aligned. Show X.Y.1 process group and X.Y.2 document group explicitly.
- Domestic and international sourcing remain independent branches. Research and administrative preparation may overlap. Import approval precedes commercial shipment; tax obligations begin when legally applicable, not at launch.
- Opus and Neon independent review handoff: REVIEW.md; do not represent a pending external review as approved.

## Independent AI R&D branch
- AI.* references are independent and stable; keep AI pages and tests under their own namespace. The nine business groups and 24 business stages must remain unchanged by AI-only changes. No arrows or dependencies between AI R&D and registration, procurement, launch or compliance. AI data access is approved read-only; do not publish private datasets, weights or credentials. Keep AI stages planned until verified. Publish ai/index.html with the business roadmap; test both at 320, 390 and 1280px. Separate AI draw.io source lives at ai/roadmap.drawio.

## 3.1.6 — Rambo product intelligence publishing hook
- Agent profile: `.github/agents/rambo-product-scout.agent.md`. Every scheduled research run must read it, update `scout-data.js`, record an evidence-based run outcome, and commit on `main` using current SHA. Daily check public roadmap freshness and deployment; no fake completion or silent failure.
- 3.1.6 is a supporting research group, not a new business stage or prerequisite; preserve the existing 24 stages and permanent task inventory. Stable SCOUT IDs identify findings separately. Keep the inline flowchart only; findings expand in place. Empty state is not completed research. The public site must show last recorded run, overdue status, counts, evidence, estimated margin and history. Publish only public, non-sensitive evidence; do not purchase/contact sellers.
- The existing pre-commit hook and Pages CI must validate the scout schema and browser rendering; do not claim deployment until verified.

## Independent research memory — IR (3.1.6 supporting branch)
- Read research/AGENT.md and research/memory/state.js before each independent run. These are the independent agent contract and durable memory; scout-data.js remains legacy history and is read only for deduplication. Historical Rambo instructions above apply only to that retired workflow, not this agent. Preserve all business IDs and status. IR.1–IR.6 are supporting references, not business stage IDs. Do not renumber. No hourly heartbeat commits. Validate research memory schema and inline expand/collapse at every release. No purchasing authority.

## IR metrics-first qualification contract
- Mandatory `research/AGENT.md` metrics-first gate and `research/memory/state.js` metricsPolicy apply to all independent research runs. Do not present discovery-only ideas as viable products. Preserve evidence, nulls, previous research and task IDs. The chart exposes commercial metrics and missing gates inline; tests enforce evidence-linked base economics, downside and test cap. No fabricated forecasts or purchase authority.

## Mandatory discovery throughput (user override)
Every execution must actively seek and report at least three distinct fresh identifiable product candidates with live opened product links and observed metrics, even when none passes commercial gates. Expand across marketplaces, suppliers and categories rather than stop at the first failed gate. Report candidates separately from qualified leads; unknowns remain null, no invented scores or profitability. Prefer new candidates; previously seen candidates count only with material new evidence. If fewer than three can be verified after expanded search, report the actual shortfall and sources attempted, never fabricate. Persist materially new candidate evidence and rejection/pending reasons in independent memory and reports on hourly runs as well; no duplicate or empty commits. Commercial gates and human approval remain unchanged. This overrides earlier hourly commit and discovery-volume restrictions only for substantive candidate evidence.

## Pilot inventory and capital policy — user-approved
Initial pilot inventory must remain at most 100 physical sellable units (maximum 100 units across the initial proposed product mix, including any individual SKU). Total initial pilot cash budget is INR 100,000 across all selected SKUs, not a separate allowance per SKU. Supersedes the former INR 15,000 test cap. Include inventory, freight, duty, GST cash outlay (even if recoverable), packaging, fees, delivery, CAC, return/RTO reserve and other launch costs without double counting. Record proposed pilot units, supplier MOQ, per-SKU cash and aggregate proposed pilot cash/units; do not qualify if MOQ exceeds the proposed units or either cap is breached. Compare 10, 50 and 100-unit scenarios only when feasible. Keep product discovery minimum three per run and profitability/compliance gates unchanged; no expenditure or orders without human approval. The cap is a budget, not a spend target. Prior evidence and historical cost records remain unchanged.

## China-first sourcing policy — user override
Suspend Indian domestic supplier discovery for the independent research agent until the user changes this policy. Start every scan with commercially available China-origin SKUs on 1688, Alibaba, AliExpress, Made-in-China, Global Sources, Taobao, Temu and other accessible Chinese manufacturer/export listings; prioritize exact listings supporting trial quantities within the aggregate 100-unit cap. Search Chinese-language product terms and manufacturer clusters where useful. Indian marketplaces are for demand, competition and retail price benchmarking only, not domestic procurement. Aim for at least three distinct new China-source-backed candidates each run; open exact live product pages, capture seller/manufacturer, location, original CNY/USD price, quantity tier, MOQ, listed stock/lead time, packed weight and shipping terms when available. Distinguish a marketplace listing from verified factory identity; do not infer Chinese origin from platform alone. Convert to INR using dated linked FX and transparent method; calculate China-to-India freight, customs, GST cash outlay and all selling costs. Compare multiple Chinese suppliers when possible, not Indian suppliers. Missing information stays null; report genuine coverage shortfalls instead of substituting domestic suppliers or inventing data. A qualified lead must have supplierCountry 'CN' with linked verified evidence of China sourcing, exact supplier URL and all existing viability gates. Keep historical domestic evidence intact and parked, not new discoveries unless exact China sourcing is materially established. Preserve aggregate INR 100,000 and 100-unit caps, minimum three discovery target, contribution and compliance gates, independent workstream, human approval, and no purchasing/contact/spending authority. Commit substantive new China-sourced evidence; no heartbeat commits.

## Taobao and Temu sourcing channels
Include Taobao (淘宝) and Temu in every China-first discovery scan alongside the existing channels. Use Taobao for Chinese domestic retail trends, exact product variants and small trial quantities; use Temu for export-market assortment, retail price signals and product demonstrations. Neither platform proves factory origin or wholesale pricing. Verify seller/manufacturer location, exact product, quantity-tier price, India delivery eligibility, import compliance and commercial resale terms before qualification. Do not bypass platform restrictions or assume India shipping; when inaccessible, record the blocker and seek the same SKU through Chinese wholesale/export channels. Keep all existing pilot caps, evidence gates and discovery targets unchanged.
