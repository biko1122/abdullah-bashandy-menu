---
name: عبد الله بشندي
description: The shop's printed menu and the cashier's slip, made orderable.
colors:
  background: "#4a0909"
  bg-deep: "#360606"
  primary: "#e8862a"
  primary-deep: "#c96a12"
  on-primary: "#2b1010"
  accent: "#d9a94e"
  accent-soft: "#f2c873"
  herb: "#9ac47c"
  text: "#f8f0e6"
  text-soft: "#e6d2c2"
  muted: "#cda89a"
  border: "rgba(217, 169, 78, 0.26)"
  border-strong: "rgba(217, 169, 78, 0.5)"
  dots: "rgba(217, 169, 78, 0.45)"
  slip: "#fbf6ee"
  slip-ink: "#2b1010"
  slip-soft: "#7d5a50"
  slip-rule: "rgba(43, 16, 16, 0.2)"
  slip-error: "#b3261e"
typography:
  display:
    fontFamily: "'El Messiri', 'Almarai', serif"
    fontSize: "clamp(2.6rem, 11.5vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1.08
  headline:
    fontFamily: "'El Messiri', 'Almarai', serif"
    fontSize: "clamp(1.6rem, 5.5vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "'El Messiri', 'Almarai', serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "'Almarai', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  menu-line:
    fontFamily: "'Almarai', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.04rem"
    fontWeight: 700
    lineHeight: 1.45
  price:
    fontFamily: "'Almarai', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.14rem"
    fontWeight: 800
    fontFeature: "tnum"
  label:
    fontFamily: "'Almarai', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "0.76rem"
    fontWeight: 700
rounded:
  radius: "12px"
  radius-lg: "16px"
  radius-pill: "999px"
  paper-top: "4px"
spacing:
  gutter: "clamp(1rem, 4.5vw, 2.5rem)"
  shell: "1200px"
  top-h: "60px"
  tab-h: "66px"
  peek-h: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.radius}"
    padding: "0.6rem 1.5rem"
    height: "52px"
  button-ink:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.radius}"
    padding: "0.6rem 1.5rem"
    height: "52px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.radius}"
    padding: "0.6rem 1.5rem"
    height: "52px"
  line-add:
    backgroundColor: "transparent"
    textColor: "{colors.accent-soft}"
    rounded: "{rounded.radius-pill}"
    size: "44px"
  line-qty:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.radius-pill}"
    size: "44px"
  input-slip:
    backgroundColor: "#ffffff"
    textColor: "{colors.slip-ink}"
    rounded: "{rounded.radius}"
    padding: "0.7rem 0.9rem"
    height: "50px"
  search-field:
    backgroundColor: "{colors.slip}"
    textColor: "{colors.slip-ink}"
    rounded: "{rounded.radius-lg}"
    height: "58px"
  slip:
    backgroundColor: "{colors.slip}"
    textColor: "{colors.slip-ink}"
    padding: "0 1.15rem 1.2rem"
  topbar:
    backgroundColor: "{colors.bg-deep}"
    textColor: "{colors.accent-soft}"
    height: "{spacing.top-h}"
  tabbar:
    backgroundColor: "{colors.bg-deep}"
    textColor: "{colors.muted}"
    height: "{spacing.tab-h}"
---

# Design System: عبد الله بشندي

## Overview

**Creative North Star: "البون — المنيو المطبوع وبون الكاشير"**

الموقع هو المنيو المطبوع بتاع المحل، بس بيتطلب منه. الأرضية بورجوندي المنيو بنقشة السيغايها (المراوح) نفسها، والأصناف سطور مكتوبة بخط Almarai كريمي، بنقط دهبي بتجري لحد السعر الدهبي، وعناوين الأقسام بخط El Messiri كهرماني. الطلب نفسه بيتكتب على ورقة بيضا دافية زي بون الكاشير: حبر غامق، خطوط متقطعة، وحافة مقطوعة.

The home page is the menu: no marketing landing, no hero photo, no product-card grid, no item photography. Density is that of a printed menu: many lines, scanned fast, price always on the same line as the name. Two materials only: the burgundy menu ground and the cream slip paper. Anything the customer is writing or reviewing (search, slip, checkout, item options, complaint) sits on paper; anything they are browsing sits on burgundy.

**Key Characteristics:**
- Burgundy ground (`background`) with the seigaiha pattern tiled behind everything.
- Menu lines with a dotted gold leader between name and price; no cards.
- Gold-ringed round add button that becomes a solid amber quantity disc.
- Warm-white slip paper with 2px dashed rules and a scalloped torn edge.
- El Messiri for the name and section titles only; Almarai for everything else.
- Arabic RTL, mobile-first, app-like: sticky top bar, sticky section strip, fixed tab bar and slip peek.

## Colors

The printed menu's own palette: deep burgundy, antique gold, amber, plus a thermal-paper cream for the order.

### Primary
- **Menu Amber** (`primary`): section titles, the quantity disc, the main button, active-tab icon, active underline in the section strip and top links, the tab badge. It marks "this is what you've picked / where you are".
- **Burnt Amber** (`primary-deep`): focus border on slip inputs.
- **Slip Ink on Amber** (`on-primary`): text on any amber fill.

