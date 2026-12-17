import fs from "node:fs";
import path from "node:path";
import { SEED_PACKAGES, SEED_DEPARTURES } from "../src/data/packages";
import { SEED_CIRCUITS } from "../src/data/circuits-temples";
import {
  HERO_SLIDES_BY_PAGE,
  DEFAULT_TICKER_ITEMS,
  SEED_REVIEWS,
  SEED_GALLERY,
  SEED_FAQS,
  SEED_BLOG_POSTS,
} from "../src/data/slides-and-content";

const esc = (s: string | null | undefined) =>
  s == null ? "NULL" : `'${String(s).replace(/'/g, "''")}'`;

const pgTextArray = (arr: string[]) =>
  `ARRAY[${arr.map((x) => esc(x)).join(", ")}]::text[]`;

const lines: string[] = [
  "-- Darshan Wala Complete Seed Data (34 Yatras, Circuits, Temples, Departures, CMS)",
  "begin;",
  "",
  "-- 1. Site Settings & Pricing Rules",
  `insert into public.site_settings (key, value, is_public) values
  ('company_info', '{"name":"Darshan Wala","owner":"Pravin","phone":"+91 98906 71071","email":"info@darshanwala.com","address":"Pune, Maharashtra – address to be updated","tagline":"Har Yatra, Shraddha Se"}'::jsonb, true),
  ('trust_counters', '{"pilgrimsServed":10000,"yatraPlans":34,"pureVegPercent":100,"rating":4.8}'::jsonb, true),
  ('gst_config', '{"gstPercent":5,"sacCode":"998552"}'::jsonb, false)
  on conflict (key) do update set value = excluded.value;`,
  "",
  `insert into public.pricing_rules (rule_key, label, base_per_day, multiplier) values
  ('dharamshala_/_ashram', 'Dharamshala / Ashram', 2650, 0.75),
  ('3_star_comfort', '3 Star Comfort', 2650, 1.00),
  ('4_star_deluxe', '4 Star Deluxe', 2650, 1.38),
  ('premium_heritage', 'Premium Heritage', 2650, 1.85)
  on conflict (rule_key) do update set multiplier = excluded.multiplier;`,
  "",
  "-- 2. Coupons",
  `insert into public.coupons (code, description, discount_type, discount_value, min_amount) values
  ('SHRADDHA500', '₹500 off per booking for Pune senior families', 'FIXED', 500, 4999),
  ('PARIVAR1500', '₹1,500 off on 4+ family travellers', 'FIXED', 1500, 15000)
  on conflict (code) do nothing;`,
  "",
  "-- 3. Circuits & Temples",
];

for (let i = 0; i < SEED_CIRCUITS.length; i++) {
  const c = SEED_CIRCUITS[i];
  lines.push(
    `insert into public.circuits (slug, name, subtitle, significance, best_time, how_we_cover, cover_image, temple_count_label, display_order) values (${esc(c.slug)}, ${esc(c.name)}, ${esc(c.subtitle)}, ${esc(c.significance)}, ${esc(c.bestTime)}, ${esc(c.howWeCover)}, ${esc(c.coverImage)}, ${esc(c.templeCountLabel)}, ${i + 1}) on conflict (slug) do update set name = excluded.name;`
  );
  for (const t of c.temples) {
    lines.push(
      `insert into public.temples (slug, name, deity, city, state, significance, image, circuit_id) values (${esc(t.slug)}, ${esc(t.name)}, ${esc(t.deity)}, ${esc(t.city)}, ${esc(t.state)}, ${esc(t.significance)}, ${esc(t.image)}, (select id from public.circuits where slug = ${esc(c.slug)})) on conflict (slug) do nothing;`
    );
  }
}

lines.push("", "-- 4. 34 Yatra Packages, Tiers, Itinerary Days & Images");

