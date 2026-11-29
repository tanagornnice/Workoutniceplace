# Running Plan PWA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Offline-installable PWA showing today's training from the 24-week plan, with tick-off and backup.

**Architecture:** Static site, ES modules. `plan.js` holds data, `logic.js` pure date/schedule functions (unit-tested with `node --test`), `app.js` renders 3 tabs and storage, `sw.js` cache-first service worker.

**Tech Stack:** HTML/CSS/vanilla JS (ES modules), Node 18+ built-in test runner, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-11-29-running-pwa-design.md`

## Global Constraints
- All asset URLs relative (`./…`) — site lives at `/Workoutniceplace/`.
- Start date `2027-01-04`, 24 weeks; race days `2027-03-28` (5K), `2027-06-20` (10K).
- Storage key `runplan.v1`; value `{ ticks: { [id]: true } }`; id = `YYYY-MM-DD:type`.
- Thai UI; no external network requests except user-tapped video links.

## Review Focus
1. Date math must use calendar days (Date.UTC of local y/m/d), not ms since epoch of local times → test `dayIndex` across month ends.
2. localStorage unavailable/corrupt → app renders, ticks in memory, banner warns → test `loadState` with bad JSON.
3. Import of invalid JSON → rejected, existing ticks untouched → test `mergeImport`.
4. Weeks 12/24 Friday = rest, Wednesday = light → test `getDay` for 2027-03-26 and 2027-06-18.
5. Dates outside plan (before start / after 2027-06-20) → status `before`/`after`, no crash → test.

---

### Task 1: Data + logic

**Files:** Create `plan.js`, `logic.js`, `tests/logic.test.mjs`, `package.json` (`"type":"module"`, `"test":"node --test tests/"`).

**Interfaces (Produces):**
- `plan.js`: `export const START = '2027-01-04'`; `export const WEEKS` = array of 24 `{week, phase, mon, thu, sun, weights, wedOnly?:string, note}`; `export const EXERCISES` = 7 `{name, cue, url, from}`.
- `logic.js`: `dayIndex(isoDate) -> int` (0 on START); `toISO(Date) -> 'YYYY-MM-DD'` (local); `getDay(isoDate) -> {status:'before'|'during'|'after', daysToStart?, week?, phase?, items:[{id,type:'run'|'weights'|'badminton'|'rest',title,detail}]}`; `weekProgress(week, ticks) -> {done,total}` (total counts run+weights items only); `loadState(raw:string|null) -> {ticks}`; `mergeImport(state, raw:string) -> {ok:boolean, state, error?}`.

- [ ] Write tests: `dayIndex('2027-01-04')===0`, `dayIndex('2027-02-01')===28`; `getDay('2027-01-04')` → week 1, one run item; `getDay('2027-01-05')` → badminton; `getDay('2027-03-26').items[0].type==='rest'`; `getDay('2027-03-24')` weights detail contains `เบา`; `getDay('2027-03-28')` detail contains `แข่ง 5K`; `getDay('2026-12-01').status==='before'` with `daysToStart===34`; `getDay('2027-06-21').status==='after'`; `weekProgress(1,{})` → `{done:0,total:5}`, `weekProgress(12,{})` total 4; `loadState('{bad')` → `{ticks:{}}`; `mergeImport` with `'nope'` → ok false, state unchanged.
- [ ] Run `npm test` → FAIL.
- [ ] Implement `plan.js` (copy Sheet rows verbatim) and `logic.js`.
- [ ] Run `npm test` → PASS. Commit.

### Task 2: UI + storage (`index.html`, `style.css`, `app.js`)
**Consumes:** all of Task 1.
- [ ] Tabs: วันนี้ / แผน / ท่าเวท; ◀ ▶ + "วันนี้" button; checkbox toggles `ticks[id]`, saved via try/catch; warning banner if save fails.
- [ ] Plan tab: 24 rows with progress bar, current week highlighted, tap → jump to that week's Monday.
- [ ] Exercises tab: cue text + link marked "(ต้องใช้เน็ต)".
- [ ] Settings footer: export (Blob download `YYYY-MM-DD_runplan-backup.json`, fallback copy to clipboard), import (file input → `mergeImport`), install-on-iPhone instructions.
- [ ] Verify in headless browser at 390×844: render today, tick persists after reload. Commit.

### Task 3: PWA shell
**Files:** `manifest.webmanifest` (`start_url:"./"`, `scope:"./"`, `display:"standalone"`), `sw.js` (cache name `runplan-v1`, precache all files, cache-first, delete old caches on activate), icons `icons/icon-192.png`, `icons/icon-512.png`, `icons/apple-touch-icon.png` (180), `<meta name="apple-mobile-web-app-capable">`, `viewport-fit=cover`.
- [ ] Verify via local http server: SW registers, page reloads with network offline. Commit + push; enable Pages (main, root).
