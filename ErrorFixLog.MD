# Error Fix Log

All reported bugs, root causes, affected files, and resolutions are tracked below so recurring issues can be diagnosed immediately.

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
