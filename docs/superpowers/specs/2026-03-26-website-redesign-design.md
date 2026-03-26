# Maradi Website Redesign — Design Spec

**Date:** 2026-03-26
**Approach:** Editorial Luxury (Sabyasachi heritage richness + Apple spaciousness)
**Pages:** Home, About Us, Products, Blog, Contact

---

## 1. Project Context

**Maradi** is a luxury silk textile brand operating as both wholesaler and retailer. Maradi handles pan-India distribution for **Mahalakshmi Hall** and operates a retail showroom in Jayanagar, Bangalore. Both are partnership firms under the same managing partner.

**Website purpose:** Brand presence, drive foot traffic to the showroom, and attract new retail partners/stockists for Mahalakshmi Hall.

**Primary audience:** End consumers (looking for silk products and nearby retailers) AND retail partners (interested in stocking Mahalakshmi Hall products) — served equally.

**Tech stack:** Vite + React SPA, Tailwind CSS, Framer Motion, TypeScript, deployed on Vercel. Blog powered by Sanity headless CMS.

---

## 2. Global Design System

### 2.1 Design Tokens

**Colors (from brand guidelines):**

| Token | Name | Hex | Role |
|-------|------|-----|------|
| `--maradi-green` | Maradi Green | `#1B3D2F` | Primary brand |
| `--maradi-green-light` | Mulberry | `#2A5A45` | Secondary green |
| `--maradi-green-muted` | Forest Soft | `#3D7A63` | Tertiary green |
| `--maradi-cream` | Silk Ivory | `#F5F0E8` | Primary background |
| `--maradi-cream-dark` | Raw Silk | `#E8E0D0` | Secondary neutral / borders |
| `--maradi-ivory` | Ivory | `#FDFBF7` | Card backgrounds |
| `--maradi-gold` | Thread Gold | `#B8976A` | Accent & detail |
| `--maradi-gold-light` | Zari Light | `#D4B88C` | Light accent |
| `--maradi-charcoal` | Loom Charcoal | `#2C2C2C` | Body text |
| `--maradi-warm-gray` | Warm Stone | `#8A7E72` | Supporting text |
| `--maradi-blush` | Blush | `#F2E8DE` | Highlight / hover |
| `--maradi-sage` | Sage | `#A8B5A0` | Subtle accent |

**Color ratio:** 60% Ivory/Cream — 30% Maradi Green — 10% Gold

**Typography:**

| Role | Family | Weight | Size | Notes |
|------|--------|--------|------|-------|
| Display | Cormorant Garamond | 300 (Light) | clamp(48px, 7vw, 80px) | Hero headlines |
| H1 | Cormorant Garamond | 400 | 36px | Page titles |
| H2 | Cormorant Garamond | 400 | 28px | Section titles |
| H3 | Cormorant Garamond | 600 | 22px | Subsections |
| Body | Jost | 300 (Light) | 16px | Line-height 1.7–1.9 |
| Caption | Jost | 400 | 13px | Supporting text |
| Label | Jost | 500 | 11px | Letterspaced 0.3em, uppercase |
| Nav links | Jost | 500 | 11px | Letterspaced, uppercase |

**Spacing:** 8px base grid. Section padding: 80–120px vertical. Content max-width: 1200px.

**Responsive breakpoints (Tailwind defaults):**
- `sm`: 640px (large phones)
- `md`: 768px (tablets)
- `lg`: 1024px (small desktops)
- `xl`: 1280px (large desktops)

**Border radius:** 0px everywhere — sharp, editorial, no rounded corners.

**Shadows:** Minimal, warm-toned — `rgba(27,61,47,0.06)`.

**Animations:** Framer Motion for page transitions, scroll-triggered reveals (fade-up, fade-in), hover states. Subtle parallax on hero/promo images (desktop only, disabled on mobile for performance). No scroll hijacking.

