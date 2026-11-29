---
name: "ก้าว"
description: ก้าว · ซ้อมวิ่ง 5K → 10K. A minimal desk calendar for a 24-week running plan; one sheet per day, one enormous hairline numeral, and a circle that closes when the session is done.
colors:
  paper-white: "#ffffff"
  ink: "#111111"
  ink-2: "#6e6e73"
  hair: "#e5e5ea"
  fill: "#f2f2f7"
  signal: "#ff5a1f"
  on-signal: "#ffffff"
  bar: "rgba(255, 255, 255, .82)"
  page-black: "#000000"
  ink-night: "#f5f5f7"
  ink-2-night: "#98989d"
  hair-night: "#2c2c2e"
  fill-night: "#1c1c1e"
  bar-night: "rgba(22, 22, 24, .8)"
typography:
  numeral:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "168px"
    fontWeight: 200
    lineHeight: 0.92
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\""
  numeral-word:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "104px"
    fontWeight: 200
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\""
  race-figure:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 200
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\""
  large-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  unit:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
  detail:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.4
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "\"tnum\""
  secondary:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  section-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.02em"
  tab-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Sukhumvit Set\", \"Thonburi\", system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
rounded:
  hairline: "1px"
  rail: "2px"
  focus: "6px"
  row: "12px"
  group: "14px"
  pill: "16px"
  circle: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  gutter: "20px"
  page: "24px"
  air: "28px"
  tap: "44px"
components:
  done-ring:
    backgroundColor: "transparent"
    textColor: "{colors.signal}"
    rounded: "{rounded.circle}"
    size: "84px"
  done-ring-on:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.circle}"
    size: "84px"
  week-day:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.circle}"
    size: "36px"
  week-day-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.circle}"
    size: "36px"
  week-day-today:
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "36px"
  week-day-today-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.circle}"
    size: "36px"
  plan-week-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.row}"
    padding: "11px 10px"
    height: "56px"
  plan-week-row-current:
    backgroundColor: "{colors.fill}"
    rounded: "{rounded.row}"
    padding: "11px 10px"
  inset-group:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.group}"
    padding: "14px 16px"
  tray-button:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
    height: "44px"
  chip-today:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
    typography: "{typography.secondary}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "32px"
  nav-chevron:
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "44px"
  tab-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.ink-2}"
    typography: "{typography.tab-label}"
    height: "50px"
  tab-bar-active:
    textColor: "{colors.ink}"
  logo-mark:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
  banner:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    typography: "{typography.secondary}"
    rounded: "{rounded.group}"
    padding: "12px 16px"
---

# Design System: ก้าว

## Overview

**Creative North Star: "The Desk Calendar"**

The app is ก้าว (Kao, "step"); its full title is "ก้าว · ซ้อมวิ่ง 5K → 10K", and its Home Screen and installed name is "ก้าว". Its mark is one geometric ink ก with a single orange dot.

Each day is one sheet torn from a minimal desk calendar. The sheet is pure white by day and pure black at night, the type is ink, and the only colour is one signal orange that marks things: a ring, a dot, a fill, the progress hairline. Today's sheet carries one enormous hairline numeral (the minutes to run) and one line of detail; the week sits above it as a calendar row; swiping sideways turns the page.

The system is sparse and iOS-native. It uses the platform face, the platform's grey ramps, the inset grouped list and the translucent tab bar, and it adds almost nothing of its own beyond the numeral, the ring and the dots. Content is never boxed into cards; it sits on the page and is separated by space and hairlines. The single moment of celebration is the done ring: it fills orange with a spring, a check stroke draws in, the day's dot pops in the week row and the week hairline extends.

The world refuses card stacks, grey-on-grey widget grids and the orange progress ring of fitness apps; the retired darkroom world (red safelight) is an anti-reference.

