# Micro ReadyMix Concrete Chennai — Technical Document (Local Logic Brain)

**Last Updated:** 19-12-2026 | **Time:** 12.14 AM

---

## 1. Application Overview & Stack
- **Frontend:** React 19 + Vite 5 (`react-router-dom` v7, `lenis` smooth momentum scrolling, White + Official Olive Green `#2B4226` + Brand Orange `#F78C2A` design system in `src/index.css`).
- **Image & Canvas Optimization Architecture (Modeled after `Decode`):**
  - **100% WebP Assets:** All section images (`src/assets/*.webp`), client logos (`public/client-logos/*.webp`), and hero sequence frames use WebP compression with `loading="lazy"` and `decoding="async"`.
  - **Dual-Tier Progressive Hero Sequence (`src/components/Hero.jsx`):**
    1. **Priority-1 First Paint (`< 50ms`):** Standalone load of `/video-frames-low/frame_001.webp` before starting batch queues.
    2. **Tier 1 (`public/video-frames-low/*.webp`, `480×270`):** Streams in throttled batches of `6` concurrent requests while driving real `0%–100%` progress in `src/components/PageLoader.jsx` (with `2.4s` safety unlock).
    3. **Tier 2 (`public/video-frames/*.webp`, `1280×720` HD):** Streams silently in background batches of `4`, automatically upgrading canvas frames (`hdImg || lowImg`).
    4. **60fps Inertial LERP + Direct DOM Updates:** Interpolates scroll frames (`0.18` LERP factor) with `imageSmoothingQuality = 'high'` and updates opacity/transforms via DOM refs to avoid React re-renders on scroll ticks.
- **Backend:** PHP mail handler (`api/contact.php`), copied into `dist/api/` during `npm run postbuild` (`scripts/copy-api.js`).
- **SPA Hosting Routing:**
  - **Apache / cPanel:** `public/.htaccess` rewrites non-file routes to `/index.html`.
  - **Vercel:** `vercel.json` rewrites `/((?!api/).*)` to `/index.html` so refreshing sub-routes (`/calculator`, `/about`, `/products`, `/infrastructure`, `/contact`) never returns `404 NOT_FOUND`.
- **Database:** None currently configured (stateless enquiry submission via PHP `mail()`).

---

## 2. Routing & Page Architecture (`src/App.jsx`)

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `src/views/Home.jsx` | Scrollytelling `Hero` (`180` Dual-Tier `.webp?v=2` canvas frames sampled from `Ref Image/Comp 1_2.mp4` -> `#2B4226` dark-olive overlay for Slides 2 & 3), feature teasers, performance pillars, 4-step supply workflow, 4-District Supply Coverage hub, Quote CTA banner, and 35-brand Trusted Clients logo grid (`public/client-logos/`) with one-by-one staggered entrance animation. |
| `/about` | `src/views/About.jsx` | Company overview, Unit I (Poonamallee) & Unit II (Mambakkam) plant coverage, Vision & Mission. |
| `/products` | `src/views/Products.jsx` | Interactive Concrete Grades selector (`M7.5`–`M90`) and 12 specialized concrete solutions. |
| `/calculator` | `src/views/MixCalculator.jsx` | Multi-shape concrete calculator (Slabs/Footings/Walls, Round Columns/Piles, Circular Slabs/Tubes, Curb & Gutter, IS 456 RCC Waist-Slab & Solid Stairs) with independent per-field unit conversion (`m`, `cm`, `mm`, `ft`, `in`, `yd`), isolated per-shape Quantity & Waste factors, live metric conversion verification bar, `m³`/`ft³`/`yd³`/Weight/Mixer load outputs, and Combined Project Estimate builder feeding `openQuoteModal()`. |
| `/infrastructure` | `src/views/Infrastructure.jsx` | Schwing Stetter MI-T batching plants, 18 GPS-tracked transit mixers, and concrete line pumps specs. |
| `/areas/:district` | `src/views/ServiceArea.jsx` | 4 dedicated Local SEO landing pages (`/areas/chennai`, `/areas/tiruvallur`, `/areas/kanchipuram`, `/areas/chengalpattu`) with dynamic `BreadcrumbList` + `Service` + `FAQPage` JSON-LD schemas, nearest plant dispatch details, SIPCOT/taluk coverage, and internal district cross-links. |
| `/contact` | `src/components/ContactForm.jsx` | Dedicated **Contact Us** page with Office & Plants directory and enquiry form. |
| `*` (`404`) | `src/views/NotFound.jsx` | Branded **404 Page Not Found** view (`noindex, follow`) + automatic `301`/SPA redirects for legacy slugs (`/about-us`, `/contact-us`, `/services`, `/our-products`, `/gallery`, `/plants`) and Nginx `410 Gone` for stale `/wp-*` URLs. |

