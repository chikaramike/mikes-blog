# Changelog

All notable changes to `mikes.blog` are recorded here.

## [Unreleased]

- Published the article "Ten task boards, one command", with sample-data screenshots in a dark Tokyo Night palette.
- Share cards now include `twitter:image`, and an article without an `ogImage` uses its main `image`. Articles with no image, notes and logs keep the site image.
- Published the note "Tap tasks".
- Published the article "Don't get stuck inside the chat bubble".
- Added a map illustration to "Building an Astro site as a small system", also used as its social preview image.
- Changed the sitemap, canonical tags and internal links to addresses that end with a slash, which Cloudflare serves without a redirect.
- Removed the second start page, "Starting here", from Maps. Its address redirects to `/articles/start-here/`.
- Removed the affiliate line from `/tools/`. Tool buttons are marked `sponsored` only when there is an affiliate link.
- Removed the template screenshot from "Building an Astro site as a small system".
- Fixed six links in three log entries that led to missing pages.
- Updated `llms.txt`, which still said that the site was in review and hidden from search engines.
- Added `DECISIONS.md`.
- Added seven draft Mikes I/O Season 1 companion articles and a linked series map.
- Begin rebuilding the site around original digital-garden content.
- Added a connected log, note, article, and map about building this Astro site.
- Archived the inherited page routes and replaced them with a personal homepage and simple garden routes.
- Added first-person seed content for the log, notes, articles, and maps collections.
- Replaced AstroWind live branding and navigation with the initial `mikes.blog` identity.
- Added simple placeholder pages for privacy, terms, and 404 handling.
- Configured VS Code to use the workspace Prettier for Astro and Markdown, including the local Astro plugin.

## 2026-09-21

- Archived the inherited AstroWind demo posts under `src/data/archive/post/`.
- Archived the initial draft examples for logs, notes, articles, and maps.
- Kept the live content folders in place for new writing, with empty `.gitkeep` markers.
- Added the initial garden collection schemas for `log`, `notes`, `articles`, and `maps`.
- Added the project README with setup, content-model, deployment, and attribution notes.
- Preserved the AstroWind foundation as the technical starting point.
