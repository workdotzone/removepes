# SEO Audit — removepest.in

**Status:** completed (provisional — no Search Console, analytics or field performance data)
**Evidence captured:** 2026-12-03, from the public live site, plus the local repository `workdotzone/removepes` at commit `513a6fa`
**Owner of the decisions below:** site owner (RemovePest) and whoever runs the live deployment

---

## 1. Charter

| Item | Value |
|---|---|
| Goal | Find what stops removepest.in from ranking for "pest control + service/area" searches in Mumbai, Thane and Navi Mumbai |
| Property | `https://removepest.in` (production). `www` and `http` variants checked for redirects |
| Population | All 107 URLs in the live `sitemap.xml` (homepage, 4 static pages, blog index and 5 posts, 15 service pages, 81 location pages) |
| Lanes run | Deployment/ownership, technical crawlability, on-page metadata, content uniqueness, structured data, internal linking, local entity signals, performance (lab only), AI-search readiness |
| Not available | Google Search Console, Bing Webmaster Tools, analytics, server logs, Google Business Profile insights, CrUX field data (PageSpeed API quota was exhausted) |
| Out of scope | Backlink/authority analysis (no data source), competitor benchmarking, making changes |

Raw captures are in [`raw/`](raw/): `crawl.json` (per-URL fields for all 107 URLs), `sitemap-paths.txt`, live HTML snapshots, `home-headers.txt`.

---

## 2. Summary

The live site is technically clean: all 107 sitemap URLs return 200, each has a self-referencing canonical, exactly one H1, a unique title and a unique description, and no image is missing alt text. Structured data is present on every page.

The issues that matter most are:

1. **The code in this repository is not what is deployed.** The live site is a different (Vite-based) build with a blog that doesn't exist in this repo. The two SEO commits pushed today (`8cb3af4`, `513a6fa`) are not live and will never go live from this repo as things stand.
2. **Location pages are templated.** Pairs of live location pages share 61–77% of their text. That is the biggest content risk for ranking 81 area pages.
3. **Duplicate location URLs are both indexable**: `bhayander`/`bhayandar` and `cst`/`mumbai-cst`.
4. **Business entity signals are weak**: `sameAs` points only at the site itself (no Google Business Profile link), and the same `@id` is declared twice per page with different values.
5. **About 39 location pages get at most one internal link** from the crawled pages.

---

## 3. Findings

Severity: **High** = likely limits ranking or indexing for many pages · **Medium** = clear improvement · **Low** = polish. "Confirmed" means it was directly observed; "Inference" means it is a reasoned judgement.

### F1 — Live site is not deployed from this repository · High · Confirmed

- **Evidence:** live `/locations` → 404 and `/llms.txt` → 404, but both exist in the repo at `513a6fa`. Live `/blog` and 5 `/blog/*` posts → 200, with no blog code anywhere in the repo. Live assets are `/assets/index-*.css|js` (Vite), not `/_next/static/*` (Next.js). Live `/locations/bhayander` → 200, although the repo redirects it.
- **Impact:** SEO work done in this repo has no effect on rankings. If the deployment is later switched to this repo, the 5 blog posts would return 404 unless they are migrated first.
- **Fix (owner decision):** decide which codebase is the source of truth. Either (a) port the repo's improvements into the live project, or (b) move the blog into this repo and point the host at it. Then verify one change end to end.

### F2 — Location pages are near-duplicates · High · Confirmed (similarity) / Inference (ranking effect)

- **Evidence:** share of 6-word phrases in `<main>` common to both pages: andheri↔vashi 61%, powai↔dadar 74%, diva↔asangaon 75%. The live pages are 480–700 words, but most of that is repeated blocks (reviews, FAQs, service cards) with the area name swapped.
- **Impact:** Google tends to index or rank only a few near-identical area pages and filter the rest. Large sets of swapped-name pages also risk being treated as doorway pages.
- **Fix:** give each area page substantial unique content: local housing, landmarks, the pests common there, nearby areas. This repo already contains unique articles for all 79 areas (highest overlap 5.9%) in `app/content/locations/`. They need to reach the live site (see F1).

### F3 — Duplicate location URLs indexable · High · Confirmed

- **Evidence:** `/locations/bhayander` and `/locations/bhayandar` both return 200 with self-canonicals (73% similar). Same for `/locations/cst` and `/locations/mumbai-cst` (77%). All four are in the sitemap.
- **Fix:** 301 `bhayander` → `bhayandar` and `mumbai-cst` → `cst`, then drop the redirected URLs from the sitemap. The repo already does this in `next.config.ts`.

### F4 — Business entity data is incomplete or conflicting · Medium · Confirmed

- **Evidence:** on every page, `LocalBusiness` `@id=#business` has `sameAs: ["https://removepest.in"]`, which points at itself and adds no information. Location pages declare `#business` a second time with a different `areaServed` (e.g. `"Powai"` vs 3 cities). The homepage has a second `LocalBusiness` with no `@id` (15 areas).
- **Impact:** Google and AI assistants link the website to the Google Business Profile mainly through consistent name, address and phone plus `sameAs`/`hasMap`. Conflicting copies of the same entity make that link weaker.
- **Fix:** emit one `LocalBusiness` site-wide, with `sameAs` set to the GBP / Maps URL (`https://www.google.com/maps?cid=5137345068355784089`) and real social profiles. On location pages, use a `Service` with `areaServed` and `provider: {"@id": "#business"}` instead of redeclaring the business.