**Key Characteristics:**
- One sheet per day: white (black at night) page, ink type, no content boxes.
- One enormous weight-200 numeral with tabular figures.
- Signal orange for marks only: ring, dots, fills, hairline, focus ring.
- Hairline rules and tonal fills instead of borders and shadows.
- iOS material only where iOS puts it: the translucent tab bar.
- Motion is physical and small: the page follows the finger, the ring springs, the dot pops.

## Colors

A white page and ink, two system greys, one tonal fill, and a single signal orange; every neutral has a night twin chosen by `prefers-color-scheme`, and the orange is the same in both schemes.

### Primary
- **Signal Orange** (`signal`): the one colour, identical in light and dark. The done ring's stroke and fill, filled done dots, race-day dot rings, the week and plan progress hairlines, the build-phase rail, the "สัปดาห์นี้" marker dot, the kind dot beside the session type, the video-link underline, the focus ring, and the 40px countdown figure when a race is within 7 days (large text only). Today in the week row is marked with an orange ring, not orange text.
- **On Signal** (`on-signal`): white, only on top of a signal fill: the drawn check inside a done ring (about 3.1:1, clearing 3:1 for graphics in both schemes) and text selection.

### Neutral
- **Paper White / Page Black** (`paper-white` / `page-black`): the sheet. Also the background of tray buttons sitting on a fill group, and the text colour on ink fills (selected day, banner).
- **Ink** (`ink` / `ink-night`): all primary text, the selected-day disc, the race-phase rail, the banner surface.
- **Ink 2** (`ink-2` / `ink-2-night`): secondary text (week line, unit sublabel, notes, captions, day letters, phase labels, counts), outline rings of untrained-yet training dots, the off-kind dot, inactive tab icons and labels, the tray chevron.
- **Hair** (`hair` / `hair-night`): the 0.5px rules (tab bar top, list dividers), the unfilled track of progress hairlines, the base-phase rail.
- **Fill** (`fill` / `fill-night`): the iOS grouped tone. Inset list groups, the current plan week, pressed rows, the pressed chevron, the "วันนี้" chip.
- **Bar** (`bar` / `bar-night`): the translucent tab-bar material, always paired with the backdrop blur.

### Named Rules
**The Marks-Only Rule.** Signal orange is a mark, never a voice. It colours rings, dots, fills, rails, hairlines and underlines; it is never used for running text, labels, captions or any text under large-text size. Text that needs emphasis goes to ink and weight, and the orange mark sits beside it (the kind dot, the "สัปดาห์นี้" dot, the link underline).

**The One Orange Rule.** There is exactly one accent. No secondary hue, no status colours, no gradient; done, race and current are all told with orange shape (fill vs ring vs size) plus ink and fill.

**The Night Twin Rule.** Every neutral token (page, ink, ink-2, hair, fill, bar) is redefined under `prefers-color-scheme: dark`; nothing is hard-coded to a light value. Signal orange is the one constant across both schemes. The page is true black, not dark grey.

## Typography

**Display Font:** the iOS system face (-apple-system / SF Pro, with Sukhumvit Set and Thonburi for Thai, then system-ui)
**Body Font:** the same system stack
**Label/Mono Font:** none; figures use the system face with tabular numerals.

**Character:** one family, pushed to its extremes: a weight-200 numeral the height of a hand against bold 34px large titles and quiet 15px greys. Tabular figures are set on `html, body` so every number (minutes, dates, counts, countdowns) holds its width.

