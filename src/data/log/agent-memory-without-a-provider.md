---
title: 'Agent memory without an external provider'
publishDate: 2026-12-18T12:00:00Z
summary: 'Which of my agents keep built-in memory and which do not, and why I held off on adding one of the six external memory providers in Hermes Agent.'
draft: false
tags:
  - hermes
  - ai
  - memory
---

I was updating an agent's profile photo in Hermes Agent when I saw that my open source agent had Memory switched off and only USER.md on. I wanted to know why, so I checked every agent.

Hermes gives each agent two built-in memory files. MEMORY.md holds the agent's own notes. USER.md holds facts about me. Both are injected into every prompt, so they have to stay small. The defaults cap them at 2,200 and 1,375 characters.

## Who keeps memory

My coordinator agent and the agents that each own an ongoing area keep memory on. They carry work from one session to the next, so they need it. My builder and reviewer agents, and other task workers, keep it off. Each of them gets context from the brief I hand over, the knowledge base and skills.

My open source agent is a worker, and it also runs on a model plan where the provider may log prompts. So it should hold only facts that are already public. I gave it a small role-only USER.md with my working preferences and left MEMORY.md off.

## The external providers

Hermes also supports external memory providers. Only one can be active at a time. It syncs every turn, then injects recalled context into each prompt. Here are the six I compared.

| Provider    | What it does                                    | Where data lives                    |
| ----------- | ----------------------------------------------- | ----------------------------------- |
| Honcho      | Builds a model of the user shared across agents | Its cloud, or self-hosted           |
| Hindsight   | Knowledge graph of entities and relationships   | Its cloud, local database or server |
| Supermemory | Semantic recall plus a user profile             | Its cloud, or self-hosted           |
| Mem0        | Automatic memory extraction with little setup   | Its cloud, own server or in-process |
| OpenViking  | Self-hosted store browsed like folders          | Own server                          |
| Holographic | Local fact store with advanced retrieval        | Local SQLite file                   |

The [Hermes docs](https://hermesagent.com/docs/user-guide/features/memory-providers) cover setup for each.

## Why I am holding off

My knowledge base is markdown in git. Skills and session search sit beside it. Together they already cover recall, and I review every write as a commit. A provider writes on its own from every turn. I would have to audit what it stored. It also adds tokens to each prompt, and the cloud versions would keep private conversations off-site.

I could be wrong about how much I lose by skipping it. Recall that nobody wrote down on purpose is a real gap, and I have not measured it.

## If I revisit

I would start with Holographic. It is a local SQLite file, it is free, and I could try it on one agent that owns an area, never on a worker or reviewer. I would look at Honcho only if a shared, evolving picture of me across agents becomes worth the work, and only self-hosted.

For now the next step is nothing. I will see how often an agent asks me something it should already know.
