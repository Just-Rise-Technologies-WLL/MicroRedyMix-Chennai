# UI Guidelines: Micro ReadyMix Concrete

This document acts as the design system specification for the Micro ReadyMix Concrete website. It outlines colors, typography, animations, and layouts.

---

## 🎨 Color Palette (HSL Tailored)

To avoid generic styling, we employ a sophisticated industrial palette:

| Variable | Color Role | HSL Code | Hex Equivalent | Visual Representation |
| :--- | :--- | :--- | :--- | :--- |
| `--color-bg-main` | Primary Background | `hsl(220, 15%, 8%)` | `#111317` | Very dark blue-gray (slate/charcoal) |
| `--color-bg-card` | Card/Subtle Bg | `hsl(220, 12%, 14%)` | `#1D2026` | Dark gray-blue |
| `--color-brand` | Primary Highlight | `hsl(35, 100%, 55%)` | `#FFA726` | Rich Amber Orange |
| `--color-brand-dark`| Deep Accent | `hsl(20, 95%, 45%)` | `#E65100` | Dark Orange / Rust |
| `--color-text-main` | Primary Text | `hsl(210, 15%, 95%)` | `#F1F3F5` | Off-white |
| `--color-text-sub` | Secondary Text | `hsl(210, 10%, 70%)` | `#B0B5BC` | Soft Muted Gray |
| `--color-border` | Borders / Dividers| `hsl(220, 10%, 22%)` | `#31353D` | Charcoal gray |

---

## 📐 Typography

* **Main Headings (`h1`, `h2`, `h3`):** `Outfit`, sans-serif (weights: 600, 700, 800)
  * Gives a solid, modern, structural feel ideal for concrete/construction.
* **Body / UI Labels:** `Inter`, sans-serif (weights: 400, 500)
  * High readability at small sizes, clean and professional.

---

## 💫 Micro-Animations & Effects

1. **Hexagonal Accent Elements:** Use borders and absolute layouts styled like hexagons to mirror the brand's logo.
2. **Glassmorphism:** Card backgrounds should use `--color-bg-card` with an opacity/backdrop filter:
   ```css
   background: rgba(29, 32, 38, 0.7);
   backdrop-filter: blur(10px);
   border: 1px solid var(--color-border);
   ```
3. **Hover states:** All interactive elements must scale slightly (`transform: translateY(-4px)`) and transition color values smoothly over `300ms`.
4. **Calculations Transition:** The concrete mix calculator must animate values (fade-in/scale-up) when inputs are adjusted.
