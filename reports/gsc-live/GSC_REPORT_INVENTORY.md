# GSC Live UI Complete Report Inventory (`sc-domain:aitoolgems.tech`)

- **Property Audited:** `sc-domain:aitoolgems.tech` (Domain Property; `https://aitoolgems.tech/` URL-prefix property also verified under same Google account `mrehmanfarooq6@gmail.com`)
- **Property Added Date:** `11 September 2026` (Domain) / `12 September 2026` (URL-prefix)
- **Display Locale / Date Format:** `en-GB` (`dd/mm/yyyy` in charts, `DD MMM YYYY` in detail rows, Pacific Time day boundary — `Last update: 7.5 hours ago` as of `2026-11-12`)
- **Search Console Data Window Available:** `63 days` (`2026-09-09` through `2026-11-10` in UI Performance; `2026-09-09` through `2026-11-11` via Search Analytics API)

## Verified Sections & Cross-Source Comparison Findings
1. **Performance -> Search results:** `60` clicks, `1,630` impressions (`3.7%` CTR, avg pos `13.1`) over the 3-month window (`2026-09-09..2026-11-10`). Note: `64%` (`149/236` query+page rows, `587/744` attributed API impressions) are automated scraper/dork queries (`ai#####`, `youtube#####`, `intitle:"leonardo ai" "license key"`), leaving **`87` non-dork rows (`157` impressions, `2` attributed clicks)**.
2. **Indexing -> Pages (`103 Indexed / 21 Not Indexed`):**
   - `14` **Not found (404)** — 100% legacy purged `/jp/*` URLs (intentionally purged per repository `test_japan_safeguards.py`; last crawled Nov 2–3).
   - `4` **Page with redirect** (`Validation: Failed` `2026-10-24`) — `https://www.`, `http://www.`, `http://`, `/index.html`. Expected 301 canonicalization, NOT an SEO bug (validation failed only because someone initiated Validate Fix on intentional redirect URLs).
   - `2` **Alternative page with proper canonical tag** — UTM-tagged TikTok & Instagram URLs on `/tools/chatgpt/` and `/deals/` cleanly canonicalized to base URLs.
   - `1` **Crawled - currently not indexed** (`https://aitoolgems.tech/tools/bolt-new/`, crawled `2026-11-10`). In addition, live URL Inspection API detected `https://aitoolgems.tech/guides/n8n-automation-pakistan/` (`Crawled - currently not indexed`, `2026-10-18`) and `4` `Discovered - currently not indexed` (`tools/invideo-ai/`, `tools/qwen/`, `tools/v0/`, `category/ai-design/`).
3. **Removals:** `5` requests from `2026-11-05` on `/jp/*`; first 4 are `Temporarily remove URL`, while `/jp/` prefix is `Clear snippet` (`Cleared`).
4. **Experience:** CrUX CWV = `No data` (field volume below CrUX threshold); HTTPS = `78 HTTPS / 0 Non-HTTPS`.
5. **Shopping & Enhancements:** `54` Valid Product snippets, `54` Valid Merchant listings, `53` Valid Breadcrumbs, `1` Valid Dataset, `92` Valid Review snippets (`0` Invalid across all; only `2` legacy `/jp/` Product warnings from Oct 7–8).
6. **Links:** **`0` External links** in GSC Links report (`953` Internal links; top targets `/` `96`, `/guides/` `83`, `/contact.html` `71`).
7. **Security & Manual Actions:** Zero issues on both reports.
8. **Settings & Associations:** Verified Owner; linked to GA4 (`AI Tool Gems`) and Merchant Center (`5877049045`); AI Search `Include`; all 4 host/protocol `robots.txt` fetches valid (`951 bytes`); **Crawl Stats flagged `Problems in the past`** with `10%` 404 responses (`147` requests).

