# IR.3.API — Chinese marketplace API sourcing plan
Status: Planned; owner requested documentation and flowchart placement on 2026-12-07. No API access, subscription, key, data collection or spending has been approved or activated.

## Objective
Reduce repetitive manual sourcing by collecting structured live China supplier listings for the hourly independent research agent, not Rambo or business registration. Indian demand and compliance must still be independently verified.

## Providers and indicative USD pricing
| Provider | Access / indicative price | Source |
|---|---|---|
| Alibaba official | Permission-dependent; public universal product-search tariff not established | https://openapi.alibaba.com/ |
| 1688 official | Developer approval and scopes to verify | https://open.1688.com/ |
| AliExpress official | Affiliate access and quotas to verify | https://openservice.aliexpress.com/ |
| Taobao official | Affiliate scopes, pricing and quotas to verify | https://developer.alibaba.com/ |
| Temu | Partner access and catalogue coverage to verify | https://partner.temu.com/ |
| Apify basic Alibaba search | Advertised $0.50 per 1,000 listings | https://apify.com/ragnum/alibaba-scraper |
| Apify wholesale | Previous quoted $1 per 1,000; verify current event and start fees | https://apify.com/cleanpull/alibaba-scraper |
| Apify product details | Previous quoted $3.49 per 1,000; verify current event pricing | https://apify.com/siteacs/alibaba-product-details |
| API.SH Alibaba | Previous quote $50 / 50,000 credits; verify credit consumption | https://api.sh/alibaba-api |
| API.SH 1688 | Previous quote $2 / 1,000 calls; verify current tariff and free quota | https://api.sh/1688-api |

Apify lists $5 monthly prepaid usage on Free and $19/month + pay-as-you-go on Starter: https://apify.com/pricing . Actor prices are third-party, not Alibaba official rates; rates, minimum fees, taxes, platform charges, permitted use and plan limits may change. Basic actor and Apify free allowance checked 2026-12-07; other numeric actor/API.SH quotes are provisional, not verified purchase offers.

## Cost model and free pilot
30 days × 24 runs/day = 720 runs. At advertised $0.50/1,000 listings: 10/run = 7,200 listings = $3.60 gross; 100/run = 72,000 = $36 gross; 1,000/run = 720,000 = $360 gross. Theoretical free maximum 10,000 basic listings before other charges. At 100/run, wholesale $1/1,000 implies $72 and detailed $3.49/1,000 implies $251.28 gross, both provisional. Free credits are not guaranteed cash discounts on a paid plan: actual billing depends on plan and actor. Listing counts differ from API calls, unique products and pilot inventory.
Start with 10 listings/hour, no paid plan, a conservative $4 usage stop (proposed) and verify metered charges including any run fees. Stop or fall back to permitted manual sources before exceeding credits; paid spending requires owner approval. Use detailed retrieval only for deduplicated promising candidates. Track provider, rows, calls, cost, failures, timestamps, unique candidates and evidence completeness per run.

## Flowchart arm and exit criteria
- IR.3.API.1 — Verify official marketplace permissions, terms, availability, endpoint and current prices; no access-control bypass.
- IR.3.API.2 — Create free account only with owner involvement; store token in a private runtime secret (never GitHub public files or browser JS), dry-run a small sample and verify billed usage.
- IR.3.API.3 — Normalize fields: product/variant ID, title, direct URL, supplier identity/location, currency, price tiers, MOQ, packed weight, availability, lead time, timestamp and provenance; preserve nulls; deduplicate against IR memory; open exact links.
- IR.3.API.4 — Compare sample output to live listings; measure match rate, completeness, duplicate rate, cost per unique candidate, error rate and latency; test quota, retry/backoff and cost stop. No pass thresholds invented: owner reviews measured pilot before scaling.
- IR.3.API.5 — Connect a secure server-side/worker adapter to existing hourly job only after pilot approval; use manual fallback when permitted. API output is candidate discovery, not independent Indian purchase evidence. Pass only verified evidence to existing metrics gates.

## Boundaries
At least three distinct fresh candidates sought per run; report actual shortfalls, do not fabricate. China-first only; India marketplaces for demand/competition/price. Aggregate initial physical pilot <=100 units and cash <=INR 100,000, including applicable launch costs; research API budget is not a new spending authorization. Existing contribution, compliance and human approval gates remain unchanged. No purchases, seller contacts, API keys or fabricated run history. Keep this supporting IR arm independent from registration, operations and AI R&D.
