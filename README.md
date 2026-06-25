# VICKYVERSE

An interactive, cinematic graphic novel portfolio built with Next.js, React, Tailwind CSS, and GSAP. 

VICKYVERSE blends high-performance web engineering with comic-book storytelling to create an unforgettable interactive experience.

## Technology Stack
- **Framework:** Next.js 14+ (App Router)
- **UI & Styling:** React 19, Tailwind CSS v4
- **Animation Engine:** GSAP (ScrollTrigger), Framer Motion (Page Transitions)
- **State Management:** Zustand, URL Query Parameters
- **Smooth Scrolling:** Lenis

## Features
- 🚀 **Next.js App Router**: Utilizing React Server Components and dynamic metadata.
- 🎨 **Comic-Book Aesthetics**: Heavy ink outlines, halftone textures, and CMYK colors (`comic-red`, `deep-blue`, `golden-yellow`).
- 🎬 **Cinematic Animations**: Advanced GSAP timelines, parallax backgrounds, and magnetic hover effects.
- ♿ **Accessible**: WCAG 2.1 AA compliant, screen-reader ready, and respects `prefers-reduced-motion`.
- 🔍 **SEO Optimized**: Dynamic Open Graph images, Twitter Cards, `sitemap.xml`, `robots.txt`, and JSON-LD structured data injected per-project.

## Getting Started

1. **Clone the repository**
2. **Install dependencies:** `npm install`
3. **Set environment variables:** Rename `.env.local.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL`.
4. **Run the development server:** `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

## Architecture Overview
- `/src/app/` - Next.js routing, layouts, template transitions, and dynamic pages.
- `/src/components/ui/` - Reusable presentational components (Buttons, Cursors).
- `/src/components/layout/` - Global layout wrappers (Navigation, Backgrounds).
- `/src/features/` - Domain-specific components (Home, Projects, Journey).
- `/src/data/` - Static data layer powering the "Issues" (projects).
- `/src/utils/motion.ts` - Centralized GSAP animation registry.

## Deployment
This project is optimized for deployment on Vercel. Ensure you configure your production `NEXT_PUBLIC_SITE_URL` in the Vercel dashboard.

## License
MIT
