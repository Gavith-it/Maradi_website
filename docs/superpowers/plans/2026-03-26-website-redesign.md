# Maradi Website Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Maradi website from a single-page site into a 5-page editorial luxury experience (Home, About, Products, Blog, Contact) with Sanity CMS for blog content.

**Architecture:** Multi-page React SPA using React Router v6 with route-based code splitting. Static product data, Sanity-powered blog, Vercel serverless form handler. Design tokens migrated from inaccurate HSL to correct hex values per brand guidelines.

**Tech Stack:** Vite, React 18, TypeScript, Tailwind CSS 3, Framer Motion, React Router v6, Sanity CMS, react-helmet-async, Vercel serverless functions.

**Spec:** `docs/superpowers/specs/2026-03-26-website-redesign-design.md`

---

## File Map

### Files to Create

| File | Responsibility |
|------|---------------|
| `src/pages/Home.tsx` | Home page — composes all home sections |
| `src/pages/About.tsx` | About page — brand story, pillars, craftsmanship |
| `src/pages/Products.tsx` | Products page — category filter + grid + modal |
| `src/pages/Blog.tsx` | Blog listing — featured post + grid |
| `src/pages/BlogPost.tsx` | Individual blog post — rich text rendering |
| `src/pages/Contact.tsx` | Contact page — info + form |
| `src/components/layout/PageTransition.tsx` | Framer Motion page transition wrapper |
| `src/components/layout/ScrollToTop.tsx` | Scroll to top on route change |
| `src/components/sections/home/HomeHero.tsx` | Full-viewport hero with CTA |
| `src/components/sections/home/BrandStrip.tsx` | Green strip with tagline |
| `src/components/sections/home/ProductCategories.tsx` | 4-column category cards |
| `src/components/sections/home/StoryTeaser.tsx` | About page teaser section |
| `src/components/sections/home/PromoBanner.tsx` | Full-bleed parallax banner |
| `src/components/sections/home/BlogTeaser.tsx` | 3 latest blog posts |
| `src/components/sections/home/ContactStrip.tsx` | Pre-footer contact info |
| `src/components/sections/about/AboutHero.tsx` | About page hero image |
| `src/components/sections/about/BrandNarrative.tsx` | Two-column brand story |
| `src/components/sections/about/BrandPillars.tsx` | 4 pillar cards on green bg |
| `src/components/sections/about/PeoplePartners.tsx` | Team / partnership section |
| `src/components/sections/about/Craftsmanship.tsx` | Silk journey editorial |
| `src/components/sections/products/ProductsHero.tsx` | Products page hero |
| `src/components/sections/products/CategoryNav.tsx` | Sticky category filter bar |
| `src/components/sections/products/ProductGrid.tsx` | Filterable product card grid |
| `src/components/sections/products/ProductDetail.tsx` | Modal overlay with gallery |
| `src/components/sections/blog/BlogHero.tsx` | Featured post hero |
| `src/components/sections/blog/BlogGrid.tsx` | Blog listing card grid |
| `src/components/sections/blog/BlogCard.tsx` | Individual blog card |
| `src/components/sections/blog/BlogPostContent.tsx` | Rich text post renderer |
| `src/components/sections/blog/RelatedArticles.tsx` | Related posts at end |
| `src/components/sections/blog/BlogSkeleton.tsx` | Loading skeleton for blog |
| `src/components/sections/contact/ContactHero.tsx` | Contact page hero |
| `src/components/sections/contact/ContactInfo.tsx` | Address, map, social links |
| `src/components/sections/contact/EnquiryForm.tsx` | Contact form with validation |
| `src/data/products.ts` | Static product catalog data |
| `src/lib/sanity.ts` | Sanity client config + query helpers |
| `api/enquiry.ts` | Vercel serverless form handler |

### Files to Modify

| File | Changes |
|------|---------|
| `src/index.css` | Rewrite design tokens from HSL to hex per brand guidelines |
| `tailwind.config.ts` | Update colors to hex, set radius to 0, add brand tokens |
| `src/App.tsx` | Add multi-page routing, PageTransition, HelmetProvider, lazy loading |
| `index.html` | Update meta tags, add font preconnect, add skip-to-content |
| `package.json` | Add new dependencies |
| `src/components/layout/Header.tsx` | Rewrite for multi-page nav with active states, scroll behavior |
| `src/components/layout/Footer.tsx` | Redesign per spec — stockist CTA, tagline, leaf texture |
| `src/components/ui/sonner.tsx` | Update theme colors to match new tokens |

### Files to Delete

| File | Reason |
|------|--------|
| `src/pages/Index.tsx` | Replaced by `src/pages/Home.tsx` |
| `src/components/sections/Hero.tsx` | Replaced by `home/HomeHero.tsx` |
| `src/components/sections/ProductGrid.tsx` | Replaced by `home/ProductCategories.tsx` + `products/ProductGrid.tsx` |
| `src/components/sections/StorySection.tsx` | Replaced by `home/StoryTeaser.tsx` + `about/BrandNarrative.tsx` |
| `src/components/sections/WhyChooseUs.tsx` | Content moved to About page |
| `src/components/sections/PromoBanner.tsx` | Replaced by `home/PromoBanner.tsx` |
| `src/components/sections/ContactSection.tsx` | Replaced by `contact/EnquiryForm.tsx` + `contact/ContactInfo.tsx` |

---

## Task Breakdown

### Task 0: Clean Up Working Tree

**Files:**
- Stage deletions of old `api/_lib/` files and unused images

The working tree has many unstaged deletions from prior cleanup (old API library files, unused images, old logos). Stage these deletions before starting implementation so the working tree is clean.

- [ ] **Step 1: Stage all existing deletions**

```bash
git add -u
```