**Color token format:** All design tokens will be migrated from the current HSL-based shadcn format to direct hex values matching the brand guidelines. The existing HSL values are inaccurate (`--primary: 150 40% 25%` resolves to ~`#267A4D`, not the brand's `#1B3D2F`). Implementation will rewrite `index.css` tokens to use the correct hex values from the brand guidelines table above.

### 2.2 Navigation (All Pages)

- Fixed top bar, Silk Ivory background, subtle backdrop blur on scroll
- Logo left (Maradi wordmark), text links right: Home, About, Products, Blog, Contact
- Links: Jost Medium, 11px, letterspaced, uppercase; gold underline on hover
- On scroll: bar shrinks slightly, thin gold 1px bottom border appears
- Mobile: hamburger icon opens full-screen overlay menu in Maradi Green, links in Cormorant Garamond, large and centered
- Page transitions: smooth fade between routes via Framer Motion

### 2.3 Footer (All Pages)

- Full-width Maradi Green background
- Logo emblem centered, Cormorant Garamond wordmark below
- Tagline: "Woven in Tradition. Draped in Elegance."
- Navigation links repeated, social icons (Instagram, WhatsApp)
- "Become a Stockist" CTA link for retailers
- Copyright in Jost Light, small
- Subtle leaf pattern at 3% opacity as background texture

---

## 3. Home Page

### 3.1 Hero (full viewport)

- Full-screen image — single arresting silk/lifestyle photograph filling the viewport
- Dark overlay gradient (bottom to top) for text legibility
- Centered text overlay:
  - Label: "LUXURY SILK TEXTILES" (Jost, letterspaced, gold)
  - Headline: Cormorant Garamond Light, large display size
  - CTA button: "Explore Collections" (outlined, ivory)
- Subtle downward scroll indicator (thin animated line or chevron)

### 3.2 Brand Introduction Strip

- Full-width Maradi Green background
- Single line, Cormorant Garamond italic: "Woven by hand. Draped in legacy. Trusted by generations."
- Thread Gold thin rules above and below

### 3.3 Product Categories

- Section label: "OUR COLLECTIONS" (Jost, letterspaced, gold)
- Headline: "Crafted for Every Occasion" (Cormorant Garamond)
- 4 columns desktop, 2 tablet, 1 mobile — tall image cards
- Categories: Silk Sarees, Fabrics, Dhotis, Accessories
- Each card: full image, dark gradient overlay at bottom, category name (Cormorant Garamond), "View Collection" text
- Hover: image scale 1.03, overlay lightens, gold underline on link
- Click navigates to relevant category on Products page

### 3.4 Our Story Teaser

- Two-column: large image left, text right
- Label: "OUR STORY" (gold, letterspaced)
- Headline: "A Legacy Woven in Silk" (Cormorant Garamond)
- 2–3 lines of brand narrative (Jost Light)
- CTA: "Read Our Story" link with arrow — navigates to About page

### 3.5 Promo/Editorial Banner

- Full-bleed image with parallax scroll effect
- Centered text overlay: seasonal/editorial message
- CTA button: "Visit Us"

### 3.6 Blog Teaser

- Section label: "FROM THE JOURNAL"
- 3 latest blog posts, horizontal card layout
- Each card: image top, date + category tag, title (Cormorant Garamond), 1-line excerpt
- "Read All Articles" link at bottom

### 3.7 Contact Strip (Pre-Footer)

- Silk Ivory background, centered text
- "Step into our world" (Cormorant Garamond)
- Showroom address, phone, email (Jost Light)
- Two buttons: "Get Directions" and "Send an Enquiry"

---

## 4. About Page

### 4.1 Hero

- Full-width image — showroom interior or craftsmanship shot
- Text overlay bottom-left: "OUR STORY" label (gold), headline "Heritage, Craft & Purpose" (Cormorant Garamond)

### 4.2 Brand Narrative

- Two-column layout
- Left: large pull quote, Cormorant Garamond italic — brand purpose from guidelines
- Right: full brand story in Jost Light — origin, values, Maradi and Mahalakshmi Hall history

### 4.3 Brand Pillars

- Full-width Maradi Green background
- Four cards: Heritage, Artistry, Elegance, Sustainability
- Each card: gold top-line accent, pillar name (Cormorant Garamond SemiBold), description (Jost Light), cream background
- Staggered fade-in on scroll

### 4.4 The People / Partners

- Two-column: image + text about the people behind Maradi
- Mention Jayanagar showroom, Mahalakshmi Hall partnership, distribution network
- Personal, warm tone

### 4.5 Craftsmanship Section

- Image-text pairs showing the silk journey: raw fibre, dyeing, loom, finished product
- Each step: image + short poetic caption (Cormorant Garamond italic)
- Editorial, Sabyasachi-style storytelling

### 4.6 CTAs

- "Visit Our Showroom" with address and map link
- "Become a Stockist" secondary CTA for retailers

---

## 5. Products Page

### 5.1 Hero

- 60vh height — cinematic shot of draped silk or styled arrangement
- Centered text: "OUR COLLECTIONS" label (gold), headline (Cormorant Garamond)

### 5.2 Category Navigation

- Horizontal filter row below hero: All, Silk Sarees, Fabrics, Dhotis, Accessories
- Jost Medium, letterspaced, underline animation on active/hover
- Sticky on scroll

### 5.3 Product Grid

- 3 columns desktop, 2 tablet, 1 mobile
- Each card: tall image, category tag (small, gold), product/style name (Cormorant Garamond)
- No prices — "Enquire" or "Available at Showroom" in Warm Stone
- Hover: image zoom 1.03, Blush overlay fades in at bottom with "View Details"

### 5.4 Product Data Source

Products are **static data** — a JSON/TypeScript array in the codebase (e.g., `src/data/products.ts`). Each product has: id, name, category, description, images (array of paths), and an optional "featured" flag. This keeps things simple — no CMS needed for products since the catalog is small and changes infrequently. When a product update is needed, the dev edits the data file and redeploys.

Hero images and other static imagery are bundled as static assets in `src/assets/images/`, optimized at build time. Blog images come from Sanity's CDN.

### 5.5 Product Detail (Modal Overlay)

- This is a **modal overlay, not a route** — no URL change, not indexable by search engines. Products are a showroom teaser, not an e-commerce catalog, so SEO on individual products is unnecessary.
- Clicking a product opens an expanded overlay with backdrop dimming
- Large image with 2–3 image gallery (click or swipe)
- Product name, category, brief description (weave, origin, fabric)
- CTAs: "Visit Showroom" and "Send Enquiry" — both navigate to `/contact` with the enquiry type pre-filled to "Product Enquiry" and the product name included in the message field
- Close (X button or click backdrop) returns to grid without losing scroll position

### 5.6 Empty Category State

- Elegant message: "More pieces arriving soon. Visit our Jayanagar showroom to explore the full collection."

---

## 6. Blog Page

### 6.1 Hero (Featured Post)

- Latest post as large hero — full-width image with dark gradient
- Category tag (gold), title (Cormorant Garamond large), date + reading time (Jost Light)
- "Read Article" CTA

### 6.2 Blog Grid

- Label: "ALL ARTICLES"
- Optional category filter: All, Textile Trends, Styling, Behind the Scenes, Care Guides
- 3-column cards desktop, 2 tablet, 1 mobile
- Each card: image (16:10), category tag, title (Cormorant Garamond), 2-line excerpt (Jost Light), date
- Hover: image zoom 1.03, gold underline on title
- "Load More" button at bottom (not pagination) — fetches next batch from Sanity using cursor-based queries; simpler UX, keeps the editorial scroll feel
- Category filter is **client-side** — all posts fetched on initial load (volume will be low enough), filtered in-browser by category tag

### 6.3 Individual Blog Post

- Max-width 720px centered
- Back link: "Back to Journal" with arrow
- Header: category tag, title (Cormorant Garamond large), date + read time, optional author
- Featured image full-width within column
- Body: Jost Light, line-height 1.8–1.9, warm charcoal
- Supports: subheadings (Cormorant Garamond), block quotes (italic, gold left border), inline images, lists
- Share links: WhatsApp, copy link
- Related Articles: 2–3 cards at end

### 6.4 CMS Integration (Sanity)

- Blog content served from Sanity headless CMS
- Content workflow: write with AI, paste into Sanity dashboard, add images, publish
- Frontend fetches via Sanity API: title, body (rich text/Portable Text), featured image, category, date
- Categories as simple tag/taxonomy in Sanity

---

## 7. Contact Page

### 7.1 Hero

- 50vh — warm showroom image
- Text overlay: "GET IN TOUCH" label (gold), headline (Cormorant Garamond)

### 7.2 Two-Column Layout

**Left — Contact Information:**
- Showroom name, full address, Google Maps link
- Phone (clickable on mobile), email
- Working hours
- Small embedded Google Map (Jayanagar showroom)
- Social links: Instagram, WhatsApp

**Right — Enquiry Form:**
- Clean form on Silk Ivory, thin cream-dark border
- Fields: Name, Phone, Email, Enquiry Type (dropdown: General, Product Enquiry, Wholesale/Stockist, Showroom Visit), Message
- Bottom-border-only field styling (no full box borders)
- Submit: Maradi Green background, ivory text, gold hover
- Honeypot spam protection
- Success: Sonner toast + form reset
- Wholesale/Stockist enquiry type serves as retailer entry point

### 7.3 Pre-Footer CTA

- "Prefer WhatsApp?" with direct WhatsApp chat link button

---

## 8. Technical Architecture

### 8.1 Routing

React Router v6 with the following routes:

| Route | Page | Component |
|-------|------|-----------|
| `/` | Home | `pages/Home.tsx` |
| `/about` | About Us | `pages/About.tsx` |
| `/products` | Products | `pages/Products.tsx` |
| `/blog` | Blog listing | `pages/Blog.tsx` |
| `/blog/:slug` | Blog post | `pages/BlogPost.tsx` |
| `/contact` | Contact | `pages/Contact.tsx` |
| `*` | 404 | `pages/NotFound.tsx` |

### 8.2 Component Structure

```
src/
  components/
    layout/
      Header.tsx          # Navigation bar
      Footer.tsx          # Site footer
      PageTransition.tsx  # Framer Motion page wrapper
    sections/
      home/
        HomeHero.tsx
        BrandStrip.tsx
        ProductCategories.tsx
        StoryTeaser.tsx
        PromoBanner.tsx
        BlogTeaser.tsx
        ContactStrip.tsx
      about/
        AboutHero.tsx
        BrandNarrative.tsx
        BrandPillars.tsx
        PeoplePartners.tsx
        Craftsmanship.tsx
      products/
        ProductsHero.tsx
        CategoryNav.tsx
        ProductGrid.tsx
        ProductDetail.tsx  # Modal/lightbox
      blog/
        BlogHero.tsx
        BlogGrid.tsx
        BlogCard.tsx
        BlogPostContent.tsx
        RelatedArticles.tsx
      contact/
        ContactHero.tsx
        ContactInfo.tsx
        EnquiryForm.tsx
    ui/
      sonner.tsx          # Toast notifications
  pages/
    Home.tsx
    About.tsx
    Products.tsx
    Blog.tsx
    BlogPost.tsx
    Contact.tsx
    NotFound.tsx
  lib/
    utils.ts             # cn() utility
    sanity.ts            # Sanity client config
  index.css              # Tailwind + design tokens
  App.tsx                # Router + layout wrapper
  main.tsx               # Entry point
```

### 8.3 Dependencies (additions to current stack)

| Package | Purpose |
|---------|---------|
| `@sanity/client` | Sanity CMS API client |
| `@portabletext/react` | Render Sanity rich text |
| `@sanity/image-url` | Sanity image URL builder |
| `react-helmet-async` | Per-page meta tags and SEO |

Existing stack retained: React, React Router, Framer Motion, Tailwind CSS, Lucide React, Sonner, TypeScript, Vite.

### 8.4 Sanity CMS Schema

**Blog Post:**
- `title` (string)
- `slug` (slug, auto-generated from title)
- `featuredImage` (image)
- `category` (reference to category)
- `publishedAt` (datetime)
- `excerpt` (text)
- `body` (Portable Text / rich text)
- `readingTime` (number, computed or manual)

**Category:**
- `title` (string)
- `slug` (slug)

### 8.5 Performance

- Lazy-load images below the fold (`loading="lazy"`)
- Route-based code splitting with `React.lazy()` and `Suspense`
- Optimized images (WebP with fallback via Sanity image pipeline for blog, manual optimization for static assets)
- Preload critical fonts (Cormorant Garamond, Jost)

### 8.6 SEO

- Each page gets proper `<title>` and `<meta description>` via `react-helmet-async` or a lightweight head manager
- Open Graph and Twitter Card meta tags per page
- Blog posts get structured data (JSON-LD) for articles
- Semantic HTML throughout (proper heading hierarchy, landmarks)
- Sitemap generation for Vercel

### 8.7 Form Submission

- Enquiry form submits to a **Vercel serverless function** (`api/enquiry.ts`)
- The function sends form data via email (using a service like Resend or SendGrid) and optionally logs to Google Sheets
- Environment variables: email service API key, recipient email address
- Rate limiting on the API endpoint to prevent abuse
- Honeypot field for bot filtering (carried over from existing implementation)

### 8.8 Sanity Project Setup

- Create a new Sanity project via `sanity init` (free plan is sufficient)
- Use the hosted Sanity Studio at `<project>.sanity.studio` — no need to self-host
- Environment variables needed: `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET` (default: `production`)
- CORS origin configured in Sanity dashboard to allow the Vercel deployment URL

### 8.9 Loading & Error States

- **Blog listing/post**: Skeleton cards (gray shimmer placeholders matching card dimensions) while Sanity data loads
- **Product detail modal**: Fade-in transition; images show a subtle Blush placeholder until loaded
- **Form submission**: Button shows "Sending..." state with disabled interaction; success toast on completion; error toast with retry prompt on failure
- **Network errors**: Friendly message — "Unable to load content. Please try again." with retry button
- **404 page**: Maradi Green background, centered logo emblem, "Page Not Found" in Cormorant Garamond, "The page you're looking for doesn't exist" in Jost Light, "Return Home" CTA button

### 8.10 Accessibility

- All interactive elements have visible focus states (gold outline, 2px offset)
- Skip-to-content link at top of page
- Semantic HTML: `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>` landmarks
- Proper heading hierarchy (one H1 per page, sequential H2/H3)
- Alt text on all images
- ARIA labels on icon-only buttons (hamburger menu, social links, close buttons)
- Color contrast: Thread Gold (#B8976A) on Silk Ivory (#F5F0E8) fails WCAG AA for small text — gold text will only be used at label size (11px+ uppercase letterspaced) where it serves as decorative labeling, not critical information. Critical text always in Loom Charcoal or Maradi Green on light backgrounds.
- Keyboard navigation for modal (trap focus, Escape to close)
- Reduced motion: respect `prefers-reduced-motion` — disable parallax and fade animations

### 8.11 Mobile Navigation Details

- Hamburger icon (Lucide `Menu` icon) triggers full-screen overlay
- Animation: fade in (200ms) with links staggering in from bottom
- Close: X button top-right, or tapping a nav link (auto-closes after navigation)
- Page behind is not scrollable while menu is open (`overflow: hidden` on body)
- Back button / swipe-back on mobile closes the menu

### 8.12 Font Loading

- Fonts loaded via Google Fonts (current approach retained)
- `<link rel="preconnect" href="https://fonts.googleapis.com">` in `<head>`
- `font-display: swap` to prevent invisible text during load
- Only load required weights: Cormorant Garamond 300,400,500,600,700,400i; Jost 300,400,500,600

### 8.13 Google Maps

- Contact page uses a simple Google Maps **iframe embed** (no API key required)
- Embedded via `<iframe>` with the showroom's Google Maps share URL
- Styled with a Blush border to match the design system

---

## 9. Scope Exclusions (Future Phases)

- Store Locator page (retailer/stockist directory with map)
- Testimonials page
- E-commerce / cart / checkout
- Dark mode
- Multi-language support
- User accounts
