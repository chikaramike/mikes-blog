---
title: 'Workspaces, branches, worktrees, repos'
publishDate: 2026-12-09T00:00:00Z
kind: permanent
stage: seedling
tags:
  - git
  - tools
---

Four words get used as if they mean one thing, and they point at different layers. Workspaces organize your attention. Directories, repos, branches and worktrees organize your code.

## The pieces

- **Directory.** A folder on disk. Everything else is a property of one, or a pointer to one.
- **Repo.** A directory that also holds the full history of a project, in a `.git` folder. It exists once on disk.
- **Branch.** A label on one line of commits. It does not own a directory.
- **Worktree.** A second directory that checks out a different branch of the same repo.
- **Workspace.** A view concept. A VS Code workspace is a saved set of folders and settings for one window. Terminal tools have workspaces too, as groups of tabs and panes. A workspace knows nothing about your history.

Confusion starts when a terminal pane's folder, an editor folder and a git branch get treated as one thing. They are three separate pointers.

## Branch or worktree

They answer different questions. A branch answers which line of history I am building on. A worktree answers which directory holds that checkout, so it can be open right now.

Git allows one branch checked out per directory. That one rule is why worktrees exist.

For one task at a time, a plain branch is enough. Switch, work, commit, switch back. A worktree earns its place when work overlaps. I am partway through an experiment and a bug needs a fix on `main` now. Stashing and switching feels fragile, so I add a second directory.

```bash
git worktree add ../app-fix main
cd ../app-fix
```

`app/` stays untouched on my branch and `app-fix/` sits on `main`. Same repo, same history, two directories.

## What is on disk

The working files are duplicated and fully editable. The history is stored once, in the original repo. The worktree's `.git` is a one-line file that points back to it.

## Cleanup

```bash
git worktree remove ../app-fix
git worktree prune
```

Use `remove` so git unregisters the directory safely. If I delete the folder by hand, the metadata stays behind in the main repo, and `prune` cleans it up. A branch created with `-b` needs its own `git branch -d`.

A worktree is throwaway. Commit the work and merge it or keep the branch before removing it. Git refuses to remove a worktree with uncommitted changes unless I force it, and a forced removal loses them.

Next I will use a worktree the next time a fix interrupts something half finished.