This stages all tracked file deletions (api/_lib/*, old images, old logos, etc.) without touching new untracked files.

- [ ] **Step 2: Commit the cleanup**

```bash
git commit -m "chore: remove unused API library files, old images, and legacy components"
```

- [ ] **Step 3: Verify clean working tree**

Run: `git status`
Expected: Only modified files remain (index.css, tailwind.config.ts, etc. that we'll change in subsequent tasks).

---

### Task 1: Design System — Migrate Tokens & Config

**Files:**
- Modify: `src/index.css`
- Modify: `tailwind.config.ts`
- Modify: `index.html`

This task rewrites the design foundation. Every subsequent task depends on these tokens being correct.

- [ ] **Step 1: Rewrite `src/index.css` design tokens**

Replace the existing HSL-based `:root` and `.dark` CSS variables with the hex-based brand guidelines tokens. Remove all shadcn-style HSL tokens (`--background`, `--foreground`, `--primary`, etc.) and replace with explicit Maradi tokens. Keep the Tailwind directives and utility classes but update them to reference the new token names.

New `:root` block:
```css
:root {
  --maradi-green: #1B3D2F;
  --maradi-green-light: #2A5A45;
  --maradi-green-muted: #3D7A63;
  --maradi-cream: #F5F0E8;
  --maradi-cream-dark: #E8E0D0;
  --maradi-ivory: #FDFBF7;
  --maradi-gold: #B8976A;
  --maradi-gold-light: #D4B88C;
  --maradi-charcoal: #2C2C2C;
  --maradi-warm-gray: #8A7E72;
  --maradi-blush: #F2E8DE;
  --maradi-sage: #A8B5A0;
  --shadow-elegant: 0 2px 16px rgba(27,61,47,0.06);
  --shadow-hover: 0 8px 32px rgba(27,61,47,0.10);
}
```

Update typography classes to match spec exactly:
- `.heading-display`: Cormorant Garamond, weight 300, `clamp(48px, 7vw, 80px)`, line-height 1.1
- `.heading-section`: Cormorant Garamond, weight 400, 28px, line-height 1.3
- `.text-body`: Jost, weight 300, 16px, line-height 1.8
- `.label-text`: Jost, weight 500, 11px, letter-spacing 0.3em, uppercase

Update button classes to use new color tokens. Remove the `.dark` theme block entirely. Remove unused shadcn component styles. Keep the `@layer base` body styling but update to: `font-family: 'Jost', sans-serif; font-weight: 300; color: var(--maradi-charcoal); background: var(--maradi-cream);`

- [ ] **Step 2: Update `tailwind.config.ts`**

Replace the HSL-based color functions with direct hex values:
```ts
colors: {
  'maradi-green': '#1B3D2F',
  'maradi-green-light': '#2A5A45',
  'maradi-green-muted': '#3D7A63',
  'maradi-cream': '#F5F0E8',
  'maradi-cream-dark': '#E8E0D0',
  'maradi-ivory': '#FDFBF7',
  'maradi-gold': '#B8976A',
  'maradi-gold-light': '#D4B88C',
  'maradi-charcoal': '#2C2C2C',
  'maradi-warm-gray': '#8A7E72',
  'maradi-blush': '#F2E8DE',
  'maradi-sage': '#A8B5A0',
}
```

Set `borderRadius` to `{ DEFAULT: '0px' }` — no rounded corners anywhere.

Keep existing font families (Cormorant Garamond, Jost) and animations (fade-in, fade-in-left, fade-in-right).

- [ ] **Step 3: Update `index.html` meta tags and fonts**

Update the `<head>`:
- Add `<link rel="preconnect" href="https://fonts.googleapis.com">` and `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
- Update Google Fonts link to load only required weights: Cormorant Garamond 300,400,500,600,700,400i; Jost 300,400,500,600. Ensure `&display=swap`.
- Update `<title>` to "MARADI — Luxury Silk Textiles"
- Update meta description to reflect the brand
- Add Open Graph meta tags: `og:title`, `og:description`, `og:type`, `og:image`
- Add a skip-to-content link as the first child of `<body>`: `<a href="#main-content" class="sr-only focus:not-sr-only ...">Skip to content</a>` (Note: this will actually go in App.tsx since React controls the DOM, but add the `id="main-content"` target to the `<main>` tag in App.tsx)

- [ ] **Step 4: Verify the dev server starts without errors**

Run: `npm run dev`
Expected: Server starts on port 8080, no CSS/config errors in console. The site will look broken (old components reference old tokens) — that's expected. We just need no build errors.

- [ ] **Step 5: Commit**

```bash
git add src/index.css tailwind.config.ts index.html
git commit -m "refactor: migrate design tokens to hex values per brand guidelines"
```

---

### Task 2: Install Dependencies & Project Setup

**Files:**
- Modify: `package.json`
- Create: `src/lib/sanity.ts`

- [ ] **Step 1: Install new packages**

Run: `npm install @sanity/client @portabletext/react @sanity/image-url react-helmet-async`

- [ ] **Step 2: Create Sanity client config**

Create `src/lib/sanity.ts`:
```ts
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2026-03-26',
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}
```

- [ ] **Step 3: Verify build still works**

Run: `npm run build`
Expected: Build succeeds (Sanity client imported but not yet used in components).

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json src/lib/sanity.ts
git commit -m "feat: install Sanity CMS, react-helmet-async dependencies"
```

---

### Task 3: Routing, Layout Shell & Page Transitions

**Files:**
- Modify: `src/App.tsx`
- Create: `src/components/layout/PageTransition.tsx`
- Create: `src/components/layout/ScrollToTop.tsx`
- Create: `src/pages/Home.tsx`
- Create: `src/pages/About.tsx`
- Create: `src/pages/Products.tsx`
- Create: `src/pages/Blog.tsx`
- Create: `src/pages/BlogPost.tsx`
- Create: `src/pages/Contact.tsx`
- Modify: `src/pages/NotFound.tsx`

- [ ] **Step 1: Create `PageTransition.tsx`**

Create `src/components/layout/PageTransition.tsx` — a Framer Motion wrapper that fades pages in/out:
```tsx
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Create `ScrollToTop.tsx`**

Create `src/components/layout/ScrollToTop.tsx` — scrolls to top on every route change:
```tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
```

- [ ] **Step 3: Create placeholder page components**

Create each page file with a minimal placeholder that proves routing works. Each page imports `PageTransition` and renders a heading inside it. Example for `src/pages/Home.tsx`:

```tsx
import PageTransition from '@/components/layout/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <main id="main-content">
        <h1>Home</h1>
      </main>
    </PageTransition>
  );
}
```

Create the same pattern for: `About.tsx`, `Products.tsx`, `Blog.tsx`, `BlogPost.tsx`, `Contact.tsx`.

- [ ] **Step 4: Redesign `NotFound.tsx`**

Rewrite `src/pages/NotFound.tsx` per spec Section 8.9:
```tsx
import { Link } from 'react-router-dom';
import PageTransition from '@/components/layout/PageTransition';

export default function NotFound() {
  return (
    <PageTransition>
      <main id="main-content" className="min-h-screen flex flex-col items-center justify-center bg-maradi-green text-center px-6">
        {/* Use the existing logo from src/assets/logos/ via import, or the favicon from public/ */}
        <img src="/favicon-192x192.png" alt="Maradi" className="w-20 h-20 mb-8 invert" />
        <h1 className="font-cormorant text-4xl text-maradi-cream mb-4">Page Not Found</h1>
        <p className="font-jost font-light text-maradi-cream/60 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="font-jost text-xs tracking-[0.3em] uppercase text-maradi-gold border border-maradi-gold px-8 py-3 hover:bg-maradi-gold hover:text-maradi-green transition-colors"
        >
          Return Home
        </Link>
      </main>
    </PageTransition>
  );
}
```

- [ ] **Step 5: Rewrite `App.tsx` with multi-page routing**

Rewrite `src/App.tsx`:
```tsx
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from '@/components/ui/sonner';
import { AnimatePresence } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';

const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Products = lazy(() => import('@/pages/Products'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Suspense fallback={<div className="min-h-screen bg-maradi-cream" />}>
          <AnimatedRoutes />
        </Suspense>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </HelmetProvider>
  );
}
```

- [ ] **Step 6: Delete old `Index.tsx`**

Delete `src/pages/Index.tsx` — replaced by `Home.tsx`.

- [ ] **Step 7: Verify routing works**

Run: `npm run dev`
Navigate to `/`, `/about`, `/products`, `/blog`, `/contact`, `/nonexistent`. Each should render its placeholder heading. 404 page should show the styled "Page Not Found" screen. Page transitions should fade in/out.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add multi-page routing with lazy loading and page transitions"
```

