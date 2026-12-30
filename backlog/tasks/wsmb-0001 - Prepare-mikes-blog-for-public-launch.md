---
id: WSMB-0001
title: Prepare mikes.blog for public launch
status: Backlog
assignee: []
created_date: '2026-11-13T12:34:00Z'
updated_date: '2026-12-30T15:57:19Z'
field_updated_at:
  content: '2026-12-30T15:57:19.765Z'
labels:
  - blog
  - digital-garden
  - publishing
  - ctx-agent
dependencies: []
ordinal: 1000
workflow_history:
  - at: '2026-12-30T15:57:19Z'
    checked: {ac: [1, 2, 3, 6, 7]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Old id: PERS-0037 in shakti-workspace (TASK-0037 before 2026-12-21; moved 2026-12-21 (Mon) at Mike's request, META-0008 re-homing; created 2026-11-13 12:34). History before the move: `git log --follow` on `backlog/tasks/pers-0037 - Prepare-mikes-blog-for-public-launch.md` in shakti-workspace.

Clear the public-facing leftovers on mikes-blog so the digital garden can launch on `mikes.blog` without looking unfinished. Done means the workers.dev and (once attached) custom-domain hosts no longer expose template chrome or placeholder legal copy, collection indexes scale, the homepage matches live writing, then the domain and robots flags are flipped as a separate last step.

Review source: 2026-11-13 (Fri) live check of `https://mikes-blog.chikaradev.workers.dev` plus `/Developer/mikes-blog`. `curl -sI https://mikes.blog/` failed TLS. Homepage, `/articles/`, `/privacy/`, `/terms/`, `/layout-components/`, `/rss.xml`, `/llms.txt`, `/robots.txt`, `/sitemap-0.xml`, and collection indexes were fetched with `curl -sL`. Drafts (`mikes-io-season-1`, AI articles, file/terminal/VS Code companions) returned 404, which is correct. `src/config.yaml` still has `metadata.robots.index/follow: false` and `site.site: https://mikes.blog`. The `mikes-blog` skill already treats noindex as intentional until the hostname serves the worker.

Why this is not a theme polish pass: a first-time reader currently hits a footer link to `/layout-components` (AstroWind widget catalog with dummy pricing and testimonials, also in `sitemap-0.xml`), Privacy and Terms pages whose body says the site is unpublished, and `/articles` which renders full `<Content />` for every live article (`src/pages/articles/index.astro` lines 9-10 and 45-47). Canonical, Open Graph, RSS item links, and the sitemap all name `https://mikes.blog`, a host with no working certificate. `robots.txt` is permissive (`Disallow:` empty) plus noindex meta, which is the correct pre-launch pair; do not replace it with `Disallow: /`.

Live writing on that date (dated evidence, re-count before editing): 6 logs, 6 notes, 4 articles, 3 maps, 25 tool stubs, a People map with 8 bios and "No garden entries mention this person yet" on every profile. `/people` and `/people/<slug>` 404; people are inlined only on `/maps/people/`. `/about` 404s. Homepage copy promises leadership, operations, and digital transformation; live articles are garden and site-building pieces. Two start doors exist: `/articles/start-here` and `/maps/starting-here`. Tools index copy mentions affiliate links.

Considered and rejected: flipping noindex now, because canonical and feed URLs would index against a dead domain. Using `Disallow: /` in robots.txt, because crawlers would never read the noindex tag. Scaffolding `backlog/` inside `/Developer/mikes-blog`, because that repo has none. Splitting chrome, legal, content, and DNS into separate TASK ids, against the one-task rule. Waiting for a full leadership archive before launch, because the site is a garden and the first cluster can stay site-building if the homepage says so. Keeping `/layout-components` as a public "reference" link, because dummy testimonials read as unlaunched.

Execution lives in `/Developer/mikes-blog`. Follow that repo's `AGENTS.md` and the `mikes-blog` skill. Do not remove noindex or attach the domain inside the chrome pass. Commit and `wrangler deploy` only with task-specific permission. Do not push unless asked.

### Pipeline
1. **Re-verify against live.** Recheck workers.dev routes, sitemap, RSS, robots meta, and article index HTML before changing anything. A later deploy may already have fixed a finding.
2. **Remove public template chrome.** Drop `/layout-components` from `src/navigation.ts`, unpublish or delete `src/pages/layout-components.astro`, rebuild, and confirm the route 404s and is gone from the sitemap. Deleting the page file is required so Tailwind v4 does not keep scanning widget classes.
3. **Legal pages.** Either write real Privacy and Terms that match actual analytics (currently none in `src/config.yaml`) or remove those footer links and unpublish the placeholders. The live sentences that say "before the site is published" must not remain.
4. **Collection indexes.** Change `/articles` (and any sibling index that inlines full Markdown) to title, date, excerpt, and a permalink. Verify the built `/articles/` HTML does not contain article H2s such as "A garden instead of a filing cabinet".
5. **Thin directories.** Unpublish or stub-gate `/maps/people` until a person is actually mentioned. Remove the tools affiliate sentence until an affiliate URL exists. Keep one start door; leave the other as a redirect or a short pointer.
6. **Homepage and About.** Either retitle the homepage promise to match the live site-building cluster, or publish one operations/leadership piece first. Add `/about` or accept the open question below. Do not invent company or brand-guide names in published copy.
7. **Domain last.** After chrome and legal pass live verification on workers.dev, attach `mikes.blog` to worker `mikes-blog`, rebuild so `SITE.site` URLs resolve, then flip `metadata.robots.index` and `.follow` to true, redeploy, and confirm `curl -sL https://mikes.blog/ | grep -o 'content="noindex'` returns nothing. Rebuild the feed and sitemap in that same deploy.

### Known failure modes to handle
- Content routes 307 to a trailing slash and 200 only after follow. Verify with `curl -sL`, not a bare status on `/log`.
- `trailingSlash: false` in `src/config.yaml` does not match Workers static-asset slash behavior. Do not "fix" slash policy inside this task unless a public link breaks.
- Pushing `main` does not deploy. GitHub Actions only run `npm run check` and `npm run build`. Live proof is `npx wrangler deploy` plus curl on the serving host.
- A passing `npm run check` does not prove the articles index stopped inlining bodies. Grep the built HTML.
- Removing a component import without deleting the file leaves Tailwind v4 orphan CSS in `dist/`.
- Old log slug `/log/repainting-the-site-in-chikara-co` already has an Astro redirect. Keep it. Do not reintroduce Chikara or `--ck-` names in published prose.

### Open questions
- Privacy and Terms: write real pages now, or unpublish the links until there is analytics or a contact form?
- Homepage: rewrite the promise to site-building, or write one leadership/operations article before launch?
- About: add a short `/about` before launch, or ship without it?
- People map: unpublish until mentions exist, or leave it as a stub directory?
- Attach `mikes.blog` only after the chrome pass, or attach now and keep noindex until the rest is done?
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 `https://mikes-blog.chikaradev.workers.dev/layout-components/` returns 404, footer HTML has no Layout components link, and the sitemap no longer lists that URL
- [x] #2 `/privacy` and `/terms` either 404 with footer links gone, or they no longer contain the word placeholder or the phrase "before the site is published"
- [x] #3 Built `/articles/` lists title, date, and excerpt only. Full article section headings from `why-a-digital-garden.md` do not appear on the index
- [ ] #4 `/maps/people/` is unpublished or every listed person has at least one real mention. Tools index has no affiliate sentence unless an `affiliateUrl` exists
- [ ] #5 Homepage subtitle matches live public writing, and only one start door is offered to a new reader
- [x] #6 `noindex, nofollow` remains on every page until Mike authorizes the domain attach and the robots flip
- [x] #7 After authorized domain attach and robots flip: `https://mikes.blog/` serves the worker, RSS and sitemap links use that host, and `curl -sL https://mikes.blog/ | grep -o 'content="noindex'` returns nothing on home, a note, and a log entry
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-31 (Thu): every criterion checked against the live site. Not closed, two are open.
- #1 met: /layout-components is 404 on both hosts, with no link and no sitemap entry.
- #2 met: /privacy and /terms are 404, with no links to them.
- #3 met: /articles shows title, date and excerpt. None of the four section headings from why-a-digital-garden appear.
- #4 NOT met: /maps/people is 404, but /tools still says "Some links may be affiliate links..." and no tool has an affiliateUrl. The line is in src/pages/tools/index.astro, line 23.
- #5 open, for Mike to judge: the homepage links to one start page, but /maps also lists "Starting here", which calls itself the front door and shows four empty lists. The homepage also leads with digital transformation and operations, while the articles are mostly about building sites and tools.
- #6 met: noindex stayed on from 2026-10-31 until the launch commit af1bee0 on 2026-11-17. No written approval from that day was found, but Mike confirmed on 2026-12-31 that he wants pages in Google.
- #7 met: all 68 sitemap pages return 200 with no noindex, and every RSS and sitemap link uses mikes.blog.

Also found: the article "Building an Astro site as a small system" shows the AstroWind template homepage as its picture, with the alt text "Placeholder image for a site-building article". That is the word Shakti saw on /articles. The picture is also on the article page.

Next: remove the affiliate line and replace or remove that picture (Builder), and Mike decides on the second start page. Then one approved deploy.
<!-- SECTION:NOTES:END -->
