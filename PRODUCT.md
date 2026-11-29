# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
One person: the owner, training for their first 5K and then 10K. Uses it on an iPhone (Safari, installed to the Home Screen). Opens it:
- in the morning before heading out, to see today's session;
- during or right after a run, tired and sweaty, to tick it done;
- at the gym between weight sets, to read exercise cues;
- now and then to see overall progress through the 24 weeks.

## Product Purpose
Show what to train today from a fixed 24-week 5K → 10K plan and let the owner tick it done. Success: the owner opens it, understands today's session in a glance, ticks it, and feels momentum across the plan.

## Positioning
A personal plan snapshot, not a generic running app: one plan, one person, the owner's own schedule (run / weights / badminton days) and Thai coaching notes, fully offline.

## Operating Context
- Plan starts Mon 2027-01-04; races Sun 2027-03-28 (5K) and Sun 2027-06-20 (10K).
- Weekly rhythm: Mon/Thu/Sun run (Sun = long run or race), Wed/Fri weights, Tue/Sat badminton. Weeks 12 and 24: Wed light weights, Fri rest.
- Phases: พื้นฐาน, เพิ่มระยะ, Deload, Taper, race weeks.
- Run sessions are written as interval text, e.g. "วิ่ง 1 / เดิน 2 ×8 (24 นาที)"; later ones as continuous minutes.

## Capabilities and Constraints
- Three tabs: วันนี้ (day view with ◀ ▶, tick), แผน (24 weeks with progress), ท่าเวท (7 exercises with Thai cues + video links), plus export/import backup and install steps.
- Static HTML/CSS/JS, no framework, no build step, no external requests except tapped video links. Hosted on GitHub Pages under `/Workoutniceplace/`; all URLs relative.
- Must work offline after first load (service worker; bump cache with `npm run bump`).
- Ticks in localStorage `runplan.v1`; tick id `YYYY-MM-DD:type`.
- Non-goals: timer, Sheet sync, login, notifications.

## Brand Commitments
- Name: "ก้าว" (Kao, "step"; full title "ก้าว · ซ้อมวิ่ง 5K → 10K"), chosen 2026-11-29. Thai UI, casual tone.
- Logo: single-stroke geometric ก in ink with the signal-orange dot in the tone-mark position (icons/logo.svg, icons/*.png from scripts/make-icons.py).
- Plan content is a snapshot of the owner's Sheet (rev 4); wording of sessions and notes is the owner's and stays as written.

## Evidence on Hand
Plan data in `plan.js` (24 weeks, 7 exercises). No photos or illustrations exist; do not fabricate stats, testimonials or achievements beyond what ticks show.

## Product Principles
1. Today first: what to do today must be obvious in one glance, even before coffee.
2. Tired-hands friendly: ticking works with a sweaty thumb, no precision needed.
3. Show momentum: progress through the plan should be felt, not just counted.
4. Never lose ticks; never fail to open offline.

## Accessibility & Inclusion
Readable outdoors on a phone (bright sun) and in the dark (early morning). Follows system light/dark. Large touch targets.