---

### Task 4: Header — Redesign Navigation

**Files:**
- Modify: `src/components/layout/Header.tsx`

- [ ] **Step 1: Rewrite `Header.tsx`**

Rewrite `src/components/layout/Header.tsx` from scratch per spec Section 2.2:

**Desktop behavior:**
- Fixed top bar, `bg-maradi-cream/95 backdrop-blur-sm` background
- Logo left: Maradi wordmark image, links to `/`
- Nav links right: Home (`/`), About (`/about`), Products (`/products`), Blog (`/blog`), Contact (`/contact`)
- Links styled: `font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-charcoal`
- Active link: `text-maradi-green` with a gold underline (2px `bg-maradi-gold` bar below)
- Hover: gold underline animates in (width transition from 0 to 100%)
- Use `useLocation()` from React Router to detect active route
- On scroll (detect with `useState` + `useEffect` on scroll event): shrink header padding from `py-6` to `py-4`, add `border-b border-maradi-gold/30`

**Mobile behavior (below `lg` breakpoint):**
- Logo left, hamburger icon (Lucide `Menu`) right
- Clicking hamburger opens full-screen overlay: `fixed inset-0 bg-maradi-green z-50`
- Overlay has X close button top-right (Lucide `X`)
- Nav links centered, stacked vertically, `font-cormorant text-3xl text-maradi-cream`, staggered fade-in via Framer Motion
- Clicking a link closes overlay and navigates
- Body scroll locked when overlay is open (`document.body.style.overflow = 'hidden'`)

**Accessibility:**
- `<nav>` semantic element with `aria-label="Main navigation"`
- Hamburger button: `aria-label="Open menu"`, `aria-expanded` state
- Skip-to-content link rendered before nav (invisible, shows on focus): links to `#main-content`
- All nav links are `<Link>` from React Router (no `<a>` with scroll behavior)
- Focus trap inside mobile overlay (tab cycles through links + close button)

- [ ] **Step 2: Verify header renders on all routes**

Run: `npm run dev`
Navigate between pages. Verify: active state highlights correctly, mobile menu opens/closes, scroll behavior triggers border.

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Header.tsx
git commit -m "feat: redesign header with multi-page nav, scroll behavior, mobile overlay"
```

---

### Task 5: Footer — Redesign

**Files:**
- Modify: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Rewrite `Footer.tsx`**

Rewrite `src/components/layout/Footer.tsx` per spec Section 2.3:

Structure (top to bottom, all on `bg-maradi-green`):
1. Logo emblem image centered, width ~80px
2. "MARADI" wordmark text: `font-cormorant text-2xl tracking-[0.3em] text-maradi-cream`
3. Tagline: `font-cormorant italic text-lg text-maradi-cream/50`  — "Woven in Tradition. Draped in Elegance."
4. Horizontal gold divider: `w-16 h-px bg-maradi-gold mx-auto`
5. Nav links row: Home, About, Products, Blog, Contact — same style as header but `text-maradi-cream/60 hover:text-maradi-gold`
6. "Become a Stockist" CTA: `text-maradi-gold border border-maradi-gold/40 px-6 py-2` — links to `/contact` with stockist enquiry type
7. Social icons row: Instagram, WhatsApp (Lucide icons) — `text-maradi-cream/40 hover:text-maradi-gold`
8. Copyright: `font-jost text-xs text-maradi-cream/30` — "© 2026 Maradi. All rights reserved."

Semantic: `<footer>` element. All links are React Router `<Link>` or `<a>` for external (Instagram, WhatsApp).

- [ ] **Step 2: Verify footer renders on all pages**

Run: `npm run dev` — check footer appears on every route, links work.

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Footer.tsx
git commit -m "feat: redesign footer with stockist CTA, tagline, brand styling"
```

---

### Task 6: Product Data & Shared Types

**Files:**
- Create: `src/data/products.ts`

- [ ] **Step 1: Create product data file**

Create `src/data/products.ts` with the static product catalog. Define the type and export the array:

```ts
export type Product = {
  id: string;
  name: string;
  category: 'silk-sarees' | 'fabrics' | 'dhotis' | 'accessories';
  description: string;
  images: string[];
  featured?: boolean;
};

export type Category = {
  slug: string;
  label: string;
};

export const categories: Category[] = [
  { slug: 'silk-sarees', label: 'Silk Sarees' },
  { slug: 'fabrics', label: 'Fabrics' },
  { slug: 'dhotis', label: 'Dhotis' },
  { slug: 'accessories', label: 'Accessories' },
];

export const products: Product[] = [
  // Populate with 8-12 placeholder products using the existing images.
  // Example:
  {
    id: 'kanjeevaram-bridal',
    name: 'Kanjeevaram Bridal Silk',
    category: 'silk-sarees',
    description: 'Handwoven Kanjeevaram silk with traditional temple border and rich pallu. Pure mulberry silk with real zari work.',
    images: [silkSareesImg],
    featured: true,
  },
  // Add 2-3 products per category using existing images.
  // Descriptions should match the brand voice: warm, refined, rooted.
];
```

**Image import strategy:** Use Vite static imports at the top of the file (e.g., `import silkSareesImg from '@/assets/images/silk-sarees.jpg'`). This ensures images are processed by Vite's asset pipeline (hashed filenames, correct paths in production builds). Do NOT use string paths like `/src/assets/images/...` — those won't resolve after build.

- [ ] **Step 2: Commit**

```bash
git add src/data/products.ts
git commit -m "feat: add static product catalog data"
```

---

### Task 7: Home Page — All Sections

**Files:**
- Create: `src/components/sections/home/HomeHero.tsx`
- Create: `src/components/sections/home/BrandStrip.tsx`
- Create: `src/components/sections/home/ProductCategories.tsx`
- Create: `src/components/sections/home/StoryTeaser.tsx`
- Create: `src/components/sections/home/PromoBanner.tsx`
- Create: `src/components/sections/home/BlogTeaser.tsx`
- Create: `src/components/sections/home/ContactStrip.tsx`
- Modify: `src/pages/Home.tsx`
- Delete: `src/components/sections/Hero.tsx`
- Delete: `src/components/sections/ProductGrid.tsx`
- Delete: `src/components/sections/StorySection.tsx`
- Delete: `src/components/sections/WhyChooseUs.tsx`
- Delete: `src/components/sections/PromoBanner.tsx`

- [ ] **Step 1: Create `HomeHero.tsx`**

Per spec Section 3.1:
- Full viewport height (`min-h-screen`) container with hero image as background (`bg-cover bg-center`)
- Use `hero-primary.jpg` as the background image
- Dark gradient overlay: `bg-gradient-to-t from-black/60 via-black/20 to-transparent`
- Centered flex content:
  - Label: "LUXURY SILK TEXTILES" — `font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold`
  - Headline: "Where Tradition Meets Elegance" — `font-cormorant font-light text-maradi-cream` with `clamp(48px, 7vw, 80px)` via inline style or Tailwind arbitrary
  - CTA: `<Link to="/products">` styled as outlined ivory button — `border border-maradi-cream/80 text-maradi-cream px-10 py-4 font-jost text-xs tracking-[0.3em] uppercase hover:bg-maradi-cream hover:text-maradi-green transition-colors`
