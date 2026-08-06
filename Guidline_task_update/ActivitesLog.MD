### [2026-08-06] Full-Bleed Canvas Viewport Resolution Fix
* **Issue**: Canvas `drawCoverImage` was using scaled physical DPI width/height parameters resulting in lower half of screen remaining black on high-DPI displays.
* **Fix**:
  1. Updated `src/components/Hero.jsx`:
     - Modified `drawCoverImage` to query `ctx.canvas.width` and `ctx.canvas.height` directly.
     - Normalized `canvas.width` and `canvas.height` to window viewport dimensions.
     - Result: **100% full-bleed canvas coverage from top to bottom on all desktop and mobile displays with zero black spaces**.












