# Varahi Fashion — Luxury Indian Boutique & Bespoke Tailoring

A luxury editorial website and Supabase-powered content management dashboard built for **Varahi Fashion** using **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Supabase**, configured for free **Netlify** hosting.

## Features

- **Official Brand Identity**: Preserves the original Varahi Fashion logo (`public/images/varahi-logo.png`) unaltered across the header, hero crest, story badge, footer, and admin studio.
- **Editorial Homepage**:
  - Sticky backdrop-blur navigation with mobile drawer animation
  - Hero section (*“Elegance in Every Stitch.”*) with slow editorial zoom, parallax depth, gold hairlines, and floating antique-gold accents
  - Brand story split layout (*“Not Just Stitched. Made for You.”*)
  - 6 tailored service cards with pricing and appointment enquiry actions
  - Filterable couture gallery (*Our Designs*) with smooth Framer Motion Lightbox
  - *Why Choose Varahi Fashion?* showcase & clearly labeled sample client testimonials
  - Contact & Appointment section with WhatsApp pre-filled enquiry integration and Google Maps placeholder/embed support
  - Respects `prefers-reduced-motion` via Framer Motion `<MotionConfig reducedMotion="user">`
- **Owner Admin Dashboard (`/admin`)**:
  - Secured via **Supabase Auth** and **Row Level Security** (no hardcoded frontend passwords)
  - Includes a **Safe Demo Preview Mode** and setup guide when Supabase environment variables are not yet configured
  - Manage shop details, homepage headings, services & pricing, gallery photo uploads & captions, and customer testimonials

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Supabase Backend Setup (Auth, Database & Image Storage)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase project and run the full script in [`supabase/schema.sql`](supabase/schema.sql).
   - Creates `site_settings`, `services`, `gallery_items`, and `testimonials` tables
   - Enables Row Level Security (`SELECT` public, `INSERT/UPDATE/DELETE` authenticated only)
   - Creates the `boutique-gallery` public Storage bucket with authenticated upload/delete policies
3. Go to **Authentication → Users** and click **Add User** to create the shop owner's email & password.
4. Copy `.env.example` to `.env.local` and add your keys from **Project Settings → API**:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

5. Sign in at `/admin` and click **Seed Default Content** if your database tables are empty.

---

## Deploying to Netlify (Free Hosting)

This repository includes `netlify.toml` and `public/_redirects` for single-page routing (`/admin` works on direct visits and page refreshes).

1. Push this repository to GitHub.
2. Log in to [app.netlify.com](https://app.netlify.com) and click **Add new site → Import an existing project**.
3. Build settings (auto-detected from `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Under **Site configuration → Environment variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SITE_URL` (your live Netlify URL or custom domain, e.g. `https://varahi-fashion.netlify.app` — used in `sitemap.xml`, `robots.txt`, canonical links, Open Graph, and JSON-LD)
   - `VITE_GSC_VERIFICATION` *(optional)* — your Google Search Console HTML tag verification token
5. Deploy!

---

## SEO & Google Search Console Setup

- **Sitemap**: `/sitemap.xml` (excludes `/admin` and private routes)
- **Robots**: `/robots.txt` (`Disallow: /admin`)
- **Structured Data**: JSON-LD for `Organization`, `WebSite`, `ClothingStore` / `LocalBusiness`, `WebPage`, `BreadcrumbList`, and `Service`
- To verify in Google Search Console, add `VITE_GSC_VERIFICATION` in Netlify environment variables and submit `/sitemap.xml`.