- Scroll indicator: animated chevron or thin line at bottom center using Framer Motion (gentle bounce)
- Use Framer Motion `motion.div` for fade-in on mount (opacity 0 → 1, y 20 → 0)

- [ ] **Step 2: Create `BrandStrip.tsx`**

Per spec Section 3.2:
- Full-width `bg-maradi-green` section, `py-12`
- Gold horizontal rules above and below text: `w-16 h-px bg-maradi-gold mx-auto`
- Center text: `font-cormorant italic text-xl md:text-2xl text-maradi-cream/90 tracking-wide`
- Content: "Woven by hand. Draped in legacy. Trusted by generations."

- [ ] **Step 3: Create `ProductCategories.tsx`**

Per spec Section 3.3:
- Section with `section-padding` (py-20 md:py-28) on `bg-maradi-cream`
- Label: "OUR COLLECTIONS" — gold label style
- Headline: "Crafted for Every Occasion" — `font-cormorant text-3xl md:text-4xl text-maradi-green`
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`
- Each card for the 4 categories: `group relative overflow-hidden aspect-[3/4]`
  - Background image from: `silk-sarees.jpg`, `silk-fabrics.jpg`, `silk-dhotis.jpg`, `silk-accessories.jpg`
  - Gradient overlay at bottom: `bg-gradient-to-t from-black/70 to-transparent`
  - Category name: `font-cormorant text-2xl text-white`
  - "View Collection" text: `font-jost text-xs tracking-[0.2em] uppercase text-maradi-gold`
  - Hover: `group-hover:scale-[1.03]` on image, gold underline appears on "View Collection"
  - Wraps in `<Link to="/products?category=silk-sarees">` (or respective slug)
- Use Framer Motion `whileInView` for staggered fade-in

- [ ] **Step 4: Create `StoryTeaser.tsx`**

Per spec Section 3.4:
- Two-column layout: `grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`
- Left: image (`story-sarees.jpg` or `craftsmanship.jpg`), `aspect-[4/5] object-cover`
- Right column:
  - Label: "OUR STORY" — gold label style
  - Headline: "A Legacy Woven in Silk" — `font-cormorant text-3xl text-maradi-green`
  - 2-3 lines body text — `font-jost font-light text-maradi-warm-gray leading-relaxed`
  - CTA: `<Link to="/about">` — "Read Our Story" with arrow icon (Lucide `ArrowRight`), `text-maradi-green hover:text-maradi-gold transition-colors`

- [ ] **Step 5: Create `PromoBanner.tsx`**

Per spec Section 3.5:
- Full-bleed section with `promo-banner.jpg` as background, `bg-fixed` for desktop parallax (with `@media (prefers-reduced-motion: reduce)` fallback to `bg-scroll`)
- Height: `min-h-[60vh]` with flex centering
- Dark overlay: `bg-black/40`
- Centered text: seasonal message like "The Bridal Edit — Now at Our Jayanagar Showroom"
  - `font-cormorant text-3xl md:text-5xl text-white text-center`
- CTA: "Visit Us" button — outlined white, same style as hero CTA

- [ ] **Step 6: Create `BlogTeaser.tsx`**

Per spec Section 3.6:
- Section label: "FROM THE JOURNAL" — gold label style
- 3-column card grid: `grid grid-cols-1 md:grid-cols-3 gap-8`
- Each card placeholder (will connect to Sanity later):
  - Image container `aspect-[16/10] overflow-hidden`, image with `group-hover:scale-[1.03] transition-transform`
  - Below image: date + category tag in gold label style
  - Title: `font-cormorant text-xl text-maradi-green`
  - 1-line excerpt: `font-jost font-light text-sm text-maradi-warm-gray line-clamp-2`
- "Read All Articles" link at bottom: `<Link to="/blog">` with arrow
- For now, render with hardcoded placeholder data (3 dummy posts). Will be replaced when Sanity is connected.

- [ ] **Step 7: Create `ContactStrip.tsx`**

Per spec Section 3.7:
- `bg-maradi-ivory py-20` section, centered text
- Headline: "Step into our world" — `font-cormorant text-3xl text-maradi-green`
- Address, phone, email — `font-jost font-light text-maradi-warm-gray`
- Two buttons side by side: `flex gap-4 justify-center`
  - "Get Directions" — `<a>` to Google Maps, outlined green button
  - "Send an Enquiry" — `<Link to="/contact">`, filled green button

- [ ] **Step 8: Assemble `Home.tsx`**

Update `src/pages/Home.tsx` to import and compose all 7 sections:
```tsx
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import HomeHero from '@/components/sections/home/HomeHero';
import BrandStrip from '@/components/sections/home/BrandStrip';
import ProductCategories from '@/components/sections/home/ProductCategories';
import StoryTeaser from '@/components/sections/home/StoryTeaser';
import PromoBanner from '@/components/sections/home/PromoBanner';
import BlogTeaser from '@/components/sections/home/BlogTeaser';
import ContactStrip from '@/components/sections/home/ContactStrip';

export default function Home() {
  return (
    <PageTransition>
      <Helmet>
        <title>MARADI — Luxury Silk Textiles</title>
        <meta name="description" content="Discover handwoven silk sarees, fabrics, and accessories from Maradi. Visit our Jayanagar showroom or explore our collections online." />
      </Helmet>
      <main id="main-content">
        <HomeHero />
        <BrandStrip />
        <ProductCategories />
        <StoryTeaser />
        <PromoBanner />
        <BlogTeaser />
        <ContactStrip />
      </main>
    </PageTransition>
  );
}
```

- [ ] **Step 9: Delete old section components**

Delete: `src/components/sections/Hero.tsx`, `ProductGrid.tsx`, `StorySection.tsx`, `WhyChooseUs.tsx`, `PromoBanner.tsx`.

- [ ] **Step 10: Verify Home page renders correctly**

Run: `npm run dev` — navigate to `/`. All 7 sections should render in order with correct styling, images, animations, and links. Test on mobile viewport too.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: build complete Home page with all 7 editorial sections"
```

---

### Task 8: About Page — All Sections

**Files:**
- Create: `src/components/sections/about/AboutHero.tsx`
- Create: `src/components/sections/about/BrandNarrative.tsx`
- Create: `src/components/sections/about/BrandPillars.tsx`
- Create: `src/components/sections/about/PeoplePartners.tsx`
- Create: `src/components/sections/about/Craftsmanship.tsx`
- Modify: `src/pages/About.tsx`

- [ ] **Step 1: Create `AboutHero.tsx`**

Per spec Section 4.1:
- Full-width image background (`craftsmanship.jpg` or `story-sarees.jpg`), `min-h-[70vh]`
- Dark gradient overlay from bottom
- Text overlay bottom-left (absolute positioned, `bottom-16 left-8 md:left-16`):
  - Label: "OUR STORY" — gold label style
  - Headline: "Heritage, Craft & Purpose" — `font-cormorant font-light text-4xl md:text-6xl text-white`

