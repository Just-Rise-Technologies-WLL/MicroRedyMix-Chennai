### [2026-08-06] Mobile Menu Body Scroll Lock Implementation
* **Changes**:
  1. Updated `src/components/Navbar.jsx`:
     - Added React `useEffect` to set `document.body.style.overflow = 'hidden'` when `mobileActive` is `true`.
     - Completely prevents background page scrolling or Lenis smooth scroll movement while interacting with the mobile menu card popup.
  2. Updated `src/index.css`:
     - Added `contain: layout style;` to `.hero-scroll-wrapper` for optimal scrollytelling performance.











