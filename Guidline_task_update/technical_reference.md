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
* The contact form on `/contact` is pre-filled if navigating from the `/calculator` page with state.
* The `/api/contact.php` endpoint handles contact submissions via `POST`.

## Essential Config & Contact Variables
* **Support Email:** `info@microreadymixconcrete.com`
* **Contact Phone:** `+91 82207 96037`
* **Unit I (Poonamalle):** Survey No: 183/1A, Sithukadu Village, Poonamallee Taluk, Chennai – 600076
* **Unit II (Mambakkam):** S.F. No: 280/1A, Medavakkam Main Road, Mambakkam, Chennai – 600127
