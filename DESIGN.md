---
name: ซ้อมวิ่ง 5K → 10K
description: A personal 24-week running plan printed in a darkroom under safelight; today is the print on the easel, the week is a 7-band test strip.
colors:
  safelight: "#c4231b"
  safelight-hi: "#da3a24"
  safelight-lo: "#96170f"
  safelight-night: "#8f160f"
  safelight-hi-night: "#a81f14"
  safelight-lo-night: "#5c0d08"
  print-white: "#ffffff"
  print-dim: "#ffe3d8"
  bone-paper: "#f6e7da"
  bone-paper-night: "#ead6c6"
  paper-ink: "#2a1410"
  paper-mute: "#6e4a3c"
  tray-ink: "#1a0a08"
  tray-ink-2: "#2c1612"
  amber: "#ffa24d"
  race-magenta: "#ff3fb4"
  tab-idle: "#b48c80"
  rule-on-red: "rgba(255, 255, 255, .35)"
  rule-on-red-faint: "rgba(255, 255, 255, .18)"
  rule-on-ink: "rgba(246, 231, 218, .3)"
typography:
  display:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "152px"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  display-word:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "104px"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title-figure:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  countdown:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: "tnum"
  unit:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.1
  title:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 800
    lineHeight: 1.25
  action:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.5
  lead:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.4
  band-day:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.1
  body:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  body-strong:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.3
  body-sm:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
  micro:
    fontFamily: "Kanit, -apple-system, Sukhumvit Set, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.15
rounded:
  none: "0px"
  sm: "4px"
  pill: "999px"
  circle: "50%"
spacing:
  strip-gap: "2px"
  xs: "4px"
  sm: "8px"
  gap: "10px"
  md: "12px"
  sheet-y: "14px"
  gutter: "16px"
  lg: "20px"
  xl: "24px"
components:
  button-develop:
    backgroundColor: "{colors.tray-ink}"
    textColor: "{colors.amber}"
    typography: "{typography.action}"
    rounded: "{rounded.sm}"
    height: "64px"
    width: "100%"
  button-develop-done:
    backgroundColor: "transparent"
    textColor: "{colors.print-white}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.sm}"
    height: "64px"
  button-outline-amber:
    backgroundColor: "transparent"
    textColor: "{colors.amber}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.sm}"
    height: "48px"
  button-day-nav:
    backgroundColor: "transparent"
    textColor: "{colors.print-white}"
    rounded: "{rounded.circle}"
    size: "44px"
  chip-back-to-today:
    backgroundColor: "{colors.tray-ink}"
    textColor: "{colors.amber}"
    rounded: "{rounded.pill}"
    padding: "6px 16px"
  sheet:
    backgroundColor: "{colors.bone-paper}"
    textColor: "{colors.paper-ink}"
    typography: "{typography.lead}"
    rounded: "{rounded.none}"
    padding: "14px 16px 16px"
  sheet-race:
    backgroundColor: "{colors.race-magenta}"
    textColor: "{colors.tray-ink}"
  stamp-developed:
    backgroundColor: "{colors.bone-paper}"
    textColor: "{colors.tray-ink}"
    rounded: "{rounded.none}"
    padding: "2px 10px"
  strip-band:
    backgroundColor: "{colors.bone-paper}"
    textColor: "{colors.paper-ink}"
    typography: "{typography.micro}"
    height: "76px"
    padding: "6px 2px"
  strip-band-done:
    backgroundColor: "{colors.tray-ink-2}"
    textColor: "{colors.amber}"
  strip-band-race:
    backgroundColor: "{colors.race-magenta}"
    textColor: "{colors.tray-ink}"
  strip-band-race-done:
    backgroundColor: "{colors.tray-ink-2}"
    textColor: "{colors.race-magenta}"
  strip-band-off:
    backgroundColor: "{colors.safelight}"
    textColor: "{colors.print-white}"
  race-rebate:
    backgroundColor: "{colors.tray-ink}"
    textColor: "{colors.amber}"
    typography: "{typography.countdown}"
    rounded: "{rounded.none}"
    padding: "9px 14px"
  plan-row:
    backgroundColor: "transparent"
    textColor: "{colors.print-white}"
    padding: "10px 4px"
  plan-row-past:
    backgroundColor: "rgba(26, 10, 8, .2)"
    textColor: "{colors.print-white}"
  plan-row-future:
    backgroundColor: "transparent"
    textColor: "{colors.print-dim}"
  plan-count-full:
    backgroundColor: "{colors.tray-ink}"
    textColor: "{colors.amber}"
    typography: "{typography.body-sm}"
    padding: "2px 8px"
  plan-row-current:
    backgroundColor: "{colors.bone-paper}"
    textColor: "{colors.paper-ink}"
    padding: "14px 12px"
  exercise-sheet:
    backgroundColor: "{colors.bone-paper}"
    textColor: "{colors.paper-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "14px 16px 16px"
  tray:
    backgroundColor: "{colors.tray-ink}"
    textColor: "{colors.print-white}"
    padding: "14px 16px"
  tab-bar:
    backgroundColor: "{colors.tray-ink}"
    textColor: "{colors.tab-idle}"
    typography: "{typography.body-strong}"
    height: "64px"
  tab-bar-active:
    textColor: "{colors.amber}"
  banner:
    backgroundColor: "{colors.tray-ink}"
    textColor: "{colors.amber}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
