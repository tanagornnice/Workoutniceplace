# CLAUDE.md — Workoutniceplace (Running Plan PWA)

Handoff from a claude.ai session on 2026-11-29. Read this first.

## What this is
- Offline PWA for the owner's 24-week **5K → 10K** running plan (start Mon **2027-01-04**, races Sun 2027-03-28 5K and Sun 2027-06-20 10K).
- One user, **iPhone / Safari**, installed via Share → Add to Home Screen.
- Core use: open app → see **today's session** → tick done. That's it.
- Live URL (once Pages is on): https://tanagornnice.github.io/workoutniceplace/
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
- ❌ **GitHub Pages not enabled yet → site returns 404.** Owner must do: Settings → Pages → Source "Deploy from a branch" → `main` / `(root)` → Save. (The claude.ai session couldn't call the Pages API.) If you have `gh` with repo admin: `gh api -X POST repos/tanagornnice/workoutniceplace/pages -f "source[branch]=main" -f "source[path]=/"`.
- ❓ Not yet tested on a real iPhone.

## Files
| File | Role |
|---|---|
| `plan.js` | Data: `START`, `WEEKS` (24 rows: phase, mon, thu, sun, weights, note, wedOnly), `EXERCISES` (7, Thai cues + video URLs) |
| `logic.js` | Pure functions: `dayIndex`, `toISO`, `addDays`, `getDay`, `weekProgress`, `loadState`, `mergeImport`, `rollDay` |
| `app.js` | UI (3 tabs: วันนี้ / แผน / ท่าเวท), localStorage `runplan.v1`, export/import, SW registration |
| `index.html`, `style.css` | Shell + styles (light/dark, safe-area) |
| `sw.js` | Cache-first SW, cache name `runplan-vN` |
| `manifest.webmanifest`, `icons/` | PWA install metadata |
| `tests/logic.test.mjs` | `node --test` unit tests |
| `docs/superpowers/specs/…design.md`, `docs/superpowers/plans/…md` | Approved design + implementation plan |

## Rules of the codebase
- Weekly schedule: Mon/Thu/Sun run (Sun = long run/race), Wed/Fri weights, Tue/Sat badminton. Weeks 12 & 24: Wed light weights, Fri rest (`wedOnly: true`).
- Date math in calendar days via `Date.UTC(y,m,d)` — never local-time ms.
- Tick id = `YYYY-MM-DD:type`. Storage `{ ticks: {id: true} }`. Corrupt storage → warn + back up to `runplan.v1.bak-<ts>` before overwrite.
- All URLs relative (`./`) — site is served under `/workoutniceplace/`.
- **Any change to a precached file → bump `CACHE` in `sw.js`** (e.g. `runplan-v2`), or iPhones keep the old version.
- No frameworks, no build step, no external requests except user-tapped video links.
- Test: `npm test` (Node 18+). Visual check: `python3 -m http.server` then open at 390×844.

## Non-goals (agreed with owner)
No timer, no Sheet sync, no login, no notifications.

## Open items / backlog
1. **Enable GitHub Pages** (owner action, see above) and confirm the site loads.
2. Verify on real iPhone: install, first launch online, then airplane mode; confirm whether ticks in Safari tab vs installed app are separate (in-app text currently says they are).
3. Deferred minors from final review:
   - Race-week Friday "พัก" card gets race highlight (`app.js`, `/แข่ง/` regex) — also require `it.type === 'run'`.
   - Import: unhandled error if `f.text()` rejects → show banner.
   - Clipboard export fallback is unreachable (`a.click()` never throws).
   - A later `save()` clears the import-success banner.
   - Tab bar ignores left/right safe-area insets in landscape.
   - `CACHE` version is bumped by hand — consider automating.
4. Possible future asks: update plan when the owner picks real race dates (shift `START`/weeks), Thai-language exercise videos.
