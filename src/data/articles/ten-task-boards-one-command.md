---
title: 'Ten task boards, one command'
publishDate: 2027-01-01T00:00:00Z
excerpt: 'My tasks are Markdown files in ten boards. One word in the terminal now updates them all and opens them on one page, built on the open source Backlog.md.'
image: '~/assets/images/ten-task-boards/board.png'
imageAlt: 'Backlog.md board with sample data. Tasks from four made-up projects, ai-lab, adventures, fitness and money, sit together in To Do, In Progress and Done columns.'
ogImage: '~/assets/images/ten-task-boards/share.png'
tags:
  - git
  - tools
  - ai
  - method
sources:
  - https://github.com/MrLesk/Backlog.md
  - https://github.com/MrLesk/Backlog.md/blob/v2.1.1/ADVANCED-CONFIG.md
  - https://github.com/MrLesk/Backlog.md/blob/v2.1.1/CLI-INSTRUCTIONS.md
  - https://git-scm.com/docs/git-sparse-checkout
---

My tasks are Markdown files. They sit in 10 boards across several Git repositories, and AI agents work on them too. Each board made sense alone. I could not see them all in one place.

Now I type `boards` in the terminal on my MacBook. It updates every board and opens them together in the browser. I started using it on January 1, and it is very cool!

The hard part is someone else's work. [Backlog.md](https://github.com/MrLesk/Backlog.md) is a free, open source tool (MIT license) created by Alex Gavrilescu, who is [MrLesk on GitHub](https://github.com/MrLesk). It keeps each task as a Markdown file in Git and gives you a board in the browser or the terminal. One of my AI agents wrote a short script around it. I am using version 2.1.1.

## One workspace, many boards

Backlog.md can join several repositories into one workspace. You put a file named `backlog.config.yml` in a parent folder and list the projects. These names are made up.

```yaml
project_name: 'My boards'
projects:
  - ./ai-lab
  - ./adventures
  - ./fitness
  - ./money
```

Each project needs its own Backlog.md board already, and each needs a different project name.

## Separate copies for looking

At first, updates kept getting blocked. My notes app was editing files in the same folders, and Git will not pull over changes it could lose.

So the boards have their own copies, and no other app opens them. Git's sparse checkout keeps each copy small. It holds the `backlog` folder and the few files at the top of the repository.

```bash
mkdir -p ~/boards && cd ~/boards
git clone --filter=blob:none --sparse https://github.com/you/adventures.git
git -C adventures sparse-checkout set backlog
```

Repeat the last two lines for each project, and save the config file in `~/boards`.

## The script

Save this as a file named `boards` in a folder on your `PATH`, then run `chmod +x` on it.

```bash
#!/usr/bin/env bash
# boards: update every board copy, then open them all on one local page.
set -u

BOARDS_DIR="$HOME/boards"
PROJECTS="ai-lab adventures fitness money"

cd "$BOARDS_DIR" || exit 1

for name in $PROJECTS; do
  if [ -n "$(git -C "$name" status --porcelain)" ]; then
    echo "SKIPPED $name (it has local changes)"
  elif git -C "$name" pull --ff-only --quiet; then
    echo "updated $name"
  else
    echo "FAILED  $name (showing the last copy)"
  fi
done

# 127.0.0.1 keeps the board on this computer. It has no login.
exec backlog browser --host 127.0.0.1 --port 6420
```

`--ff-only` means Git only moves the copy forward. If the histories have split, it stops and the script tells you. Press Ctrl+C to close the board.

## Keep it on your own computer

The web board has no login. Anyone who can reach it can read and change your tasks, and the tool's own help warns that they can also read any file in the project folder.

The address `127.0.0.1` means this computer only. It is the default, and the script says it anyway so the choice is easy to see. Do not change it to share the board on your home or office network, and never put it on the public internet.

## What I look at

- **Board** shows every project in the same columns, To Do, In Progress and Done.
- **List** has a filter box. I label tasks by where I have to be, which is on my phone, at my desk, in person, or nowhere because an agent can do it. Typing `phone` leaves the tasks I can do on my phone.
- **Flow** puts tasks in order by what they depend on. It shows what is ready now, what is waiting, and which task it is waiting for.

![Backlog.md Flow view with sample data. In the adventures project, Book next surf trip waits for Compare beaches for beginners. In the money project, Buy the new snowboard waits for Add up the snowboard fund.](../../assets/images/ten-task-boards/flow.png)

_Both pictures show sample data, in Tokyo Night colors I added for the screenshots._

I use the page for looking only. You can drag a card to a new column, but that edits a file in the copy, and the script will skip that project the next time. My changes go through the agents, which work in the real repositories.

## Try it with two

Pick two repositories that already have a Backlog.md board and set up those first. Once both show on one page, adding another is one clone, one line in the config and one word in the script.

I have only just started, so I do not know yet which view I will use most.
