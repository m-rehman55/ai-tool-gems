# GSC Complete Executive Report (`sc-domain:aitoolgems.tech`)

**Audit Date:** `2026-11-12` | **Data Window:** `2026-09-09` to `2026-11-11` (`63` available days)

## Executive Findings
1. **Organic Demand Is Real But Buried on Pages 2–8 & Polluted by Bot Queries:**
   - Headline 3m GSC Performance shows `60` clicks, `1,630` impressions (`3.7%` CTR, avg pos `13.1`), with strong 28-day growth (`36` clicks `+80%`, `1,280` imp `+289%`).
   - However, query+page API dissection exposes that **`149` of `236` attributed query rows (`587` of `744` attributed impressions = `78.9%`, `0` clicks)** are scraper/dork strings (`ai#####`, `youtube#####`, `intitle:"leonardo ai" "license key"`).
   - Real human buyer queries rank **Pos 8–17** for `linkedin premium price/cost in pakistan` (`pos 8–11`), `kling ai subscription price in pakistan` (`pos 10`), `leonardo pakistan` (`pos 12`), `cursor price in pakistan` (`pos 17`), and **Pos 40–93** for `claude subscription pakistan`, `chatgpt pro price in pakistan`, `adobe illustrator price in pakistan`, `nordvpn price in pakistan`, `capcut pro price in pakistan` — whereas **Bing** already ranks us **Pos 1–10** on those exact commercial queries (`buy linkedin premium pakistan 2026` pos `1.0`).
2. **Indexing & Crawl Health Is Fundamentally Fast (`104 ms`) With Actionable Defects:**
   - `103` Indexed, `21` Not Indexed (`14` purged `/jp/*` 404s, `4` canonical redirects, `2` UTM canonicals, `1` Crawled-not-indexed `/tools/bolt-new/` in UI + `/guides/n8n-automation-pakistan/` in API).
   - Crawl Stats `Problems in the past` stemmed solely from a single `13,000 ms` timeout on `2026-10-31` (`assets/product-logos/notion.png`).
   - `10%` `404` responses (`147` reqs) come from `/jp/*` removal PLUS actionable fixes: missing `/favicon.ico`, historical `/guides/assets/brand-logo-light.webp`, and retired `/terms.html` / `/privacy.html`.
3. **Zero Security Issues / Zero Manual Actions, Severe External Authority Deficit (`0` GSC External Links):**
   - Clean Manual Actions & Security Issues, `111/111` sitemap parity, `54` Product / `54` Merchant / `53` Breadcrumb valid items.
   - Zero external links visible in GSC Links (`0`), leaving the domain heavily outgunned by competitors with aged backlinks and content clusters.

