---
id: WSMB-0006
title: 'Six lessons note: phone, dark mode and wording check'
status: To Do
assignee: []
created_date: '2026-12-31T10:02:31Z'
labels:
  - blog
  - ctx-mobile
dependencies: []
references:
  - src/data/notes/six-lessons-on-working-with-ai-agents.mdx
  - src/components/common/XPost.astro
priority: low
ordinal: 6000
workflow_history:
  - at: '2026-12-31T10:02:31Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The note "Six lessons on working with AI agents" is live: https://mikes.blog/notes/six-lessons-on-working-with-ai-agents/ . It covers Lex Fridman Podcast 507 and embeds Mike's X thread. Finished state: Mike has read it on his phone, the wording is his, and the embed is known to work at phone size and in dark mode.

Done and verified:
- Published 2026-12-30 (Wed) in commit 6b7d1eb. Lesson five was corrected the same day in 6914963 to lead with automatic review, because Mike caught that the first version had the wrong takeaway.
- The embed is a new component, src/components/common/XPost.astro. It loads the X script only when the post is near the viewport. It rendered on the live site at desktop width in light mode, on a direct visit and after clicking through from the Notes list.
- X thread: https://x.com/mikes_io/status/2138231590157467922 . Mike's correction is posted: https://x.com/mikes_io/status/2138253285123592660

Not checked: phone width and dark mode. A 2026-12-31 (Thu) attempt to emulate both did not take effect (the page still loaded 1800 px wide in light mode), so it proves nothing either way.

Lines written in Mike's voice that he has not confirmed:
1. "I read that as a reason to hand routine approvals to an automatic reviewer and save my own attention for the few actions I could not undo."
2. "The open question for me is lesson three. How much of the budget should go to checking when the task is small?"

Optional edit: lesson five says the thread opens this lesson with limiting what agents can reach. The thread now carries Mike's correction, so the sentence could say so or be cut.

Open question for Mike: keep the live X embed, or replace it with a static quote and link? The embed runs X's own code, which may set cookies, and the site otherwise uses cookie-free analytics. The Notes list shows full notes, so the embed can load there too. Recommended: keep it, since he asked for the embed.

First step: Mike opens the note on his phone in light and dark mode and replies with any line to change.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Mike has read the note on his phone and confirmed or changed the two lines in his voice
- [ ] #2 The X embed fits the screen at phone width with no sideways scrolling
- [ ] #3 The X embed is readable in dark mode
- [ ] #4 Mike's choice to keep the live embed or use a static quote is recorded and applied
<!-- AC:END -->
