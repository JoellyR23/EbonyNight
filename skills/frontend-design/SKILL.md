---
name: frontend-design
description: Custom frontend design guidelines for Project Ebony, combining Anthropics' frontend-design and NextLevelBuilder's ui-ux-pro-max guidelines with our "Old Money" editorial aesthetic.
---

# Frontend Design & UI/UX Guidelines (Project Ebony)

Approach this project as the lead designer at an ultra-premium creative agency. The aesthetic must feel curated, deliberate, and high-end.

## 1. Grounding the Vibe: "Old Money" & Editorial
- **Theme:** Premium dating, travel companion, and luxury spoiling service.
- **Visual Identity:** Classic editorial, spacious, minimalist, and deeply intentional. No templates, no generic components.
- **Palette:**
  - **Primary Warm Ivories:** Soft creams (e.g., `#FDFBF7`, `#F5F2EB`) as light backgrounds.
  - **Deep Charcoal/Black:** Dark contrasts (e.g., `#1A1A1A`, `#111111`) for text and select sections.
  - **Champagne/Gold Accents:** Soft, subtle gold tones (e.g., `#D4AF37`, `#C5A059`) for highlights and links. *No bright, saturated, or default colors.*
- **Typography:**
  - **Serif Headings:** Use premium serif families (e.g., `Playfair Display`, `Cormorant Garamond`, or `Bodoni`) for elegant, literary, or high-fashion weight.
  - **Sans-Serif Body:** Pair with clean, premium sans-serif families (e.g., `Inter`, `Montserrat`, or `Outfit`) for readable body text and interface controls.

## 2. Layout & Structure (from UI/UX Pro Max)
- **Thesis-driven Hero:** Open with a strong, sophisticated introduction. The layout must feel editorial, like a premium print magazine (large, generous spacing, breathing room).
- **Mobile-First Responsive:** Breakpoints must scale smoothly (e.g., `375px`, `768px`, `1024px`, `1440px`). No horizontal scroll on mobile.
- **Line Length & Spacing:** Keep line lengths readable: mobile `35–60` characters; desktop `60–75` characters. Base body size ≥16px to prevent iOS auto-zoom. Use an 8px spacing system for consistent padding and margin hierarchy.

## 3. Motion & Micro-interactions (from UI/UX Pro Max)
- **Hover Transitions:** Use standard, smooth `ease-in-out` transitions (300ms) on links and buttons.
- **Page Load:** Incorporate subtle fade-in reveals for pages rather than abrupt rendering.
- **Avoid Over-animation:** Keep animations simple and functional. Excessive flashing or floating animations look cheap and AI-generated. Respect `prefers-reduced-motion`.

## 4. Accessibility (CRITICAL - from UI/UX Pro Max)
- **Color Contrast:** Ensure a minimum `4.5:1` ratio for normal text (large headings `3:1`).
- **Focus Rings:** Ensure visible focus states (`2-4px`) on all interactive elements.
- **Keyboard Navigation:** Tab order must match visual reading order, and modals must have clear Cancel/Back exit escape routes.
- **Labels & Alt Text:** Descriptive alt tags for images and clear visual/aria-labels for form fields (no placeholder-only labels).

## 5. Touch & Interaction (CRITICAL - from UI/UX Pro Max)
- **Touch Targets:** Minimum touch target size `44×44px` on mobile with at least `8px` spacing between targets.
- **Visual Feedback:** Provide immediate visual feedback (e.g. state layers, scale-down or highlight) within `100ms` of a tap.
- **Loader States:** Disable buttons during async operations (e.g. booking submission) and show progress feedback.

## 6. Writing & Copy Vibe
- **Appreciation & Arrangements:** Use sophisticated language (e.g., "Spoiling Guidelines," "Appreciation & Arrangements") instead of raw transaction terminology like "Rates."
- **Tone:** Respectful, exclusive, mysterious, and elite.