---

# Design System: ซ้อมวิ่ง 5K → 10K

## Overview

**Creative North Star: "The Darkroom Under Safelight"**

The whole app is a darkroom lit by a red safelight. Today's session is the print on the easel: one huge white numeral (the minutes) with the session text on a sheet of bone paper laid on top, a degree or two off square. The week is a 7-band exposure test strip, one band per day. Ticking a session done "develops" that day's band from pale paper to dense developer ink, and the sheet gets a rotated ล้างแล้ว stamp. The plan tab shows the 24 weeks as a stack of contact-sheet rows, with the current week lifted out as its own sheet. The exercises tab is a pile of loose paper sheets.

Density is low and loud. One reading per screen: the numeral first, then the sheet, then the strip, then the ink action bar. Everything that carries words for reading sits on paper or ink, never directly on the red, except short white labels and the numerals. Depth is physical, like paper lying on a bench: sheets cast soft shadows and are tilted, ink objects are flat and square. The world rejects the category default of white cards, a grey ground and an orange progress ring.

The ground follows the system scheme. In daylight it is a bright safelight red so it holds up outdoors. In dark mode it is a dimmer, deeper red for the early-morning run so the screen does not glare. Paper, ink, amber and magenta keep their roles in both.

**Key Characteristics:**
- Full-bleed safelight red ground with a soft radial falloff, never a flat panel colour
- Bone paper sheets carry the reading text, set slightly askew (−1.4° to +0.6°)
- Near-black developer-tray ink for the primary action, tab bar, rebate and tray
- Amber is the only live colour on ink; magenta belongs to race days alone
- Diagonal hatching marks days with nothing to tick (rest, badminton)
- One family, Kanit, in three weights, with tabular figures everywhere
- Signature motion: the day's band develops when you tick it

## Colors

A three-material palette (red light, bone paper, black ink) with two signal colours that each have exactly one job.

### Primary
- **Safelight Red** (`safelight`): the ground. Painted as a radial gradient from **Safelight Glow** (`safelight-hi`) at the top left through Safelight Red to **Safelight Shadow** (`safelight-lo`) at the bottom, fixed to the viewport. Safelight Shadow also fills `html` behind the body, the PWA `background_color`, and the link colour on paper sheets. Safelight Red is the `theme-color` and the light half of the hatching.
- **Night Safelight** (`safelight-night`, `safelight-hi-night`, `safelight-lo-night`): the same three stops, dimmed, under `prefers-color-scheme: dark`. Night Safelight is the dark `theme-color`.

### Secondary
- **Developer Amber** (`amber`): live text on ink: the action bar label, active tab and its 3px top indicator, the back-to-today chip, the countdown numbers, developed band labels, the banner text, outline buttons, the tray chevron. Also the focus ring and the text-selection fill. Amber is never used as a fill on red.

### Tertiary
- **Race Magenta** (`race-magenta`): race days only. The race-day sheet, the race band on the strip and mini-strips, the race marker square in the countdown, and the countdown number when a race is 7 days away or less.