- [ ] **Step 2: Create `BrandNarrative.tsx`**

Per spec Section 4.2:
- Two-column: `grid grid-cols-1 lg:grid-cols-2 gap-16` with section padding
- Left: large pull quote — `font-cormorant italic text-2xl md:text-3xl text-maradi-green leading-relaxed` — "To honour the timeless art of silk through meticulous craftsmanship, connecting the weaver's loom to the modern world — where every thread tells a story of tradition meeting elegance."
- Right: full brand story paragraphs — `font-jost font-light text-maradi-charcoal leading-[1.9]` — Cover Maradi's origin, values, relationship with Mahalakshmi Hall, the Jayanagar showroom.

- [ ] **Step 3: Create `BrandPillars.tsx`**

Per spec Section 4.3:
- Full-width `bg-maradi-green` section with `py-20 md:py-28`
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8` inside max-width container
- Four cards (Heritage, Artistry, Elegance, Sustainability):
  - `bg-maradi-cream p-10` with `relative` positioning
  - Gold top-line: `absolute top-0 left-0 w-10 h-0.5 bg-maradi-gold`
  - Pillar name: `font-cormorant font-semibold text-xl text-maradi-green mb-3`
  - Description: `font-jost font-light text-sm text-maradi-warm-gray leading-relaxed`
- Use Framer Motion `whileInView` with stagger for cards (delay 0.1 per card)
- Content from brand guidelines (Heritage, Artistry, Elegance, Sustainability descriptions)

- [ ] **Step 4: Create `PeoplePartners.tsx`**

Per spec Section 4.4:
- Two-column: image left, text right
- Image: `why-choose-us.jpg` or a suitable showroom image, `aspect-[4/5] object-cover`
- Text: heading "The People Behind Maradi" — `font-cormorant text-3xl text-maradi-green`
- Body text about: the Jayanagar showroom experience, Mahalakshmi Hall partnership, pan-India distribution network. Warm, personal tone per brand voice.
- Include mention of wholesale and retail operations.

- [ ] **Step 5: Create `Craftsmanship.tsx`**

Per spec Section 4.5:
- Section with alternating image-text pairs showing the silk journey
- 4 steps: Raw Fibre, Dyeing, Weaving, The Finished Drape
- Each step: `grid grid-cols-1 lg:grid-cols-2 gap-12 items-center` (alternate image side)
- Image: reuse existing images creatively (can use `craftsmanship.jpg`, `story-sarees.jpg`, product images)
- Caption: `font-cormorant italic text-xl text-maradi-green` — short poetic line per step
- Optional: step number in gold (`font-cormorant text-sm text-maradi-gold`)

Bottom CTAs:
- "Visit Our Showroom" — filled green button linking to Google Maps
- "Become a Stockist" — outlined gold button linking to `/contact`

- [ ] **Step 6: Assemble `About.tsx`**

Update `src/pages/About.tsx` to compose all sections with Helmet:
```tsx
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import AboutHero from '@/components/sections/about/AboutHero';
import BrandNarrative from '@/components/sections/about/BrandNarrative';
import BrandPillars from '@/components/sections/about/BrandPillars';
import PeoplePartners from '@/components/sections/about/PeoplePartners';
import Craftsmanship from '@/components/sections/about/Craftsmanship';

export default function About() {
  return (
    <PageTransition>
      <Helmet>
        <title>Our Story — MARADI</title>
        <meta name="description" content="Discover the heritage behind Maradi — a legacy of handwoven silk, artisan craftsmanship, and quiet luxury rooted in Indian tradition." />
      </Helmet>
      <main id="main-content">
        <AboutHero />
        <BrandNarrative />
        <BrandPillars />
        <PeoplePartners />
        <Craftsmanship />
      </main>
    </PageTransition>
  );
}
```

- [ ] **Step 7: Verify About page renders**

Run: `npm run dev` — navigate to `/about`. All sections render, animations fire on scroll, CTAs link correctly.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: build complete About page with brand story, pillars, craftsmanship"
```

---

### Task 9: Products Page — Grid, Filter & Modal

**Files:**
- Create: `src/components/sections/products/ProductsHero.tsx`
- Create: `src/components/sections/products/CategoryNav.tsx`
- Create: `src/components/sections/products/ProductGrid.tsx`
- Create: `src/components/sections/products/ProductDetail.tsx`
- Modify: `src/pages/Products.tsx`
- [ ] **Step 1: Create `ProductsHero.tsx`**

Per spec Section 5.1:
- `min-h-[60vh]` with background image (`hero-secondary.jpg`), `bg-cover bg-center`
- Dark gradient overlay
- Centered text: "OUR COLLECTIONS" label (gold) + headline "The Finest Silks, Curated for You" — `font-cormorant font-light text-4xl md:text-6xl text-white`

- [ ] **Step 2: Create `CategoryNav.tsx`**

Per spec Section 5.2:
- Receives `activeCategory` and `onCategoryChange` as props
- Horizontal row of buttons: All, Silk Sarees, Fabrics, Dhotis, Accessories
- Styled: `font-jost text-xs font-medium tracking-[0.2em] uppercase`
- Active state: `text-maradi-green` with gold underline bar
- Inactive: `text-maradi-warm-gray hover:text-maradi-charcoal`
- Sticky: `sticky top-[72px] z-30 bg-maradi-cream/95 backdrop-blur-sm py-4 border-b border-maradi-cream-dark`
- Read `?category=` from URL search params to set initial active category (for deep links from Home page)

- [ ] **Step 3: Create `ProductGrid.tsx`**

Per spec Section 5.3:
- Receives `products` array (filtered by category) and `onProductClick` callback
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`
- Each card: `group cursor-pointer`
  - Image container: `aspect-[3/4] overflow-hidden relative`
  - Image: `object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-500`
  - Hover overlay: `absolute inset-0 bg-maradi-blush/0 group-hover:bg-maradi-blush/30 transition-colors` with "View Details" text fading in at bottom
  - Below image: category tag in gold label style, product name in `font-cormorant text-xl text-maradi-green`
  - "Available at Showroom" — `font-jost text-xs text-maradi-warm-gray`
- Empty state: if no products in category, show spec's elegant message
- Framer Motion `whileInView` stagger on cards

- [ ] **Step 4: Create `ProductDetail.tsx`**

Per spec Section 5.5:
- Modal overlay component. Props: `product: Product | null`, `onClose: () => void`
- When `product` is not null, render modal:
  - Backdrop: `fixed inset-0 bg-black/60 z-50` — click to close
  - Modal body: `fixed inset-4 md:inset-12 bg-maradi-ivory z-50 overflow-y-auto`
  - Close button: top-right, Lucide `X` icon, `aria-label="Close"`
  - Two-column inside: `grid grid-cols-1 lg:grid-cols-2 gap-0`
    - Left: image gallery — main image large, thumbnails below (click to swap). Use `useState` for active image index.
    - Right: `p-8 md:p-12` — product name (`font-cormorant text-3xl`), category tag, description (`font-jost font-light`), two CTAs:
      - "Visit Showroom" — `<Link to="/contact?type=showroom-visit">` outlined green
      - "Send Enquiry" — `<Link to={`/contact?type=product-enquiry&product=${product.name}`}>` filled green
- Accessibility: focus trap (tab cycles inside modal), Escape key closes, `aria-modal="true"`, `role="dialog"`
- Body scroll lock when open
- Framer Motion: fade in overlay, slide up modal body

- [ ] **Step 5: Assemble `Products.tsx`**

Update `src/pages/Products.tsx`:
```tsx
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import ProductsHero from '@/components/sections/products/ProductsHero';
import CategoryNav from '@/components/sections/products/CategoryNav';
import ProductGrid from '@/components/sections/products/ProductGrid';
import ProductDetail from '@/components/sections/products/ProductDetail';
import { products, Product } from '@/data/products';

