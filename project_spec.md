# Project Specification: Ebony Dating & Travel Companion Website

This document serves as the design and technical blueprint for **Project_Ebony**. It is saved directly in your project root folder so that any new conversation session or agent starts with a complete understanding of the website's goals and specifications.

---

## 1. Project Overview & Vibe

*   **Service:** A premium dating, travel companion, and spoiling service.
*   **Vibe/Aesthetic:** **Elegant "Old Money"**. 
    *   **Colors:** Warm ivories, soft champagne/gold accents, rich charcoals, and deep blacks. No generic or bright colors.
    *   **Typography:** Premium serif headings (e.g., *Playfair Display*, *Bodoni*, or *Cormorant Garamond*) paired with clean, readable sans-serif body text (e.g., *Inter* or *Montserrat*).
    *   **Layout:** Spacious, minimalist, editorial layout with smooth, subtle hover states and fade-in transitions.
    *   **Inspiration:** Inspired by the layout and atmosphere of `https://www.maevakyann.com/`.

---

## 2. Page & Navigation Structure

1.  **18+ Entrance Gate (Overlay/Overlay Page)**
    *   A sophisticated landing modal or screen.
    *   Blur background or elegant card asking for age verification ("I am 18 or older" / "Exit").
2.  **Home Page**
    *   Ethos statement, sophisticated introduction, biography/ethos, and high-quality photography placeholders.
3.  **Appreciation & Arrangements (Better language for "Rates")**
    *   Guidelines on travel arrangements, spoiling, and companionship.
    *   Elegant layout detailing terms for flying out, dining, and daily/hourly appreciation gifts.
4.  **Etiquette**
    *   Rules of conduct for communication, booking, and meetings. Highlighting mutual respect, privacy, and boundaries.
5.  **Gallery**
    *   Clean grid layout for high-quality, editorial photos. Simple lightbox view on click.
6.  **Spoil Me**
    *   A beautifully organized wishlist displaying luxury gifts, shopping experiences, or travel destinations with external links (e.g., Wishlist, Amazon, etc.).
7.  **Contact & Booking**
    *   Secure, elegant form requesting booking details: date/time, location, travel details, description, and social media/verification links if required.

---

## 3. Technology Stack & Architecture

*   **Framework:** Next.js 13.5.11 (optimized for Node v18.13.0, using the stable App Router).
*   **Styling:** Vanilla CSS or Tailwind CSS for maximum responsiveness and layout structure (configured cleanly).
*   **CMS Integration:** Prepared for a headless CMS (like Sanity.io) to allow content editing (biography text, gallery photos, wishlist items) via a simple dashboard.
*   **Hosting:** Deployable to Vercel or Netlify (free tiers).

---

## 4. The "Ponytail" Development Ruleset

We will follow the **Ponytail** (lazy senior developer) mindset during coding:
1.  **Is it needed? (YAGNI):** Do not add bells and whistles. Build only the pages and interactions explicitly requested.
2.  **Reuse:** Avoid duplicate CSS rules, components, or utilities.
3.  **Use Native:** Prioritize native HTML5 semantic tags, standard CSS (gradients, flexbox, grid), and native browser APIs (like native modal tags or scroll behavior) over heavy third-party NPM libraries.
4.  **Security & Accessibility:** Never compromise on input validation, secure contact forms, and keyboard accessibility.

---

## 5. Next Steps / Setup Commands

When the user tells us to begin, we will run the following command to bootstrap the codebase directly inside this folder:
```bash
npm exec -- create-next-app@13.5.11 ./ --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```
*(Note: Using `./` because the command will be run directly inside `/Users/joellyounrajendram/Documents/Project_Ebony`)*