### Neutral
- **Print White** (`print-white`): display numerals, the date and week line, white labels, and text directly on the red.
- **Dim Print** (`print-dim`): secondary text on red and on ink (units' small line, strip head, phase labels, future plan rows, tray copy).
- **Bone Paper** (`bone-paper`, night: `bone-paper-night`): every sheet, undeveloped bands, current plan row, exercise sheets, the stamp's ground.
- **Paper Ink** (`paper-ink`): body text on paper.
- **Paper Mute** (`paper-mute`): secondary text on paper, the dashed note rule, the undeveloped-cell outline and hatching in the current plan row.
- **Tray Ink** (`tray-ink`): the action bar, tab bar, race rebate, backup tray, banner, chip, the strip's frame and gaps, developed mini-cells, stamp border and text.
- **Tray Ink Raised** (`tray-ink-2`): a developed band, a shade lighter than the frame so the 2px gaps still read.
- **Idle Tab** (`tab-idle`): unselected tab labels on ink.
- **Rules on Red** (`rule-on-red`, `rule-on-red-faint`): the hairlines above and below the pre-start line and the phase rule (.35 to .45 alpha white), and the plan row dividers (.18).
- **Rules on Ink** (`rule-on-ink`): dashed dividers between countdown lines; the rebate's sprocket holes use the same paper tint at .35.

### Named Rules
**The Magenta Is a Race Rule.** Race Magenta appears only where a race is: the race-day sheet, race bands, race cells and the countdown. A session that is merely important does not get magenta.

**The Amber Lives on Ink Rule.** Amber is text, stroke or indicator on Tray Ink (or a focus/selection mark). It is not a fill, and never small text on red or any text on paper. The one place it touches red is the 26px/800 week number of a past plan row, which sits on that row's Tray Ink wash and is large text only.

**The Words on Paper Rule.** Reading text (session detail, notes, exercise cues) sits on Bone Paper or Tray Ink. Directly on the red go only numerals, short labels and one-line meta.

## Typography

**Display Font:** Kanit (with -apple-system, Sukhumvit Set, system-ui, sans-serif)
**Body Font:** Kanit (same stack)

**Character:** One geometric Thai/Latin family does everything, from a 152px numeral to a 13px band label. The 800 weight is the voice of numbers and headings, 600 is emphasis, 400 is reading. Self-hosted from `./fonts` in Thai and Latin subsets for each weight (400, 600, 800), `font-display: swap`, the 800 Latin and 400 Thai files preloaded.

### Hierarchy
- **Display** (800, 152px, line-height .86, −.04em): today's minutes or race distance, pulled 6px left to sit optically flush. Drops to 128px at 360px wide and below.
- **Display Word** (800, 104px, 1.02, −.02em): the same slot when the session is a word (Tempo, kind name, จบ). 88px at 360px and below.
- **Headline** (800, 40px, 1.05, −.01em): page titles on แผน and ท่าเวท.
- **Title Figure** (800, 26px, 1): week numbers in plan rows (600 for future weeks).
- **Countdown** (800, 24px, 1.1): days-to-race numbers, with a 15px/600 unit.
- **Unit** (800, 22px, 1.1): the unit beside the display numeral, with a 15px/400 Dim Print second line.
- **Title** (800, 21px, 1.25): exercise names.
- **Action** (800, 20px): the develop action bar label.
- **Lead** (600, 19px, 1.4): the session text on today's sheet.
- **Band Day** (800, 18px, 1.1): weekday letter on each band.
- **Body** (400, 17px, 1.5): the base; 600 at 17px/1.3 for the date line and tab labels.
- **Body Small** (400, 15px): notes, meta lines, banner, tray copy, links, plan counts (600).
- **Label** (400 or 600, 14px, +.02em on the week line): week line, strip head, phase labels, hints, stamp (800).
- **Micro** (400, 13px, 1.15): band kind labels.

### Named Rules
**The Tabular Everything Rule.** `font-variant-numeric: tabular-nums` is set on the root and never turned off, so counts, dates and countdowns do not jitter as they change.

**The One Family Rule.** Kanit at 400, 600 or 800 only. Hierarchy comes from size and weight jumps, never from a second face or an italic.

## Layout

A single column, max 560px, centred, with a 16px side gutter, padded for every safe-area inset. The body reserves the 64px tab bar plus the bottom inset plus 16px at the bottom. The today view stacks in a fixed order: day navigation (44px round arrows either side of a centred date and week line), the optional back-to-today chip, the display numeral and unit (minimum 140px tall), the tilted sheet, the strip head and 7-band strip at full width, the full-width action bar, and the race rebate.

Spacing is small-step and hand-tuned rather than a strict scale: 8px for tight stacking, 10–12px for in-row gaps, 14–16px for sheet padding and the gutter, 20–26px before a new block (rebate, strip head, phase). The 7-band strip is a 7-column grid with 2px ink gaps; mini-strips in plan rows reuse the 7 columns at 3px gaps, max 240px wide. Plan rows are a 52px / flexible / auto grid. One breakpoint: at 360px and below the display sizes step down.

## Elevation & Depth

Depth is paper on a bench. Paper objects (sheets, the current plan row, exercise sheets, the lifted current band) cast soft, warm, downward shadows tinted with Tray Ink and are rotated slightly. Ink objects lie flat except the action bar and banner, which carry a short drop. There is no tonal surface ladder and no blur.

### Shadow Vocabulary
- **Sheet** (`box-shadow: 0 10px 22px -6px rgba(26, 10, 8, .55), 0 2px 4px rgba(26, 10, 8, .25)`): today's sheet; the current plan row uses the first layer alone.
- **Loose sheet** (`box-shadow: 0 10px 22px -8px rgba(26, 10, 8, .5)`): exercise sheets.
- **Lifted band** (`box-shadow: 0 10px 16px -4px rgba(26, 10, 8, .6)`): today's band, raised 8px out of the strip.
- **Action bar** (`box-shadow: 0 8px 18px -6px rgba(26, 10, 8, .6)`): the undeveloped action bar; removed once developed.
- **Banner** (`box-shadow: 0 6px 18px rgba(26, 10, 8, .35)`): the sticky status banner.

### Named Rules
**The Askew Paper Rule.** Paper is never perfectly square: today's sheet at −1.4°, the current plan row at −.8°, exercise sheets alternating −.7° / +.6°, the stamp at +4°. Ink is always square.

## Shapes

Mostly hard rectangles. Paper and the strip have square corners (0). The ink action bar, outline buttons and banner take a barely-there 4px radius. The day arrows are 44px circles with a 2px translucent white ring; the back-to-today chip is a full pill. Hatching is a −45° repeating stripe: on red, 6px Safelight Red to 2px Safelight Shadow for off-day bands; on plan rows, 1px white at .5 alpha every 3px; on the current row, Paper Mute at the same pitch. The race rebate carries sprocket holes: a 4px strip of 7px paper-tint dashes every 15px, inset 6px, along the top and bottom edge. Notes on paper are divided by a 1px dashed Paper Mute rule. Icons are inline SVG strokes (2–3px, round caps), 24px by default, 28px in the action bar, 18px on bands and links.

## Components

### Buttons
- **Develop (primary action):** a full-width Tray Ink bar, 64px minimum, 4px radius, Amber 800/20px label with a 28px ring icon. On press it scales to .98 over 120ms. Developed: transparent with a 2px white (.7) border, white 600/17px label, check icon, and a Dim Print "tap to undo" small line.
- **Outline (backup tray):** transparent, 2px Amber border, Amber 600 label, 48px minimum, 4px radius, side by side with a 10px gap.
- **Day arrows:** 44px circles, transparent with a 2px white (.55) ring; press fills them with Tray Ink at .25.
- **Focus:** every control gets a 3px Amber outline at 2px offset on `:focus-visible`.

### Chips
- **Back to today:** a Tray Ink pill with Amber 600/15px text, 6px 16px padding, centred under the day nav, shown only away from today.

### Cards / Containers
- **Today's sheet:** Bone Paper, square, 14px 16px 16px padding, rotated −1.4°, Sheet shadow, offset 14px left / 4px right. Lead text, then an optional 14px hint and a 15px note under a dashed rule. On a race day the sheet is Race Magenta with Tray Ink text and rule.
- **Developed stamp:** an 800/14px ล้างแล้ว label in Tray Ink on Bone Paper with a 2px Tray Ink border, pinned 14px above the sheet's top right, rotated +4°.
- **Exercise sheet:** Bone Paper, square, same padding, alternate tilts, Loose sheet shadow; title, 16px cue, and a 44px-tall underlined Safelight Shadow video link with an 18px out-icon.
- **Backup tray:** a Tray Ink `details` panel, 44px summary row with an Amber CSS chevron that turns over 200ms; Dim Print copy.
- **Banner:** sticky at the top safe area, Tray Ink, Amber 15px text, 4px radius, Banner shadow.

### Navigation
- **Tab bar:** fixed to the bottom, Tray Ink, 64px tall plus the bottom inset, three equal tabs up to 186px wide. Idle: Idle Tab 600/16px. Active: Amber text with a 3px Amber inset bar along the top edge; colour and bar transition over 200ms.

### Exposure Test Strip (signature)
Seven 76px bands in a 2px Tray Ink frame with 2px ink gaps, weekday (Band Day) and kind (Micro) set bottom-centre. Undeveloped: Bone Paper with Paper Ink / Paper Mute. Developed: Tray Ink Raised with Amber labels and an 18px check pinned at the top. Off days (rest, badminton): red hatching with white labels. Race: Race Magenta with ink labels; a developed race band goes Tray Ink Raised with magenta labels. Today's band is lifted 8px, outlined 3px Amber, and casts the Lifted band shadow. Every band is a button that jumps to that day.

**Develop animation:** when a session is ticked, its band animates once from Bone Paper with Paper Ink text and `brightness(1.15)` to its developed state over 800ms on the exponential ease-out `cubic-bezier(.16, 1, .3, 1)`. Turned off under reduced motion.

### Race Countdown Rebate (signature)
A Tray Ink strip with sprocket holes top and bottom, one line per upcoming race: a 12px Race Magenta square, the race label in Dim Print 15px, and the days left in Amber Countdown type. Lines are divided by a dashed paper-tint rule. Within 7 days the number turns Race Magenta; on the day it reads วันนี้!.

### Plan Rows
A phase label (600/14px Dim Print) followed by a full-width white .45 rule opens each phase. Each week is a full-width button row: week number, date range over a 7-cell mini-strip, and a done/total count.
- **Past:** a Tray Ink wash at .2, week number in Amber.
- **Current:** lifted onto Bone Paper, rotated −.8°, 14px 12px padding, Sheet shadow first layer; undeveloped cells become 1.5px Paper Mute outlines, off cells Paper Mute hatching. Scrolled to centre when the tab opens.
- **Future:** Dim Print text, week number at 600, mini-strip at .55 opacity.
- **Full week:** the done/total count becomes a small Tray Ink chip (2px 8px padding) with Amber 600/15px text, so it reads the same on red, on the past-row wash and on the current row's paper.
- Mini cells: Bone Paper undeveloped, Tray Ink developed, hatching off, Race Magenta race, and a developed race cell as Tray Ink with a 2px magenta inset ring.

### Selection
Selected text fills Amber with Tray Ink text.

### App Icons
The home-screen and favicon PNGs are drawn in code by `scripts/make-icons.py` (Pillow) in this world: the radial safelight ground, a tilted bone print carrying an ink runner, and the 7-band test strip along the print's foot. Each shipped PNG carries its provenance in an embedded PNG text chunk. The script itself does not write that chunk, so re-embed provenance after regenerating; never hand-edit the rasters.

## Do's and Don'ts

### Do:
- **Do** paint the ground as the radial safelight gradient (Safelight Glow → Safelight Red → Safelight Shadow) and swap to the Night Safelight stops under the dark scheme.
- **Do** put reading text on Bone Paper or Tray Ink, and tilt paper between −1.4° and +0.6° (stamps to +4°).
- **Do** use Amber on ink, for focus rings (3px, 2px offset) and for the selection fill; on red only as large past-week numerals over the ink wash.
- **Do** reserve Race Magenta for race days and the countdown.
- **Do** mark days with nothing to tick with −45° hatching, not with grey.
- **Do** keep every touch target at least 44px (day arrows, links, tray summary) and the primary action at 64px.
- **Do** set every number in Kanit with tabular figures.
- **Do** disable the develop animation and button/tab transitions under `prefers-reduced-motion`.

### Don't:
- **Don't** use white cards on a grey ground or an orange progress ring; the world was chosen against that default.
- **Don't** use Race Magenta for anything that is not a race.
- **Don't** add a second typeface or weights outside 400 / 600 / 800.
- **Don't** round paper or the strip; radius belongs only to the action bar, outline buttons and banner (4px), the chip (pill) and the day arrows (circle).
- **Don't** tilt ink objects (action bar, tab bar, rebate, tray).
