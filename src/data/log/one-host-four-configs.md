---
title: 'One host, four hosting configs'
publishDate: 2026-12-07T00:00:00Z
summary: 'This repo carries config files for four hosting setups and publishes to only one. How to tell which one is real, and what the publish step actually is.'
draft: false
tags:
  - cloudflare
  - hosting
  - setup
---

This site is live on Cloudflare Workers. The repo does not make that obvious. The root folder holds a `netlify.toml`, a `vercel.json`, an `nginx` folder with a `Dockerfile` beside it, and a `wrangler.jsonc`. Four hosting setups, one real host.

All of them except the Wrangler config came in the first commit, with the AstroWind template. I left them alone because they do no harm. The cost is that anyone reading the folder, me included, can guess the wrong host. Cloudways came up as a possible host today, and the folder alone could not rule it out.

## How to tell which one is real

The file list does not tell you. The deploy command does. [Wrangler](../tools/wrangler.md) is the Cloudflare tool, and `wrangler.jsonc` points it at the `dist` folder that Astro builds. That file names the Worker (`mikes-blog`). None of the other configs do.

The second check is the CI workflow. It runs `npm run check` and `npm run build` on every push to `main` and stops there. It has no deploy step and no Cloudflare token. A push to `main` does not publish the site.

## The publish step

Two commands, run by hand after the checks pass.

```bash
npm run build
npx wrangler deploy
```

The build comes first because Wrangler uploads whatever is in `dist` at that moment. A stale `dist` publishes stale pages. The full pipeline is in [How I built this site](../articles/how-i-built-this-site.md).

## What I would change

I recommend writing one line in the README that names the host and the deploy command. That is cheaper than deleting the other configs, and it fixes the actual problem, which is a reader guessing. Removing `netlify.toml`, `vercel.json` and `nginx` is a separate cleanup. I would do it only after confirming nothing else reads them, such as a local Docker build.

The README line is now in place, under Deployment. Removing the unused configs is still open.
