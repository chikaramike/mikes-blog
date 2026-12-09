---
title: 'Your files are on a server, your app is just a window'
publishDate: 2026-12-09T00:00:00Z
kind: permanent
stage: seedling
tags:
  - terminal
  - ssh
  - architecture
---

I wanted to fetch a git repository from a desktop app for an AI agent, without calling the agent. The app has a terminal pane, so I opened it. The shell was on my laptop. The files I wanted were on a server.

The app works as designed, and the same shape shows up in many tools.

## What the pane is

A terminal pane in a desktop app is a plain shell. The app starts a process on a pseudo-terminal and draws its text. No model is involved, no tokens are spent and nothing goes to the chat unless I send it.

## Where it runs

The pane starts a shell on the machine that runs the app. It reaches another machine only when the connection type is SSH, which makes the app run `ssh` to that host. The connection types that talk to a server through a URL, or through a private network address, do not change where the pane runs. I read the app's source to confirm this, and I found no setting that changes it.

So the app can be connected to a server, chatting with an agent that works on that server's files, while the terminal pane sits on my laptop and cannot see them.

## Three questions that sort this out

For any tool with a window, a server and files, ask these.

1. Where does the app run?
2. Where do the files live?
3. What connects them, and does that connection carry a shell?

A chat or API connection carries messages. An SSH connection carries a shell. Both are called "connected", and only one gets you to the files.

## What I did

Three options.

- Open a normal terminal and run `ssh <server> 'git -C ~/project fetch'`. It works today with no setup.
- Register the server as an SSH connection in the app, so the pane opens a shell there. That changes more than the pane, because chat sessions then run over SSH as well. I would test that before relying on it.
- Write a small script on the server that fetches every repository, and run it with one `ssh` command. I have not built it.

A read-only fetch of a public repository needs no credentials. A push from the server still needs a token or a logged-in `gh`.

Next I will try the plain SSH command for a week before changing how the app connects.
