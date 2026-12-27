-- Arenzovia Classifieds Marketplace — Production Supabase Postgres Schema
-- Run this migration in your Supabase SQL Editor when connecting live cloud storage.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'homeowner' check (role in ('homeowner', 'contractor', 'admin')),
  business_name text,
  phone text,
  state_slug text,
  license_number text,
  is_verified_pro boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  ad_type text not null check (ad_type in ('contractor_service', 'job_request', 'materials')),
  category_slug text not null,
  state_slug text not null,
  city text not null,
  title text not null,
  description text not null,
  price_min integer not null default 0,
  price_max integer not null default 0,
  contact_name text not null,
  contact_email text not null,
  contact_phone text,
  license_number text,
  calculator_snapshot jsonb,
  is_featured boolean not null default false,
  featured_until timestamptz,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'expired')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '45 days')
);

create index if not exists idx_listings_public_browse
  on public.listings (status, is_featured desc, created_at desc)
  where status = 'approved';

create index if not exists idx_listings_cat_state
  on public.listings (category_slug, state_slug)
  where status = 'approved';

create table if not exists public.listing_images (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  image_url text not null,
  sort_order integer not null default 0
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  sender_name text not null,
  sender_email text not null,
  sender_phone text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  stripe_session_id text unique not null,
  tier text not null check (tier in ('featured_30d', 'verified_pro')),
  amount_cents integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'refunded')),
  created_at timestamptz not null default now()
);

-- Row Level Security (AdSense & Anti-Spam Safe)
alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.inquiries enable row level security;

-- Anyone can read approved, unexpired listings
create policy "Public read approved listings"
  on public.listings for select
  using (status = 'approved' and expires_at > now());

-- Authenticated users can submit new listings (forced into pending moderation)
create policy "Authenticated submit pending listing"
  on public.listings for insert
  with check (auth.uid() = user_id and status = 'pending');

-- Anyone can submit an inquiry on an approved listing
create policy "Public create inquiry"
  on public.inquiries for insert
  with check (
    exists (
      select 1 from public.listings l
      where l.id = listing_id and l.status = 'approved'
    )
  );
