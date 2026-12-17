import { unstable_cache } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  HERO_SLIDES_BY_PAGE,
  DEFAULT_TICKER_ITEMS,
  SEED_REVIEWS,
  SEED_GALLERY,
  SEED_FAQS,
  SEED_BLOG_POSTS,
} from "@/data/slides-and-content";
import { SEED_CIRCUITS } from "@/data/circuits-temples";
import { SEED_PACKAGES, SEED_DEPARTURES, getPackageBySlug } from "@/data/packages";
import type { HeroSlideData, YatraPackage, CircuitData, DepartureData, ReviewData } from "@/types/yatra";
import type { TickerEntry } from "@/components/layout/DepartureTicker";

export async function getHeroSlides(pageKey: string): Promise<HeroSlideData[]> {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from("hero_slides")
        .select("*")
        .eq("page_key", pageKey)
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (data && data.length > 0) {
        return data.map((s) => ({
          id: s.id,
          pageKey: s.page_key,
          headline: s.headline,
          accentWord: s.accent_word ?? "",
          subline: s.subline,
          ctaLabel: s.cta_label ?? "Explore Yatras",
          ctaHref: s.cta_href ?? "/yatras",
          imageUrl: s.image_url,
          imageAlt: s.image_alt ?? s.headline,
        }));
      }
    }
  } catch {
    // Fallback to static editorial slides
  }
  return HERO_SLIDES_BY_PAGE[pageKey] ?? HERO_SLIDES_BY_PAGE.home;
}

export async function getTickerItems(): Promise<TickerEntry[]> {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from("ticker_items")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (data && data.length > 0) {
        return data.map((t) => ({
          id: t.id,
          text: t.text,
          href: t.href ?? "/group-departures",
          badge: t.badge,
        }));
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_TICKER_ITEMS;
}

export async function getSiteCounters() {
  const defaults = {
    pilgrimsServed: 10000,
    yatraPlans: 34,
    pureVegPercent: 100,
    rating: 4.8,
  };
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "trust_counters")
        .maybeSingle();
      if (data?.value && typeof data.value === "object") {
        return { ...defaults, ...(data.value as Record<string, number>) };
      }
    }
  } catch {
    // Fallback
  }
  return defaults;
}

export const getCachedPackages = unstable_cache(
  async (): Promise<YatraPackage[]> => {
    return SEED_PACKAGES;
  },
  ["darshan-wala-packages"],
  { tags: ["packages"], revalidate: 300 }
);

export async function getAllPackages(): Promise<YatraPackage[]> {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from("packages")
        .select("*")
        .eq("is_published", true)
        .is("deleted_at", null);
      if (data && data.length > 0) {
        // Merge live overrides (prices/flags/title) on top of rich itinerary seed structure
        const bySlug = new Map(SEED_PACKAGES.map((p) => [p.slug, p]));
        return data.map((row) => {
          const base = bySlug.get(row.slug);
          if (base) {
            return {
              ...base,
              id: row.id,
              title: row.title ?? base.title,
              basePrice: row.base_price ?? base.basePrice,
              advanceAmount: row.advance_amount ?? base.advanceAmount,
              coverImage: row.cover_image || base.coverImage,
              isFeatured: row.is_featured ?? base.isFeatured,
              isBestSeller: row.is_best_seller ?? base.isBestSeller,
              seniorFriendly: row.senior_friendly ?? base.seniorFriendly,
            };
          }
          return {
            id: row.id,
            code: row.code,
            slug: row.slug,
            title: row.title,
            subtitle: row.subtitle ?? "",
            region: row.region,
            circuitSlug: "12-jyotirlinga",
            circuitName: "Sacred Circuit",
            durationDays: row.duration_days,
            durationNights: row.duration_nights,
            durationLabel: row.duration_label,
            routeLine: row.route_line,
            startCity: row.start_city ?? "Pune",
            endCity: row.end_city ?? "Pune",
            overview: row.overview,
            bestSeason: row.best_season ?? "Oct – Mar",
            difficulty: row.difficulty ?? "EASY",
            seniorFriendly: row.senior_friendly ?? true,
            helicopterOption: row.helicopter_option ?? false,
            tourType: row.tour_type ?? "BOTH",
            basePrice: row.base_price,
            advanceAmount: row.advance_amount ?? 2500,
            coverImage: row.cover_image || "/images/yatras/kedarnath.webp",
            galleryImages: [{ url: row.cover_image || "/images/yatras/kedarnath.webp", alt: row.title }],
            inclusions: row.inclusions ?? [],
            exclusions: row.exclusions ?? [],
            hotelsSummary: row.hotels_summary ?? "",
            foodDetails: row.food_details ?? "",
            thingsToCarry: row.things_to_carry ?? [],
            addOns: [],
            tiers: [
              {
                name: "Standard",
                description: "Comfort pure-veg yatra",
                twinPrice: row.base_price,
                triplePrice: Math.round(row.base_price * 0.92),
                quadPrice: Math.round(row.base_price * 0.86),
                hotelClass: "3 Star",
              },
            ],
            itinerary: [],
            departureMonths: ["Jan", "Feb", "Oct", "Nov"],
            templesCovered: [],
            isFeatured: row.is_featured ?? false,
            isBestSeller: row.is_best_seller ?? false,
            isPublished: true,
          } satisfies YatraPackage;
        });
      }
    }
  } catch {
    // Fallback
  }
  return getCachedPackages();
}

