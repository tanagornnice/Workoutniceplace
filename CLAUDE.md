# CLAUDE.md — ก้าว (Kao), running plan PWA · repo Workoutniceplace

Handoff from a claude.ai session on 2026-11-29. Read this first.

## What this is
- Offline PWA for the owner's 24-week **5K → 10K** running plan (start Mon **2027-01-04**, races Sun 2027-03-28 5K and Sun 2027-06-20 10K).
- One user, **iPhone / Safari**, installed via Share → Add to Home Screen.
- Core use: open app → see **today's session** → tick done. That's it.
- Live URL (capital **W** — github.io paths are case-sensitive, lowercase 404s): https://tanagornnice.github.io/Workoutniceplace/
- Source of truth for the plan content: Claude Sheet "2027-01_ตารางซ้อมวิ่ง 5K→10K" (rev 4). `plan.js` is a manual snapshot — Sheet edits do NOT sync.

## Owner preferences (follow these)
- Reply in **Thai**, casual tone, **bullet points**, concise, mobile-readable.
- **Plan and ask before big multi-step changes.** Don't delete/overwrite important files without asking.
- Don't guess — say clearly when unsure.
- File naming for new docs/outputs: `YYYY-MM-DD_topic`.
- Local copy lives at `C:\Users\User\Desktop\Claude Work\Project workout\2026-11-29_running-pwa\` (files only, no git). Work in a git clone, not that copy.

## Current status
- ✅ App built, tests pass (12/12), headless-Chrome verified (render, tick persists, offline reload, before-start countdown).
- ✅ Pushed to `main` (repo is Public).
- ✅ GitHub Pages on (`main` / root), site loads (checked 2026-11-29).
- ✅ Owner tested on a real iPhone 2026-11-29: works. (Not confirmed: whether ticks in a Safari tab and the installed app are kept separately.)
- ✅ Desk-calendar redesign + name ก้าว + new icon (runplan-v7) tested by owner on a real iPhone 2026-11-29: works, incl. swipe and Home Screen icon.

## Files
| File | Role |
|---|---|
| `plan.js` | Data: `START`, `WEEKS` (24 rows: phase, mon, thu, sun, weights, note, wedOnly), `EXERCISES` (7, Thai cues + video URLs) |
| `logic.js` | Pure functions: `dayIndex`, `toISO`, `addDays`, `getDay`, `weekProgress`, `loadState`, `mergeImport`, `rollDay` |
| `app.js` | UI (3 tabs: วันนี้ / แผน / ท่าเวท), localStorage `runplan.v1`, export/import, SW registration |
| `index.html`, `style.css` | Shell + styles. Visual world "desk calendar" (2026-11-29, replaced "darkroom"): white/black page by system, ink type, one signal orange for marks only, hairline numeral, week row, done ring, page-turn swipe. See `DESIGN.md` |
| `PRODUCT.md`, `DESIGN.md`, `.impeccable/surfaces/` | Product truth, design system, direction contract (Impeccable skill) |
| `sw.js` | Cache-first SW, cache name `runplan-vN` |
| `manifest.webmanifest`, `icons/` | PWA install metadata |
| `tests/logic.test.mjs` | `node --test` unit tests |
| `scripts/bump-cache.mjs` | `npm run bump` → increments `CACHE` in `sw.js` |
| `scripts/make-icons.py` | `python scripts/make-icons.py` (Pillow) → redraws `icons/*.png` + `icons/logo.svg` (ก้าว logo); re-embed provenance after |
| `docs/superpowers/specs/…design.md`, `docs/superpowers/plans/…md` | Approved design + implementation plan |

## Rules of the codebase
- Weekly schedule: Mon/Thu/Sun run (Sun = long run/race), Wed/Fri weights, Tue/Sat badminton. Weeks 12 & 24: Wed light weights, Fri rest (`wedOnly: true`).
- Date math in calendar days via `Date.UTC(y,m,d)` — never local-time ms.
- Tick id = `YYYY-MM-DD:type`. Storage `{ ticks: {id: true} }`. Corrupt storage → warn + back up to `runplan.v1.bak-<ts>` before overwrite.
- All URLs relative (`./`) — site is served under `/Workoutniceplace/`.
- **Any change to a precached file → `npm run bump`** (increments `CACHE` in `sw.js`), or iPhones keep the old version.
- No frameworks, no build step, no external requests except user-tapped video links. New font/asset files must also go in `FILES` in `sw.js`.
- Visual changes: follow `DESIGN.md` (system font only, orange only for marks never small text, one numeral per page, honour prefers-reduced-motion).
- Test: `npm test` (Node 18+). Visual check: `python3 -m http.server` then open at 390×844.

## Non-goals (agreed with owner)
No timer, no Sheet sync, no login, no notifications.

## Open items / backlog
1. Optional: confirm on iPhone whether ticks in a Safari tab vs the installed app are separate (in-app text says they are).
2. Deferred minors from final review — all fixed 2026-11-29 (`runplan-v2`).
3. Possible future asks: update plan when the owner picks real race dates (shift `START`/weeks), Thai-language exercise videos.
