---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["style.css","app.js"]
---

## Scope
Whole app shell (index.html: วันนี้ / แผน / ท่าเวท). Mode: Operate. Second replacement world (2026-11-29): owner asked for a full redesign, "minimal, modern, with motion, iOS first". The darkroom world is retired and is an anti-reference. Function, data, copy and offline behaviour are unchanged.

## Audience and job
The owner, on iPhone (Safari, installed): before a run, right after a run, at the gym, and for checking progress. Kept from the darkroom version: huge minutes number, 7-day week row, swipe to change day. Race countdown moves to the plan tab. Theme follows the system (light/dark). Motion wanted on: tick, day change/swipe, tab switch, progress fill.

## Direction contract
THESIS: A minimal desk calendar, one sheet per day. Today is a page with one enormous hairline numeral, the week sits as a calendar row above it, swiping turns the page, and finishing the session closes a circle. It refuses card stacks, grey-on-grey widget grids and the orange progress ring.
OWN-WORLD: Pure white page (pure black at night), ink #111 text, one signal orange used only for marks (rings, dots, fills, the progress hairline), never for small text. The iOS system face only, display at weight 200, tabular figures. Hairline rules, no boxes around content, no shadows except the iOS tab bar material.
STORY: Open → read the giant minutes and one line of detail → run → tap the ring → it fills orange and a check draws in, the day's dot in the week row fills, and the week hairline grows. Swipe sideways: the page follows the finger and turns. Plan tab: large title, the race countdown, overall progress hairline, weeks grouped by phase with a phase rail and seven dots per week. Exercises tab: an inset list.
FIRST VIEWPORT: Header with date left, week number under it, chevrons right (44px). Calendar row of 7 days (day letter + 34px number circle; selected = filled ink, real today = orange number, training dot under each). Progress hairline. Kind line with an orange dot. Numeral of about 168px at weight 200 with the unit "นาที". Detail line and note. An 84px orange ring button low on the page with its caption. iOS translucent tab bar with three line icons.
FORM: Assigned grounded direction #3 "desk calendar" from roll seed:dbb278b9260ec6ba (operate, chosen by the owner). Signature move: the done ring fills with a spring and a check stroke draws in, while the week dot pops and the hairline extends. Supporting motion: the page follows the finger on swipe and turns, and tab content rises and fades.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints
No framework, no build step, no runtime external requests. System font, so Kanit is dropped. Thai UI. Safe areas. Respect prefers-reduced-motion. Bump the SW cache. Redraw the icons to match.
