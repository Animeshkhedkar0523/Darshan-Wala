-- Darshan Wala: Complete Schema, Enums, Triggers & RPC Functions
create extension if not exists "pgcrypto";

-- Enums
create type public.user_role as enum ('admin', 'staff', 'customer');
create type public.yatra_region as enum ('MAHARASHTRA', 'NORTH', 'SOUTH', 'EAST', 'WEST', 'CENTRAL', 'INTERNATIONAL');
create type public.tour_type as enum ('GROUP', 'PRIVATE', 'BOTH');
create type public.difficulty_level as enum ('EASY', 'MODERATE', 'CHALLENGING');
create type public.departure_status as enum ('OPEN', 'FILLING_FAST', 'FULL', 'COMPLETED', 'CANCELLED');
create type public.booking_status as enum ('PENDING', 'ADVANCE_PAID', 'CONFIRMED', 'COMPLETED', 'CANCELLED');
create type public.payment_method as enum ('RAZORPAY', 'UPI', 'BANK_TRANSFER', 'CASH');
create type public.payment_status as enum ('PENDING', 'PAID', 'FAILED', 'REFUNDED');
create type public.lead_status as enum ('new', 'contacted', 'quote_sent', 'negotiation', 'won', 'lost');
create type public.lead_source as enum ('website_form', 'build_my_yatra', 'whatsapp', 'phone_call', 'package_enquiry');
create type public.custom_request_status as enum ('submitted', 'under_review', 'quoted', 'accepted', 'changes_requested', 'converted', 'closed');
create type public.quotation_status as enum ('draft', 'sent', 'accepted', 'revision_requested', 'expired');
create type public.ticket_status as enum ('open', 'in_progress', 'resolved', 'closed');

-- Updated-at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text,
  phone text,
  role public.user_role not null default 'customer',
  avatar_url text,
  city text default 'Pune',
  state text default 'Maharashtra',
  country text default 'India',
  address text,
  emergency_name text,
  emergency_phone text,
  meal_preference text default 'Pure Veg + Maharashtrian',
  is_nri boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create trigger trg_profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

-- Auto-create profile when user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1), 'Pilgrim'),
    new.email,
    coalesce(new.phone, new.raw_user_meta_data->>'phone'),
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Custom Access Token Hook to mirror role into JWT claims
create or replace function public.custom_access_token_hook(event jsonb)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  claims jsonb;
  u_role public.user_role;
begin
  select role into u_role from public.profiles where id = (event->>'user_id')::uuid;
  claims := event->'claims';
  if u_role is not null then
    claims := jsonb_set(claims, '{user_role}', to_jsonb(u_role::text));
    claims := jsonb_set(claims, '{app_metadata,user_role}', to_jsonb(u_role::text), true);
  else
    claims := jsonb_set(claims, '{user_role}', '"customer"');
  end if;
  event := jsonb_set(event, '{claims}', claims);
  return event;
end;
$$;

grant usage on schema public to supabase_auth_admin;
grant execute on function public.custom_access_token_hook to supabase_auth_admin;
revoke execute on function public.custom_access_token_hook from authenticated, anon, public;

-- 2. Staff Permissions
create table public.staff_permissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  can_manage_leads boolean not null default true,
  can_create_quotes boolean not null default true,
  can_approve_quotes boolean not null default false,
  can_manage_bookings boolean not null default true,
  can_record_payments boolean not null default true,
  can_edit_departures boolean not null default true,
  can_edit_content boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Travellers (Family members)
create table public.travellers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  full_name text not null,
  age int not null check (age >= 0 and age <= 120),
  gender text not null,
  relation text,
  id_type text,
  id_number text,
  id_document_path text,
  medical_notes text,
  wheelchair_needed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