export default function Products() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <Helmet>
        <title>Our Collections — MARADI</title>
        <meta name="description" content="Explore Maradi's curated collections of handwoven silk sarees, fabrics, dhotis, and accessories." />
      </Helmet>
      <main id="main-content">
        <ProductsHero />
        <CategoryNav activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <section className="max-w-[1200px] mx-auto px-6 py-16">
          <ProductGrid products={filtered} onProductClick={setSelectedProduct} />
        </section>
        <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      </main>
    </PageTransition>
  );
}
```

- [ ] **Step 6: Verify Products page works**

Run: `npm run dev` — navigate to `/products`. Test: category filtering, product card hover effects, modal open/close, deep link from Home categories, enquiry CTA links to `/contact` with params, Escape key closes modal. Test on mobile.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: build Products page with category filter, grid, and detail modal"
```

---

### Task 10: Blog Page — Listing & Post (with Sanity placeholder)

**Files:**
- Create: `src/components/sections/blog/BlogHero.tsx`
- Create: `src/components/sections/blog/BlogGrid.tsx`
- Create: `src/components/sections/blog/BlogCard.tsx`
- Create: `src/components/sections/blog/BlogPostContent.tsx`
- Create: `src/components/sections/blog/RelatedArticles.tsx`
- Create: `src/components/sections/blog/BlogSkeleton.tsx`
- Modify: `src/pages/Blog.tsx`
- Modify: `src/pages/BlogPost.tsx`

The blog will be built with Sanity integration from the start, but will gracefully handle the case where Sanity is not configured yet (no env vars) by showing placeholder content.

- [ ] **Step 1: Create `BlogSkeleton.tsx`**

Loading skeleton for blog cards:
- 3-column grid of shimmer placeholders
- Each skeleton: gray animated pulse rectangle for image (`aspect-[16/10]`), thin bars for title and excerpt
- Use Tailwind `animate-pulse` with `bg-maradi-cream-dark/50`

- [ ] **Step 2: Create `BlogCard.tsx`**

Reusable blog card component. Props: `post: { title, slug, featuredImage, category, publishedAt, excerpt }`
- Image container: `aspect-[16/10] overflow-hidden`
- Image: `object-cover group-hover:scale-[1.03] transition-transform duration-500`
- Below: date formatted (e.g., "25 March 2026") + category tag in gold
- Title: `font-cormorant text-xl text-maradi-green group-hover:underline decoration-maradi-gold`
- Excerpt: `font-jost font-light text-sm text-maradi-warm-gray line-clamp-2`
- Wraps in `<Link to={`/blog/${post.slug}`}>`

- [ ] **Step 3: Create `BlogHero.tsx`**

Per spec Section 6.1:
- Takes the latest/featured post as prop
- Full-width image background with dark gradient
- Bottom overlay content: category tag (gold), title (Cormorant Garamond, large, white), date + reading time, "Read Article" CTA link
- If no post data (Sanity not connected), show a placeholder hero with generic blog branding

- [ ] **Step 4: Create `BlogGrid.tsx`**

Per spec Section 6.2:
- Props: `posts` array, `activeCategory`, `onCategoryChange`
- Section label: "ALL ARTICLES"
- Category filter row: All, Textile Trends, Styling, Behind the Scenes, Care Guides
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`
- Maps posts through `BlogCard`
- If posts are loading, show `BlogSkeleton`
- If no posts, show: "Articles coming soon. Follow us on Instagram for the latest updates."

- [ ] **Step 5: Assemble `Blog.tsx`**

```tsx
import { useState, useEffect } from 'react';
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import { sanityClient } from '@/lib/sanity';
import BlogHero from '@/components/sections/blog/BlogHero';
import BlogGrid from '@/components/sections/blog/BlogGrid';

const POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  title,
  "slug": slug.current,
  featuredImage,
  "category": category->title,
  publishedAt,
  excerpt,
  readingTime
}`;

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    sanityClient
      .fetch(POSTS_QUERY)
      .then((data) => setPosts(data || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const featured = posts[0] || null;
  const rest = posts.slice(1);
  const filtered = activeCategory === 'all'
    ? rest
    : rest.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <Helmet>
        <title>Journal — MARADI</title>
        <meta name="description" content="Stories of silk, craft, and tradition from the Maradi journal." />
      </Helmet>
      <main id="main-content">
        <BlogHero post={featured} />
        <section className="max-w-[1200px] mx-auto px-6 py-16">
          <BlogGrid
            posts={filtered}
            loading={loading}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </section>
      </main>
    </PageTransition>
  );
}
```

- [ ] **Step 6: Create `BlogPostContent.tsx`**

Rich text renderer for individual posts:
- Uses `@portabletext/react` `PortableText` component
- Custom serializers for:
  - Headings (h2, h3): Cormorant Garamond styling
  - Block quotes: `border-l-2 border-maradi-gold pl-6 font-cormorant italic text-xl text-maradi-green`
  - Images: full-width within column, `rounded-none` (sharp edges)
  - Links: `text-maradi-green underline hover:text-maradi-gold`
  - Lists: styled with proper indentation and warm-gray bullets

- [ ] **Step 7: Create `RelatedArticles.tsx`**

- Takes current post slug and category, fetches 2-3 related posts from Sanity
- GROQ query: `*[_type == "post" && category->title == $category && slug.current != $currentSlug][0..2]`
- Renders 2-3 `BlogCard` components in a grid
- If no related posts, don't render the section

- [ ] **Step 8: Assemble `BlogPost.tsx`**

```tsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import { sanityClient, urlFor } from '@/lib/sanity';
import BlogPostContent from '@/components/sections/blog/BlogPostContent';
import RelatedArticles from '@/components/sections/blog/RelatedArticles';
import { ArrowLeft } from 'lucide-react';

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  title, "slug": slug.current, featuredImage,
  "category": category->title, publishedAt, body, readingTime, excerpt
}`;

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    sanityClient
      .fetch(POST_QUERY, { slug })
      .then(setPost)
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-maradi-cream" />;
  if (!post) return <div>Post not found</div>; // Will redirect to 404

  return (
    <PageTransition>
      <Helmet>
        <title>{post.title} — MARADI Journal</title>
        <meta name="description" content={post.excerpt || ''} />
      </Helmet>
      <main id="main-content" className="bg-maradi-cream">
        <article className="max-w-[720px] mx-auto px-6 pt-32 pb-20">
          <Link to="/blog" className="inline-flex items-center gap-2 font-jost text-xs tracking-[0.2em] uppercase text-maradi-warm-gray hover:text-maradi-green mb-8">
            <ArrowLeft size={14} /> Back to Journal
          </Link>
          <div className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4">
            {post.category}
          </div>
          <h1 className="font-cormorant text-4xl md:text-5xl text-maradi-green mb-6">
            {post.title}
          </h1>
          <div className="font-jost text-sm text-maradi-warm-gray mb-12">
            {new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            {post.readingTime && ` · ${post.readingTime} min read`}
          </div>
          {post.featuredImage && (
            <img
              src={urlFor(post.featuredImage).width(1200).url()}
              alt={post.title}
              className="w-full mb-12"
            />
          )}
          <BlogPostContent body={post.body} />
          {/* Share links per spec Section 6.3 */}
          <div className="flex gap-4 mt-12 pt-8 border-t border-maradi-cream-dark">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(post.title + ' — ' + window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-jost text-xs tracking-[0.2em] uppercase text-maradi-warm-gray hover:text-maradi-green"
            >
              Share on WhatsApp
            </a>
            <button
              onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}
              className="font-jost text-xs tracking-[0.2em] uppercase text-maradi-warm-gray hover:text-maradi-green"
            >
              Copy Link
            </button>
          </div>
        </article>
        <RelatedArticles currentSlug={post.slug} category={post.category} />
      </main>
    </PageTransition>
  );
}
```

- [ ] **Step 9: Verify Blog pages render**

Run: `npm run dev` — navigate to `/blog` and `/blog/test-slug`. Since Sanity isn't configured, the blog listing should show the "Articles coming soon" empty state gracefully (no errors). No console errors about missing env vars.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: build Blog listing and post pages with Sanity integration"
```

---

### Task 11: Contact Page — Form, Info & Map

**Files:**
- Create: `src/components/sections/contact/ContactHero.tsx`
- Create: `src/components/sections/contact/ContactInfo.tsx`
- Create: `src/components/sections/contact/EnquiryForm.tsx`
- Modify: `src/pages/Contact.tsx`
- Delete: `src/components/sections/ContactSection.tsx`

- [ ] **Step 1: Delete old `ContactSection.tsx`**

Delete `src/components/sections/ContactSection.tsx` — replaced by the new contact components below.

- [ ] **Step 2: Create `ContactHero.tsx`**

Per spec Section 7.1:
- `min-h-[50vh]` with `contact.jpg` background, `bg-cover bg-center`
- Dark gradient overlay
- Centered text: "GET IN TOUCH" label (gold) + "We'd Love to Hear From You" headline (white, Cormorant Garamond)

- [ ] **Step 3: Create `ContactInfo.tsx`**

Per spec Section 7.2 left column:
- Showroom heading: "Maradi — Jayanagar Showroom"
- Full address, with `<a>` link to Google Maps
- Phone: `<a href="tel:...">` — clickable on mobile
- Email: `<a href="mailto:...">`
- Working hours (e.g., "Mon–Sat: 10am – 8pm, Sun: Closed")
- Google Maps iframe embed: `<iframe>` with the Jayanagar showroom share URL, `w-full aspect-[4/3] border-2 border-maradi-blush`
- Social links: Instagram, WhatsApp — Lucide icons with `<a>` to external URLs

- [ ] **Step 4: Create `EnquiryForm.tsx`**

Per spec Section 7.2 right column. Port validation logic from the old `ContactSection.tsx` but restyle:

- Read URL search params for pre-filling: `type` and `product` (from product modal CTAs)
- Form fields with bottom-border-only styling: `border-0 border-b border-maradi-cream-dark bg-transparent focus:border-maradi-green focus:outline-none py-3 font-jost font-light`
  - Name (text input)
  - Phone (tel input)
  - Email (email input)
  - Enquiry Type (select dropdown: General, Product Enquiry, Wholesale/Stockist, Showroom Visit)
  - Message (textarea, 4 rows)
- Honeypot field: hidden input, if filled → reject silently
- Validation: name required, phone format, email format, message required (port regex from old component)
- Error messages: `text-red-600 text-xs mt-1`
- Submit button: `bg-maradi-green text-maradi-cream font-jost text-xs tracking-[0.3em] uppercase px-10 py-4 hover:bg-maradi-gold transition-colors w-full`
- Loading state: "Sending..." text, button disabled
- On submit: POST to `/api/enquiry` — on success: Sonner toast "Thank you for your enquiry", reset form. On error: Sonner error toast.

- [ ] **Step 5: Assemble `Contact.tsx`**

```tsx
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import ContactHero from '@/components/sections/contact/ContactHero';
import ContactInfo from '@/components/sections/contact/ContactInfo';
import EnquiryForm from '@/components/sections/contact/EnquiryForm';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <PageTransition>
      <Helmet>
        <title>Contact Us — MARADI</title>
        <meta name="description" content="Visit our Jayanagar showroom or send us an enquiry. We'd love to hear from you." />
      </Helmet>
      <main id="main-content">
        <ContactHero />
        <section className="max-w-[1200px] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ContactInfo />
            <EnquiryForm />
          </div>
        </section>
        {/* WhatsApp CTA */}
        <section className="bg-maradi-ivory py-12 text-center">
          <p className="font-cormorant text-2xl text-maradi-green mb-4">Prefer WhatsApp?</p>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-maradi-green text-maradi-green font-jost text-xs tracking-[0.3em] uppercase px-8 py-3 hover:bg-maradi-green hover:text-maradi-cream transition-colors"
          >
            Chat with us
          </a>
        </section>
      </main>
    </PageTransition>
  );
}
```

(Note: WhatsApp number placeholder `91XXXXXXXXXX` — user will fill in the real number.)

- [ ] **Step 6: Verify Contact page works**