for (const pkg of SEED_PACKAGES) {
  lines.push(
    `insert into public.packages (code, slug, title, subtitle, region, circuit_id, duration_days, duration_nights, duration_label, route_line, start_city, end_city, overview, best_season, difficulty, senior_friendly, helicopter_option, tour_type, base_price, advance_amount, inclusions, exclusions, hotels_summary, food_details, things_to_carry, add_ons, departure_months, cover_image, is_featured, is_best_seller, is_published) values (${esc(pkg.code)}, ${esc(pkg.slug)}, ${esc(pkg.title)}, ${esc(pkg.subtitle)}, ${esc(pkg.region)}::public.yatra_region, (select id from public.circuits where slug = ${esc(pkg.circuitSlug)}), ${pkg.durationDays}, ${pkg.durationNights}, ${esc(pkg.durationLabel)}, ${esc(pkg.routeLine)}, ${esc(pkg.startCity)}, ${esc(pkg.endCity)}, ${esc(pkg.overview)}, ${esc(pkg.bestSeason)}, ${esc(pkg.difficulty)}::public.difficulty_level, ${pkg.seniorFriendly}, ${pkg.helicopterOption}, ${esc(pkg.tourType)}::public.tour_type, ${pkg.basePrice}, ${pkg.advanceAmount}, ${pgTextArray(pkg.inclusions)}, ${pgTextArray(pkg.exclusions)}, ${esc(pkg.hotelsSummary)}, ${esc(pkg.foodDetails)}, ${pgTextArray(pkg.thingsToCarry)}, ${esc(JSON.stringify(pkg.addOns))}::jsonb, ${pgTextArray(pkg.departureMonths)}, ${esc(pkg.coverImage)}, ${pkg.isFeatured}, ${pkg.isBestSeller}, true) on conflict (slug) do update set base_price = excluded.base_price;`
  );

  for (const tier of pkg.tiers) {
    lines.push(
      `insert into public.package_tiers (package_id, name, description, twin_price, triple_price, quad_price, hotel_class) values ((select id from public.packages where slug = ${esc(pkg.slug)}), ${esc(tier.name)}, ${esc(tier.description)}, ${tier.twinPrice}, ${tier.triplePrice}, ${tier.quadPrice}, ${esc(tier.hotelClass)});`
    );
  }

  for (const day of pkg.itinerary) {
    lines.push(
      `insert into public.itinerary_days (package_id, day_number, title, description, meals, stay, image) values ((select id from public.packages where slug = ${esc(pkg.slug)}), ${day.dayNumber}, ${esc(day.title)}, ${esc(day.description)}, ${esc(day.meals)}, ${esc(day.stay)}, ${esc(day.image)}) on conflict (package_id, day_number) do nothing;`
    );
  }

  pkg.galleryImages.forEach((img, idx) => {
    lines.push(
      `insert into public.package_images (package_id, url, alt, sort_order) values ((select id from public.packages where slug = ${esc(pkg.slug)}), ${esc(img.url)}, ${esc(img.alt)}, ${idx});`
    );
  });
}

lines.push("", "-- 5. Group Departures (68 batches ex-Pune/Mumbai)");
for (const dep of SEED_DEPARTURES) {
  lines.push(
    `insert into public.departures (package_id, departure_date, return_date, departure_city, total_seats, booked_seats, price_override, tour_manager, status) values ((select id from public.packages where slug = ${esc(dep.packageSlug)}), ${esc(dep.departureDate)}::date, ${esc(dep.returnDate)}::date, ${esc(dep.departureCity)}, ${dep.totalSeats}, ${dep.bookedSeats}, ${dep.price}, ${esc(dep.tourManager)}, ${esc(dep.status)}::public.departure_status);`
  );
}

lines.push("", "-- 6. Hero Slides, Ticker, Reviews, Gallery, FAQs, Blog Posts");
for (const [pageKey, list] of Object.entries(HERO_SLIDES_BY_PAGE)) {
  list.forEach((s, idx) => {
    lines.push(
      `insert into public.hero_slides (page_key, headline, accent_word, subline, cta_label, cta_href, image_url, image_alt, sort_order) values (${esc(pageKey)}, ${esc(s.headline)}, ${esc(s.accentWord)}, ${esc(s.subline)}, ${esc(s.ctaLabel)}, ${esc(s.ctaHref)}, ${esc(s.imageUrl)}, ${esc(s.imageAlt)}, ${idx});`
    );
  });
}

