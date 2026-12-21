---
id: WSMB-0003
title: Clear the mikes-blog proofreading follow-ups
status: To Do
assignee: []
created_date: '2026-12-16T13:17:04Z'
labels:
  - ../shakti-workspace/writing
  - ../shakti-workspace/blog
dependencies: []
references:
  - ../shakti-workspace/_AREAS/writing/blog-proofreading-2026-12-09.md
priority: medium
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Old id: PERS-0057 in shakti-workspace (TASK-0057 before 2026-12-21; moved 2026-12-21 (Mon) at Mike's request, META-0008 re-homing; created 2026-12-16T13:17:04Z). History before the move: `git log --follow` on `backlog/tasks/pers-0057 - Clear-the-mikes-blog-proofreading-follow-ups.md` in shakti-workspace.

Open items from the blog session of 2026-12-07 to 2026-12-09. The proofreading checklist is _AREAS/writing/blog-proofreading-2026-12-09.md. mikes-blog has no backlog of its own, so the task lives here. Subtasks: (1) fix the stale closing line in src/data/log/one-host-four-configs.md, which still says the next step is the README line although that change is done, (2) test the Cloudflare credentials Mike added, without deploying, (3) Mike works through the checklist and approves a production deploy (npm run build, then npx wrangler deploy); a deploy is production and needs his explicit OK, and the site is already public and indexable.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The stale line in one-host-four-configs.md is fixed in a verified mikes-blog commit
- [ ] #2 Whether the Cloudflare credentials work is recorded, from a non-deploying check
- [ ] #3 A deploy happens only after Mike approves it, and the checklist note records the date
<!-- AC:END -->
