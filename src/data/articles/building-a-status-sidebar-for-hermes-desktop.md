---
title: 'Building a status sidebar for Hermes Desktop'
publishDate: 2026-12-10T15:00:00Z
excerpt: 'How a feature request turned into a beta plugin in one day, with a builder agent, two independent reviewers and a release hold, and what it takes to reach the plugin catalog.'
image: '~/assets/images/session-status-sidebar/window.png'
imageAlt: 'Mock-up with sample data showing Hermes Desktop with the Chat status panel docked on the right'
ogImage: '~/assets/images/session-status-sidebar/og-panel.png'
tags:
  - hermes
  - ai
  - plugins
  - build-in-public
sources:
  - ../log/session-status-sidebar-beta
  - https://github.com/chikaramike/hermes-session-status-sidebar
  - https://github.com/NousResearch/hermes-agent/issues/167238
  - https://github.com/NousResearch/hermes-agent/issues/152528
  - https://github.com/NousResearch/hermes-agent/issues/167500
---

I run about seven AI agents in Hermes across six or so projects. Most of the time I open the app to triage. Which chats are waiting on me, which ones failed, which finished while I was away.

The redesigned Hermes Desktop sidebar files every chat under machine, then agent, then project. That suits talking to a few agents like teammates. It works less well for triage. Sorting by status happens inside each nest, so a working chat in one project can sit above a chat in another project that is waiting for my approval. An agent card shows three chats by default, so the one that needs me can hide behind Load more.

This is how that annoyance became a beta plugin in one day, and what I plan to do next.

![Mock-up with sample data showing Hermes Desktop with the Chat status panel on the right](../../assets/images/session-status-sidebar/window.png)

_All images in this post are mock-ups with made-up agents, projects and chats._

## Bots or sessions

Before I could ask for anything, I had to understand why the sidebar looks the way it does. For a while I could not see why anyone would want chats filed under agents at all.

Then it clicked. Many people use Hermes like a team. They have a few agents, each with a name, a job and a personality, and they talk to them the way they would message a colleague. For them the agent is the unit. You open the research agent's card to see what research is doing. The redesign's agent hub serves that well, and it is a good design for that way of working.

I work differently most days. I start many short chats in parallel, across projects, and the chat is the unit. I want to know which conversation needs me, and I do not much care which agent is holding it. That is a session-first view, and it is how several coding tools present parallel work.

For a while I thought the request had to pick a side. It does not. Both are views of the same chats, so the answer is a Group by choice. Agents for the teammate view, Sessions for a flat triage list, Projects for project work, and the same status order inside each. Keep the agent hub as the default, and let people like me switch. You do not need to choose one way of working for everyone.

## The research

I spent a good part of the research reading how other tools handle the same problem.

- **T3 Code** shows a flat, status-first thread list with a project label on each row. That is the session-first view in its cleanest form.
- **herdr** keeps an inbox ordered Needs you, Done, Working, Idle. Its order convinced me that waiting-on-you belongs above working.
- **Claude Code's agent view** groups sessions into Needs input, Working and Completed, with a toggle between grouping by status and by directory. That toggle is the Group by idea in miniature.
- **Existing Hermes plugins** such as helm, waiting-on-you-desktop and desktop-inbox add a separate page or pane. None of them can change the Chats sidebar, and opening a chat from some of them jumps back to the Chats view, which breaks the triage flow.
- **The Hermes issue tracker** already had related work. There were requests about lost grouping and sorting in the redesign, a proposed inbox of chats waiting on you, a missing error state, and open pull requests for a Projects section and a sidebar grouping setting. My request had to complement those instead of duplicating them, so it links each one.

I also read the desktop source to check what already existed. The app already ranks chats by status. It just runs that ranking inside each agent and project list instead of across all of them. That made the request smaller than it first looked.

## Start with the request

