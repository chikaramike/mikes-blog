---
title: 'A terminal that reads well'
publishDate: 2026-12-09T00:00:00Z
summary: 'My Mac terminal setup in one place, plus the three small things that make it look broken when it is not.'
draft: false
tags:
  - terminal
  - mac
  - setup
---

My terminal is Ghostty, with the Starship prompt, the Catppuccin Mocha color theme and JetBrainsMono Nerd Font. Four tools sit on top of the plain commands I used to type, and two zsh plugins add history suggestions and syntax colors.

- `eza` replaces `ls`, with colors, icons and a git column.
- `bat` replaces `cat`, with syntax colors.
- `zoxide` adds `z`, so `z Dev` jumps to the folder I use most that matches.
- `fzf` adds fuzzy search. Ctrl-R searches history, Ctrl-T finds files and Alt-C changes folders.

Everything installs with Homebrew. Three things look like faults and are not.

**Icons show as empty boxes.** The terminal font has no icon glyphs. Install a Nerd Font and set it in the Ghostty config.

**`eza --icons` swallows the next word.** In version 0.23 and later, `--icons` needs a value. Bare `--icons` reads the folder you typed as its value and lists the wrong thing. Write `--icons=auto` in the alias.

**Colors vanish when I pipe the output.** `eza` and `bat` drop color when the output is not going to a terminal. That is by design, and it keeps color codes out of files.

One order rule for the shell config. The syntax highlighting plugin has to load last among the lines that load plugins, or it misses what the others add.

Whether a theme post earns space on a site like this is a fair question. I kept the part that saves time, which is the three faults. Next I will try the `fzf` preview with `bat`, so a file shows its contents before I open it.
