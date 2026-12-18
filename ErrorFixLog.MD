# Error Fix Log

All reported bugs, root causes, affected files, and resolutions are tracked below so recurring issues can be diagnosed immediately.

---

## 19-12-2026 | 12.14 AM — Missing 404 Page Not Found View & Stale Old-Website Indexed URLs (`Soft 404`)
- **Issue:** Visiting unknown URLs (including ~75 stale cached URLs from the previous WordPress website in Google Search) rendered a blank middle `<main>` area with `index, follow` metadata instead of a proper `404` page or redirect.
- **Root Cause:** `<Routes>` in `src/App.jsx` lacked a catch-all `*` route, and `applyRouteSeoAndTrackPage()` defaulted unknown paths to `/` canonicals.
- **Fix:** Added branded `src/views/NotFound.jsx` (`<Route path="*" />`) with `noindex, follow` meta handling, mapped common legacy slugs (`/about-us`, `/contact-us`, `/services`, `/our-products`, `/gallery`, `/plants`) via `301` / `<Navigate replace />`, and returned HTTP `410 Gone` for old `/wp-*` paths in `docker/nginx/default.conf`.

---

## 08-12-2026 | 04.40 PM — Chat Widget Missing Grade/Qty/Address Fields in Email & Clipped Quote Modal Close Button
- **Issue:**
  1. Emails sent via `WhatsAppWidget.jsx` displayed `Not specified` for Grade, Quantity, and Delivery Address, and hardcoded `microconcrete21@gmail.com` as the customer's Email Address.
  2. In `QuoteModal.jsx`, `.quote-modal-close` (`position: absolute`) scrolled half off the top edge when submitting, and post-submit kept the empty form open without Call / WhatsApp / Close buttons.
- **Fix:**
  1. Added `Email`, `Concrete Grade`, `Quantity (Cu.m)`, and `Site Address` inputs to `WhatsAppWidget.jsx` and removed the hardcoded `microconcrete21@gmail.com` placeholder.
  2. Converted `.quote-modal-topbar` in `src/index.css` to a sticky flex header so `✕` never clips, and added a post-submit confirmation screen with **Send Details on WhatsApp** (pre-filled with all collected fields via `buildWhatsAppEnquiryUrl`), **Call +91 75502 53167**, and **Close** across `QuoteModal.jsx`, `WhatsAppWidget.jsx`, and `ContactForm.jsx`.

---

## 08-12-2026 | 04.21 AM — Distorted Floating WhatsApp SVG Icon (`WhatsAppWidget.jsx`)
- **Issue:** Floating WhatsApp button rendered a lopsided outer ring (thin top-left, fat bottom-right crescent) and a sharp pointed spike on the phone receiver icon.
- **Root Cause:** Hardcoded `<svg>` paths in `src/components/WhatsAppWidget.jsx` had an offset inner-circle origin (`(11.52, 10.70)` vs `(12.01, 12.01)`) and a negative-sign bezier typo (`-.147-.53`) in the handset path.
- **Fix:** Replaced the malformed `<svg>` paths in `src/components/WhatsAppWidget.jsx` with the official concentric WhatsApp vector glyph (`viewBox="0 0 448 512"`).

---

## 04-12-2026 | 03.06 PM — Mix Calculator Wrong Volume on Stairs (`38.56 m³`) & Mixed-Unit Precision Issues
- **Issue:** On `/calculator`, switching tabs or using mixed units (`cm`, `m`, `ft`, `in`) produced inflated or inconsistent volumes (e.g., `Stairs` showing `38.56 m³ / ~6 Trucks` for a 10-step residential staircase, and small `cm`/`in` dimensions rounding to `0 m³` while displaying non-zero `ft³`).
- **Root Causes:**
  1. `quantity` was stored as a single shared state across all 5 tabs, so clicking a multi-unit preset like `Square Footing (5×5×1.5 ft × 8)` on Tab 1 silently multiplied `Stairs` by `8`.
  2. `stairs` calculated a solid ground-filled concrete block beneath the entire `1.5m`-high landing (`4.59 m³` net per flight) instead of an IS 456 RCC waist-slab staircase (`1.09 m³` net per flight), and missed 1 step when `platformDepth = 0`.
  3. Hardcoded `.toFixed(2)` truncated `< 0.05 m³` mixed-unit volumes (`cm`/`in`/`mm`) to `0`, and `mm` (`0.001 m`) was missing from `UNIT_OPTIONS`.