---

## 3. Global UI Overlays & State
- **`QuoteModalProvider` (`src/context/QuoteModalContext.jsx`) + `QuoteModal` (`src/components/QuoteModal.jsx`):**
  - Global popup modal (`z-index: 2000`) triggered via `openQuoteModal(prefillData)`.
  - Triggered from:
    1. `Navbar.jsx` — **"Get a Quote"** CTA button.
    2. `Home.jsx` — **"Request Instant Quote →"** button.
    3. `MixCalculator.jsx` — **"Send Order Enquiry"** button (pre-fills calculated `volume`, `grade`, and `notes`).
  - Uses `data-lenis-prevent` + `body`/`html` overflow lock + `Escape` key handler so background `Lenis` wheel scrolling stays paused while modal is open.
- **`WhatsAppWidget` (`src/components/WhatsAppWidget.jsx`):**
  - Mobile: opens `wa.me/917550253167`.
  - Desktop: opens floating quick-chat form (`data-lenis-prevent` + `overscroll-behavior: contain` so wheel/trackpad scrolling inside `.widget-body` works smoothly without Lenis hijacking scroll) with optional drawing/plan file upload.
- **Official Contact Numbers:**
  - **Enquiry / Sales / WhatsApp:** `+91 75502 53167`
  - **Unit I (Poonamallee Plant):** `+91 89258 66400`
  - **Unit II (Mambakkam Plant):** `+91 89258 66391`

---

## 4. API Endpoints & Data Models

### `GET /api/contact.php?action=challenge` & `POST /api/contact.php`
- **Purpose:** Generates single-use HMAC-SHA256 security CAPTCHA challenges (`GET ?action=challenge`) and receives quote requests, contact page enquiries, and WhatsApp desktop widget submissions (`POST`), verifying 4 anti-spam layers (Honeypot `website_url`, spam link flood filter, Cloudflare Turnstile or self-hosted single-use HMAC CAPTCHA, and per-IP rate limiting of 5 requests / 10 min) before sending formatted HTML emails to `info@microreadymixconcrete.com` and `microconcrete21@gmail.com`.
- **Accepted Content-Types:** `multipart/form-data` or `application/json`.
- **Request Fields (Data Model):**
  - `name` (`string`, **required**): Customer full name.
  - `phone` (`string`, **required**): Customer phone number.
  - `email` (`string`, optional): Customer email address (validated via `FILTER_VALIDATE_EMAIL`; used as `Reply-To`).
  - `grade` (`string`, optional on backend / required on Quote forms): Concrete grade (`M7.5` to `M90`).
  - `quantity` (`number`, optional on backend / required on Quote forms): Volume in Cubic Meters (`Cu.m`).
  - `address` (`string`, optional on backend / required on Quote forms): Delivery / site address in Chennai.
  - `message` (`string`, optional): Enquiry notes or calculator dimensions breakdown.
  - `attachment` (`file`, optional): Floor plan / drawing attachment (`pdf`, `dwg`, `jpg`, `jpeg`, `png`, `doc`, `docx`, `xls`, `xlsx`; max `10 MB`).
- **Response JSON:**
  - `200 OK`: `{ "status": "success", "message": "Thank you! Your enquiry has been received..." }`
  - `400 / 405 / 500`: `{ "status": "error", "message": "..." }`

---

## 5. Docker & GitHub Deployment Architecture (`127.0.0.1:8088`)