### Secondary
- **Antique Gold** (`accent`): the ring of the add button and its hover fill, text selection, the search field's focus ring.
- **Pale Gold** (`accent-soft`): prices, the shop name in the top bar, hovered item names, focus outline, back links.

### Tertiary
- **Herb Green** (`herb`): the "open now" dot in the top bar, and nothing else.

### Neutral
- **Menu Burgundy** (`background`): the page ground under the seigaiha pattern; also the dark ink button on paper.
- **Deep Burgundy** (`bg-deep`): sticky chrome (top bar, section strip, tab bar).
- **Cream** (`text`), **Soft Cream** (`text-soft`), **Dusty Rose** (`muted`): text on burgundy in three steps: names, secondary copy, descriptions and inactive tabs.
- **Gold Hairline** (`border`, `border-strong`, `dots`): every rule on burgundy is gold at low alpha; `dots` is reserved for the dotted leaders.
- **Slip Paper** (`slip`), **Slip Ink** (`slip-ink`), **Slip Pencil** (`slip-soft`), **Slip Rule** (`slip-rule`): the paper world: ground, text, secondary text, and dashed rules/borders.
- **Slip Error** (`slip-error`): field errors and alert titles on paper only.

### Named Rules
**The Gold Hairline Rule.** On burgundy, every line, border and divider is gold at alpha (`border`, `border-strong`, `dots`), never grey and never opaque.

**The Two Grounds Rule.** Text colors belong to their ground: `text`/`muted` on burgundy, `slip-ink`/`slip-soft` on paper. Never put burgundy-world text on the slip or the reverse.

## Typography

**Display Font:** El Messiri 700 (with Almarai, serif)
**Body Font:** Almarai 400 / 700 / 800 (with system-ui, Segoe UI, sans-serif)

**Character:** El Messiri carries the calligraphic shop-sign voice in very few places; Almarai does the work of a clean printed menu. Both are self-hosted via @fontsource (Arabic + Latin subsets) so the Android app renders offline.

### Hierarchy
- **Display** (El Messiri 700, `clamp(2.6rem, 11.5vw, 4.6rem)`, 1.08): the shop name on the menu page only. Checkout title uses a smaller sibling (`clamp(2.1rem, 8vw, 2.9rem)`).
- **Headline** (El Messiri 700, `clamp(1.6rem, 5.5vw, 2.1rem)`, 1.25): menu section titles in amber, followed by a gold hairline that fills the row.
- **Title** (El Messiri 700, 1.2–1.45rem): slip heading, slip grand total (1.35rem), checkout box titles, top-bar name (1.22rem).
- **Menu line** (Almarai 700, 1.04rem, 1.45): item names. Descriptions under them are Almarai 400, 0.84rem, `muted`.
- **Price** (Almarai 800, 1.14rem, tabular numerals): prices and totals; the currency unit is a small 400-weight suffix.
- **Body** (Almarai 400, 16px, 1.7): running copy; hero lead capped at 34ch.
- **Label** (Almarai 700, 0.76–0.95rem): tab labels, section strip, form labels, status chip.

### Named Rules
**The Two Voices Rule.** El Messiri appears only on the shop name, section titles, sheet/box titles and the slip total. Item names, prices, buttons and labels are always Almarai.

**The Tabular Price Rule.** Every number that a customer compares or adds up uses tabular numerals (`.num`).

## Layout

One centered column inside `.shell` (max `shell` 1200px plus `gutter` on each side). Mobile is the primary layout: sticky top bar (`top-h` 60px), a sticky horizontally-scrolling section strip under it (52px, edges fade with a mask to hint at more), a fixed bottom tab bar (`tab-h` 66px, four tabs, safe-area aware) and the slip peek bar (`peek-h` 64px) sitting directly above it. Content pads its bottom by `peek-h` so the slip never covers the last line.

At 960px and up the tab bar disappears, top-bar links appear, a 4-column dotted-leader section index sits under the search, and the menu becomes a two-column grid: menu lines in CSS `columns: 2` on the start side, the slip sticky in a 360px column beside it. Sheets become centered modals (or a side drawer) from 768px.

Spacing is rem-based and local to each component rather than a global scale. Touch targets are 44px minimum; primary buttons and inputs are 50–52px tall; menu lines are at least 58px.

## Elevation & Depth

Depth is material, not decorative: the burgundy ground is flat; paper floats above it. Shadows are dark and warm-neutral (pure black at alpha, never colored glows) and appear only under paper and primary buttons.

### Shadow Vocabulary
- **Paper lift** (`--shadow`: `0 4px 10px rgba(0,0,0,0.28), 0 14px 34px rgba(0,0,0,0.32)`): checkout paper boxes.
- **Sheet** (`--shadow-lg`: `0 10px 24px rgba(0,0,0,0.38), 0 26px 60px rgba(0,0,0,0.45)`): item modal and drawers.
- **Slip drop** (`drop-shadow(0 20px 40px rgba(0,0,0,0.45))`): the desktop slip, as a filter so the torn edge casts too. On mobile, `0 -10px 30px rgba(0,0,0,0.42)` lifts the peek bar.
- **Button** (`0 6px 16px rgba(0,0,0,0.28), 0 14px 30px rgba(0,0,0,0.2)`): primary buttons; collapses on press.

