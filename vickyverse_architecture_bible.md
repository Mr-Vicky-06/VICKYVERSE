# VICKYVERSE - Software Architecture Bible

## 1. Architecture Philosophy

- **Software Philosophy:** Build for longevity. The codebase must be as elegant as the visual design it supports. We engineer a robust, scalable universe, not a fragile house of cards.
- **Engineering Principles:** Predictability, immutability where possible, and strict type safety. Fail fast during compilation rather than failing silently in production.
- **SOLID-inspired Frontend:**
  - *Single Responsibility:* Components do one thing (e.g., render a panel, fetch an issue).
  - *Open/Closed:* Systems (like the animation pipeline) are open for extension but closed for modification.
  - *Dependency Inversion:* High-level layouts do not depend on low-level data fetchers; they depend on shared interfaces.
- **Separation of Concerns:** Strict decoupling of Data (JSON/Markdown), Presentation (React/Tailwind), and Motion (GSAP/Framer). 
- **Composition over Inheritance:** We build complex interfaces by composing small, isolated, atomic components.
- **Reusability Strategy:** UI elements are abstracted into the Design System. Narrative layouts are abstracted into the Feature layer.
- **Feature-first Development:** The codebase is organized by business domain (e.g., `features/projects`, `features/timeline`) rather than strictly by file type.

---

## 2. Project Folder Structure

```text
src/
├── app/                  # Next.js App Router: Layouts, Pages, API routes, and Error Boundaries
├── assets/               # Static assets organized by domain (fonts, textures, generated_art)
├── components/           # Global, dumb, highly reusable UI components (Atomic Design)
│   ├── ui/               # Base design system components (buttons, inputs)
│   ├── layout/           # Shared structural wrappers (panels, containers)
│   └── motion/           # Specialized animation wrappers
├── config/               # Global configuration files (site metadata, constants, tokens)
├── data/                 # Local data sources (JSON/Markdown for mock DB)
├── features/             # Domain-specific modules (projects, timeline, achievements)
│   └── [feature_name]/
│       ├── components/   # Feature-specific components
│       ├── hooks/        # Feature-specific logic
│       ├── api/          # Feature-specific data fetching
│       └── utils/        # Feature-specific helpers
├── hooks/                # Global custom React hooks (e.g., useScroll, useWindowSize)
├── lib/                  # Third-party library initializations and wrappers (e.g., GSAP, Three.js setup)
├── providers/            # React Context providers (Theme, Animation Context, Lenis Scroll)
├── services/             # External API integrations (e.g., GitHub, Analytics)
├── store/                # Global state management (Zustand)
├── styles/               # Global CSS, Tailwind config extensions, fonts
├── types/                # Global TypeScript definitions and shared interfaces
└── utils/                # Pure functions, formatters, and global helpers
```

---

## 3. Routing Architecture

- **App Router Strategy:** Utilizing Next.js 14+ App Router for native React Server Components (RSC) support, minimizing client bundle sizes.
- **Route Groups:** Used to organize layouts without affecting the URL path (e.g., `(marketing)`, `(comic)`).
- **Dynamic Routes:** `/issues/[id]` maps to individual project case studies.
- **Nested Layouts:** A global root layout handles persistent navigation and the Lenis scroll context. A nested `(comic)` layout handles the cinematic wrapper for narrative pages.
- **Shared Layouts:** Used to persist UI elements (like the background Comic City parallax) across page navigations without unmounting.
- **Metadata Strategy:** Metadata is exported dynamically from `page.tsx` files to ensure SEO and Open Graph tags perfectly match the loaded Issue.
- **Error Boundaries:** `error.tsx` at the root and within critical route segments to catch render failures and display the "404 / Anomaly" UI.
- **Loading Routes:** `loading.tsx` files provide instant skeleton ("pencil sketch") fallbacks during data fetches.
- **Not Found:** `not-found.tsx` provides a styled 404 Lost Dimension experience.

---

## 4. Component Architecture

- **Atomic Design Approach:**
  - *Atoms:* `Button`, `Icon`, `Text`
  - *Molecules:* `IssueCover`, `TechPill`
  - *Organisms:* `ProjectGrid`, `HeroSection`
  - *Templates:* `PageLayout`, `CaseStudyTemplate`
- **Smart vs Presentational:** `components/` are entirely presentational (dumb). `features/` contain the smart components that manage data and side effects.
- **Shared Components:** Housed in `src/components/ui`. They know nothing about the data they render.
- **Feature Components:** Housed in `src/features/[domain]/components`. They are tied to specific data interfaces.
- **Layout Components:** Manage grid structures and responsive behavior.
- **Animation Wrappers:** Higher-Order Components (HOCs) or wrapper divs (e.g., `<FadeIn>`, `<ParallaxLayer>`) that abstract GSAP/Framer logic away from business components.

