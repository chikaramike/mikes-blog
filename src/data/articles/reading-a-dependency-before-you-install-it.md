---
title: 'Reading a dependency before you install it'
publishDate: 2026-12-09T00:00:00Z
excerpt: 'A short, repeatable check I run before a command-line tool goes on my machine. What I verify, what I test, and why a server on a port is a different risk from a program that reads files.'
tags:
  - security
  - tools
  - method
sources:
  - https://docs.npmjs.com/generating-provenance-statements
  - https://osv.dev/
---

I had a task manager on my machine that keeps its tasks as Markdown files. It has a command-line interface, a terminal board and a browser interface. It runs code with my permissions, so I read it. The review changed which parts of the tool I use. The best time for it is before the install, and the steps are the same after.

This is the method, not a verdict on the project. The same steps work on any package.

## Start with what you were given

The first question is whether the files on my disk are the files the author published. I compared every installed file, including the native executable, against the archive in the package registry, byte for byte. I also compared the downloaded archives against their published SHA-512 integrity values. All of them matched.

That result is narrow. It tells me the package is consistent with what the registry holds. It does not tell me the compiled code is safe.

The registry metadata also carried a provenance record. That record names the build workflow and the commit a release came from, which is explained in the [npm documentation on provenance](https://docs.npmjs.com/generating-provenance-statements). I read it. I did not verify the signatures or rebuild the binary, so I treat it as a pointer to what to read next and not as proof.

## Look for what runs without you asking

Install scripts run before you have seen anything. The published wrapper had no install or postinstall hook. Its JavaScript launcher finds the platform executable and starts it. A postuninstall script removes the platform packages.

I also looked through the first-party code paths for outbound network calls and found no telemetry. That was a read of the code, not continuous network monitoring, and I wrote it down that way.

## Test the one thing that listens

A program that reads files runs when I run it. A server runs all the time and accepts requests. The browser interface starts a local server, and that was the part worth testing.

The server binds to the loopback address, so other machines on my network cannot reach it. That sounds like protection. It addresses who can connect from the network and says nothing about which web pages in my own browser can send it a request.

I started the installed program against a throwaway project in a temporary folder, with git operations turned off and no browser opened. Then I sent two requests.

- A POST that created a task, with a plain-text content type, an unrelated `Origin` header and a cross-site marker. The server answered 201 and created the task.
- A GET for the configuration, with an unrelated `Host` header. The server answered 200 and returned the project's configuration.

Neither request carried a login, and neither header was checked. That points to gaps in two defenses. One is protection against cross-site request forgery, where a web page makes your browser call a service you did not intend. The other is protection against DNS rebinding, where a hostile site points its own name at your local machine.

I used an HTTP client, not a malicious page. Whether a real site could reach the server depends on how the browser restricts local-network requests, and I did not demonstrate a full attack. The maintainer has said publicly that the browser mode is a local, single-user tool with no authentication layer. My conclusion is to keep it off public interfaces, tunnels and reverse proxies, and not to use it at all until request validation improves.

## Check what a data file can do

The second finding came from reading how task files are handled. A field in a task's frontmatter can hold a shell command. When the task changes status, the program runs that command through `sh -c` with my permissions. This is a documented feature.

The effect is that a backlog from someone else is more than text. Before I open one, I search its files for that field. Turning off git operations does not turn this off.

## Check the dependencies, and read the result carefully

I queried the [OSV database](https://osv.dev/) for the two installed package names at the reviewed version and got no advisories. I then checked 560 package and version pairs from the release's lockfile, which is the full list of what the project is built from. That returned two matches. One was a denial-of-service issue in a web library that arrives through a dependency, and the other was a memory problem in older nested copies of a validation library.

A lockfile match is a lead and not a finding. In both cases I could not show that the installed program reaches the affected code, so I recorded them as open questions.

## What I decided

I keep the tool for command-line use on files I wrote or reviewed. I do not run its browser mode. I wrote down the version I reviewed, since a review covers one release and says nothing about the next.

The limits are part of the result. This was a targeted check, not an audit. I did not rebuild the binary or run a long network capture.

Next time the package updates, I will look for three things before upgrading. Does the server validate `Origin` and `Host`? Did the shell-command behavior change? Did the dependency advisories move?