### Hierarchy
- **Numeral** (200, 168px, 0.92, -0.04em, nudged -0.05em left): the session's minutes or the days-to-start count; one per sheet.
- **Numeral Word** (200, 104px, 1.05, -0.02em): the same slot when the headline is a word (5K, Tempo, เวท, แบด, พัก, จบ).
- **Race Figure** (200, 40px, 1, -0.03em): race countdown days on the plan tab; turns orange at weight 400 inside the last 7 days.
- **Large Title** (700, 34px, 1.15, -0.01em): the iOS large title on แผน and ท่าเวท.
- **Unit** (500, 22px): "นาที" beside the numeral, with a 15px ink-2 sublabel when present.
- **Detail** (400, 19px, 1.4, max 34ch): the session text under the numeral.
- **Title** (600, 17px, 1.3): the date in the day header, plan week names, exercise names, tray summary.
- **Body** (400, 17px, 1.45): base text; week-row day numbers at weight 500.
- **Secondary** (400, 15px): week line, notes (max 40ch), captions, sub-lines, list body, chip and banner text.
- **Caption** (400, 13px): week-row day letters, race labels.
- **Section Label** (600, 13px, 0.02em, ink-2): plan phase headings and the "สัปดาห์นี้" marker text (in ink).
- **Tab Label** (500, 11px): tab bar.

### Named Rules
**The One Numeral Rule.** Each sheet has exactly one display numeral at weight 200. Nothing else on the page goes above 34px, so the number is the page.

**The Tabular Rule.** All figures are tabular (`font-variant-numeric: tabular-nums`), so counts like 3/4 and dates in the week row never jitter between renders.

## Layout

A single phone column, max 520px, centred. Side gutters are 20px for headers, hairlines and plan phases, 24px for the today sheet, and 16px for inset groups. The today tab is a full-height flex column (`100dvh` minus the 50px tab bar and safe areas) so the ring sits low, under the thumb, with `margin-top: auto`. The week row is a 7-column grid. Vertical rhythm comes from a handful of reused steps: 4, 8, 12, 16, 18, 24, 28 and 30px (30px opens the kind line under the hairline). Every tappable control is at least 44px tall.

Safe areas pad the body on top, left and right; the tab bar takes the bottom inset. At 360px and below the numeral drops to 140px and the word figure to 88px. Above the column width the page simply centres; there is no wider layout.

## Elevation & Depth

The system is flat. Depth comes from tonal fill (the grouped `fill` tone under lists and the current week) and from 0.5px hairlines, never from shadow. The single exception is iOS material: the tab bar is translucent `bar` with `backdrop-filter: saturate(180%) blur(20px)` and a 0.5px hair top rule, exactly where iOS puts its own. `box-shadow` appears in the stylesheet only as hard zero-blur rings: `inset` rings that draw outline dots, the today ring and the done-ring stroke, and the outer halo on today-when-selected. It is a drawing tool, not elevation.

### Named Rules
**The One Material Rule.** Blur and translucency belong to the tab bar alone. No other surface blurs, floats or casts a shadow, including the banner.

## Shapes

Circles and soft rounded rectangles in the iOS manner. Circles (50%) for everything that marks a day: number discs (36px), dots (6px in the week row, 7px in plan rows, 8px for race days and kind dots), the 84px done ring and the 44px chevron hit areas. Rounded rectangles in three steps: 12px for plan week rows and tray buttons, 14px for inset groups and the banner, 16px (a full pill at 32px tall) for the "วันนี้" chip. Progress hairlines and rails round their ends at 1px and 2px. Lines: 0.5px hair rules, 1.5px outline dots and today ring, 1.5px halo (after a 2px gap) on today-selected, 2px race rings and progress hairline (3px on the plan header), 2.5px ring stroke, 3px phase rail. Icons are line glyphs at 1.75px stroke (chevrons 2px), 22px by default and 25px in the tab bar.

## Components

### Done Ring (signature)
The one celebration, low on the sheet under the thumb.
- **Shape:** 84px circle; 2.5px inset signal ring; 34px check glyph, 3px round-capped stroke.
- **Idle:** transparent centre, faint check (signal at 0.35 opacity) so the target reads as "tap to close". Caption below in 15px ink-2.
- **On:** signal fill, check in on-signal at full opacity.
- **Pop:** on ticking, `ringpop` runs 0.6s on `--spring` (scale 0.86 to 1, fill arrives by 40%), while the check draws in over 0.38s after a 0.12s delay on `--out` (dash offset 30 to 0).
- **Pressed:** scales to 0.92 over 0.2s `--out`. Unticking returns to idle without animation.

