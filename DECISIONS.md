# Decisions

Decisions about `mikes.blog`, newest first. Each entry gives the date, the decision and the reason. What changed on the site is in [CHANGELOG.md](CHANGELOG.md). The task files in `backlog/tasks/` hold the evidence.

## 2027-01-01 (Fri) - Every new article has its own image

**Decision:** Each new article gets its own image, its share card shows that image, and an X post is prepared with it for Mike to publish. Notes and logs may use the site image. (WSMB-0007)

**Reason:** A link shared on X should show what the article is about. The site image is the homepage and looks the same for every link.

## 2026-12-31 (Thu) - Articles should have a picture

**Decision:** Articles get a picture of their own. The template's homepage screenshot is removed from "Building an Astro site as a small system" now, and the article goes without a picture until a new one is ready. To add one, put the file in `src/assets/images/` and set `image` and `imageAlt` in the article. (WSMB-0001)

**Reason:** The old picture was a placeholder and showed a different site.

## 2026-12-31 (Thu) - One start page

**Decision:** `/articles/start-here/` is the only start page. "Starting here" under Maps is removed, and its address redirects to the page that stays. (WSMB-0001)

**Reason:** Two start pages sent new readers to different places, and the one under Maps showed four empty lists.

## 2026-12-31 (Thu) - No affiliate wording without an affiliate link

**Decision:** The affiliate line on `/tools/` is removed. A tool page shows the affiliate note, and marks its button as `sponsored`, only when that tool has an `affiliateUrl`. (WSMB-0001)

**Reason:** There are no affiliate links, so the wording and the tags were wrong.

## 2026-12-31 (Thu) - Page addresses end with a slash

**Decision:** The sitemap, canonical tags and internal links all use `/page/`. (WSMB-0002)

**Reason:** Cloudflare serves pages at `/page/` and redirects `/page` to it. The site was giving Google addresses that redirect. Whether this slowed indexing is not proven.

## 2026-12-31 (Thu) - Profile links and the resume page

**Decision:** Mike's LinkedIn, X and GitHub profiles may link to `https://mikes.blog`. `/resume/` stays in the sitemap, so that people can find it in Google. (WSMB-0002)

**Reason:** The site is new and has few links pointing to it, which makes it hard for Google to discover.

## 2026-12-31 (Thu) - The site is meant to be in Google

**Decision:** Pages stay open to search engines. The site launched on 2026-11-17 and indexing was allowed that day. Mike confirmed on 2026-12-31 that he wants it that way. (WSMB-0001)

**Reason:** The site is public writing, and readers should be able to find it.

## 2026-11-26 (Thu) - Separate from the business websites

**Decision:** Mike's business websites do not link to this blog. Adding such a link needs a new decision from Mike. (WSMB-0002)

**Reason:** He keeps the personal blog separate from the business.

## Still open

- Should the homepage introduction match the current articles, which are mostly about building sites and tools? (WSMB-0001)
- Should new pages also be announced to Bing and other search engines through IndexNow? (WSMB-0002)
