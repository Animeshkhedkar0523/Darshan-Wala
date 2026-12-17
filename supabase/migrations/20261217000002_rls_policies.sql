-- Enable Row Level Security on EVERY table
alter table public.profiles enable row level security;
alter table public.staff_permissions enable row level security;
alter table public.travellers enable row level security;
alter table public.circuits enable row level security;
alter table public.temples enable row level security;
alter table public.packages enable row level security;
alter table public.package_tiers enable row level security;
alter table public.itinerary_days enable row level security;
alter table public.package_images enable row level security;
alter table public.package_temples enable row level security;
alter table public.departures enable row level security;
alter table public.seat_holds enable row level security;
alter table public.coupons enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_travellers enable row level security;
alter table public.payments enable row level security;
alter table public.invoices enable row level security;
alter table public.leads enable row level security;
alter table public.lead_notes enable row level security;
alter table public.follow_ups enable row level security;
alter table public.custom_yatra_requests enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_items enable row level security;
alter table public.reviews enable row level security;
alter table public.gallery_items enable row level security;
alter table public.hero_slides enable row level security;
alter table public.ticker_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.pricing_rules enable row level security;
alter table public.faqs enable row level security;
alter table public.blog_posts enable row level security;
alter table public.support_tickets enable row level security;
alter table public.notifications enable row level security;
alter table public.activity_logs enable row level security;
alter table public.wishlists enable row level security;

-- Helper function reading current user's role
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select role::text from public.profiles where id = auth.uid()), 'anon');
$$;

-- Public Read Policies
create policy "Public read circuits" on public.circuits for select to anon, authenticated using (deleted_at is null);
create policy "Public read temples" on public.temples for select to anon, authenticated using (deleted_at is null);
create policy "Public read published packages" on public.packages for select to anon, authenticated using (is_published = true and deleted_at is null);
create policy "Public read tiers" on public.package_tiers for select to anon, authenticated using (true);
create policy "Public read itinerary" on public.itinerary_days for select to anon, authenticated using (true);
create policy "Public read package images" on public.package_images for select to anon, authenticated using (true);
create policy "Public read package temples" on public.package_temples for select to anon, authenticated using (true);
create policy "Public read departures" on public.departures for select to anon, authenticated using (deleted_at is null);
create policy "Public read hero slides" on public.hero_slides for select to anon, authenticated using (is_active = true);
create policy "Public read ticker items" on public.ticker_items for select to anon, authenticated using (is_active = true);
create policy "Public read approved reviews" on public.reviews for select to anon, authenticated using (is_approved = true and deleted_at is null);
create policy "Public read approved gallery" on public.gallery_items for select to anon, authenticated using (is_approved = true and deleted_at is null);
create policy "Public read faqs" on public.faqs for select to anon, authenticated using (is_active = true);
create policy "Public read published blogs" on public.blog_posts for select to anon, authenticated using (is_published = true and deleted_at is null);
create policy "Public read public settings" on public.site_settings for select to anon, authenticated using (is_public = true);
create policy "Public read pricing rules" on public.pricing_rules for select to anon, authenticated using (is_active = true);

-- Anon INSERT ONLY on leads & custom_yatra_requests
create policy "Anon insert leads" on public.leads for insert to anon, authenticated with check (true);
create policy "Anon insert custom requests" on public.custom_yatra_requests for insert to anon, authenticated with check (true);

-- Customer Self-Service Policies
create policy "Users select own profile" on public.profiles for select to authenticated using (id = auth.uid());
create policy "Users update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "Customers crud own travellers" on public.travellers for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Customers crud own wishlists" on public.wishlists for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Customers select own bookings" on public.bookings for select to authenticated using (customer_id = auth.uid());
create policy "Customers insert own bookings" on public.bookings for insert to authenticated with check (customer_id = auth.uid());
create policy "Customers select own booking travellers" on public.booking_travellers for select to authenticated using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
);
create policy "Customers select own payments" on public.payments for select to authenticated using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
);
create policy "Customers select own invoices" on public.invoices for select to authenticated using (
  exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
);
create policy "Customers select own custom requests" on public.custom_yatra_requests for select to authenticated using (user_id = auth.uid());
create policy "Customers select own quotations" on public.quotations for select to authenticated using (
  exists (select 1 from public.custom_yatra_requests r where r.id = request_id and r.user_id = auth.uid())
);
create policy "Customers select own quotation items" on public.quotation_items for select to authenticated using (
  exists (
    select 1 from public.quotations q
    join public.custom_yatra_requests r on r.id = q.request_id
    where q.id = quotation_id and r.user_id = auth.uid()
  )
);
create policy "Customers update own quotation acceptance" on public.quotations for update to authenticated using (
  exists (select 1 from public.custom_yatra_requests r where r.id = request_id and r.user_id = auth.uid())
) with check (
  exists (select 1 from public.custom_yatra_requests r where r.id = request_id and r.user_id = auth.uid())
);
create policy "Customers crud own tickets" on public.support_tickets for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Users select own notifications" on public.notifications for select to authenticated using (user_id = auth.uid());
create policy "Users update own notifications" on public.notifications for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Customers manage own seat holds" on public.seat_holds for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Customers insert review for completed booking" on public.reviews for insert to authenticated with check (
  user_id = auth.uid() and exists (
    select 1 from public.bookings b where b.customer_id = auth.uid() and b.status = 'COMPLETED'
  )
);
create policy "Customers insert gallery photo" on public.gallery_items for insert to authenticated with check (user_id = auth.uid());

