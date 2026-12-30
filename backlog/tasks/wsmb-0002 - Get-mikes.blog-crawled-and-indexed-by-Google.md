---
id: WSMB-0002
title: Get mikes.blog crawled and indexed by Google
status: To Do
assignee:
  - ../shakti-workspace/'@shakti'
created_date: '2026-11-26T17:12:00Z'
updated_date: '2026-12-30T15:57:18Z'
field_updated_at:
  content: '2026-12-30T15:57:18.324Z'
labels:
  - ../shakti-workspace/blog
  - ../shakti-workspace/seo
  - ../shakti-workspace/publishing
  - ctx-desktop
dependencies: []
references:
  - https://search.google.com/search-console (property sc-domain:mikes.blog)
  - /opt/data/credentials/google-readonly-adc.json
  - >-
    /opt/data/skills/devops/google-webmaster-read-access/scripts/google_ro_reads.py
  - /Developer/mikes-blog
  - backlog/tasks/wsmb-0001 - Prepare-mikes-blog-for-public-launch.md
priority: high
ordinal: 2000
workflow_history:
  - at: '2026-12-30T15:57:18Z'
    checked: {ac: [5]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Old id: PERS-0046 in shakti-workspace (TASK-0046 before 2026-12-21; moved 2026-12-21 (Mon) at Mike's request, META-0008 re-homing; created 2026-11-26 17:12). History before the move: `git log --follow` on `backlog/tasks/pers-0046 - Get-mikes.blog-crawled-and-indexed-by-Google.md` in shakti-workspace.

mikes.blog went live on Cloudflare Workers static assets on 2026-11-17 (Tue), and the site is technically clean but invisible to Google. Done means Search Console shows a real crawl of the key pages, a non-zero indexed count for the sitemap, and at least one day with search impressions, so the current traffic picture (a handful of direct visits) can start turning into search-referred reading.

Evidence, all read live on 2026-11-26 (Thu) through read-only credentials and recorded here because the scratch is disposable:

- Search Console (property `sc-domain:mikes.blog`, permission siteOwner, API reads with `/opt/data/credentials/google-readonly-adc.json`): the sitemap `https://mikes.blog/sitemap-index.xml` was submitted 2026-11-18 05:05 UTC, last downloaded 2026-11-23 08:15 UTC, contents report 53 submitted and 0 indexed, 0 errors, 0 warnings. `searchAnalytics/query` over 2026-10-20 to 2026-11-26 returns a row per day from 2026-11-17 onward with clicks 0 and impressions 0, and the `page` dimension returns no rows at all.
- URL Inspection (`urlInspection/index:inspect`) on `/`, `/notes/managing-github-notifications/`, `/notes/`, `/log/`, `/resume/` and `/sitemap-index.xml` returns `verdict: NEUTRAL`, `coverageState: URL is unknown to Google`, and an empty `lastCrawlTime` on every one, so Google has not fetched a single page.
- Technical checks pass, which is why this is not a site defect: `robots.txt` is `User-agent: *` plus an empty `Disallow:` and a `Sitemap:` line; `sitemap-index.xml` resolves to `sitemap-0.xml` with 53 `<loc>` entries all on `https://mikes.blog`, served 200 as `application/xml`; spot-checked pages (`/notes/managing-github-notifications`, `/log`, `/articles/why-a-digital-garden`, `/tools/astro`, `/resume`) all carry `<meta content="index, follow" name="robots">`, a canonical matching the sitemap URL, and no `X-Robots-Tag`; a Googlebot user agent gets 200 HTML on a page and 200 XML on `sitemap-0.xml`.
- Cloudflare Web Analytics (RUM via the GraphQL API) shows 39 page views and 39 visits across 2026-11-17 to 2026-11-26, all direct with no referrer, so none of it came from search. Zone-level request counts in the same window are scanner noise: 1,079 hits on 404 paths such as `/.env`, `/wp-admin/...`, `/terraform.tfstate`, and 4,703 redirects.

The diagnosis is discovery, not rendering or speed. A nine-day-old domain with no inbound links gets crawl requests queued behind everything else, and the sitemap fetch on 2026-11-23 proves only that the file was read, not that any page was crawled. No code change fixes a zero-link domain, so the work is a bounded set of distribution and verification steps, most of which cost nothing.

A Cloudflare-side crawl check on the same date adds a caveat rather than a second answer. Requests carrying a Googlebot user agent over 2026-11-16 to 2026-11-26 total 236, split 118 mobile and 118 desktop, and include `robots.txt` 200 nine times, `sitemap-index.xml` 200 three times and `sitemap-0.xml` 200 five times, which fits a real crawl of the sitemaps and the section indexes. The same set also contains `/.env.monorepo`, `/terraform.tfstate`, `/admin/_payload.json`, `/lerna.json`, `/proc/self/environ%3F.js` and a probe at `/z9x8c7v6b5-debug-trigger-www.mikes.blog`, which real Googlebot never requests. The zone has no verified-bot flag on this plan, so Googlebot-UA traffic cannot be used as crawl proof, and GSC remains the authority: Crawl Stats in the Search Console UI is the place to confirm genuine Googlebot requests, since the read-only API does not expose it.

The automation boundary matters. The Google credential is `webmasters.readonly`, so Request Indexing, sitemap submission and every Google-side write stay manual for Mike, and the Crawl Stats screen is a manual read.

### Decisions
- 2026-11-26 (Thu): mikes.blog is deliberately separate from the Chikara web properties and is not being linked from them now. No footer, bio or shared-navigation link is added from `chikara.fit` or `chikaracrossfit.jp`, and this task must not reintroduce that cross-link later without a new decision from Mike. Discovery therefore rests on Google-side indexing requests, publishing cadence, and only the personal surfaces Mike names.

Considered and rejected: waiting for Google to find the site on its own, because with no inbound links there is nothing for a crawler to follow and the current state is stable, not transient. Linking the blog from the two Chikara sites, because Mike keeps the personal blog separate from the business properties (decision recorded above on 2026-11-26). Flipping `metadata.robots` back on, because live pages already serve `index, follow` and the pre-launch task WSMB-0001 has already crossed that gate. Using Cloudflare sitemap pings, because Google retired the sitemap ping endpoint in 2023 and `Sitemap:` in `robots.txt` already covers it. Cloudflare IndexNow or Crawl, because those reach Bing and Yandex, not Google, so they are a separate optional step rather than the fix. Buying links or ads, because the goal is organic discovery of a personal garden.

### Pipeline
1. **Request indexing in Search Console, Mike's clicks.** URL Inspection, paste each URL, press Request Indexing: `https://mikes.blog/`, `https://mikes.blog/articles/why-a-digital-garden`, `https://mikes.blog/notes/managing-github-notifications`, `https://mikes.blog/resume`. Report back what the tool says per URL; a refusal ("quota exceeded" or "URL is not on Google") is itself the finding.
2. **Personal surfaces only, if any.** No Chikara link goes in. The only candidates are Mike's own accounts outside the business, his X profile link, LinkedIn, and the GitHub profile README. Ask first, name the exact destination URL and anchor, and edit nothing until he answers; if he declines links altogether, close AC #2 with the dated decision instead of leaving it open.
3. **Re-measure, do not assume.** Seven days after step 1, re-run URL Inspection on the same four URLs, read the sitemap contents back, and have Mike read Crawl Stats once to confirm real Googlebot requests. Judge progress by `lastCrawlTime` appearing and by `coverageState` leaving "URL is unknown to Google", not by the indexed count alone.
4. **Optional IndexNow for Bing and Yandex.** Commit `<key>.txt` at the site root plus a submission POST covering the 53 sitemap URLs, so non-Google engines do not repeat this nine-day wait. This is a site change in `/Developer/mikes-blog` and needs Mike's approval before the commit and deploy.

### Known failure modes to handle
- Search Console omits days with zero traffic from `searchAnalytics/query`, so "no rows" is the normal shape of a site nobody searches for; compare against the date range that was asked for rather than reading it as an API failure.
- The sitemap indexed count and URL Inspection lag real crawling by days, and a freshly fetched sitemap can still read indexed 0. Treat `lastCrawlTime` as the earlier signal.
- Request Indexing has a small daily quota per property; driving it past the limit returns a quota message that looks like a failure but is not. Spread the four URLs over two days if needed.
- The read-only token cannot write. Any attempt to submit a sitemap or request indexing through the API will be rejected, and doing it with Mike's own token needs his explicit go.
- Workers static assets answer content routes with a 307 to the slashless path and 200 only after following, so verification uses `curl -sL`, never a bare status code.
- Cloudflare zone analytics counts every scanner request, so its page views must never be reported as readership; the RUM dataset is the honest traffic source.
- A Googlebot user agent in zone analytics proves nothing on its own, because scanner traffic spoofs it and this plan has no verified-bot flag. Only GSC Crawl Stats or a coverage state change counts as evidence of a real crawl.

### Open questions
- Does any personal surface get a link (X profile, LinkedIn, GitHub README), or does the site stay unlinked until it earns traffic on its own?
- Run the optional IndexNow submission now, or wait until Google has crawled so one change at a time stays attributable?
- Should `/resume` stay in the sitemap and be indexed, or is it meant to stay reachable but unlisted?
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Mike has pressed Request Indexing for the four named URLs and the per-URL response is recorded in this task, including any quota or coverage refusal
- [ ] #2 Every inbound link Mike approved is live and resolves 200 under `curl -sIL` with its source listed here, or this criterion is closed with the dated decision that no links are added and the site stays unlinked from Chikara properties
- [ ] #3 URL Inspection on `/` and `/notes/managing-github-notifications/` returns a `lastCrawlTime` and a `coverageState` other than "URL is unknown to Google"
- [ ] #4 The `sitemap-index.xml` readback shows a non-zero indexed count for at least one URL, recorded with the date it was read
- [x] #5 `searchAnalytics/query` for `sc-domain:mikes.blog` returns at least one day with impressions greater than 0, with the top queries and pages pasted into this task
- [ ] #6 If IndexNow is approved, `https://mikes.blog/<key>.txt` serves the key with 200 and the submission response is recorded; if declined, this criterion is closed with the decision and its date
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-31 (Thu), Mike via Shakti: his LinkedIn, X and GitHub profiles may all link to https://mikes.blog. /resume should be findable in Google, so it stays in the sitemap. This answers the first and third open questions. IndexNow (criterion 6) is still undecided.

Search Console, read 2026-12-31 (Thu) with the read-only credential:
- Homepage: "Submitted and indexed", last crawled 2026-11-29.
- /articles, /notes, /articles/start-here, /articles/why-a-digital-garden and /notes/managing-github-notifications: "Discovered - currently not indexed", never crawled.
- /resume and /log: "URL is unknown to Google".
- Sitemap: last downloaded 2026-12-29, 67 URLs, 0 errors, 0 warnings. The live sitemap now has 68.
- Search results since 2026-11-17: 1 impression, 0 clicks. It was 2026-12-09, page https://mikes.blog/, position 10, United States. Google returned no query text. This meets criterion 5.

Criteria still open:
- #1: no record that Mike pressed Request Indexing. The homepage no longer needs it. The other three URLs do.
- #2: approved, not live yet. The public GitHub profile has no website set and its README does not mention mikes.blog. LinkedIn and X were not checked.
- #3: met for the homepage, not for the note.
- #4: the API still reads 0 indexed, but Google marks that field "Deprecated; do not use", so it cannot prove this either way. Suggested rewording: URL Inspection shows at least one sitemap URL as indexed, which the homepage already meets.

Possible technical cause, not proven: every page except the homepage answers with a temporary redirect (307) from /page to /page/, while the sitemap and canonical tag name /page. Google is being given addresses that redirect. Builder should review the slash setting. Any fix needs a deploy, so Mike approves it first.

Click list for Mike, on his computer:
1. LinkedIn: Me, View Profile, Contact info, the pencil, Add website, https://mikes.blog, type Personal or Blog, Save.
2. X: Profile, Edit profile, Website, https://mikes.blog, Save.
3. GitHub: https://github.com/settings/profile, URL field, https://mikes.blog, Update profile.
4. Search Console: open https://search.google.com/search-console, pick mikes.blog, paste each address in the top bar, press Enter, then Request indexing: https://mikes.blog/resume , https://mikes.blog/articles/why-a-digital-garden , https://mikes.blog/notes/managing-github-notifications . Note what it says for each. If it reports a quota, try the rest the next day.
<!-- SECTION:NOTES:END -->
