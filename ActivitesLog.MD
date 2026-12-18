# Activities Log

Chronological log of features, UI updates, and architectural changes.

---

## 19-12-2026 | 12.14 AM — Added Branded `404 Page Not Found` View, Old-Website `301`/`410` Cleanup & `llms.txt` AI Fact Sheet
- **Added:** `src/views/NotFound.jsx` & `public/llms.txt` — Branded `#2B4226`/`#F78C2A` 404 Page Not Found screen (`noindex, follow`) and machine-readable AI search specification file (`llms.txt`).
- **Updated:** `src/App.jsx`, `src/utils/analytics.js`, `docker/nginx/default.conf`, and `public/robots.txt` — Added `<Route path="*" />` & legacy slug redirects (`/about-us`, `/contact-us`, `/services`, `/gallery`, `/plants`), Nginx `410 Gone` rules for old `/wp-*` paths, and explicit AI crawler allow rules (`Google-Extended`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Bingbot`).

---

## 18-12-2026 | 06.21 PM — Updated Hero Scroll Video Frames to `Comp 1_2.mp4` (`?v=2` Cache Bust)
- **Updated:** `scripts/extract_frames.py`, `src/components/Hero.jsx`, `public/video-frames-low/*.webp`, and `public/video-frames/*.webp` — Moved `Comp 1_2.mp4` (`238` frames @ `30 FPS`) into `Ref Image/`, removed superseded `Truck_moving_forward_7c3902dc_1080p.mp4`, generated all `180` Dual-Tier `.webp` scroll frames, and bumped frame asset query string to `?v=2` in `Hero.jsx` so Cloudflare & repeat visitors immediately fetch the updated frames.

---

## 10-12-2026 | 08.28 AM — Added 4-District Rank-#1 SEO Landing Pages (`Chennai`, `Tiruvallur`, `Kanchipuram`, `Chengalpattu`) & GA4 `G-TP7V94DF11`
- **Added:** `src/views/ServiceArea.jsx` — 4 dedicated Local SEO landing pages (`/areas/chennai`, `/areas/tiruvallur`, `/areas/kanchipuram`, `/areas/chengalpattu`) covering key taluks & SIPCOT corridors (Avadi, Kakkalur, Sriperumbudur, Oragadam, Tambaram, Maraimalai Nagar, Kelambakkam, Siruseri OMR, ECR) with dynamic per-district `BreadcrumbList`, `Service`, and `FAQPage` JSON-LD schemas.
- **Updated:** `index.html`, `src/utils/analytics.js`, `public/sitemap.xml`, `src/App.jsx`, `src/views/Home.jsx`, `src/views/About.jsx`, `src/index.css`, and `.env.docker.example` — Embedded GA4 Measurement ID `G-TP7V94DF11` directly in `<head>`, added 4-District Supply Coverage cards on Home & Footer internal links, expanded `LocalBusiness` JSON-LD + `<noscript>` crawler fallback, and indexed all 4 `/areas/*` URLs in `sitemap.xml` (forms left untouched as requested).

---

## 08-12-2026 | 04.40 PM — Embedded Google Tag (`GTM-T2DH9W2R`), Full 7-Field Chat Widget & Post-Submit Call/WhatsApp/Close UX
- **Updated:** `index.html`, `src/utils/analytics.js`, `.env.docker.example`, and `.env.example` — Embedded official Google Tag (`GTM-T2DH9W2R`) right after `<head>` for instant Google Analytics verification + added `buildWhatsAppEnquiryUrl()` pre-filling all 7 enquiry fields into `wa.me/917550253167`.
- **Updated:** `QuoteModal.jsx`, `WhatsAppWidget.jsx`, `ContactForm.jsx`, and `src/index.css` — Added full 7-field enquiry collection inside `WhatsAppWidget.jsx`, fixed the sticky unclipped `✕` button on `QuoteModal.jsx`, and added post-submit confirmation cards with **Send Details on WhatsApp**, **Call Now**, and **Close** buttons across all 3 forms.

---

## 08-12-2026 | 03.54 PM — Added Smart Hybrid CAPTCHA (Self-Hosted HMAC + Cloudflare Turnstile) & 4-Layer Anti-Bot Shield
- **Added:** `src/components/SecurityCaptcha.jsx` — Reusable security component rendering the self-hosted HMAC-SHA256 math challenge (`GET /api/contact.php?action=challenge`) out of the box with 1-click refresh + invisible Honeypot (`website_url`), automatically upgrading to Cloudflare Turnstile whenever `VITE_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` are set in `.env`.
- **Updated:** `api/contact.php`, `QuoteModal.jsx`, `ContactForm.jsx`, `WhatsAppWidget.jsx`, `docker/entrypoint.sh`, `docker-compose.yml`, and `.env.docker.example` — Enforced 4 backend anti-spam layers (Honeypot trap, 3+ URL spam blocker, single-use replay-protected HMAC CAPTCHA / Turnstile verification, and 5-per-10-min IP rate limiter) and configured local git-ignored `.env` for Gmail App Password SMTP.

---

## 08-12-2026 | 03.23 PM — Added Complete SEO, XML/Image Sitemap, GA4, GTM, Google Ads & Meta/Facebook Pixel Tracking
- **Added:** `src/utils/analytics.js` & `public/tracking-config.js` — Unified SPA route canonical/OG updater and async analytics/pixel loader supporting Google Analytics 4 (`VITE_GA_ID`), Google Tag Manager (`VITE_GTM_ID`), Google Ads (`VITE_GADS_ID` / `VITE_GADS_LEAD_LABEL`), Meta/Facebook Pixel (`VITE_FB_PIXEL_ID`), Microsoft Clarity (`VITE_CLARITY_ID`), Google Search Console (`VITE_GSC_VERIFICATION`), and Meta Domain Verification (`VITE_FB_DOMAIN_VERIFICATION`).
- **Updated:** `index.html` (Canonical link, Chennai Geo tags, `@graph` JSON-LD with `LocalBusiness` + `OfferCatalog` + `FAQPage`), `public/sitemap.xml` (Google Image Sitemap + brochure PDF + `<lastmod>`), `public/robots.txt`, `src/App.jsx`, `QuoteModal.jsx`, `ContactForm.jsx`, `WhatsAppWidget.jsx`, and `MixCalculator.jsx` (conversion events for `Lead`, `Contact`, `ViewContent`, and `CustomizeProduct`).
- **Updated:** `docker/entrypoint.sh` (auto-strips spaces from Gmail App Passwords and injects runtime `/tracking-config.js` from `.env` on `docker compose up -d` without needing a rebuild), `docker/nginx/default.conf`, `docker-compose.yml`, `.env.docker.example`, and `.env.example`.

---

## 08-12-2026 | 04.21 AM — Fixed Floating WhatsApp Button SVG Vector Path
- **Updated:** `src/components/WhatsAppWidget.jsx` — Replaced the deformed hardcoded SVG paths with the official concentric WhatsApp vector icon (`viewBox="0 0 448 512"`).

---

## 08-12-2026 | 03.57 AM — Added Master Playbook Single-Container Docker Deployment (`127.0.0.1:8088`) & Pushed to GitHub
- **Added:** `Dockerfile` (multi-stage `node:20-alpine` Vite builder → single `php:8.4-fpm-bookworm` + `Nginx` + `Supervisor` + `msmtp` container), `docker/nginx/default.conf` (SPA fallback, `/up` healthcheck, `/api/*.php` FastCGI, `1y` hashed asset caching), `docker/supervisord.conf`, `docker/entrypoint.sh`, `docker-compose.yml` (`microreadymix_app` bound to `127.0.0.1:8088:80` with zero database coupling), `.dockerignore`, `.env.docker.example`, and `.env.example`.
- **Updated:** `api/contact.php` (reads `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME`, and `MAIL_TO_ADDRESS` from environment with full fallback to defaults) and `.gitignore` (excludes `.env` secrets while tracking `.env.docker.example` & `.env.example`).

---

## 04-12-2026 | 03.06 PM — Fixed Mix Calculator Multi-Unit Precision, Per-Tab Quantity & IS 456 RCC Stairs Formula
- **Updated:** `src/views/MixCalculator.jsx` — Isolated `qty` state per shape tab (preventing `× 8` preset leaks across tabs), added `mm` (`0.001 m`) alongside `m`, `cm`, `ft`, `in`, `yd` on every dimension field independently with live `= m` conversion hints and a live **Metric Check** bar, upgraded **Stairs** to default to true **IS 456 RCC Waist-Slab Staircase** geometry (`1.09 m³` net / `1.144 m³` with 5% waste for 10 steps instead of `38.56 m³`) while retaining a **Solid Ground-Supported Steps** option, and added adaptive decimal precision (`formatVol`) so small `cm`/`mm`/`in` values never round to `0` or drift between `m³`, `ft³`, and `yd³`.

---

## 04-12-2026 | 02.58 PM — Upgraded Mix Calculator Mixed-Unit Accuracy, `mm` Unit & IS 456 RCC Staircase Formula
- **Updated:** `src/views/MixCalculator.jsx`:
  1. Isolated `qty` per shape tab (`slab`, `column`, `tube`, `curb`, `stairs`) so presets/quantities never leak across tabs.
  2. Added `mm` (`0.001 m`) alongside `m`, `cm`, `ft`, `in`, `yd`, with live per-field `= m` conversion hints and a bottom **Metric Check** verification bar so any mixed-unit combination (`cm` + `m`, `ft` + `in`, `mm` + `m`) is transparently verified.
  3. Upgraded **Stairs** to default to **IS 456 RCC Waist-Slab Staircase** (`inclined waist slab + triangular steps + landing slab` -> `1.09 m³` net / `1.144 m³` w/ 5% waste for 10 steps) with a toggle for **Solid Ground-Supported Steps** (fixing the `platformDepth = 0` step-count bug).
  4. Added adaptive decimal formatting (`formatVol`) and Net (`0%` waste) `m³` + `ft³` display so small-unit tests never truncate to `0`.

---

## 04-12-2026 | 10.12 AM — Updated Hero Scroll Animation to `Truck_moving_forward_7c3902dc_1080p.mp4` (Option B)
- **Updated:** `scripts/extract_frames.py`, `public/video-frames-low/*.webp`, and `public/video-frames/*.webp` — Generated `180` Dual-Tier `.webp` scroll frames exclusively from `Ref Image/Truck_moving_forward_7c3902dc_1080p.mp4` (5 real Micro Concrete Ashok Leyland mixers parked in front of the green batching plant with center truck `TN 55 Y 7230` driving forward) without generating an extra `public/video/*.mp4` copy.
- **Removed:** Deleted both superseded root `.mp4` files (`Truck_moving_in_arrow_direction_275d3de9_t0-6.2_1080p.mp4` and `Camera_panning_revealing_logo_9f0c5a49_t0-2.8_1080p.mp4` — saving another `8.74 MB`).

---

## 04-12-2026 | 10.00 AM — Removed ~39.5 MB of Unused Photos, Videos & Legacy Assets
- **Removed from `public/` (`30.16 MB` saved in live `dist/` build):** Deleted `public/video/`, `public/video-frames-backup/`, `public/client_logo/`, `public/client-logos/avp-associates.webp`, `public/logo.png`, `public/logo_white_bg.png`, `public/favicon.svg`, and `public/icons.svg`, cutting production `dist/` size from `65.70 MB` down to `35.55 MB`.
- **Removed from `src/assets/`, Root & Source Folders (`9.35 MB` saved):** Deleted `src/assets/hero.png`, `vite.svg`, `react.svg`, `logo.png` (updated `convert_ref_images.py` & `recolor_logo_olive.py` to use `logo.webp`), superseded `Slow_motion_camera_movement_logo_b2a049a2_1080p.mp4`, 2 superseded `Ref Image/` JPEGs, and 5 duplicate/unused files in `Client Logo/`.

---

## 04-12-2026 | 09.30 AM — Replaced About Us Mixers Photo & Infrastructure Aggregate Bays Photo
- **Updated:** `scripts/convert_ref_images.py`, `src/assets/real_site_mixers.webp`, `src/assets/real_aggregate_bays.webp`, and `src/views/About.jsx`:
  1. Replaced `real_site_mixers.webp` with `Ref Image/Matching white concrete mixer drums.png` (matching white concrete drums on both Ashok Leyland mixers) across `About.jsx` and `Hero.jsx` Slide 2, with `objectPosition: 'center 75%'` on `About.jsx` for unclipped front-bumper framing.
  2. Saved the covered steel-roofed aggregate shed photo as `Ref Image/Covered aggregate storage bays.jpg` and converted it to `real_aggregate_bays.webp` for Card 4 (*Segregated Aggregate & M-Sand Bays*) on `/infrastructure`.

---

## 04-12-2026 | 08.37 AM — Calibrated Exact Brand Hex Codes (`#2B4226` Olive Green & `#F78C2A` Orange)
- **Updated:** `src/index.css`, `src/views/Home.jsx`, `api/contact.php`, `scripts/recolor_logo_olive.py`, and `scripts/convert_ref_images.py` — Applied exact official brand hex codes **`#2B4226`** (Green) and **`#F78C2A`** (Orange) across CSS variables, Hero overlay, Calculator result card, CTA banner, Footer, logo (`logo.webp` / `logo.png`), `favicon.png`, `og_share.png`, and PHP enquiry email header.

---

## 04-12-2026 | 07.30 AM — Added 2 New Client Logos (`Adhera Homes Pvt Ltd` & `Deejos`)
- **Updated:** `scripts/prepare_client_logos.py` & `public/client-logos/` — Normalized near-white backgrounds to pure `#FFFFFF`, trimmed outer margins, and generated lightweight `.webp` logos (`adhera-homes-pvt-ltd.webp` and `deejos.webp`) from `New logo/`.
- **Updated:** `src/views/Home.jsx` — Added **Adhera Homes Pvt Ltd** and **Deejos** to `clientLogos` (`36` total client brands in `#clients`).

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