DEFAULT_TICKER_ITEMS.forEach((t, idx) => {
  lines.push(
    `insert into public.ticker_items (text, href, badge, sort_order) values (${esc(t.text)}, ${esc(t.href)}, ${esc(t.badge ?? null)}, ${idx});`
  );
});

for (const r of SEED_REVIEWS) {
  lines.push(
    `insert into public.reviews (author_name, author_city, yatra_name, rating, title, comment, photo_url, video_url, is_approved, is_featured) values (${esc(r.authorName)}, ${esc(r.authorCity)}, ${esc(r.yatraName)}, ${r.rating}, ${esc(r.title)}, ${esc(r.comment)}, ${esc(r.photoUrl)}, ${esc(r.videoUrl ?? null)}, true, true);`
  );
}

for (const g of SEED_GALLERY) {
  lines.push(
    `insert into public.gallery_items (title, yatra_name, year, image_url, alt_text, is_approved) values (${esc(g.title)}, ${esc(g.yatraName)}, ${g.year}, ${esc(g.imageUrl)}, ${esc(g.title)}, true);`
  );
}

SEED_FAQS.forEach((f, idx) => {
  lines.push(
    `insert into public.faqs (category, question, answer, sort_order) values (${esc(f.category)}, ${esc(f.question)}, ${esc(f.answer)}, ${idx});`
  );
});

for (const b of SEED_BLOG_POSTS) {
  lines.push(
    `insert into public.blog_posts (slug, title, excerpt, content, cover_image, category, is_published) values (${esc(b.slug)}, ${esc(b.title)}, ${esc(b.excerpt)}, ${esc(b.content)}, ${esc(b.coverImage)}, ${esc(b.category)}, true) on conflict (slug) do nothing;`
  );
}

lines.push(
  "",
  "-- 7. Sample Leads & Custom Request",
  `insert into public.leads (name, phone, email, departure_city, yatra_interest, travellers_count, preferred_month, source, status) values
  ('Deshmukh Parivar', '+91 98220 11223', 'deshmukh@example.com', 'Pune', 'Char Dham Yatra', 4, 'May 2027', 'website_form', 'new'),
  ('Smt. Kulkarni & Group', '+91 98500 33445', 'kulkarni@example.com', 'Pune', 'Ashtavinayak Darshan ex-Pune', 8, 'January 2027', 'whatsapp', 'contacted'),
  ('Rohan Joshi (NRI)', '+1 408 555 0198', 'rohan.joshi@example.com', 'NRI / Pune Parents', 'Kashi–Ayodhya–Prayagraj', 2, 'February 2027', 'build_my_yatra', 'quote_sent');`,
  "",
  `insert into public.custom_yatra_requests (reference_number, contact_name, contact_phone, contact_email, selected_circuits, selected_temples, duration_days, budget_per_person, adults_count, seniors_count, departure_city, travel_mode, stay_tier, meal_preference, meal_plan, special_care, estimated_min, estimated_max, status) values
  ('DW-CY-1042', 'Rohan Joshi (For Parents)', '+91 98906 71071', 'rohan.joshi@example.com', ARRAY['braj-bhoomi'], ARRAY['Shri Kashi Vishwanath', 'Shri Ram Janmabhoomi Mandir'], 6, 25000, 0, 2, 'Pune', 'Flight + Private AC Cab', '4 Star Deluxe', 'Pure Veg + Maharashtrian Meals', 'Full Board (All Meals)', ARRAY['Wheelchair Assistance', 'VIP / Sugam Darshan Pass'], 26500, 31200, 'quoted')
  on conflict (reference_number) do nothing;`,
  "",
  "commit;"
);

fs.writeFileSync(path.join(process.cwd(), "supabase", "seed.sql"), lines.join("\n"));
console.log(`Generated supabase/seed.sql with ${lines.length} SQL statements.`);
