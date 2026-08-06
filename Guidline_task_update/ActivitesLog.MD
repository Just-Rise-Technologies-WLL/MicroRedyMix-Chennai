### [2026-08-06] CSS position:sticky Viewport Pinning Restoration
* **Root Cause**: `overflow-x: hidden !important` on `html` and `body` in `src/index.css` was disabling CSS `position: sticky` viewport tracking across browser engines.
* **Fix**:
  1. Updated `src/index.css`:
     - Replaced `overflow-x: hidden !important` with `overflow-x: clip` on `html` and `body`.
     - Removed `contain: layout style` from `.hero-scroll-wrapper`.
  2. Updated `src/components/Hero.jsx`:
     - Added explicit inline `position: sticky; top: 0; height: 100vh; height: 100dvh; overflow: hidden;` to `.hero-sticky-container`.
     - Result: **The hero section pins 100% reliably at top: 0 while scrolling through the 120-frame video animation on all web & mobile browsers**.