- **Container Topology (Master Server Playbook Standard):** Single self-contained container **`microreadymix_app`** (`Dockerfile` + `docker-compose.yml`), zero database required.
  - **Stage 1 (`node:20-alpine`):** Runs `npm ci && npm run build`, generating `dist/` (React SPA + `api/contact.php`).
  - **Stage 2 (`php:8.4-fpm-bookworm` + `Nginx` + `Supervisor` + `msmtp`):** Supervisor manages Nginx (`:80`, serving React SPA + `/up` `200 OK` healthcheck + `/api/*.php` FastCGI to `127.0.0.1:9000`) and PHP 8.4-FPM (`clear_env = no`), routing PHP `mail()` through `msmtp` authenticated SMTP configured at startup by `docker/entrypoint.sh` from `.env` (`MAIL_HOST`, `MAIL_PORT`, `MAIL_ENCRYPTION`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS`, `MAIL_TO_ADDRESS`).
- **Ubuntu Host Port Allocation (`jebin-H110M-H`):**
  - `8085` → `chessmasters_web`
  - `8086` → `bookme_web`
  - `8087` → `seint_it_app`
  - **`127.0.0.1:8088` → `microreadymix_app`**
- **GitHub Migration Workflow (`https://github.com/Just-Rise-Technologies-WLL/MicroRedyMix-Chennai.git`):**
  - **Mac:** `git add . && git commit -m "Add Docker deployment setup" && git push origin main`
  - **Ubuntu Server:**
    ```bash
    cd ~/MicroRedyMix-Chennai
    git pull origin main
    cp .env.docker.example .env   # Fill in MAIL_USERNAME & MAIL_PASSWORD
    sudo docker compose up -d --build
    curl -I http://127.0.0.1:8088/up
    ```

---

## 6. SEO, XML/Image Sitemap & Multi-Platform Analytics / Pixel Engine (`src/utils/analytics.js`)

- **Technical & Local Chennai SEO (`index.html`, `public/sitemap.xml`, `public/robots.txt`):**
  - Dynamic per-route `<link rel="canonical">`, `document.title`, `<meta name="description">`, and OpenGraph/Twitter tags updated on every React Router navigation via `RouteSeoAndAnalyticsHandler` in `src/App.jsx`.
  - Rich `@graph` JSON-LD Schema in `index.html` combining `WebSite`, `LocalBusiness` / `HomeAndConstructionBusiness` (Unit I Poonamallee & Unit II Mambakkam GeoCoordinates), `OfferCatalog` (`M7.5`–`M90` + SCC/Fiber/Waterproof + 400m pumping), and `FAQPage`.
  - XML + Google Image Sitemap (`public/sitemap.xml`) covering all 6 routes, `og_share.png` geo-tagged image metadata, and `Micro-ReadyMix-Concrete-Brochure.pdf`.
- **Zero-Rebuild `.env` Analytics & Ad Pixels (`docker/entrypoint.sh` → `/tracking-config.js`):**
  - Supports `VITE_GA_ID` (GA4), `VITE_GTM_ID` (Google Tag Manager), `VITE_GADS_ID` + `VITE_GADS_LEAD_LABEL` (Google Ads conversions), `VITE_FB_PIXEL_ID` (Meta / Facebook Pixel), `VITE_CLARITY_ID` (Microsoft Clarity), `VITE_GSC_VERIFICATION` (Search Console), and `VITE_FB_DOMAIN_VERIFICATION`.
  - Updating any tracking ID in `.env` on Ubuntu applies in 1 second via `sudo docker compose up -d` without rebuilding Node/Vite.
- **Tracked Conversion Events:**
  - `generate_lead` (GA4/GTM) + `Lead` (Meta Pixel) + Google Ads `conversion`: Fires on confirmed `200 OK` submission in `QuoteModal.jsx`, `ContactForm.jsx`, and `WhatsAppWidget.jsx`.
  - `click_to_call` / `email_click` / `whatsapp_click` (GA4/GTM) + `Contact` (Meta Pixel): Tracks phone calls (`tel:`), emails (`mailto:`), and WhatsApp chat triggers.
  - `brochure_download` + `ViewContent` (Meta Pixel): Tracks PDF brochure downloads.
  - `calculator_estimate` + `CustomizeProduct` (Meta Pixel): Tracks Mix Calculator enquiry clicks.
