---
title: "Don't get stuck inside the chat bubble"
publishDate: 2026-12-31T00:00:00Z
excerpt: 'A chat app is a good place to ask. An agent with its own files is a better place to keep working.'
tags:
  - ai
  - hermes
  - tools
  - method
sources:
  - https://hermes-agent.nousresearch.com/docs/
  - ../notes/your-app-is-just-a-window
  - ../log/agent-memory-without-a-provider
  - ../notes/one-writer-at-a-time
---

A chat app is an easy place to start. You type a question, you get a good answer, and the answer stays in that window. Next week you need it again, so you scroll through old chats, or you ask again and explain your situation from the beginning.

I run a CrossFit gym in Tokyo, and I use AI agents every day. One of those agents has a place of its own. It is [Hermes Agent](../tools/hermes-agent.md), an open source agent that runs on a small server. It can read and write files there, run commands, and work while I am away. Here are the five differences, and then where chat apps still win.

## Files that last

In a chat app, the main record of your work is the conversation. A good plan sits between a wrong first try and a question about something else.

My agent writes to files. Notes, task lists and decisions are plain Markdown in a git repository. I can open them in an editor without any AI involved. Git shows what changed and when. If an agent rewrites something badly, I can get the old version back, as long as it was committed.

Files do not fix everything. This week I had to repeat myself to my own agents. My notes, my task list and my priorities page had drifted apart, so I was asked about work that was already finished. The records were there to compare, so the fix was a rule: check the current file before asking me.

The files live with the agent, and the app I type into is only a way to reach them. I wrote about that in [Your files are on a server, your app is just a window](../notes/your-app-is-just-a-window.md).

## Memory across sessions

The big chat apps now remember things about you, and they let you view and edit what they saved. That helps. The difference for me is where the memory lives. Mine is in files on my own server, next to the notes it refers to.

Hermes keeps two small files, one with the agent's notes and one with facts about me. It can also search past sessions, and it can save the steps for a job as a skill, which is a written procedure it loads the next time. Anything longer belongs in the notes.

Not every agent needs memory. The agents that look after an ongoing area keep it on. Some that do one task and stop get a written brief instead. I explained that choice in [Agent memory without an external provider](../log/agent-memory-without-a-provider.md).

## Work that runs on a schedule

Most chats still wait for you to speak first. Claude, ChatGPT, Grok and Gemini can all run scheduled prompts now, and some paid plans can start a task when an email arrives. That covers a lot, within the limits and connections each company offers.

My agent runs scheduled jobs on the server, with my files in reach. One writes a plan into the day's note at 07:45. A short version reaches my phone on Telegram at 08:15. An evening check-in comes at 18:30. Overnight, a script syncs my committed notes with the copy on GitHub.

That sync script uses no AI model. It follows fixed rules, and it stops and records the problem if the two copies disagree. A job with fixed steps should be a script. Save the model for work that needs judgment.

The morning plan is the job I would miss most. It starts my day with the few tasks that matter. After that, it would be the admin checks for the gym, such as following up with people who asked about joining, checking timesheets and checking payments.

## Real tools

A chat app can search the web, read an upload, run some code and connect to other services. The companies behind the big four also have desktop apps that can work with folders on your computer if you allow it. The line between a chat app and an agent is getting harder to see.

An agent on its own machine can use a terminal. It can run git, call a script I wrote last month, check disk space, use a browser and edit many files in one pass. When a tool is missing, it can often write a small one and keep it.

This is also where the risk is. A tool that can change files can break them. Two writers on one folder can overwrite each other. My daily plan once lived in a file that was replaced each day, and two writers caused a sync conflict. Now each day has its own dated note, and I keep rules for [one writer at a time](../notes/one-writer-at-a-time.md).

## Less lock-in

Lock-in is what it costs you to leave. With a chat app, you may be able to export your history. A large export of old conversations is still hard to put to work somewhere else.

My notes are text files in git. Any editor can open them, and another agent can read them. Hermes lets me choose the model, and my agents run on models from more than one company. When a better one appears, I can change the model and keep the files.

This has limits. I still pay model providers and depend on them. My memory files, skills and schedules are set up for Hermes. If I moved, the notes would come with me and I would have to rebuild some of the rest.

## Where chat apps are still better

A chat app needs no server, and you can ask your first question with almost no setup. It works well on a phone. The company that makes the model often ships new features in its own app first. Voice and sharing tend to be smoother there.

It can also be safer. A chat app in the browser, with nothing connected, cannot delete the files on your computer. That changes once you connect your cloud drive or give a desktop app access to a folder. With your own agent, you decide what it can touch, you keep secrets out of the repository, and you check that scheduled jobs still run. That is work and it takes time.

For a quick question, a translation or talking through an idea, a chat app is enough. I would not set up a server for that.

I still use Claude, ChatGPT, Grok and now Gemini. I want to know what each one is doing and how it responds. When one of them handles something well, I can bring that practice into Hermes.

## One thing to try

Pick one task you have explained to a chatbot more than twice. Write the explanation in a text file: what you want, the facts it needs, and what a good result looks like. Keep the file in a folder you control, and paste or attach it the next time.

You can do that today with any chat app. If you find yourself keeping many of these files, updating them often and wanting the work to run without you, try an agent that can read the folder itself.