### F5 — Weak internal linking to many area pages · Medium · Confirmed for the crawled set

- **Evidence:** 39 of 107 sitemap URLs (mostly location pages, e.g. akola, ambernath, byculla, churchgate, diva) receive at most one link from any crawled page. There is no `/locations` hub page (404), and the main navigation has no link to areas.
- **Fix:** add a "Service Areas" hub grouped by region, link to it from the header and footer, and add "nearby areas" links on each location page. The repo has all of this already.

### F6 — Titles and descriptions too long on 33 URLs · Low · Confirmed

- Descriptions over 165 characters on 26 pages: most service pages (up to 216 characters on `/services/wood-borer-control`), plus `/contact`, `/gallery` and about 12 location pages. Titles over 65 characters on 11 pages: the blog posts (72–81) and about 7 location pages.
- Google truncates these in results. Trim descriptions to about 150–160 characters and titles to about 60, keeping the area or service name near the start.

### F7 — HTML is not cached at the edge · Medium · Confirmed (header) / Inference (speed impact)

- **Evidence:** every HTML response has `Cache-Control: no-cache, must-revalidate, max-age=0`. Time to first byte was about 850 ms in a lab browser. Static assets are correctly cached with `max-age=31536000, immutable`.
- **Lab sample (1 run, desktop browser pane, not field data):** LCP 3.8 s (the H1 text), CLS 0, 19 requests, ~490 KB transferred, 162 KB JS.
- **Fix:** cache the location, service and blog pages at the CDN (they don't change per visitor), e.g. `s-maxage` with stale-while-revalidate. Then re-test with PageSpeed Insights mobile, and check Core Web Vitals in Search Console.

### F8 — `www` redirect is temporary · Low · Confirmed

- `https://www.removepest.in/` → **307** → `https://removepest.in/`, and `http://www` → 308 → `https://www` → 307. That is two hops, and the final one is temporary.
- **Fix:** a single **301/308** from all `www`/`http` variants straight to `https://removepest.in/`, set at the host or Cloudflare.

### F9 — robots.txt carries a stale `/_next/` rule · Low · Confirmed

- The live robots.txt disallows `/_next/` for every bot. The live site doesn't use `/_next/`, so it currently does no harm. But if a Next.js build is ever deployed, this rule would block the CSS/JS Google needs to render pages. Remove it.

### F10 — No `llms.txt` · Low (optional) · Confirmed

- `/llms.txt` → 404 on live. It isn't required by any search engine, but it is cheap to add and gives AI tools a clean summary of the business. The repo version generates one from live data.

---

## 4. What is working (keep it)

- All 107 sitemap URLs return 200, are indexable (`index, follow`) and have correct self-canonicals.
- 107 unique titles and 107 unique descriptions; exactly one H1 per page.
- Every page has JSON-LD (LocalBusiness/Organization/WebSite + Service/FAQ/Breadcrumb/Article as appropriate), and all of it parses.
- 0 images without alt text. The hero image is served as WebP and preloaded; fonts are self-hosted and preloaded.
- HTTPS with HSTS, `nosniff`, and a sensible referrer policy.
- Old `.html` URLs (e.g. `/cockroaches-control.html`) 301 to the new pages.
- No aggregateRating markup (avoids self-serving review penalties).
- Blog posts carry `Article` schema and link into services. That is good topical support.

---

## 5. Prioritised action list

| # | Action | Finding | Effort | Owner |
|---|---|---|---|---|
| 1 | Decide the single source of truth for the site and connect deployment to it | F1 | Decision + setup | Owner / developer |
| 2 | Ship unique content to every location page | F2 | Content exists in this repo | Developer |
| 3 | 301 the two duplicate location URLs and remove them from the sitemap | F3 | Small | Developer |
| 4 | Add a `/locations` hub and nearby-area links; link the hub from the nav | F5 | Small | Developer |
| 5 | Fix LocalBusiness schema: one entity, GBP `sameAs`/`hasMap`, `Service` on area pages | F4 | Small | Developer |
| 6 | Cache HTML at the CDN, then re-measure Core Web Vitals | F7 | Small | Host / developer |
| 7 | Trim the 33 over-length titles and descriptions | F6 | Small | Content |
| 8 | Single 301 for `www`; remove the `/_next/` robots rule; add `llms.txt` | F8–F10 | Small | Host / developer |

Steps 2–5 and 8 are already implemented in this repository. They only need to reach production, which is why step 1 comes first.

---

## 6. Limitations

- **No Search Console data.** I can't see which pages Google has indexed, which queries bring traffic, or any manual actions. Next step: export the Pages (indexing) report and the Performance report for the last 3 months.
- **No field performance data.** The PageSpeed API quota was exhausted, and the single lab sample comes from a desktop-sized browser pane. Re-run PageSpeed Insights (mobile) on `/`, one service page and one location page.
- **No backlink or competitor data**, so authority wasn't assessed.
- **Similarity measure.** "Shared 6-word phrases" is a proxy for duplication, not Google's algorithm. Treat the percentages as directional.
- **Internal links** were counted only across the 107 crawled pages; JavaScript-only navigation wasn't executed.
- **Rankings are not guaranteed.** Nothing in this audit guarantees rankings. Fixing these issues removes known obstacles.