### Named Rules
**The Paper Floats Rule.** Only paper and primary buttons cast shadows. Menu lines, chrome bars and section titles are flat on the ground.

## Shapes

Soft but not bubbly. Interactive controls use 12px (`radius`); paper surfaces and the search field use 16px (`radius-lg`); round controls (add, quantity, steppers, close) are full circles; tags and badges are pills. The desktop slip has nearly square top corners (4px) and a scalloped torn bottom edge (`.torn`: 16px repeat, 7px bites) because it is a cut receipt, not a card. Dashed lines (2px `slip-rule`) divide paper; dashed 1–1.5px gold outlines mark non-orderable tags and the closed notice.

## Components

### Buttons
- **Shape:** gently rounded (12px), 52px tall, Almarai 700 1.02rem.
- **Primary:** amber fill, slip-ink text, soft dark shadow. Hover lightens to `#f0973f` and lifts 1px; active presses down 1px with a tighter shadow.
- **Ink (on paper):** burgundy fill, cream text; used for the send action on the slip and checkout.
- **Ghost:** transparent with a 1.5px inset `border-strong` ring; hover tints gold at 10%.
- **Disabled:** 50% opacity, no lift.

### Menu Line (signature)
- The whole label (name, leader, price, description) is one tappable button that wraps like printed text: each word of the name is its own inline item on a shared baseline (word gap 0.28em), followed by a tail that keeps the 2px dotted gold leader and the pale-gold price together.
- The leader always starts after the name's last word and stretches to the price, even when the name wraps to two lines. The tail is at least 4.6rem wide, so if it can't fit on the name's last line, leader and price drop to their own line as one unit. The price never separates from its leader.
- An optional description takes a full line below (Almarai 400, 0.84rem, `muted`). The round control sits outside the label, at the end of the row.
- Hovering the label turns the name's words pale gold.
- **Add:** 44px circle, 1.5px `accent` ring, pale-gold plus; hover fills gold. Becomes the **quantity disc** (solid amber, 800-weight count) once the item is in the slip.
- Adding an item flashes the line amber for 0.6s (`mline-bump`); reduced motion skips it.
- Sold-out and dine-in-only items show a dashed pill tag instead of the button and drop the whole label to 55% opacity.

### Slip (signature)
- Warm paper, slip-ink text. Mobile: fixed above the tab bar, collapsed to the 64px peek (grip, title, count, total) and expanding to `min(76svh, 640px)` over a dark backdrop. Desktop: sticky beside the menu with a torn edge and drop shadow.
- Lines: pill stepper (34px round buttons), name + options, line sum. Totals sit under a 2px dashed rule; the grand total is El Messiri 1.35rem.

### Inputs / Fields
- **Style:** on paper only. White fill, 1.5px `slip-rule` border, 12px radius, 50px min height.
- **Focus:** border turns `primary-deep` with a 3px amber halo at 20%.
- **Error:** border and message in `slip-error`; alerts are a pale red panel with a `slip-error` title.
- **Search:** the hero search is a 58px cream field with a 16px radius and deep shadow; focus adds a 3px gold ring.

### Navigation
- **Top bar:** deep burgundy, gold hairline under it, emblem plus El Messiri name in pale gold, and an open/closed status with a green (open) or amber (closed) dot. Desktop adds text links with an amber underline for the active route.
- **Section strip:** deep burgundy sticky row; muted Almarai 700 labels; the active section turns pale gold with a 3px amber underline.
- **Tab bar (mobile):** four equal tabs, muted labels; active tab turns cream with an amber icon; the slip count is an amber pill badge.

### Sheets
- Paper panel with `--shadow-lg`. Mobile: bottom sheet with 16px top corners, grab handle and a dashed-rule footer. Tablet/desktop: centered modal (max 560px) or side drawer (430px). Close is a 44px ringed circle that fills burgundy on hover.

## Do's and Don'ts

### Do:
- **Do** keep the order (search, slip, checkout, item options, forms) on `slip` paper with `slip-ink` text, and browsing on the burgundy ground.
- **Do** draw every rule on burgundy in gold alpha (`border`, `border-strong`, `dots`) and every rule on paper as a 2px dashed `slip-rule`.
- **Do** connect name and price with the dotted leader on any priced list.
- **Do** keep touch targets at 44px or more and primary actions at 52px.
- **Do** run motion on `--ease` (`cubic-bezier(0.16, 1, 0.3, 1)`) with `--fast` 160ms for state changes and `--normal` 300ms for sheets; respect reduced motion.

### Don't:
- **Don't** put item photos, hero photography or product cards in front of the menu; the menu lines are the content.
- **Don't** use El Messiri for item names, prices, buttons or labels.
- **Don't** use grey borders or colored glow shadows on burgundy.
- **Don't** load fonts from a CDN; they are self-hosted so the app works offline.
