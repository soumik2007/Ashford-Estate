# Ashford Estates

A static luxury real estate and bespoke architectural showcase website built with semantic HTML5, modern CSS3, and vanilla JavaScript.

## Features

- **Preloader & Prioritized Hero Asset:** Preloads `Hero section animaton.webp` (`fetchpriority="high"`, `decoding="async"`) behind a branded preloader.
- **Scroll-Driven Hero Animation:** Sticky hero card scales smoothly on scroll using CSS `animation-timeline: scroll(root)` with a `requestAnimationFrame` JavaScript fallback for browsers without native support.
- **Interactive Before/After Slider:** Pointer Events API (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`) comparison slider with keyboard arrow support (`±5%`) and ARIA slider attributes.
- **Curated Galleries:**
  - **Luxury Houses:** 12-property 3-column showcase grid (`house/`)
  - **Bespoke Interiors:** Asymmetric 4-card collage (`Interior/`)
  - **Exquisite Bedrooms:** 9-suite showcase grid (`bed rooms/`)
- **Performance Optimizations:** All images served in `.webp` format, with `loading="lazy"` and `decoding="async"` on below-the-fold assets, plus broken-image fallback handling.
- **Responsive & Touch-Friendly Design:** Breakpoints for desktop, tablet (`<= 1024px`), mobile (`<= 768px`), and small phones (`<= 480px`), plus `@media (hover: none)` support so collage descriptions remain visible on touch devices.
- **Confidential Consultation Form:** Client-side validation with custom glassmorphic toast notifications and [Web3Forms](https://web3forms.com/) submission handling.

## Project Structure

```text
├── index.html                        # Main single-page markup, SEO/Open Graph meta tags, and galleries
├── style.css                         # Midnight Luxury theme, CSS grid/collage layouts, animations, and responsive rules
├── script.js                         # Scroll fallback, IntersectionObserver reveals, slider logic, form validation, and toasts
├── Hero section animaton.webp        # Animated WebP hero visual
├── Hero_section_static.webp          # Static hero visual
├── palace.webp                       # Vision section focal image
├── contact area Background image.webp# Contact section background
├── before and after/                 # before.webp, after.webp
├── house/                            # house1.webp – house12.webp
├── Interior/                         # Interior1.webp – Interior4.webp
└── bed rooms/                        # bed_room1.webp – bed_room9.webp
```

## Tech Stack

- **Markup:** HTML5
- **Styling:** Vanilla CSS3 (`Playfair Display` & `Montserrat` via Google Fonts, CSS Custom Properties, Grid/Flexbox, `backdrop-filter`)
- **Scripting:** Vanilla JavaScript (ES6+, `IntersectionObserver`, `Pointer Events API`, `Fetch API`)
- **Form Handling:** Web3Forms
