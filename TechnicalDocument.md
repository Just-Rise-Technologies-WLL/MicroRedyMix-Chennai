# Micro ReadyMix Concrete Chennai — Technical Document (Local Logic Brain)

**Last Updated:** 28-11-2026 | **Time:** 09.11 AM

---

## 1. Application Overview & Stack
- **Frontend:** React 19 + Vite 5 (`react-router-dom` v7, `lenis` smooth momentum scrolling, vanilla CSS glassmorphism design system in `src/index.css`).
- **Backend:** PHP mail handler (`api/contact.php`), copied into `dist/api/` during `npm run postbuild` (`scripts/copy-api.js`).
- **Database:** None currently configured (stateless enquiry submission via PHP `mail()`).

---

## 2. Routing & Page Architecture (`src/App.jsx`)

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `src/views/Home.jsx` | Scrollytelling `Hero` (`180` canvas frames combining Truck Moving video -> zoom-in transition -> `Camera_panning_revealing_logo_9f0c5a49_t0-2.8_1080p.mp4` plant pan -> continuous dark overlay for Slides 2 & 3), feature teasers, performance pillars, 4-step supply workflow, Quote CTA banner, and 34-brand Trusted Clients logo grid (`public/client-logos/`) with one-by-one staggered entrance animation. |
| `/about` | `src/views/About.jsx` | Company overview, Unit I (Poonamallee) & Unit II (Mambakkam) plant coverage, Vision & Mission. |
| `/products` | `src/views/Products.jsx` | Interactive Concrete Grades selector (`M7.5`–`M90`) and 12 specialized concrete solutions. |
| `/calculator` | `src/views/MixCalculator.jsx` | Multi-shape concrete calculator (Slabs/Footings/Walls, Round Columns/Piles, Circular Slabs/Tubes, Curb & Gutter, Solid Stairs) with per-field unit conversion (`m`, `cm`, `ft`, `in`, `yd`), Quantity & Waste factors, `m³`/`ft³`/`yd³`/Weight/Mixer load outputs, and Combined Project Estimate builder feeding `openQuoteModal()`. |
| `/infrastructure` | `src/views/Infrastructure.jsx` | Schwing Stetter MI-T batching plants, 18 GPS-tracked transit mixers, and concrete line pumps specs. |
| `/contact` | `src/components/ContactForm.jsx` | Dedicated **Contact Us** page with Office & Plants directory and enquiry form. |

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
  - Mobile: opens `wa.me/918220796037`.
  - Desktop: opens floating quick-chat form with optional drawing/plan file upload.

---

## 4. API Endpoints & Data Models

### `POST /api/contact.php`
- **Purpose:** Receives quote requests, contact page enquiries, and WhatsApp desktop widget submissions, then sends formatted HTML emails to `info@microreadymixconcrete.com` and `microconcrete21@gmail.com`.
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
