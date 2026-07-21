# Project Memory & Lessons Learned

This file serves as a persistent memory bank for Project Ebony. All agents must review this file to avoid repeating past mistakes and to respect the user's explicit preferences.

## 1. Technical Constraints & Fixes
- **Next.js & Sanity Version Mismatch**: Next.js 13.5.11 is NOT compatible with the latest Sanity packages (`sanity@^3.50+` or `v4`), which require React 19 and cause catastrophic build failures (`Module not found: ./compiler-runtime`). 
  - **SOLUTION**: Always use `sanity@^3.19.1`, `next-sanity@^5.0.0`, and `@sanity/image-url@^1.0.2` for this codebase. Do not upgrade these dependencies without checking React version constraints.
- **Framer Motion Type Conflicts**: Spreading `ButtonHTMLAttributes` onto a `motion.button` causes a TypeScript compilation error in Next.js regarding `onAnimationStart`. 
  - **SOLUTION**: Always use `HTMLMotionProps<"button">` from `framer-motion` when typing highly reusable motion components (see `Button.tsx`).
- **Tailwind Arbitrary URLs**: Using arbitrary URL paths in Tailwind classes (e.g., `bg-[url('/image.jpg')]`) can sometimes fail to compile properly in the Next.js dev server due to JIT compiler parsing issues, or can fall behind stacking contexts if not layered correctly.
  - **SOLUTION**: For critical background images, prefer passing the image via inline `style={{ backgroundImage: "url('/image.jpg')" }}` combined with explicit `z-index` stacking contexts (e.g., wrapping in a `relative z-0` container).

## 2. User Preferences
- **Hero Image Aesthetic**: The user prefers deep, dark, moody, black-and-white photography for hero assets. The current hero image is a custom dark-skinned silhouette (`hero_silhouette.jpg`) provided by the user in the `public` folder. Do not overwrite or brighten this image.
- **Content Management**: The user explicitly requested an open-source CMS to edit images and text. We chose Sanity.io. Ensure any new sections or text blocks are eventually wired up to GROQ queries so the user can edit them without touching the code.
- **Aesthetic Over "MVP"**: The user expects a "WOW" factor immediately. Generic UI components, plain unstyled borders, and bright "start-up" colors are strictly forbidden. Always lean heavily into the "Old Money" editorial aesthetic.
- **Dev Server**: Do not attempt to run `npm run dev` autonomously as a background task, as it often gets stuck or causes issues during system restarts. Instead, explicitly instruct the user to run it themselves when it is needed.

## 3. Pre-Launch Checklist
- **Web3Forms**: The current Web3Forms access key is tied to a test account. Ensure the user creates a new, official account and replaces the key in `BookingForm.tsx` before going to production.
- **Sanity Access**: Ensure the site owner is added as an administrator to the Sanity project, and remove the developer's access from the project to hand over full ownership.
