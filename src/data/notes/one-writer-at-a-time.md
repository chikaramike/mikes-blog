---
title: 'One writer at a time'
publishDate: 2026-12-09T00:00:00Z
kind: permanent
stage: seedling
tags:
  - ai
  - git
  - method
---

More than one agent can work against the same repository, and the failures are the same ones that two people editing one document would cause. Someone's unpushed work gets overwritten, or two copies of a file drift apart. These are the rules I use to prevent that. They apply to any mix of people and agents.

## The rules

1. **One writer per repo at a time.** The writer says so at the start and at the end. A tree with uncommitted or unpushed changes means someone is active, so wait.
2. **Fetch before you read, check status before you write.** Never assume the checkout is current. After a long session, fetch again.
3. **One agent owns the push.** The others commit locally and report the commit IDs. The owner pulls and pushes.
4. **Never rewrite pushed history.** Amending, rebasing and force-pushing commits that others have already pulled invalidates every clone. This has gone wrong for me once, and now it needs explicit sign-off.
5. **Append to shared files, do not edit them.** For a changelog, a decision log or a priorities file, add a new entry. Rewriting an old one can silently erase another writer's unpushed edit.
6. **When two writers need the same file, queue them.** One finishes and commits, then the other pulls. I do not merge by hand.
7. **Keep machine-specific state on the machine.** Each agent's memory, skills and schedules stay with it. The repository is the only shared surface, and it is shared through git.
8. **Give each task one owner,** written in the task file, so two agents do not pick up the same work.

## The handoff

The report at the end of a session matters as much as the work. I ask for three things. Which files were touched, which commit IDs, and what was not verified. The third one is the one that gets skipped, and it is the one the next writer needs.

Before starting, an agent that finds a dirty or behind checkout stops and asks. The other writer may be in the middle of something.

## What I would change

Rule 1 is stated per repo. A claim on a single file or folder might let more writers work in parallel. I have not tried it.

Next I will write the claim as a short line in the task file, so it travels with the task.