- **Fix:** Updated `src/views/MixCalculator.jsx` with independent per-tab `qty` state, all 6 independent units (`m`, `cm`, `mm`, `ft`, `in`, `yd`) with live `= m` hints and metric formula verification, IS 456 **RCC Waist-Slab Staircase** default (+ **Solid Ground-Supported Steps** toggle with corrected `platformDepth = 0` step math), exact `1 / 0.3048³` & `1 / 0.9144³` constants, Net `m³` + `ft³` display, and adaptive `formatVol()` precision (`2–4` decimals).

---

## 28-11-2026 | 10.10 AM — Vercel `404 NOT_FOUND` When Refreshing Sub-Routes (`/calculator`, etc.)
- **Issue:** Refreshing or opening `/calculator` directly on `micro-redy-mix-chennai.vercel.app` returned Vercel's `404 NOT_FOUND` error page.
- **Root Cause:** `public/.htaccess` only applies to Apache servers; Vercel requires a root `vercel.json` SPA rewrite configuration for React Router (`BrowserRouter`) routes.
- **Fix:** Created `vercel.json` with `rewrites` routing `/((?!api/).*)` to `/index.html`.

---

## 28-11-2026 | 10.02 AM — WhatsApp Support Chat Popup Not Scrolling & MixCalculator Empty Input Gap
- **Issue 1 (WhatsApp Chat Scroll):** Unable to scroll down inside the desktop `WhatsAppWidget` popup (`Micro ReadyMix Support`) to reach file upload and Send button.
  - **Root Cause:** Global `Lenis({ smoothWheel: true })` in `src/App.jsx` intercepted wheel/trackpad scroll events because `.whatsapp-widget` / `.widget-body` lacked `data-lenis-prevent`.
  - **Fix:** Added `data-lenis-prevent`, `onWheel={(e) => e.stopPropagation()}`, and `overscroll-behavior: contain` in `src/components/WhatsAppWidget.jsx` and `src/index.css`.
- **Issue 2 (MixCalculator Dead Space):** Large empty vertical gap appeared above `LENGTH (L)` on `/calculator`, pushing CTA buttons below the viewport fold.
  - **Root Cause:** `.calc-grid` in `src/index.css` had `align-items: center`, vertically centering the shorter left input column against the taller right result card, compounded by a full-width top `.calc-shape-header`.
  - **Fix:** Redesigned `src/views/MixCalculator.jsx` & `.calc-*` styles in `src/index.css` into a top-aligned (`align-items: start`) 2-column engineering cockpit with an integrated blueprint + quick-presets card on the left and a compact sticky output card on the right.

---

## 28-11-2026 | 08.15 AM — Bright White Background After Hero Video Play
- **Issue:** After the second video zoomed onto the green silo banner, it faded to a bright white studio background (`#EAEAEA`) behind the logo, clashing with the `#111317` dark theme and navbar.
- **Root Cause:** Source clip `Slow_motion_camera_movement_logo_b2a049a2_1080p.mp4` fades to a white end-card after ~64% duration, and `Hero.jsx` also tied `overlayOpacity` to text `opacity` between Slides 1 & 2.
- **Fix:** Updated `scripts/extract_frames.py` to transition directly from the silo banner (`64%`) onto a `#111317` dark charcoal background card featuring the official `src/assets/logo.png`, and kept `bgOverlay` continuously dark (`0.90`) across post-video slides in `src/components/Hero.jsx`.

---

## 28-11-2026 | 08.08 AM — Duplicate `height` Key Warning in `Hero.jsx`
- **Issue:** Vite / Oxlint warning `Duplicate key "height" in object literal` at `src/components/Hero.jsx` (`style={{ height: '100vh', height: '100dvh', ... }}`).
- **Root Cause:** Inline React style object declared `height` twice (`100vh` and `100dvh`), whereas CSS class `.hero-sticky-container` in `src/index.css` already provides the `100vh` -> `100dvh` progressive fallback.
- **Fix:** Removed duplicate inline `height` properties from `src/components/Hero.jsx`, relying cleanly on `.hero-sticky-container`.
