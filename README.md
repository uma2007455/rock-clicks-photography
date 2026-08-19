# Rock Clicks Photography — Demo Website

This repository is a production-quality demo website for Rock Clicks Photography (Eluru). It showcases a cinematic, premium photography website built with Next.js, TypeScript, Tailwind CSS and tasteful 3D interaction.

This is a demo: placeholder images and content are included. Replace content in `src/config/siteConfig.ts` and the files inside `public/images/` with real client assets.

## Tech
- Next.js 15 (app router)
- React + TypeScript
- Tailwind CSS
- Framer Motion
- React Three Fiber (lazy-loaded)
- Lucide React icons

## Quick start
1. Install dependencies:

   npm install

2. Run dev server:

   npm run dev

3. Open http://localhost:3000

## Project Structure
- src/app - Next.js app pages
- src/components - Reusable UI components
- src/config/siteConfig.ts - Demo configuration file (business info, phone, whatsapp)
- public/images - Placeholder images, replace with client's images

## Deployment
Deploy to Vercel by connecting this repository and using default Next.js settings. Ensure environment variables (if any) are added for production integrations.

## Notes
- The WhatsApp enquiry uses a client-side URL generator. For production, sanitize and route enquiries via a backend.
- The 3D experience is lazy-loaded and respects prefers-reduced-motion.

Replace placeholder content and confirm all client information before publishing.