---

## 5. Data Architecture

- **Dummy Data Strategy:** Version 1 will operate entirely on local JSON files or TypeScript objects located in `src/data/`.
- **JSON Schema:** Strict structure mapping to our TS interfaces.
- **TypeScript Interfaces:** Defined in `src/types/`. Essential contracts like `IProject`, `ISkill`, `IAchievement`.
- **Data Validation:** Zod schemas validate data shapes at runtime (crucial when moving to CMS).
- **Future CMS Integration:** The data fetching layer (`features/[feature]/api`) is isolated. Swapping from local JSON to Sanity/Contentful will require zero changes to UI components.
- **Markdown Support:** Project case studies will be written in MDX to support embedding custom React components within the narrative text.
- **Content Versioning:** The `data/` folder will be tracked in git, acting as a static Git-based CMS for V1.

---

## 6. State Management

- **Local State:** `useState` / `useReducer` for isolated component states (e.g., a dropdown toggle).
- **Global State:** **Zustand**. Chosen for its minimal boilerplate, lack of context providers, and high performance. Used for global toggles (e.g., Easter egg unlocked state).
- **URL State:** The URL is the single source of truth for filtering and search (e.g., `?tech=react`).
- **Animation State:** Managed internally by GSAP timelines or Framer Motion variants. Not stored in React state to avoid unnecessary re-renders.
- **Theme State:** Not applicable immediately (site is globally dark/cinematic), but architecture supports `next-themes` if needed.
- **Modal State:** Managed via URL params (`?modal=contact`) or globally via Zustand if complex.

---

## 7. Asset Pipeline

- **Images:** WebP/AVIF format. Served via Next.js `<Image />` component for automatic optimization, sizing, and lazy loading.
- **Textures:** Halftone and paper grain overlays are tiny tiling WebP images or SVG filters.
- **Icons:** SVG sprites or Lucide React components, tree-shaken.
- **Fonts:** Loaded via `next/font` to prevent Cumulative Layout Shift (CLS) and ensure zero network latency for rendering.
- **Videos:** MP4 (H.264) with WebM fallbacks, muted, looping, auto-playing for background elements.
- **Audio:** Loaded dynamically only if the user interacts with an Easter egg.
- **Generated Artwork:** Stored in `public/assets/art/` and mapped in `config/assets.ts` to ensure type-safe asset paths.
- **Three.js Assets:** GLTF/GLB models optimized via Draco compression, loaded via `@react-three/drei` loaders.

---

## 8. Animation Architecture

- **GSAP Responsibilities:** Heavy lifting. Scroll-linked animations (ScrollTrigger), complex SVG path drawing, and massive DOM manipulation timelines (e.g., the Loading Screen sequence).
- **Framer Motion Responsibilities:** UI micro-interactions, layout transitions (AnimatePresence), and page route transitions.
- **Three.js Responsibilities:** Rendering the 3D elements (e.g., floating tech icons, particle systems). Integrated via React Three Fiber.
- **ScrollTrigger Integration:** Defined inside custom hooks (e.g., `useParallax()`) and attached to refs to keep components clean.
- **Lenis Integration:** Smooth scrolling initialized once at the root layout. Exposes scroll velocity and position to GSAP and Three.js.
- **Animation Lifecycle:** Animations must gracefully mount on `useLayoutEffect`/`useEffect` and strictly clean up on unmount to prevent memory leaks and zombie ScrollTriggers.

---

## 9. Performance Strategy

- **Code Splitting:** Native to Next.js App Router.
- **Lazy Loading:** Three.js canvases and heavy GSAP components are loaded dynamically via `next/dynamic` only when they enter the viewport.
- **Image Optimization:** Strict adherence to Next.js image sizing and priority flags for above-the-fold content.
- **Font Loading:** Self-hosted and preloaded.
- **Bundle Optimization:** `bundle-analyzer` utilized during CI/CD to prevent heavy library bloat.
- **Caching Strategy:** Leveraging Next.js Data Cache and Full Route Cache. The portfolio is primarily static and will be built at compile time (SSG).
- **Route Prefetching:** Link components prefetch visible routes automatically, making page turns instantaneous.

---

## 10. SEO Architecture

- **Metadata:** Comprehensive `<head>` generation via the Next.js Metadata API.
- **Open Graph:** Dynamic Open Graph images generated via `next/og` for every project issue.
- **Structured Data:** JSON-LD injected into the root layout for `Person` and `WebSite`, and `Article` schema for project case studies.
- **Sitemap:** Auto-generated via `sitemap.ts`.
- **Robots:** Configured via `robots.ts`.
- **Canonical URLs:** Strictly enforced to prevent duplicate content indexing.
- **Social Previews:** Twitter cards and large OG images referencing the generated comic cover art.

