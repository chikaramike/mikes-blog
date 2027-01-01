---
id: WSMB-0007
title: 'Article: Ten task boards, one command'
status: Done
assignee: []
created_date: '2027-01-01T02:54:44Z'
updated_date: '2027-01-01T03:06:57Z'
field_updated_at:
  status: '2027-01-01T03:06:57.426Z'
  content: '2027-01-01T03:06:57.427Z'
labels:
  - content
  - ctx-agent
dependencies: []
ordinal: 7000
workflow_history:
  - at: '2027-01-01T02:54:44Z'
    status: In Progress
  - at: '2027-01-01T03:06:57Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3, 4, 5]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Publish the article about Backlog.md workspaces and the boards command, with its own image and share card. Mike approved the text, the title and the deploy on 2027-01-01 (Fri).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The article is live with its own image and alt text
- [x] #2 og:image and twitter:image on the live article are the same absolute URL, show the article's image and return 200
- [x] #3 A live note still shows the site image
- [x] #4 The sample script passes a test on a Mac before the deploy
- [x] #5 An X post is ready for Mike to publish
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2027-01-01 (Fri): live at https://mikes.blog/articles/ten-task-boards-one-command/ (PR 4, merge commit 93ab3d9). Shakti deployed it and reported that the sample script passed on Mike's Mac (bash 3.2) and that both article images load.
Checked again on the live site: the article's og:image and twitter:image are the same URL, show its own card and return 200. The tap tasks note still uses the site image.
An X post and one alternative are ready. Mike posts it himself; not confirmed as posted.
Still undecided, outside this task: images for the four older published articles that have none.
<!-- SECTION:NOTES:END -->
