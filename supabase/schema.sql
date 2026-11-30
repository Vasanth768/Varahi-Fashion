-- ============================================================================
-- VARAHI FASHION — SUPABASE DATABASE, RLS & STORAGE SCHEMA
-- Run this entire script in the Supabase SQL Editor.
-- ============================================================================

-- 1. Enable UUID extension if not already enabled
create extension if not exists "pgcrypto";

-- 2. Site Settings & Homepage Content (single row table: id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  shop_name text not null default 'Varahi Fashion',
  tagline text not null default 'Stitch • Style • Shine',
  shop_description text not null default 'A luxury Indian designer boutique and bespoke tailoring studio crafted around timeless elegance, fine handwork, and a personalised fit.',
  hero_heading text not null default 'Elegance in Every Stitch.',
  hero_subheading text not null default 'Crafting beautiful outfits with timeless elegance, personalised designs and a perfect fit.',
  story_heading text not null default 'Not Just Stitched. Made for You.',
  story_body_primary text not null default 'At Varahi Fashion, every silhouette begins with a conversation. From selecting delicate necklines and sleeve proportions to refining every seam around your posture, our atelier treats bespoke tailoring as an intimate art.',
  story_body_secondary text not null default 'With uncompromising attention to detail, hand-finished inner seams, breathable comfort, and designs tailored exclusively to your personal style, each outfit feels effortlessly yours from the very first drape.',
  phone_display text not null default '+91 63836 06847',
  whatsapp_number text not null default '916383606847',
  whatsapp_message text not null default 'Hi Varahi Fashion, I would like to enquire about your stitching services.',
  shop_address text not null default 'Gudimangalam, Tamil Nadu, India',
  maps_placeholder_note text not null default 'Varahi Fashion boutique in Gudimangalam, Tamil Nadu. Open Google Maps for directions or message us on WhatsApp.',
  maps_embed_url text not null default '',
  business_hours text not null default 'Mon – Sat: 10:00 AM – 8:00 PM | Sun: By Appointment',
  updated_at timestamptz not null default now()
);

-- 3. Services Table
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null,
  description text not null default '',
  price_label text not null default 'Custom Quote',
  secondary_price_label text not null default '',
  image_url text not null,
  icon_name text not null default 'Sparkles',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Gallery Items Table
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null,
  category text not null,
  image_url text not null,
  aspect text not null default 'portrait',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Testimonials Table
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  occasion text not null,
  quote text not null,
  rating integer not null default 5 check (rating >= 1 and rating <= 5),
  is_sample boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- Public visitors can READ published boutique content.
-- Only authenticated Supabase users (shop owner/admin) can INSERT/UPDATE/DELETE.
-- ============================================================================

alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.gallery_items enable row level security;
alter table public.testimonials enable row level security;

-- Public read policies
create policy "Public can read site_settings"
  on public.site_settings for select
  using (true);

create policy "Public can read services"
  on public.services for select
  using (true);

create policy "Public can read gallery_items"
  on public.gallery_items for select
  using (true);

create policy "Public can read testimonials"
  on public.testimonials for select
  using (true);

-- Authenticated admin write policies
create policy "Authenticated users can update site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage services"
  on public.services for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage gallery_items"
  on public.gallery_items for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage testimonials"
  on public.testimonials for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- STORAGE BUCKET FOR GALLERY & SERVICE PHOTOS
-- ============================================================================

insert into storage.buckets (id, name, public)
values ('boutique-gallery', 'boutique-gallery', true)
on conflict (id) do nothing;

create policy "Public can view boutique gallery images"
  on storage.objects for select
  using (bucket_id = 'boutique-gallery');

create policy "Authenticated users can upload boutique gallery images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'boutique-gallery');

create policy "Authenticated users can update boutique gallery images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'boutique-gallery');

create policy "Authenticated users can delete boutique gallery images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'boutique-gallery');

-- ============================================================================
-- SEED DEFAULT ROW FOR SITE SETTINGS
-- ============================================================================

insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;
