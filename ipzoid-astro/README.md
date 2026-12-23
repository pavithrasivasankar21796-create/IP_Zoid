# IPZOID website

Astro + TypeScript + React islands + Tailwind CSS v4 + Three.js / React Three Fiber.

## Commands

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm install`     | Install dependencies (Node version: see `engines` in package.json) |
| `npm run dev`     | Local dev server at http://localhost:4321  |
| `npm run build`   | Static production build into `dist/`       |
| `npm run preview` | Serve the built site locally               |
| `npx astro check` | Type-check the project                     |

## Before going live

Copy `.env.example` to `.env` and fill in:

- `PUBLIC_FORM_ENDPOINT`: form service URL (Formspree, Web3Forms, own API) that emails enquiries to the official business email. Without it, the form shows the confirmation but sends nothing.
- `PUBLIC_WHATSAPP_NUMBER`: digits only, e.g. `919876543210`. Turns every WhatsApp button into a wa.me chat link.
- `PUBLIC_WHATSAPP_DISPLAY`, `PUBLIC_CONTACT_EMAIL`: shown in the footer and on the Contact page.

Then fill in the Privacy Policy, Terms of Use and Disclaimer pages (`src/pages/*.astro`).

## Where things live

- `src/data/content.ts`: all page copy (from the IPZOID content brief)
- `src/config/site.ts`: navigation, footer links, contact settings
- `src/lib/images.ts`: stock photo IDs (Unsplash licence)
- `src/styles/global.css`: brand tokens (`@theme`) and shared component styles
- `src/components/three/HeroScene.tsx`: the 3D hero scenes (globe, shield, lock, documents)
- `src/components/react/ContactForm.tsx`: enquiry form (validation, honeypot spam check)
- `public/logo.svg`, `public/logo-white.svg`: logo (tagline "l" restored; see note below)

The master `IP-Zoid.svg` is missing the "l" in "Legal" in its tagline. The copies in `public/` have it added.