-- 4. Circuits & Temples
create table public.circuits (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  subtitle text,
  significance text not null,
  best_time text,
  how_we_cover text,
  cover_image text not null,
  temple_count_label text,
  display_order int not null default 0,
  is_featured boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.temples (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  deity text,
  city text not null,
  state text not null,
  significance text not null,
  best_time text,
  image text not null,
  circuit_id uuid references public.circuits(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

-- 5. Packages & Nested Structures
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  slug text not null unique,
  title text not null,
  subtitle text,
  region public.yatra_region not null,
  circuit_id uuid references public.circuits(id) on delete set null,
  duration_days int not null,
  duration_nights int not null,
  duration_label text not null,
  route_line text not null,
  start_city text not null default 'Pune',
  end_city text not null default 'Pune',
  overview text not null,
  best_season text not null,
  difficulty public.difficulty_level not null default 'EASY',
  senior_friendly boolean not null default true,
  helicopter_option boolean not null default false,
  tour_type public.tour_type not null default 'BOTH',
  base_price int not null,
  advance_amount int not null default 2500,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  hotels_summary text,
  food_details text,
  things_to_carry text[] not null default '{}',
  add_ons jsonb not null default '[]'::jsonb,
  departure_months text[] not null default '{}',
  cover_image text not null,
  is_featured boolean not null default false,
  is_best_seller boolean not null default false,
  is_published boolean not null default true,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.package_tiers (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  name text not null,
  description text,
  twin_price int not null,
  triple_price int not null,
  quad_price int not null,
  hotel_class text not null
);

create table public.itinerary_days (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  day_number int not null,
  title text not null,
  description text not null,
  meals text not null default 'Pure Veg Breakfast & Dinner',
  stay text,
  image text,
  unique (package_id, day_number)
);

create table public.package_images (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  url text not null,
  alt text not null,
  sort_order int not null default 0
);

create table public.package_temples (
  package_id uuid not null references public.packages(id) on delete cascade,
  temple_id uuid not null references public.temples(id) on delete cascade,
  primary key (package_id, temple_id)
);

-- 6. Departures & Seat Holds
create table public.departures (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  departure_date date not null,
  return_date date not null,
  departure_city text not null default 'Pune',
  total_seats int not null default 30,
  booked_seats int not null default 0,
  price_override int,
  tour_manager text default 'Pravin & Senior Guide',
  status public.departure_status not null default 'OPEN',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.seat_holds (
  id uuid primary key default gen_random_uuid(),
  departure_id uuid not null references public.departures(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  seats_held int not null check (seats_held > 0),
  expires_at timestamptz not null default (now() + interval '15 minutes'),
  created_at timestamptz not null default now()
);

-- 7. Coupons, Bookings, Payments & Invoices
create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  description text not null,
  discount_type text not null default 'FIXED',
  discount_value int not null,
  min_amount int not null default 0,
  max_uses int,
  used_count int not null default 0,
  valid_until timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_ref text not null unique,
  customer_id uuid not null references public.profiles(id),
  package_id uuid not null references public.packages(id),
  departure_id uuid references public.departures(id),
  tier_name text not null default 'Standard',
  assigned_staff_id uuid references public.profiles(id),
  coupon_id uuid references public.coupons(id),
  sharing_type text not null default 'Twin',
  travellers_count int not null default 1,
  add_ons_selected jsonb not null default '[]'::jsonb,
  special_requests text,
  total_amount int not null,
  discount_amount int not null default 0,
  advance_amount int not null,
  paid_amount int not null default 0,
  status public.booking_status not null default 'PENDING',
  travel_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.booking_travellers (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  traveller_id uuid references public.travellers(id) on delete set null,
  full_name text not null,
  age int not null,
  gender text not null,
  room_allocation text,
  id_verified boolean not null default false,
  medical_notes text,
  wheelchair_needed boolean not null default false
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  amount int not null,
  currency text not null default 'INR',
  method public.payment_method not null default 'RAZORPAY',
  status public.payment_status not null default 'PENDING',
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  notes text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number text not null unique,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  subtotal int not null,
  gst_amount int not null default 0,
  total_amount int not null,
  storage_path text,
  issued_at timestamptz not null default now()
);

-- 8. Leads, Notes, Follow-ups
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  departure_city text not null default 'Pune',
  yatra_interest text,
  travellers_count int not null default 2,
  preferred_month text,
  message text,
  source public.lead_source not null default 'website_form',
  status public.lead_status not null default 'new',
  assigned_staff_id uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  content text not null,
  created_at timestamptz not null default now()
);

create table public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  staff_id uuid not null references public.profiles(id),
  due_date timestamptz not null,
  title text not null,
  is_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Custom Yatra Requests & Quotations
create table public.custom_yatra_requests (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  contact_name text not null,
  contact_phone text not null,
  contact_email text,
  selected_circuits text[] not null default '{}',
  selected_temples text[] not null default '{}',
  duration_days int not null,
  budget_per_person int not null,
  budget_flexible boolean not null default true,
  adults_count int not null default 2,
  seniors_count int not null default 0,
  children_count int not null default 0,
  departure_city text not null default 'Pune',
  travel_mode text not null default 'Train + AC Tempo Traveller',
  start_date date,
  date_flexible boolean not null default true,
  stay_tier text not null default '3 Star Comfort',
  meal_preference text not null default 'Pure Veg + Maharashtrian Meals',
  meal_plan text not null default 'Full Board (All Meals)',
  special_care text[] not null default '{}',
  notes text,
  estimated_min int not null,
  estimated_max int not null,
  status public.custom_request_status not null default 'submitted',
  assigned_staff_id uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.quotations (
  id uuid primary key default gen_random_uuid(),
  quote_number text not null unique,
  request_id uuid not null references public.custom_yatra_requests(id) on delete cascade,
  title text not null,
  summary text,
  day_wise_plan jsonb not null default '[]'::jsonb,
  total_amount int not null,
  per_person_price int not null,
  valid_until date,
  customer_notes text,
  status public.quotation_status not null default 'draft',
  approved_by_admin boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations(id) on delete cascade,
  label text not null,
  description text,
  quantity int not null default 1,
  unit_price int not null,
  total_price int not null
);

-- 10. Reviews, Gallery, CMS, Settings, Support, Logs, Wishlists
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  package_id uuid references public.packages(id) on delete set null,
  author_name text not null,
  author_city text not null,
  yatra_name text not null,
  rating int not null default 5 check (rating >= 1 and rating <= 5),
  title text,
  comment text not null,
  photo_url text,
  video_url text,
  is_approved boolean not null default false,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  title text not null,
  yatra_name text not null,
  year int not null default 2026,
  image_url text not null,
  alt_text text not null default 'Darshan Wala pilgrimage moment',
  video_url text,
  is_approved boolean not null default true,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.hero_slides (
  id uuid primary key default gen_random_uuid(),
  page_key text not null default 'home',
  headline text not null,
  accent_word text,
  subline text not null,
  cta_label text default 'Explore Yatras',
  cta_href text default '/yatras',
  image_url text not null,
  image_alt text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ticker_items (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  href text default '/group-departures',
  badge text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null,
  is_public boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.pricing_rules (
  id uuid primary key default gen_random_uuid(),
  rule_key text not null unique,
  label text not null,
  base_per_day int not null default 2650,
  multiplier numeric(5,2) not null default 1.00,
  addon_flat int not null default 0,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'General',
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content text not null,
  cover_image text not null,
  category text not null default 'Pilgrim Guide',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  subject text not null,
  message text not null,
  status public.ticket_status not null default 'open',
  reply text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

create table public.wishlists (
  user_id uuid not null references public.profiles(id) on delete cascade,
  package_id uuid not null references public.packages(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, package_id)
);

-- Indexes
create index idx_packages_slug on public.packages(slug);
create index idx_packages_region on public.packages(region);
create index idx_departures_pkg_date on public.departures(package_id, departure_date);
create index idx_bookings_customer on public.bookings(customer_id);
create index idx_bookings_status on public.bookings(status);
create index idx_leads_status on public.leads(status);
create index idx_leads_staff on public.leads(assigned_staff_id);
create index idx_hero_slides_page on public.hero_slides(page_key, sort_order);

-- RPC 1: Atomic seat hold (15 min)
create or replace function public.check_and_hold_seats(
  p_departure_id uuid,
  p_user_id uuid,
  p_seats int
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_total int;
  v_booked int;
  v_active_holds int;
  v_hold_id uuid;
begin
  delete from public.seat_holds where expires_at < now();

  select total_seats, booked_seats into v_total, v_booked
  from public.departures
  where id = p_departure_id
  for update;

  if v_total is null then
    raise exception 'Departure not found';
  end if;

  select coalesce(sum(seats_held), 0) into v_active_holds
  from public.seat_holds
  where departure_id = p_departure_id and expires_at >= now();

  if (v_total - v_booked - v_active_holds) < p_seats then
    raise exception 'Insufficient seats remaining for this departure';
  end if;

  insert into public.seat_holds(departure_id, user_id, seats_held, expires_at)
  values (p_departure_id, p_user_id, p_seats, now() + interval '15 minutes')
  returning id into v_hold_id;

  return v_hold_id;
end;
$$;

-- RPC 2: Release expired holds
create or replace function public.release_expired_seat_holds()
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count int;
begin
  delete from public.seat_holds where expires_at < now();
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

-- RPC 3: Generate Reference Number
create or replace function public.generate_ref_number(p_prefix text default 'DW-BK')
returns text
language sql
as $$
  select p_prefix || '-' || to_char(now(), 'YYMM') || '-' || lpad((floor(random() * 9000 + 1000))::int::text, 4, '0');
$$;

-- RPC 4: Build My Yatra Estimate
create or replace function public.estimate_custom_yatra_price(
  p_days int,
  p_stay_tier text,
  p_travel_mode text,
  p_meal_plan text,
  p_addons_count int,
  p_travellers int
)
returns jsonb
language plpgsql
stable
as $$
declare
  v_base int := 2650;
  v_stay_mult numeric := 1.0;
  v_mode_mult numeric := 1.0;
  v_meal_mult numeric := 1.0;
  v_group_disc numeric := 1.0;
  v_min int;
  v_max int;
begin
  select coalesce(multiplier, 1.0) into v_stay_mult
  from public.pricing_rules where rule_key = lower(replace(p_stay_tier, ' ', '_')) limit 1;

  if p_travel_mode ilike '%flight%' then v_mode_mult := 1.45;
  elsif p_travel_mode ilike '%innova%' then v_mode_mult := 1.2;
  end if;

  if p_meal_plan ilike '%half%' then v_meal_mult := 0.9;
  elsif p_meal_plan ilike '%breakfast%' then v_meal_mult := 0.82;
  end if;

  if p_travellers >= 6 then v_group_disc := 0.92; end if;

  v_min := round((((p_days * v_base * v_stay_mult * v_mode_mult * v_meal_mult) + (p_addons_count * 650)) * v_group_disc) / 100.0) * 100;
  v_max := round((v_min * 1.18) / 100.0) * 100;

  return jsonb_build_object('min_per_person', v_min, 'max_per_person', v_max);
end;
$$;

-- RPC 5: Admin KPI Summary
create or replace function public.get_admin_dashboard_kpis()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_month_rev bigint;
  v_bookings int;
  v_new_leads int;
  v_won_leads int;
  v_total_leads int;
  v_upcoming_deps int;
begin
  select coalesce(sum(amount), 0) into v_month_rev
  from public.payments where status = 'PAID' and created_at >= date_trunc('month', now());

  select count(*) into v_bookings from public.bookings where deleted_at is null;
  select count(*) into v_new_leads from public.leads where status = 'new' and deleted_at is null;
  select count(*) into v_won_leads from public.leads where status = 'won' and deleted_at is null;
  select count(*) into v_total_leads from public.leads where deleted_at is null;
  select count(*) into v_upcoming_deps from public.departures where departure_date >= current_date and deleted_at is null;

  return jsonb_build_object(
    'month_revenue', v_month_rev,
    'total_bookings', v_bookings,
    'new_leads', v_new_leads,
    'conversion_rate', case when v_total_leads = 0 then 0 else round((v_won_leads::numeric / v_total_leads) * 100, 1) end,
    'upcoming_departures', v_upcoming_deps
  );
end;
$$;