---

## 11. Accessibility Architecture

- **Semantic HTML:** Strict use of `<main>`, `<article>`, `<section>`, `<aside>`, and `<nav>`.
- **Keyboard Navigation:** All interactive elements must have a visible focus ring (via global CSS `:focus-visible`).
- **Screen Readers:** `aria-hidden="true"` applied to decorative comic illustrations. `aria-labels` applied to all icon-only buttons.
- **Reduced Motion:** A global hook `useReducedMotion` detects OS preference. If true, GSAP timelines default to simple opacity fades, and Three.js canvases freeze.
- **Focus Management:** Modals trap focus. Route transitions reset focus to the top of the document.

---

## 12. GitHub Integration (Future)

- **Architecture:** A service layer (`src/services/github.ts`) will interface with the GitHub GraphQL API.
- **Data Hydration:** Fetched at build time or revalidated daily via ISR (Incremental Static Regeneration).
- **Version 1:** `github.ts` will return mocked Promises simulating the API payload.

---

## 13. Error Handling

- **Error Boundaries:** Next.js `error.tsx` files catch render errors.
- **API Failures:** Try/catch blocks in server components.
- **Missing Assets:** Image components have fallback `onError` states mapping to a styled "Missing Panel" graphic.
- **Offline Support:** Basic service worker caching core assets (optional for V1, planned for V2).
- **Empty States:** Handled at the component layer (e.g., if a filter returns zero projects).

---

## 14. Security Considerations

- **Environment Variables:** Strictly typed using T3 Env or Zod to ensure the app fails at build time if a key is missing.
- **API Keys:** Never exposed to the client. All fetches route through Next.js Server Components or Server Actions.
- **Content Sanitization:** MDX parsing is strictly controlled.
- **Dependency Management:** Regular audits (`npm audit`) and dependabot integration.

---

## 15. Testing Strategy

- **Unit Testing:** `Vitest` for pure utility functions, hooks, and data transformers.
- **Component Testing:** `React Testing Library` for core design system components (ensuring buttons fire, modals open).
- **Integration Testing:** Minimal. Handled largely by E2E.
- **End-to-End Testing:** `Playwright` to test critical user journeys (e.g., navigating to an issue, unlocking an Easter egg).
- **Visual Regression Testing:** Essential for the comic aesthetic. Utilizing Playwright's visual comparison tools to ensure CSS changes don't break complex panel layouts.

---

## 16. Deployment Strategy

- **Platform:** Vercel (Native support for Next.js App Router, edge functions, and image optimization).
- **Development:** Localhost with standard hot module reloading.
- **Preview:** Automated Vercel preview environments for every PR.
- **Production:** Auto-deployed on merge to `main`.
- **Environment Management:** Managed via Vercel Dashboard (Dev, Preview, Prod variables).

---

## 17. Coding Standards

- **Naming Conventions:** 
  - Variables/Functions: `camelCase`
  - Components: `PascalCase`
  - CSS Classes: `kebab-case` (Tailwind standard)
- **File Naming:** `PascalCase.tsx` for components. `camelCase.ts` for utilities.
- **Folder Naming:** `kebab-case` throughout.
- **Import Organization:** Absolute imports defined in `tsconfig.json` (`@/components`, `@/features`). Sorted via Prettier plugin (External -> Internal -> Styles).
- **Commenting Philosophy:** "Why, not What." Code explains what happens; comments explain why it was necessary (especially important for complex GSAP math).
- **Documentation Standards:** JSDoc for complex utility functions.
- **TypeScript Rules:** `strict: true`. No `any`. Explicit return types for hooks and API functions.

---

## 18. Future Expansion

- **Blog System:** Will utilize the exact same MDX engine built for Project Issues, just routed to `/chapters`.
- **CMS Integration:** The abstraction of the `src/data/` layer ensures easy swapping to Sanity.io.
- **Admin Dashboard:** Not needed; Git acts as the CMS.
- **Multiple Themes:** The Design Token system supports a `theme-provider` if an alternate universe (e.g., a "Light / Cyberpunk" theme) is added.
- **Analytics:** Vercel Analytics and Google Tag Manager integrated seamlessly at the root layout.
- **Authentication:** If a "Private Beta" section is added, NextAuth will be integrated into the App Router middleware.
- **Portfolio Versions:** Past iterations of the portfolio can be hosted on subdomains, linked from the "Timeline" as historical artifacts.