Run: `npm run dev` — navigate to `/contact`. Test: form validation, pre-filled fields from URL params (try `/contact?type=product-enquiry&product=Kanjeevaram`), Google Maps iframe loads, phone/email links work, WhatsApp link opens.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: build Contact page with enquiry form, map, and WhatsApp CTA"
```

---

### Task 12: Vercel Serverless Form Handler

**Files:**
- Create: `api/enquiry.ts`

- [ ] **Step 1: Create `api/enquiry.ts`**

Vercel serverless function to handle form submissions:

```ts
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Rate limiting: simple in-memory store (resets on cold start, sufficient for low traffic)
const rateLimit = new Map<string, { count: number; resetAt: number }>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, email, enquiryType, message, _honeypot } = req.body;

  // Honeypot check
  if (_honeypot) {
    return res.status(200).json({ success: true }); // Silent reject
  }

  // Basic rate limiting by IP
  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || 'unknown';
  const now = Date.now();
  const limit = rateLimit.get(ip);
  if (limit && limit.resetAt > now && limit.count >= 5) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }
  if (!limit || limit.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + 60000 });
  } else {
    limit.count++;
  }

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  // Send email via Resend (or log for now)
  try {
    // TODO: Integrate with Resend/SendGrid when API key is available
    // For now, log the submission
    console.log('Enquiry received:', { name, phone, email, enquiryType, message });

    // When ready, uncomment and configure:
    // const response = await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     from: 'Maradi Website <noreply@maradi.in>',
    //     to: process.env.ENQUIRY_RECIPIENT_EMAIL,
    //     subject: `New ${enquiryType} Enquiry from ${name}`,
    //     html: `<p><strong>Name:</strong> ${name}</p>
    //            <p><strong>Phone:</strong> ${phone}</p>
    //            <p><strong>Email:</strong> ${email}</p>
    //            <p><strong>Type:</strong> ${enquiryType}</p>
    //            <p><strong>Message:</strong> ${message}</p>`,
    //   }),
    // });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Enquiry submission error:', error);
    return res.status(500).json({ error: 'Failed to submit enquiry. Please try again.' });
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add api/enquiry.ts
git commit -m "feat: add Vercel serverless enquiry form handler with rate limiting"
```

---

### Task 13: Sonner Toast Update & Final Cleanup

**Files:**
- Modify: `src/components/ui/sonner.tsx`

- [ ] **Step 1: Update `sonner.tsx` theme colors**

Read the current `sonner.tsx` and update the Toaster theme to use the new Maradi tokens:
- `background`: `var(--maradi-ivory)`
- `color`: `var(--maradi-charcoal)`
- `border`: `1px solid var(--maradi-cream-dark)`
- Success color: `var(--maradi-green)`
- Error color: `#c94444` (keeping a red for errors)
- Font: `'Jost', sans-serif`

- [ ] **Step 2: Clean up any remaining references to old components**

Search the codebase for any imports of deleted components (`Hero`, `ProductGrid`, `StorySection`, `WhyChooseUs`, old `PromoBanner`, `ContactSection`, `Index.tsx`). Remove any dead imports or references.

- [ ] **Step 3: Verify full site works end-to-end**

Run: `npm run dev`
Test every route: `/`, `/about`, `/products`, `/products?category=silk-sarees`, `/blog`, `/contact`, `/contact?type=product-enquiry&product=Test`, `/nonexistent`.
Check: all pages render, navigation active states work, mobile menu works, page transitions fire, form validation works, 404 page displays correctly.

Run: `npm run build`
Expected: Build succeeds with no TypeScript errors, no missing imports, no unused variables.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: update toast theme and clean up dead component references"
```

---

### Task 14: SEO & Accessibility Polish

**Files:**
- Modify: `src/App.tsx` (skip-to-content)
- Modify: `src/pages/BlogPost.tsx` (JSON-LD structured data)
- Modify: all page components (OG meta tags)
- Modify: `vite.config.ts` (sitemap plugin)
- Modify: `src/index.css` (accessibility styles)
- Modify: various components (aria labels, focus states)

- [ ] **Step 1: Add global accessibility styles to `index.css`**

Add focus-visible styles:
```css
*:focus-visible {
  outline: 2px solid var(--maradi-gold);
  outline-offset: 2px;
}
```

Add skip-to-content styling:
```css
.skip-to-content {
  position: absolute;
  left: -9999px;
  z-index: 999;
  padding: 1rem;
  background: var(--maradi-green);
  color: var(--maradi-cream);
  font-family: 'Jost', sans-serif;
}
.skip-to-content:focus {
  left: 0;
}
```

Add reduced motion:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 2: Add Open Graph meta tags to all page Helmet blocks**

Update each page's `<Helmet>` to include `og:title`, `og:description`, `og:type` (website for pages, article for blog posts), and `og:image` (use a default brand image URL for non-blog pages; use the post's featured image for blog posts). Also add `twitter:card` summary_large_image.

Example for Home.tsx:
```tsx
<Helmet>
  <title>MARADI — Luxury Silk Textiles</title>
  <meta name="description" content="..." />
  <meta property="og:title" content="MARADI — Luxury Silk Textiles" />
  <meta property="og:description" content="..." />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
</Helmet>
```

Do this for all 6 page components (Home, About, Products, Blog, BlogPost, Contact).

- [ ] **Step 3: Add JSON-LD structured data to BlogPost.tsx**

Inside the `<Helmet>` of `BlogPost.tsx`, add a `<script type="application/ld+json">` with Article schema:
```tsx
<script type="application/ld+json">
  {JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "datePublished": post.publishedAt,
    "author": { "@type": "Organization", "name": "Maradi" },
    "publisher": { "@type": "Organization", "name": "Maradi" },
    "image": post.featuredImage ? urlFor(post.featuredImage).width(1200).url() : undefined,
    "description": post.excerpt,
  })}
</script>
```

- [ ] **Step 4: Add sitemap generation**

Install: `npm install -D vite-plugin-sitemap`

Add to `vite.config.ts`:
```ts
import Sitemap from 'vite-plugin-sitemap';

// In plugins array:
Sitemap({
  hostname: 'https://maradi.in',
  dynamicRoutes: ['/', '/about', '/products', '/blog', '/contact'],
})
```

Note: Blog post routes are dynamic from Sanity and cannot be statically generated. The sitemap covers the main pages. Blog post URLs can be added later via a build script that queries Sanity.

- [ ] **Step 5: Add skip-to-content link in App.tsx**

Add before `<Header />`:
```tsx
<a href="#main-content" className="skip-to-content">Skip to content</a>
```

- [ ] **Step 6: Audit all interactive elements**

Go through each component and ensure:
- All `<button>` elements have text content or `aria-label`
- All `<img>` elements have meaningful `alt` text
- Mobile menu close button has `aria-label="Close menu"`
- Social links have `aria-label` (e.g., "Visit our Instagram")
- Product detail modal has `role="dialog"` and `aria-modal="true"`
- All form inputs have associated `<label>` elements

- [ ] **Step 7: Verify build and accessibility**

Run: `npm run build`
Expected: Clean build, no errors. Tab through the site to verify focus states are visible and logical.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add SEO (OG tags, JSON-LD, sitemap) and accessibility polish"
```

---

## Execution Order & Dependencies

```
Task 0 (Cleanup) ──→ Task 1 (Design System) ──→ Task 2 (Dependencies) ──→ Task 3 (Routing Shell)
                                                                               │
                                                                         Task 4 (Header)
                                                                         Task 5 (Footer)
                                                                         Task 6 (Product Data)
                                                                               │
                                                              ┌─────┬──────┼──────┬──────┐
                                                              │     │      │      │      │
                                                           Task 7  Task 8  Task 9 Task 10 Task 11
                                                           (Home)  (About) (Prod) (Blog) (Contact)
                                                              │     │      │      │      │
                                                              └─────┴──────┴──────┴──────┘
                                                                           │
                                                                     Task 12 (API)
                                                                     Task 13 (Cleanup)
                                                                     Task 14 (SEO/A11y)
```

Task 0 cleans up the working tree first.
Tasks 4, 5, 6 can run in parallel after Task 3.
Tasks 7–11 can run in parallel after Tasks 4–6.
Task 12 (API) can technically run any time after Task 2 but is placed here for logical grouping.
Tasks 12–14 are sequential polish after all pages are built.
