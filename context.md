# Project Context: Project Ebony

## 1. Project Overview
Project Ebony is a premium landing page and CMS-backed portfolio for an exclusive, high-end companionship service. The application serves as a digital business card and highly vetted booking portal, designed to exude luxury, mystery, and elegance.

## 2. Brand Details & Target Audience
- **Ideal Customer Profile (ICP)**: Discerning gentlemen, high-net-worth individuals, executives, and international travelers who appreciate flawless presentation, intellectual stimulation, and luxury experiences.
- **Decision Factors & Triggers**:
  - **Exclusivity**: The site is gated (18+ Age Gate) and requires a formal invitation/booking request.
  - **Discretion & Privacy**: Strict rules and etiquette are outlined to establish boundaries and mutual respect.
  - **Aesthetic Impact**: High-contrast, moody, editorial photography sets the mood immediately upon landing.
- **Color Palette**:
  - `ebony-black`: `#0A0A0A`
  - `ebony-charcoal`: `#1C1C1C`
  - `ebony-ivory`: `#FDFBF7`
  - `ebony-ivoryDark`: `#F4F1EB`
  - `ebony-champagne`: `#E5DCC5`
  - `ebony-gold`: `#C9B07A`
- **Typography**: Playfair Display (Serif) for headings; Inter (Sans-serif) for body text and uppercase tracking tags.

## 3. Tech Stack & Code Structure
- **Framework**: Next.js 13.5.11 (App Router)
- **Styling**: Tailwind CSS (Native classes + Custom theme in `tailwind.config.ts`)
- **Animations**: Framer Motion
- **CMS**: Sanity.io (Headless CMS integrated directly into the `/studio` route)
- **Deployment**: Vercel (Intended)

### Key Directories
- `src/app/`: Contains the Next.js App Router structure (`page.tsx`, `layout.tsx`, `globals.css`).
- `src/components/`: Reusable UI components (`Button.tsx`, `Modal.tsx`, `Navigation.tsx`, `AgeGate.tsx`, `Gallery.tsx`, `BookingForm.tsx`).
- `sanity/`: Sanity CMS schemas, client config, and environment variables.
- `public/`: Static assets, including the moody `hero_silhouette.jpg` background image.

## 4. Current State
- The frontend is a fully built, single-page scrolling layout (Hero, Ethos, Arrangements, Etiquette, Gallery, Spoil Me, Contact).
- Sanity CMS is fully initialized and ready for content editors to log in via `/studio` to manage text and images dynamically.
