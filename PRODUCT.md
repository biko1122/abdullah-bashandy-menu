# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

(The same React/Vite code is planned to ship later as an Android app through Capacitor, so every screen is designed mobile-first and app-like. Its design language stays the brand's own, not native Material.)

## Users

Two groups in roughly equal measure:
- Regulars from El Mounira / Qasr El Eini who know the shop and want to reorder fast from a phone, often the same items every time.
- New customers who are hearing of the shop for the first time and need to understand within seconds what it is and that ordering is easy.

Everything is in Egyptian Arabic, RTL. Most visits are on a phone.

## Product Purpose

The online ordering front of عبد الله بشندي, an Egyptian street-food restaurant (foul, falafel/ta'meya, sandwiches, grill, crepe, boxes, omelettes). Customers browse the full live menu (~318 items in 11 sections), build a selection and place a delivery order, paid in cash on delivery. Success means an order that reaches the restaurant's receiving screen correctly, with no phone call needed.

## Positioning

A Cairo shop with a printed menu people already know (since 1948 per the logo, single location, "no other branches"). The site is that printed menu made orderable: the same burgundy, gold and amber, the same seigaiha fan pattern, the same section names and prices.

## Operating Context

- Menu and prices come live from the backend API; a static file is the fallback.
- Ordering hours are 6:00 to 1:00 after midnight, Cairo time. Outside them ordering is closed and the site says so.
- Delivery only (pickup hidden). Delivery fee is decided by the restaurant by phone, shown as "بيحددها المطعم".
- 37 dine-in-only dishes (names start with «طلب») are shown but cannot be ordered.
- Orders arrive at the restaurant on a receiving screen (tablet today, a PC app later).
- Complaints page exists (/complaint).
- WhatsApp ordering and WhatsApp contact are being removed.

## Capabilities and Constraints

- Routes: home, menu (with section filter and search), checkout, complaint.
- Selection (cart) with quantities and per-item choices; favorites.
- No item photographs: the restaurant decided items show name, description and price only. A few atmosphere photos exist (hero, shopfront, category shots).
- Prices are integers in piastres on the backend; the front sends sku + quantity + choices only.
- Planned: a "my orders" screen for order status, since WhatsApp notifications are going away.

## Brand Commitments

- Palette from the printed menu: burgundy ground #4a0909, gold #d9a94e, amber #e8862a for section titles, cream text #f8f0e6.
- Seigaiha (overlapping fans) background pattern and the gold ornament band, both hand-built SVG in src/assets/.
- Logo emblem and mark (src/assets/brand/) stay. The display typeface for the name may change.
- Voice: short, plain Egyptian Arabic. No filler copy, no marketing paragraphs.

## Evidence on Hand

- Real menu data: src/data/menu.js and the live API.
- Logo: src/assets/brand/logo.svg, logo-mark.svg, logo-emblem.png.
- Photos: src/assets/images/hero/hero-main.jpg, atmosphere/shopfront.jpg, categories/*.jpg.
- Address: 31 ش الشيخ علي يوسف، المنيرة، القصر العيني، القاهرة. Phone 02 27922867 (Cairo landline; tel:+20227922867).
- No testimonials, ratings or press: do not invent any.

## Product Principles

1. Ordering first: every screen moves toward adding an item or sending the order.
2. The printed menu, orderable: familiar to regulars at a glance.
3. Say it once, briefly: cut anything that repeats or decorates with words.
4. Phone first: thumb reach, sticky actions, fast on weak connections.
5. Honest states: closed hours, dine-in-only items and delivery fees are always clear.

## Accessibility & Inclusion

Arabic RTL throughout; readable sizes for older customers; 44px touch targets; contrast on the burgundy ground must hold for body text.
