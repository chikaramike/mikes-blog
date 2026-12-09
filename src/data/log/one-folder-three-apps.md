---
title: 'One folder, three apps'
publishDate: 2026-12-09T00:00:00Z
summary: 'My notes vault, my editor folder and my git repository are the same directory, so there is no sync tool to run or break.'
draft: false
tags:
  - obsidian
  - git
  - setup
---

My notes live in one folder. [Obsidian](../tools/obsidian.md) opens it as a vault. [VS Code](../tools/visual-studio-code.md) opens it as a project. [Git](../tools/git.md) tracks it as a repository. Three apps, one directory, and nothing in between.

That is the whole sync setup. I save a file in one app and the other sees it from disk, because it is the same file. There is no copy to reconcile and no service to wait on. I chose git over a paid sync service for the history. Every change has a commit message, and I can move the folder to any machine with a clone.

Each app does the work it is better at. Obsidian is for browsing, the graph and daily notes. VS Code is for searching across every file and editing several at once.

Two limits.

- A save is not a backup. The files sit on one machine until I commit and push, so a dead laptop loses anything I have not pushed.
- Do not keep the same file open in both apps at once. One of them will warn that the file changed on disk, and I have to choose which version to keep.

Per-machine state stays out of the repository. That means pane layout, scroll position and plugin files. Settings that I want on every machine, such as theme and hotkeys, are committed.

Next step is a short push at the end of each day, so the gap between saving and backing up stays small.
