---
title: 'Dates that sort themselves'
publishDate: 2026-12-09T00:00:00Z
kind: permanent
stage: seedling
---

Name three files `Nov 13 notes`, `Dec 2 notes` and `Oct 30 notes`, and a file list puts December first. It sorts by letter, and D comes before N and O. The fix is to write the date as `2026-11-13`.

That format is ISO 8601. The order is year, month, day, from the largest unit to the smallest. Sorting the text alphabetically also sorts it by time, so any file list, spreadsheet column or terminal does the right thing with no extra tooling.

A full timestamp keeps the same order and adds the time.

```text
2026-12-09 14:47:30
```

Dashes separate the date parts, colons separate the time parts, and a space or a `T` sits between the two. The time uses the 24-hour clock, so `14:47` and not `2:47 PM`. The fractional second, if you need one, follows a period after the seconds. Seconds run from 00 to 59, so a value like 91 is not valid.

Three habits keep it working.

- Pad single digits with a zero. `2026-03-04` sorts correctly and `2026-3-4` does not, because `3-4` lands after `3-10` when read as text.
- Use one format everywhere. A single `12/09/2026` in the middle of a folder breaks the order and the reading.
- Say the time zone when it matters. My own times are in JST, and I add `Z` or an offset like `+09:00` when a time has to be exact across places.

The format also settles a real argument. `04/05` is April 5 in the US and May 4 in Japan. `2026-04-05` has one reading, and I use it in the frontmatter of every post on this site.

Next I will rename the old files in my notes folders that still start with a month name and see whether the lists read better.
