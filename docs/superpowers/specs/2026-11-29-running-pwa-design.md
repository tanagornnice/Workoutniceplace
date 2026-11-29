# Running Plan PWA — Design (approved 2026-11-29)

## Intent
A phone app (iPhone, Safari) that shows **what to train today** from the 24-week 5K→10K plan and lets the user **tick it done**. Must work **offline** after first load. Single user.

## Goals
- "Today" tab: date, week N/24, phase, today's session card(s) with checkbox. Tue/Sat → "แบด", other non-training days → "พัก". ◀ ▶ to move between days. Before 4 Jan 2027: countdown + preview of week 1.
- "Plan" tab: 24 weeks, each with done/total progress.
- "Exercises" tab: 7 weight exercises with Thai cues (readable offline); video links (need internet).
- Ticks stored on-device; export/import JSON backup.
- Installable via Safari Share → Add to Home Screen; in-app instructions for this.

## Non-goals / anti-goals
- No timer, no Sheet sync, no login, no notifications.
- Anti-goal: losing ticks silently; app failing to open offline.

## Constraints
- Plain HTML/CSS/JS, no framework, no build step. Hosted on GitHub Pages at `https://tanagornnice.github.io/workoutniceplace/` (sub-path → all URLs relative).
- Thai UI. Light/dark follows system. Safe-area insets for notch/home bar.
- Plan data is a snapshot of Sheet `2027-01_ตารางซ้อมวิ่ง 5K→10K` (rev 4); Sheet edits don't flow to the app.

## Schedule rules (from the Sheet)
- Start Mon 2027-01-04; 24 weeks; week N starts start + 7(N-1) days.
- Mon/Thu/Sun = run (Sun is long run / race). Wed/Fri = weights. Tue/Sat = badminton.
- Weeks 12 and 24: Wed light weights, Fri no weights (rest). Race Sun 2027-03-28 (5K) and Sun 2027-06-20 (10K).

## Approaches
- **A. PWA (chosen)** — offline, iPhone+Android, needs https host (GitHub Pages).
- B. Android APK — iPhone not supported; Android SDK build is heavy.
- C. Single local HTML — iOS local files don't keep state reliably.

## Left to the builder
Visual style, icon artwork, exact copy for empty/error states.
