---
title: 'Commit messages that say why'
publishDate: 2026-12-09T00:00:00Z
kind: permanent
stage: seedling
---

A history full of "update notes" and "changes" cannot be scanned. Six months later I want to find when a page changed and why, and every line looks the same.

The fix is a short, fixed shape for the first line.

```text
type(scope): short description
```

The type says what kind of change it was. The scope says which part of the project it touched. The description says what happened, in plain words.

## Choose the type by purpose

The file extension is the wrong guide. A Markdown file can be documentation, a personal note or a fix, and those are three different changes.

- `feat` is a new capability. Adding search is a feature. Writing a note is not.
- `fix` corrects something that was wrong.
- `docs` changes documentation.
- `refactor` restructures without changing behavior.
- `chore` covers administrative work.
- `note`, `update` and `archive` are my additions for writing. A new note, a revision, and a move to the archive.

The last three are custom. Standard tooling does not know them, so check a project's rules or release tooling before using them there.

## Choose the scope by area

A scope like `notes` on a notes repo says nothing, because every change is a note. Name the area that changed, such as `tech`, `git` or `blog`.

## Before and after

```text
changes
update notes
```

```text
note(tech): add notes on git worktrees
docs(git): clarify the commit template workflow
fix(blog): correct the deploy command in the readme
```

The second set reads like a table of contents. I can scan it and find the change I want.

## Keep the line small

Imperative, lowercase and no final period. If the reason is not obvious, put it in the body below a blank line. The first line says what, and the body says why.

## One limit

Follow the project you are in. If a repo already has a format, use it, even if I like mine better. A consistent history in one style beats two styles competing.

Next I will try this on every commit for a month and see which types I never use.
