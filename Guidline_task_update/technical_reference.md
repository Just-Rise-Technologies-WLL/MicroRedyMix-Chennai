# Technical Reference: Micro ReadyMix Concrete Website

This document is the central technical memory of the project. It details the system architecture, folder layout, system flow, and integration specs.

## Project Architecture

The application is structured as a modern multi-page client-side React routing frontend with a lightweight backend script:
1. **Frontend:** React SPA built with Vite, using `react-router-dom` for HTML5 History API routing.
2. **Backend:** Server-side PHP script for secure SMTP / mail utility operations.
3. **Routing Redirects:** A `.htaccess` file rewrites all unmatched requests to `index.html` on Apache servers.

```mermaid
graph TD
    A[React Frontend Router] -->|/about| B[About Page]
    A -->|/products| C[Products Page]
    A -->|/calculator| D[Calculator Page]
    A -->|/infrastructure| E[Infrastructure Page]
    A -->|/contact| F[Contact Page]
    F -->|AJAX POST /api/contact.php| G[PHP Backend API]
    G -->|SMTP / Mail| H[Mail Server]
```

## Folder Layout

```
/
├── Guidline_task_update/
│   ├── technical_reference.md   # This document
│   ├── UI_GUIDELINES.md         # UI color palettes, typography, animations
│   ├── TASK.md                  # Task tracking file
│   └── API_LOGICS.md            # API request/response specification
├── public/
│   └── .htaccess                # Apache routing config
├── api/
│   └── contact.php              # PHP script for email submission
├── src/
│   ├── assets/                  # Brand images/logos
│   ├── components/              # Shared UI components
│   │   ├── Navbar.jsx
│   │   └── ContactForm.jsx
│   ├── views/                   # Pages/Routes
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   ├── MixCalculator.jsx
│   │   └── Infrastructure.jsx
│   ├── App.jsx                  # Main router config
│   ├── index.css                # Style tokens & custom classes
│   └── main.jsx                 # React root mount
├── package.json                 # npm manifest
├── vite.config.js               # Vite config
└── index.html                   # HTML entry point with SEO
```

## System Flow & Routing

* All page transitions are handled client-side without page reloads.
* **Scrollytelling Hero Section ([Hero.jsx](file:///Volumes/Files/AppDev/justrise_bahrain/MicroRedyMix-Chennai/src/components/Hero.jsx))**:
  - Apple-style 60 FPS Canvas Image Sequence player + 3-stage scroll storytelling with `100dvh` dynamic mobile viewport height & responsive compact scaling.
  - Sticky Pinning: Uses `position: sticky; top: 0; overflow: hidden;` with `overflow-x: clip` on `html` and `body` to guarantee cross-browser sticky pinning at `top: 0` while scrubbing through the 120-frame video track.
  2. **Feature Teasers Grid**: Strategic Locations, Quality Standards, Interactive Estimator cards.
  3. **Performance Pillars Section**: 4 pillars with vector SVG icons (Dual Batching Plants, 18 Transit Mixers, IS-Certified Testing Lab, Custom Formulations).
  4. **4-Step Concrete Supply Process**: Interactive workflow steps (Volume Estimation, Grade Selection, Automated Dispatch, Strength Certification).
* **Floating Glassmorphism Mobile Menu Modal ([Navbar.jsx](file:///Volumes/Files/AppDev/justrise_bahrain/MicroRedyMix-Chennai/src/components/Navbar.jsx))**:
  - Replaced off-screen side drawer with a centered Floating Glassmorphism Card Modal (`position: fixed; top: 70px; left: 50%; width: calc(100% - 2.5rem); max-width: 420px; border-radius: 28px; backdrop-filter: blur(24px)`).
  - Closed State (`opacity: 0; visibility: hidden; pointer-events: none`): Zero side panel or off-screen overflow.
  - Opened State (`.nav-menu.active`): Smooth drop & scale fade-in animation (`opacity: 1; transform: translateX(-50%) scale(1)`).
  - **Body Scroll Lock**: `useEffect` locks `document.body.style.overflow = 'hidden'` when `mobileActive` is `true`, preventing background page scrolling while navigating the mobile menu.
* The contact form on `/contact` is pre-filled if navigating from the `/calculator` page with state.
* The `/api/contact.php` endpoint handles contact submissions via `POST`.

## Essential Config & Contact Variables
* **Support Email:** `info@microreadymixconcrete.com`
* **Contact Phone:** `+91 82207 96037`
* **Unit I (Poonamalle):** Survey No: 183/1A, Sithukadu Village, Poonamallee Taluk, Chennai – 600076
* **Unit II (Mambakkam):** S.F. No: 280/1A, Medavakkam Main Road, Mambakkam, Chennai – 600127