Before writing any code I filed a [feature request](https://github.com/NousResearch/hermes-agent/issues/167238) with the Hermes project. It proposes a Group by choice (Agents, Sessions or Projects) and a global status order. Needs input comes first, then Errored, Unread, Working, Draft and Idle, across every agent and project.

The request came first for a reason. A plugin is a workaround, and the real fix belongs in the app. Writing the request also forced me to describe the problem with mock-ups and acceptance criteria, which became the spec for the plugin.

Desktop plugins cannot change the built-in Chats sidebar. They can add a pane to the right sidebar, next to Overview. So the plugin became a second list. One panel, every chat, sorted by status, and clicking a row opens the chat in the middle of the window while the panel stays open.

## The team

I did not write the code myself. I worked with three roles, each an AI agent with its own model and its own limits.

- A **coordinator** agent that I talk to. It writes briefs, passes work between the others, keeps the release hold and does the final publishing while I am present.
- A **builder** agent on Claude Opus 5.5. It writes code, tests and docs, and commits to the repository. It cannot push to GitHub or publish anything on its own.
- An **independent reviewer**. The first rounds ran on GPT-6.1 Sol. For the later rounds I tried a Gemini 4 Neon reviewer on a new plan. The reviewer reads the code, runs the tests and returns PASS or BLOCK. It never edits anything.

The split matters more than the models. The builder never grades its own work, and the reviewer cannot fix what it finds. Each review covers one frozen commit with a recorded hash, so a pass means that exact code and nothing that came later.

## Building it

The builder started with the boring parts, which is where I wanted it to start. A test harness with a stub of the plugin SDK came before any panel. Then the model layer, which holds the status buckets, the rank order, the global sort and grouping by agent, session or project. Continuous integration ran a static review and the tests on every push from the first hour.

Then the real work began, and most of it was one question. Where does the live status of a chat come from?

Hermes keeps each chat's status inside the app, in stores that plugins cannot read. A plugin can draw the same status dot core draws, but it cannot ask what the dot says. So the plugin rebuilds status from what the gateways report. For the agent open in the window that is easy. For other agents it gets subtle fast.

The commit history shows the struggle. There is a fix to read live status from each agent's own gateway, then one to address gateways by route, then a rule to fail closed when ownership is unclear, then a change to match core's own ownership rules instead. One commit widened coverage to every agent the open gateway serves, and a later one reverted it because it broke a rule I cared about. That revert was the process working. The reviewer caught a real problem and the builder backed out cleanly.

The hardest call was agents on my own computer. Asking a local agent for its status can start its gateway if it is stopped, and a gateway runs that agent's bots and scheduled jobs. A status panel should never wake an agent just to read it. So reading local agents became an opt-in switch, off by default, with the warning written under the switch where you see it before turning it on. Agents behind ssh or a cloud connection are never asked, and their chats show Status unavailable.

![Mock-up with sample data of the status menu with the opt-in switch and its warning, and a row's right-click menu](../../assets/images/session-status-sidebar/menus.png)

## The release hold

By the afternoon the plugin worked on my machine. That is the most dangerous point in any project, because it feels finished.

I put a release hold on it. Nothing gets pushed, tagged or installed until the reviewer passes the current commit and I lift the hold myself. That turned out to matter several times.

One review came back BLOCK. The plugin had a Pin action in its right-click menu. Pins in Hermes are saved on the gateway, and the plugin's own rule is to stay read-only toward the gateway. A status panel that writes to the server, even something as small as a pin, breaks its own promise. I removed Pin for the beta. Open, Open in new tab and Color stayed, because color is stored on the device.

The same review found smaller things. Connections the plugin opened to remote agents were never released. The warning for the local switch was a tooltip nobody would read. An agent with an unknown connection type could still be polled. A test passed by accident without testing anything. Each one got a fix, a test and a fresh review of the new commit.

My own testing found the last issue. A new chat took noticeably longer to appear in the panel than in the core sidebar. The plugin waited 1.5 seconds after every event and then refreshed every agent at once, so the slowest agent set the pace. The fix listens for new chats starting, waits a quarter of a second instead, and refreshes only the agent that changed. I had also been offered a placeholder row that would show a new chat before it existed. I said no for the beta, because faster triggers solved the problem with less to go wrong.

![Mock-up with sample data of the Chat status panel listing one chat per status, from Needs input down to Status unavailable](../../assets/images/session-status-sidebar/chat-status.png)

## Shipping

The final review passed with four minor notes and no blockers. I installed the reviewed build on my Mac and checked five things by hand. No Pin in the menu, the warning visible as text, each dot matching its label, new chats appearing about as fast as in the core sidebar, and the pane behaving after being hidden and reopened.

Then I lifted the hold. The coordinator pushed the reviewed commit, created the v0.1.0-beta pre-release with the plugin file attached, downloaded the attachment again to confirm its hash matched what the reviewer had passed, updated the second copy that runs in the browser version of the app, and filed two issues for the known gaps.

One safety rule surprised me in a good way. Hermes refuses to push to a main branch or create a release from a turn that started in the background, with nobody present to approve it. Earlier in the day the coordinator tried to publish right after a review finished, and the guard stopped it. Publishing waited until I was at the keyboard. That is the right default for anything public.

The day ended at 54 commits, about 4,800 lines including tests, and 178 passing tests.

## The images in this post

I wanted screenshots without exposing my real agents, projects or chats. So the panel images are rendered mock-ups. Labels, status names and footer text come from the plugin's own code, colors were sampled from real screenshots, and every name is invented. A chat about scheduling a Hermes Tokyo meetup is the only line that hints at a real plan.

The repository's own rules say the same thing. Screenshots and fixtures use made-up agent, project and host names, because the repository is public.

## What I learned

**Write the request before the workaround.** The feature request gave the plugin a spec and gave the project a place to replace the plugin later.

**Separate building from judging.** A reviewer that cannot edit and a builder that cannot publish keep each other honest. Freezing a commit and its hash for each review means a pass cannot drift.

**A read-only rule is a design tool.** Pin looked harmless. The rule turned it into an easy decision instead of a debate.

**Slow is a bug.** A list that lags behind the built-in one feels broken even when it is correct.

**Keep a human on the publish button.** Agents can do every step of a release, and the last step should still wait for a person.

## Next steps toward the plugin catalog

Hermes has an official plugin catalog. Listed plugins install with `hermes plugins install <name>` and the catalog is curated by the Hermes maintainers. Getting in takes a pull request to the Hermes repository that a maintainer reviews and merges.

The catalog's admission rules shaped the plugin from the start. Each entry pins an exact commit, and updates arrive only as new reviewed pins. A listed plugin must not update itself. A desktop plugin may only use the plugin SDK, with no reaching into the app's internal stores or markup. The install scanner runs at admission, and a dangerous finding fails the entry. The current build already passes `hermes plugins validate`, and its security scan reports it as safe.

My plan from here.

1. **Gather beta feedback for one to two weeks.** The repository has a beta feedback form. I am looking for people who run several agents or several machines, because that is where the edge cases live.
2. **Fix what testers find**, each fix through the same build, review and smoke-test loop.
3. **Submit a catalog pull request** pinned to a reviewed commit, as the repository owner, with the capabilities declared to match the code.
4. **Keep pushing the SDK requests.** I added this plugin's use case to an existing request for a [read-only status API](https://github.com/NousResearch/hermes-agent/issues/152528), where four other plugin authors are asking for the same thing, and opened a new one for [archive and rename](https://github.com/NousResearch/hermes-agent/issues/167500). If the status read lands, the plugin can drop most of its reconstruction and show what core shows, including background jobs it cannot see today.

The best outcome is that core adopts the feature request and the plugin retires. Until then, it does the job I built it for. When I open Hermes, the chat that needs me is at the top.

## Try it or help build it

If you run Hermes Desktop 1.0 with more than a couple of agents, the [beta release](https://github.com/chikaramike/hermes-session-status-sidebar/releases/tag/v0.1.0-beta) has the plugin file and the install steps. It ships turned off, so enable it in Settings and look for the Chat status tab in the right sidebar.

The code lives in the [Session Status Sidebar repository](https://github.com/chikaramike/hermes-session-status-sidebar). Testers and contributors are both welcome. The most useful help right now is a bug report from a setup unlike mine, through the beta feedback form, or a pull request against one of the open issues. The repository's contributing notes cover the tests, the static check and the read-only rules every change has to follow.