### Week Row
Seven equal columns: 13px ink-2 day letter, 36px number disc, dot.
- **Default:** 17px/500 ink number. Colour transitions 0.25s `--out`; transform 0.3s `--spring`.
- **Selected (`sel`):** ink disc, page-colour number, scale 1.06 on the spring.
- **Today:** ink number at weight 700 inside a 1.5px signal ring drawn on the disc (`inset 0 0 0 1.5px`); the orange is the mark, the ink is the text.
- **Today + selected:** the ink disc and page-colour number of the selected state, plus an outer signal halo separated by a 2px page-colour gap (`0 0 0 2px` page, `0 0 0 3.5px` signal).
- **Training day (`train`):** 6px dot drawn as a 1.5px ink-2 inset ring.
- **Race day (`race`):** 8px dot with a 2px signal ring.
- **Done:** dot fills solid signal. A fresh tick plays `dotpop` (0.45s `--out`: 0.2 to 1.4 to 1).
- **Pressed:** disc scales to 0.9 on the spring.

### Progress Hairline
A 2px hair track (3px on the plan header) with a signal fill that grows over 0.7s `--out`. On today it shows the week's done share; on แผน it resets to 0 and refills every time the tab opens.

### Page Turn and Swipe
- **Turn:** the sheet leaves toward the swipe (150ms, ease-in `cubic-bezier(.4,0,1,1)`, 30% of its width, fading out), the next day renders, and the new sheet arrives from the other side (320ms `--out`). Chevrons, the "วันนี้" chip and week-row taps all turn the page.
- **Follow:** once a horizontal drag passes 8px it locks to x; the sheet tracks at 0.85 of the finger and fades up to 40% over 600px.
- **Snap:** release past 70px turns the page from where it is; anything less springs back over 300ms on the `--spring` curve.

### Tab Rise
Switching tabs reveals the content with `rise`: 0.32s `--out`, from 10px below and transparent.

### Plan Rows
- **Phase:** a 3px rail on the left of each phase group (`hair` for base, `signal` for เพิ่มระยะ, `ink` for Taper, Peak and race weeks) with a 13px/600 ink-2 phase label.
- **Week row:** full-width button, 56px minimum, 12px radius, bleeding 10px into the gutter. Title "สัปดาห์ N" at 17px/600, date range at 15px ink-2, seven 7px dots (outline ink-2 for training, solid signal for done, signal ring for race, empty for rest and badminton), and a count at 15px ink-2 that turns ink/600 when the week is full.
- **Current week:** `fill` background plus the "สัปดาห์นี้" marker: 13px/600 ink text led by a 6px signal dot. The text stays ink; only the dot is orange.
- **Pressed:** `fill` background, 0.2s.

### Inset Grouped List
The iOS inset grouped list for exercises. `fill` group, 14px radius, 16px side margins, clipped. Rows are 14px by 16px, divided by 0.5px hair rules; 17px/600 name, 15px ink-2 cue. Video links are 15px/600 ink text with a 2px signal underline offset 4px and a 16px ink-2 external icon, 44px tall.

### Tray
A disclosure built on the same group: a 52px summary row at title weight with a drawn chevron (8px, 2px ink-2 border) that rotates from 45° to -135° over 0.25s `--out` when open. Inside, 15px ink-2 text with ink emphasis and 15px/600 ink subheads; Export and Import are paired 44px buttons, 12px radius, page-coloured on the fill.

### Navigation
- **Day header:** title-weight date and 15px ink-2 week line on the left; the "วันนี้" chip (32px pill, fill) when away from today; two 44px circular chevrons, pressed state `fill`.
- **Tab bar:** fixed, 50px plus the bottom safe inset, translucent `bar` with saturate(180%) blur(20px) and a 0.5px hair top rule. Three buttons, max 173px each: 25px line icon over an 11px/500 label in ink-2. Active: label to ink, icon to signal, icon lifts 1px and scales 1.06 over 0.35s on `--spring`. Colour changes over 0.2s.

