# Error Fix Log

All reported bugs, root causes, affected files, and resolutions are tracked below so recurring issues can be diagnosed immediately.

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
