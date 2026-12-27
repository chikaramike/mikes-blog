---
id: WSMB-0003
title: Clear the mikes-blog proofreading follow-ups
status: Done
assignee: []
created_date: '2026-12-16T13:17:04Z'
updated_date: '2026-12-27T06:01:00Z'
labels:
  - ../shakti-workspace/writing
  - ../shakti-workspace/blog
dependencies: []
references:
  - ../shakti-workspace/_AREAS/writing/blog-proofreading-2026-12-09.md
priority: medium
ordinal: 3000
field_updated_at:
  content: '2026-12-21T23:47:43.193Z'
workflow_history:
  - at: '2026-12-21T23:37:18Z'
    checked: {ac: [1]}
  - at: '2026-12-21T23:44:24Z'
    checked: {ac: [2]}
  - at: '2026-12-21T23:47:43Z'
    checked: {ac: [3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Old id: PERS-0057 in shakti-workspace (TASK-0057 before 2026-12-21; moved 2026-12-21 (Mon) at Mike's request, META-0008 re-homing; created 2026-12-16T13:17:04Z). History before the move: `git log --follow` on `backlog/tasks/pers-0057 - Clear-the-mikes-blog-proofreading-follow-ups.md` in shakti-workspace.

Open items from the blog session of 2026-12-07 to 2026-12-09. The proofreading checklist is _AREAS/writing/blog-proofreading-2026-12-09.md. mikes-blog has no backlog of its own, so the task lives here. Subtasks: (1) fix the stale closing line in src/data/log/one-host-four-configs.md, which still says the next step is the README line although that change is done, (2) test the Cloudflare credentials Mike added, without deploying, (3) Mike works through the checklist and approves a production deploy (npm run build, then npx wrangler deploy); a deploy is production and needs his explicit OK, and the site is already public and indexable.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The stale line in one-host-four-configs.md is fixed in a verified mikes-blog commit
- [x] #2 Whether the Cloudflare credentials work is recorded, from a non-deploying check
- [x] #3 A deploy happens only after Mike approves it, and the checklist note records the date
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Session audit 2026-12-21 (Mon): the stale line is still present (one-host-four-configs.md line 37). The deploy is still on hold at Mike's request of 2026-12-09, so everything committed since then waits on one approved deploy. Also left from the 2026-12-09 session: Mike asked for the next batch to be drafted, and only one-writer-at-a-time (57ebd3e) was. The terminal setup log and the remote-shell article are not started. Each needs its sources scrubbed for private detail before drafting.

2026-12-22 (Tue), D15 approved by Mike via Shakti. (1) Fixed the stale closing line of src/data/log/one-host-four-configs.md (line 37): 'Next step is the README line.' now reads 'The README line is now in place, under Deployment. Removing the unused configs is still open.' Not deployed. (2) Cloudflare key test, read-only: no Cloudflare credential is reachable from the personal-ops profile. There is no CLOUDFLARE_* or CF_* variable in the environment or in any profile .env, and 'npx wrangler whoami' reports 'You are not authenticated'. So the token-verify and project-list checks could not run, and no other profile's secrets were searched. Note that the site is a Cloudflare Workers static-assets project (wrangler.jsonc), not Pages, so the check to run once a token exists is 'wrangler whoami' plus a read-only Workers list, never 'wrangler deploy'. Mike needs to say where the keys he added live (for example a GitHub Actions secret, or another profile or machine). (3) The deploy waits for Mike's own run after he checks the site.

2026-12-22 (Tue), Shakti: mikes.blog deploys through the wrangler OAuth login in Shakti's default profile (mike@chikara.co). Shakti logged in and verified it on 2026-12-22; the last deploy was 2026-12-18. Personal Ops needs no Cloudflare key of its own. When Mike approves a deploy, Shakti runs it. AC #2 closed on Shakti's verification; no deploy was run.

2026-12-22 (Tue), deployed by Shakti with Mike's approval. Wrangler version ed8c6381, from repo HEAD 635dc83, which is on origin. Live check by Shakti: https://mikes.blog/log/one-host-four-configs/ returns 200, shows the new closing line, and the old line is gone. AC #3 ticked on this record. The proofreading checklist note in shakti-workspace (_AREAS/writing/blog-proofreading-2026-12-09.md) does not carry the deploy date yet.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-27 (Sun), approved by Mike. All 3 criteria met, and the proofreading note now carries the 2026-12-22 deploy date. The two unwritten articles moved to their own task.
<!-- SECTION:FINAL_SUMMARY:END -->