### Banner
A status message pinned 8px below the top safe area, 12px side insets, max 496px: ink surface, page-colour 15px text, 14px radius, 12px by 16px padding, no shadow. It drops in from 16px above over 0.35s `--out`.

### Logo
The ก้าว mark: a single-stroke geometric Thai letter ก in ink (#111) on a white page, the app's Marks-Only Rule in miniature: ink carries the form, orange is only the mark.
- **Stroke:** one continuous round-capped, round-joined stroke, 7.5% of the box wide (75 on a 1000 box).
- **Form:** two stems on a shared baseline (left stem at 30%, right at 64% of the box, baseline at 70%) joined by a semicircular arch whose top sits at 36%. The head flick leaves the left shoulder going down-left.
- **Dot:** one signal (#ff5a1f) dot, radius 5.2% of the box, top right where ก้าว's tone mark would sit. It is the only orange in the mark.
- **Ground:** always white with ink, in both colour schemes; the mark is not inverted for night.
- **Sources:** vector at `icons/logo.svg`; `icon-512.png`, `icon-192.png` and `apple-touch-icon.png` are drawn by `scripts/make-icons.py` from the same geometry, and the 512 raster also serves as the maskable icon, so the mark stays inside the safe zone. Each PNG carries embedded provenance; rerunning the script means re-embedding it. Icon changes ship with a service-worker cache bump (currently `runplan-v7`).

### Focus
`:focus-visible` draws a 2px signal outline, offset 3px, rounded 6px.

### Motion and Reduced Motion
Two curves. `--spring` (`cubic-bezier(.34,1.56,.64,1)`) is reserved for things that land physically: the ring pop, the selected-day and pressed-day scale, the tab icon, and the swipe snap-back. `--out` (`cubic-bezier(.2,.8,.2,1)`) carries everything else: tab rise, banner drop, dot pop, hairline fill, colour changes, tray chevron and the arriving page. Under `prefers-reduced-motion: reduce` every CSS animation and transition is switched off, `turn()` swaps the day instantly, and the snap-back is skipped; the drag still follows the finger because it is direct manipulation.

## Do's and Don'ts

### Do:
- **Do** keep signal orange to marks: rings, dots, fills, rails, hairlines, underlines and the focus ring.
- **Do** put one weight-200 numeral (168px, 104px for words) on each sheet and nothing else above 34px.
- **Do** use tabular figures for every number.
- **Do** separate content with space, 0.5px hair rules and the `fill` tone.
- **Do** tell states with orange shape: outline for planned, solid for done, a heavier ring for race.
- **Do** use `--spring` only for physical landings (ring pop, day scale, tab icon, snap-back) and `--out` for everything else.
- **Do** keep every tap target at least 44px tall.
- **Do** define every new neutral twice, for light and for `prefers-color-scheme: dark`; keep signal orange the same in both.
- **Do** draw the ก้าว mark as one round-capped ink stroke (7.5% of the box) with one signal dot at the tone-mark position.
- **Do** switch off animation and transition under `prefers-reduced-motion`.

### Don't:
- **Don't** set running text, labels or captions in signal orange.
- **Don't** add a second accent, status colours or gradients.
- **Don't** wrap content in cards, stacks or grey-on-grey widget grids.
- **Don't** use an orange progress ring; the ring is the done button.
- **Don't** blur, float or shadow any surface except the iOS tab bar.
- **Don't** add a shadow to the banner.
- **Don't** bring in a web font; the system face only.
- **Don't** redraw the ก้าว mark with a second colour, a filled letter or a varying stroke; one ink stroke and one orange dot.
- **Don't** return to the darkroom world's red safelight palette.
