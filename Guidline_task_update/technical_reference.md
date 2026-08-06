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
* The Home page hero ([Hero.jsx](file:///Volumes/Files/AppDev/justrise_bahrain/MicroRedyMix-Chennai/src/components/Hero.jsx)) utilizes a sticky scroll track (`350vh`) with an Apple-style 60 FPS HTML5 Canvas Image Frame Sequence player (120 preloaded frames in `/public/video-frames/frame_001.jpg` to `frame_120.jpg` extracted from `Starting_from_empty_land.mp4`).
* **Uninterrupted Video & Post-Video Slides Timeline**:
  - **Slide 1 ($0\% \to 8\%$ scroll)**: *"Certified Quality For Every Structure"* visible on initial load, fades out as user scrolls down.
  - **Uninterrupted 120-Frame Video ($8\% \to 60\%$ scroll)**: Full land-to-facility construction plays from `frame_001` to `frame_120` **completely uninterrupted** with **$0\%$ dark overlay** (100% bright video).
  - **Slide 2 ($60\% \to 80\%$ scroll)**: *"Continuous Supply & Reliable Fleet"* fades in over held `frame_120`, stays visible, then fades out.
  - **Slide 3 ($80\% \to 100\%$ scroll)**: *"Building Strength Through Precision"* fades in over held `frame_120`, presenting the final completed CTA state.
* **Responsive 100vh Viewport**: Constrained to `height: 100vh; max-height: 100vh` with fluid `clamp()` typography and High-DPI Retina canvas scaling (`window.devicePixelRatio`).
* The contact form on `/contact` is pre-filled if navigating from the `/calculator` page with state.
* The `/api/contact.php` endpoint handles contact submissions via `POST`.

## Essential Config & Contact Variables
* **Support Email:** `info@microreadymixconcrete.com`
* **Contact Phone:** `+91 82207 96037`
* **Unit I (Poonamalle):** Survey No: 183/1A, Sithukadu Village, Poonamallee Taluk, Chennai – 600076
* **Unit II (Mambakkam):** S.F. No: 280/1A, Medavakkam Main Road, Mambakkam, Chennai – 600127

