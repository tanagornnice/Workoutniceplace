---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["style.css","app.js"]
---

## Scope
Whole app shell (index.html: วันนี้ / แผน / ท่าเวท). Mode: Operate. Replacement visual world (owner asked for a full redesign); function, data, copy and offline behaviour unchanged.

## Audience and job
The owner, on iPhone: before a run (what is today), right after (tick with a sweaty thumb), at the gym (exercise cues), now and then (progress). Complaints: today's task not obvious, too plain, plan hard to read. Kept from earlier rounds: huge minutes number, 7-day strip, race countdown, full saturated ground.

## Direction contract
THESIS: The app is a darkroom under safelight: today is the print on the easel, the week is a 7-band exposure test strip, and finishing a session develops its band. Refuses the category default of white cards, grey ground and an orange progress ring.
OWN-WORLD: Whole ground is safelight red (deeper at night via dark scheme), white display numerals, bone tracing-paper sheets set a degree or two askew carrying text, near-black developer-tray ink for the primary action and tab bar, amber for live text on ink, magenta reserved for race days. One family (Kanit) for everything; tabular figures. Hatching marks non-training days.
STORY: Open → read the giant minutes and the one-line detail → do it → tap the ink bar → the band for today develops dark on the strip. Plan tab shows 24 weeks as strips, current week lifted, others dimmed, phase changes marked by a rule. Exercises tab is a stack of sheets.
FIRST VIEWPORT: Top: date with ◀ ▶ (44px) and "W01/24 · 5K · พื้นฐาน". Then display numeral (≈150px) + unit/kind line. Then a tilted bone sheet with the session text and note. Then the 7-band test strip full width with day/kind labels, today outlined. Then the full-width ink action bar. Then race countdown row. Bottom: ink tab bar.
FORM: Challenger "darkroom exposure record" (operate-b-exposure-record-zone-sheets), chosen by the owner in round 3 (bolder register), lead of that hand. seed:b9eb22d1cf4bdcb2. Signature move: tick develops the day's band on the test strip (pale → dense, ~700ms exponential ease-out), the sheet stamped ล้างแล้ว.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints
No framework/build step, no runtime external requests (font self-hosted in ./fonts, precached). Thai UI. Safe areas. Bump SW cache.
