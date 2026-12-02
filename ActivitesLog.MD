# Activities Log

Chronological log of features, UI updates, and architectural changes.

---

## 02-12-2026 | 11.15 AM — Replaced All AI Photos with Real `Ref Image` Photos & Updated Contact Numbers
- **Added:** `scripts/convert_ref_images.py` — Converted all 7 authentic Micro Concrete site/plant/lab photos from `Ref Image/` into optimized `.webp` assets (`real_batching_plant.webp`, `real_site_mixers.webp`, `real_testing_lab.webp`, `real_site_pumping.webp`, `real_fleet_yard.webp`, `real_jcb_ramp.webp`, `real_aggregate_bays.webp`), regenerated `public/og_share.png` (`1200×630`) with the real fleet photo and `microreadymixconcrete.com`, and removed all old AI placeholder images.
- **Updated:** `Hero.jsx`, `About.jsx`, `Products.jsx`, `MixCalculator.jsx`, and `Infrastructure.jsx` (including a new 4-card Plant & Site Operations Gallery showcasing the remaining facility photos).
- **Updated Contact Numbers Across 8 Files:** Set **Enquiry / WhatsApp** to `+91 75502 53167`, **Unit I (Poonamallee)** to `+91 89258 66400`, and **Unit II (Mambakkam)** to `+91 89258 66391` across `ContactForm.jsx`, `QuoteModal.jsx`, `Home.jsx`, `About.jsx`, `WhatsAppWidget.jsx`, `App.jsx`, `index.html`, and `api/contact.php`.

---

## 02-12-2026 | 10.55 AM — Brand Color Theme Overhaul: Crisp White + Dark Olive Green + Brand Orange
- **Added:** `scripts/recolor_logo_olive.py` — Recolored the gray portion of `src/assets/logo.webp` (`logo.png`) and `public/favicon.png` to authentic **Dark Olive Green (`#284023`)** while keeping white typography and vibrant orange `CONCRETE` intact.
- **Updated:** `src/index.css`, `src/App.jsx`, `src/components/Hero.jsx`, `src/views/Home.jsx`, `src/views/About.jsx`, `src/views/Products.jsx`, `src/views/MixCalculator.jsx` — Replaced all cold black/charcoal (`#111317` / `#090A0D`) surfaces with the brochure-matched **Warm White (`#F8FAF6` / `#FFFFFF`) + Soft Sage-Olive (`#EEF3EC`) + Deep Olive Green (`#1E3822`) + Brand Orange (`#E87712`)** palette across Navbar, Hero overlay, Cards, Calculator cockpit, Quote Popup, Page Loader, and Footer.

---

## 28-11-2026 | 10.10 AM — Added `vercel.json` SPA Rewrite Config
- **Added:** `vercel.json` — Configured SPA rewrite rule (`"source": "/((?!api/).*)"` -> `"/index.html"`) to prevent `404 NOT_FOUND` on direct navigation or page refresh across all React Router routes on Vercel while preserving `public/.htaccess` for Apache/cPanel.

---

## 28-11-2026 | 10.02 AM — Mix Calculator Cockpit Redesign & WhatsApp Chat Scroll Fix
- **Updated:** `src/views/MixCalculator.jsx` & `src/index.css` — Redesigned `/calculator` into a flush top-aligned (`align-items: start`) 2-column cockpit eliminating the empty gap above input fields, embedding the SVG blueprint + 1-click site presets (`5" Roof Slab`, `12" Pillar`, etc.) directly in the left column, and pairing it with a compact sticky result & enquiry card that fits cleanly above the laptop fold.
- **Updated:** `src/components/WhatsAppWidget.jsx` & `src/index.css` — Added `data-lenis-prevent`, wheel event isolation, and `overscroll-behavior: contain` so desktop WhatsApp chat form scrolls smoothly with mouse wheel and MacBook trackpad.

---

## 28-11-2026 | 09.25 AM — `Decode` Dual-Tier WebP & 60fps LERP Scroll-Canvas Optimization
- **Updated:** `scripts/extract_frames.py` & added `scripts/optimize_assets.py` — Converted all 180 hero scroll frames into Dual-Tier WebP (`public/video-frames-low/*.webp` at `480×270` + `public/video-frames/*.webp` at `1280×720` HD), converted all 6 `src/assets/` PNGs to `.webp`, and converted all 33 raster client logos in `public/client-logos/` to `.webp`.
- **Updated:** `src/components/Hero.jsx` — Implemented Priority-1 standalone first-frame paint, throttled 6-connection low-res batch streaming, gentle 4-connection background HD upgrade streaming (`hd || low`), 60fps inertial LERP frame smoothing (`0.18`), and direct DOM ref updates eliminating React `setState` re-renders during scroll.
- **Updated:** `src/components/PageLoader.jsx` — Bound preloader progress bar (`0% -> 100%`) to real Tier-1 frame download events with silky RAF LERP interpolation and a `2.4s` safety fallback.
- **Updated:** `Navbar.jsx`, `Home.jsx`, `About.jsx`, `Products.jsx`, `MixCalculator.jsx`, `Infrastructure.jsx` — Switched all image imports/paths to `.webp` with `loading="lazy"` and `decoding="async"`.

---

