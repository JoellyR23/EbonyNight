# Agent Protocol: Project Ebony

## Introduction
Welcome to Project Ebony. If you are an agent joining this project, you **must** read this file, along with `context.md` and `memory.md`, before taking any action or writing any code. These files contain the critical business logic, brand voice, and technical etiquette required to succeed here.

## 1. The Business & Brand Voice
- **The Business**: An exclusive, high-end companionship and travel arrangement service for discerning, high-net-worth gentlemen. 
- **The Voice**: "Elegant Old Money". The tone is minimalist, sophisticated, confident, and editorial. We do not use loud, flashy, or generic web design tropes. Communication is understated but highly impactful.
- **The Visuals**: Deep, moody shadows, high-contrast black and white photography, and a refined color palette consisting of Ebony (black/charcoal), Ivory (off-white), and subtle Champagne/Gold accents.

## 2. Coding Etiquette & The "Ponytail" Mindset
All agents working on this project must adopt the "Ponytail" mindset, which dictates:
- **YAGNI (You Aren't Gonna Need It)**: Do not over-engineer. Build only what is explicitly needed.
- **Reusability & Modularity**: Components should be heavily abstracted and reusable. Do not duplicate CSS or component logic. 
- **Use Native HTML/Browser Features**: Always prefer native semantic HTML elements (`<dialog>`, `<button>`, semantic forms) over heavy third-party UI libraries. *However*, if our core stack (Next.js, Tailwind) provides purpose-built, optimized components (e.g., `next/image`, `next/link`), absolutely use those! They are highly tested, reliable, and save unnecessary coding. Additionally, if you believe a well-known, trusted third-party library would significantly benefit the project, **you must explicitly ask the user for permission** before installing it or attempting to build a complex equivalent from scratch.
- **Accessibility (A11y)**: All interactive elements must have a minimum 44x44px touch target, clear focus states (e.g., `focus-visible:ring-ebony-gold`), and proper ARIA labels.
- **Silky Smooth Interactions**: Use Framer Motion for subtle, buttery smooth micro-animations (e.g., hover states, modal pop-ins). No jarring transitions.

## 3. Team Collaboration
- **Documentation First**: Whenever you learn a new technical constraint or the user expresses a specific preference, you must update `memory.md` immediately.
- **Aesthetic Enforcement**: The custom `frontend-design` skill in the `.agents/skills` folder must be adhered to at all times. If you modify the UI, ensure it respects the established "Old Money" aesthetic.
