-- Arenzovia Classifieds Marketplace Pro — Migration 002
-- Adds ZIP/radius, Before & After proof, License/COI doc verification,
-- SOLD/Price-Reduced/Open-This-Week signals, views, reports, job alerts, and 3-quote broadcasts.

alter table public.listings
  add column if not exists zip_code text,
  add column if not exists service_radius_miles integer not null default 50,
  add column if not exists before_image_url text,
  add column if not exists after_image_url text,
  add column if not exists license_doc_url text,
  add column if not exists is_verified_pro boolean not null default false,
  add column if not exists is_sold boolean not null default false,
  add column if not exists price_reduced boolean not null default false,
  add column if not exists open_this_week boolean not null default false,
  add column if not exists views_count integer not null default 0;

create table if not exists public.listing_reports (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  reason text not null,
  reporter_note text,
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

create table if not exists public.job_alert_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  category_slug text not null,
  state_slug text not null,
  created_at timestamptz not null default now(),
  unique (email, category_slug, state_slug)
);

create table if not exists public.quote_broadcasts (
  id uuid primary key default gen_random_uuid(),
  category_slug text not null,
  state_slug text not null,
  zip_code text,
  homeowner_name text not null,
  homeowner_email text not null,
  homeowner_phone text,
  calculator_snapshot jsonb not null,
  routed_listing_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.listing_reports enable row level security;
alter table public.job_alert_subscriptions enable row level security;
alter table public.quote_broadcasts enable row level security;

create policy "Public submit listing report"
  on public.listing_reports for insert with check (true);

create policy "Public subscribe job alerts"
  on public.job_alert_subscriptions for insert with check (true);

create policy "Public create quote broadcast"
  on public.quote_broadcasts for insert with check (true);