export async function getPackageDetail(slug: string): Promise<YatraPackage | undefined> {
  const all = await getAllPackages();
  return all.find((p) => p.slug === slug) ?? getPackageBySlug(slug);
}

export async function getAllCircuits(): Promise<CircuitData[]> {
  return SEED_CIRCUITS;
}

export async function getAllDepartures(): Promise<DepartureData[]> {
  try {
    const supabase = await createClient();
    if (supabase) {
      const nowIso = new Date().toISOString();
      const [{ data: deps }, { data: holds }] = await Promise.all([
        supabase
          .from("departures")
          .select("*, packages(code, slug, title, duration_label, base_price)")
          .is("deleted_at", null)
          .order("departure_date", { ascending: true }),
        supabase
          .from("seat_holds")
          .select("departure_id, seats_held")
          .gte("expires_at", nowIso),
      ]);

      if (deps && deps.length > 0) {
        const holdsByDep = new Map<string, number>();
        (holds ?? []).forEach((h) => {
          holdsByDep.set(h.departure_id, (holdsByDep.get(h.departure_id) ?? 0) + h.seats_held);
        });

        return deps.map((d) => {
          const pkg = Array.isArray(d.packages) ? d.packages[0] : d.packages;
          const activeHolds = holdsByDep.get(d.id) ?? 0;
          const booked = (d.booked_seats ?? 0) + activeHolds;
          const total = d.total_seats ?? 30;
          const status: DepartureData["status"] =
            booked >= total ? "FULL" : booked >= total - 6 ? "FILLING_FAST" : "OPEN";

          return {
            id: d.id,
            packageSlug: pkg?.slug ?? "",
            packageTitle: pkg?.title ?? "Sacred Yatra",
            packageCode: pkg?.code ?? "",
            departureDate: d.departure_date,
            returnDate: d.return_date,
            departureCity: d.departure_city,
            totalSeats: total,
            bookedSeats: Math.min(total, booked),
            price: d.price_override ?? pkg?.base_price ?? 4999,
            durationLabel: pkg?.duration_label ?? "2D/1N",
            tourManager: d.tour_manager ?? "Pravin & Senior Guide",
            status,
          };
        });
      }
    }
  } catch {
    // Fallback
  }
  return SEED_DEPARTURES;
}

export async function getPublicReviews(): Promise<ReviewData[]> {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("is_approved", true)
        .is("deleted_at", null)
        .order("created_at", { ascending: false });
      if (data && data.length > 0) {
        return data.map((r) => ({
          id: r.id,
          authorName: r.author_name,
          authorCity: r.author_city,
          yatraName: r.yatra_name,
          packageSlug: undefined,
          rating: r.rating,
          title: r.title ?? "Blessed Yatra Experience",
          comment: r.comment,
          photoUrl: r.photo_url ?? "/images/yatras/senior-couple.webp",
          videoUrl: r.video_url ?? undefined,
          dateLabel: new Date(r.created_at).toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          }),
        }));
      }
    }
  } catch {
    // Fallback
  }
  return SEED_REVIEWS;
}

export async function getPublicGallery() {
  return SEED_GALLERY;
}

export async function getPublicFaqs() {
  return SEED_FAQS;
}

export async function getPublicBlogPosts() {
  return SEED_BLOG_POSTS;
}