## 28-11-2026 | 09.11 AM — Hero Video 2 Swapped to 2.8s Plant Pan (`Option B` Direct Dark Overlay)
- **Updated:** `scripts/extract_frames.py` — Replaced Video 2 with `Camera_panning_revealing_logo_9f0c5a49_t0-2.8_1080p.mp4` (`Frames 1..102` Truck Moving -> `Frames 103..120` Optical Zoom-In Transition -> `Frames 121..180` Live Plant Camera Pan) without a standalone logo end-card.
- **Updated:** `src/components/Hero.jsx` — Tuned scroll timeline (`0.62 -> 1.00`) so the `0.92` dark background overlay fades in immediately upon completing Video 2 and stays continuously dark across Slides 2 & 3.

---

## 28-11-2026 | 08.31 AM — Trusted Clients Logo Grid with One-by-One Smooth Staggered Animation
- **Added:** `scripts/prepare_client_logos.py` & `public/client-logos/` — Deduplicated and normalized all 34 unique client logos from `Client Logo/` (filtered `thumb.avif` and 3 duplicate format pairs, trimmed excess whitespace margins, downsampled oversized images to `<= 420x240` for smooth 60fps rendering).
- **Updated:** `src/views/Home.jsx` & `src/index.css` — Replaced text chips in `#clients` with a responsive uniform white-card client logo grid triggered by an `IntersectionObserver` that reveals each card one-by-one (`55ms` sequential stagger, `cubic-bezier(0.22, 1, 0.36, 1)`) with instant hover lift/glow.

---

## 28-11-2026 | 08.15 AM — Dark Background End-Card & Post-Video Overlay in Hero Scroll
- **Updated:** `scripts/extract_frames.py` — Replaced the white end-card fade in Video 2 (`frames 147–180`) with a `#111317` luxury dark charcoal background + warm ambient spotlight displaying the official `src/assets/logo.png`.
- **Updated:** `src/components/Hero.jsx` — Decoupled post-video `bgOverlay` from slide text transitions so the background remains continuously dark after the video finishes.

---

## 28-11-2026 | 08.08 AM — Home Hero Scroll Video Replacement (2-Video Zoom-In Transition)
- **Updated:** `scripts/extract_frames.py` — Built a two-video scrollytelling frame pipeline backing up previous frames to `public/video-frames-backup/` and combining `Truck_moving_in_arrow_direction_275d3de9_t0-6.2_1080p.mp4` + optical zoom-in transition + `Slow_motion_camera_movement_logo_b2a049a2_1080p.mp4` into `180` optimized 16:9 JPEG scroll frames (`public/video-frames/frame_001.jpg` … `frame_180.jpg`) and `public/video/combined_hero_scroll.mp4`.
- **Updated:** `src/components/Hero.jsx` & `src/index.css` — Set `TOTAL_FRAMES = 180`, adjusted scroll track height to `420vh`, tuned keyframe timeline (`0.07 -> 0.66` unobstructed scrubbing + clean logo hold), strengthened dark overlay contrast over the final white logo frame for Slides 2 & 3, and resolved the duplicate `height` inline style warning.

---

## 28-11-2026 | 06.16 AM — Multi-Shape Concrete Mix Calculator Upgrade (Calculator.net Formulas)
- **Updated:** `src/views/MixCalculator.jsx` — Upgraded from a single rectangular formula to all 5 Calculator.net structural geometries:
  1. Slabs, Square Footings, Beams, or Walls ($l \times w \times h \times q$)
  2. Hole, Round Column, or Pile Footings ($\pi r^2 h \times q$)
  3. Circular Slab or Hollow Tube / Ring ($\pi (R_1^2 - R_2^2) h \times q$)
  4. Curb & Gutter Barrier ($[c_d(c_h + f_t) + g_w f_t] \times l \times q$)
  5. Solid Concrete Staircase & Landing ($w \times q \times [\sum_{i=1}^{n-1}(r \cdot i \cdot s) + p \cdot n \cdot s]$)
- **Added:** Per-input unit conversion (`m`, `cm`, `ft`, `in`, `yd`), `Quantity` multiplier, inline SVG dimension blueprints, multi-unit outputs (`Cu.m`, `Cu.ft`, `Cu.yd`, Wet Weight in Tons/kg, Transit Mixer Loads), and a **Combined Project Estimate List** that sends itemized multi-structure totals directly to `QuoteModal`.
- **Updated:** `src/index.css` & `TechnicalDocument.md`.

---

## 28-11-2026 | 06.10 AM — Contact Us Page & "Get a Quote" Popup Modal
- **Added:** `src/context/QuoteModalContext.jsx` and `src/components/QuoteModal.jsx` to provide a global glassmorphism **"Get a Quote"** popup modal (`z-index: 2000`, `data-lenis-prevent` scroll isolation, `ESC` & backdrop close, pre-fill support, and submission to `POST /api/contact.php`).
- **Updated:** `src/components/Navbar.jsx` — Added **Contact Us** (`/contact`) navigation link and converted **Get a Quote** CTA into a popup trigger.
- **Updated:** `src/App.jsx` — Wrapped app in `QuoteModalProvider`, mounted `<QuoteModal />`, and added **Contact Us** link in Footer Quick Links.
- **Updated:** `src/components/ContactForm.jsx` — Retained existing `/contact` layout and updated heading & SEO metadata to **Contact Us**.
- **Updated:** `src/views/Home.jsx` & `src/views/MixCalculator.jsx` — Connected *"Request Instant Quote"* and *"Send Order Enquiry"* (with pre-filled volume, grade, and dimensions) to open the Quote Popup Modal.
- **Updated:** `src/index.css` — Added `.quote-modal-*` styles and responsive `.nav-menu` spacing so all navbar items fit cleanly across desktop and mobile viewports.
- **Initialized:** `TechnicalDocument.md`, `ErrorFixLog.MD`, and `ActivitesLog.MD`.