-- Staff Policies (assigned records only, NO delete, NO settings/staff_permissions/reports)
create policy "Staff select assigned leads" on public.leads for select to authenticated using (
  public.current_user_role() = 'staff' and (assigned_staff_id = auth.uid() or assigned_staff_id is null)
);
create policy "Staff update assigned leads" on public.leads for update to authenticated using (
  public.current_user_role() = 'staff' and (assigned_staff_id = auth.uid() or assigned_staff_id is null)
) with check (public.current_user_role() = 'staff');

create policy "Staff select/insert lead notes" on public.lead_notes for select to authenticated using (public.current_user_role() = 'staff');
create policy "Staff insert lead notes" on public.lead_notes for insert to authenticated with check (public.current_user_role() = 'staff' and author_id = auth.uid());

create policy "Staff manage own followups" on public.follow_ups for select to authenticated using (public.current_user_role() = 'staff' and staff_id = auth.uid());
create policy "Staff insert followups" on public.follow_ups for insert to authenticated with check (public.current_user_role() = 'staff' and staff_id = auth.uid());
create policy "Staff update followups" on public.follow_ups for update to authenticated using (public.current_user_role() = 'staff' and staff_id = auth.uid()) with check (public.current_user_role() = 'staff');

create policy "Staff select/update assigned bookings" on public.bookings for select to authenticated using (
  public.current_user_role() = 'staff' and (assigned_staff_id = auth.uid() or assigned_staff_id is null)
);
create policy "Staff update assigned bookings" on public.bookings for update to authenticated using (
  public.current_user_role() = 'staff' and assigned_staff_id = auth.uid()
) with check (public.current_user_role() = 'staff');
create policy "Staff read booking travellers" on public.booking_travellers for select to authenticated using (public.current_user_role() = 'staff');
create policy "Staff update booking travellers" on public.booking_travellers for update to authenticated using (public.current_user_role() = 'staff') with check (public.current_user_role() = 'staff');
create policy "Staff insert/select payments" on public.payments for select to authenticated using (public.current_user_role() = 'staff');
create policy "Staff insert payments" on public.payments for insert to authenticated with check (public.current_user_role() = 'staff');

create policy "Staff select/update custom requests" on public.custom_yatra_requests for select to authenticated using (public.current_user_role() = 'staff');
create policy "Staff update custom requests" on public.custom_yatra_requests for update to authenticated using (public.current_user_role() = 'staff') with check (public.current_user_role() = 'staff');
create policy "Staff insert/select quotations" on public.quotations for select to authenticated using (public.current_user_role() = 'staff');
create policy "Staff insert quotations" on public.quotations for insert to authenticated with check (public.current_user_role() = 'staff');
create policy "Staff insert/select quotation items" on public.quotation_items for select to authenticated using (public.current_user_role() = 'staff');
create policy "Staff insert quotation items" on public.quotation_items for insert to authenticated with check (public.current_user_role() = 'staff');

-- Admin Full Access on All Tables
create policy "Admin full profiles" on public.profiles for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full staff_permissions" on public.staff_permissions for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full travellers" on public.travellers for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full circuits" on public.circuits for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full temples" on public.temples for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full packages" on public.packages for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full tiers" on public.package_tiers for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full itinerary" on public.itinerary_days for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full package_images" on public.package_images for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full package_temples" on public.package_temples for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full departures" on public.departures for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full seat_holds" on public.seat_holds for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full coupons" on public.coupons for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full bookings" on public.bookings for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full booking_travellers" on public.booking_travellers for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full payments" on public.payments for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full invoices" on public.invoices for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full leads" on public.leads for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full lead_notes" on public.lead_notes for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full follow_ups" on public.follow_ups for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full custom_requests" on public.custom_yatra_requests for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full quotations" on public.quotations for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full quotation_items" on public.quotation_items for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full reviews" on public.reviews for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full gallery" on public.gallery_items for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full hero_slides" on public.hero_slides for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full ticker_items" on public.ticker_items for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full site_settings" on public.site_settings for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full pricing_rules" on public.pricing_rules for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full faqs" on public.faqs for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full blog_posts" on public.blog_posts for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full support_tickets" on public.support_tickets for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full notifications" on public.notifications for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full activity_logs" on public.activity_logs for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
create policy "Admin full wishlists" on public.wishlists for all to authenticated using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');
