import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Clock,
  MapPin,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Utensils,
  Building2,
  Sparkles,
  Luggage,
  Star,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { PackageCard } from "@/components/yatras/PackageCard";
import { YatraBookingSidebar, ItineraryAccordion } from "@/components/yatras/YatraDetailClient";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";
import { getAllPackages, getPackageDetail, getPublicReviews } from "@/lib/queries";
import { getDeparturesForPackage } from "@/data/packages";
import { formatINR } from "@/lib/utils";

export async function generateStaticParams() {
  const packages = await getAllPackages();
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageDetail(slug);
  if (!pkg) return { title: "Yatra Not Found" };
  return {
    title: `${pkg.title} (${pkg.durationLabel}) | Darshan Wala Pune`,
    description: pkg.overview,
    openGraph: {
      title: `${pkg.title} — from ${formatINR(pkg.basePrice)}`,
      description: pkg.overview,
      images: [{ url: pkg.coverImage }],
    },
  };
}

export default async function YatraDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [pkg, allPackages, reviews] = await Promise.all([
    getPackageDetail(slug),
    getAllPackages(),
    getPublicReviews(),
  ]);

  if (!pkg) notFound();

  const departures = getDeparturesForPackage(pkg.slug);
  const related = allPackages
    .filter((p) => p.slug !== pkg.slug && (p.region === pkg.region || p.circuitSlug === pkg.circuitSlug))
    .slice(0, 4);
  const yatraReviews = reviews.filter((r) => r.packageSlug === pkg.slug || r.yatraName === pkg.title);
  const shownReviews = yatraReviews.length > 0 ? yatraReviews : reviews.slice(0, 2);

  const heroSlides = pkg.galleryImages.map((img, i) => ({
    id: `${pkg.code}-slide-${i}`,
    pageKey: "yatra-detail",
    headline: i === 0 ? pkg.title : pkg.subtitle,
    accentWord: pkg.title.split(" ")[0] ?? "",
    subline: `${pkg.durationLabel} · ${pkg.routeLine}`,
    ctaLabel: "Book Advance Seat",
    ctaHref: `/book/${pkg.slug}`,
    secondaryCtaLabel: "Customise This Yatra",
    secondaryCtaHref: `/build-my-yatra?circuit=${pkg.circuitSlug}`,
    imageUrl: img.url,
    imageAlt: img.alt,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.overview,
    touristType: "Senior-friendly Hindu Pilgrimage",
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: String(pkg.basePrice),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSlideshow slides={heroSlides} variant="inner" />

      {/* Quick Facts Strip */}
      <div className="border-b border-[#EDE6DB] bg-[#FBF7F0] py-4">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-4 px-4 sm:grid-cols-3 lg:grid-cols-6 sm:px-6">
          {[
            { icon: Clock, label: "Duration", val: pkg.durationLabel },
            { icon: MapPin, label: "Start / End", val: pkg.startCity },
            { icon: Calendar, label: "Best Season", val: pkg.bestSeason.split("(")[0].trim() },
            { icon: ShieldCheck, label: "Difficulty", val: pkg.difficulty },
            { icon: Sparkles, label: "Senior Care", val: pkg.seniorFriendly ? "Senior Friendly" : "Active Yatra" },
            { icon: Utensils, label: "Meals", val: "100% Pure-Veg" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-2.5">
              <f.icon className="h-4 w-4 shrink-0 text-[#C9A24B]" />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B645C]">
                  {f.label}
                </p>
                <p className="truncate text-xs font-semibold text-[#1E1B18]">{f.val}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="bg-white py-12 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {/* Overview */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
                Sacred Overview
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-4xl">
                {pkg.title}
              </h2>
              <p className="mt-3 text-sm font-medium text-[#E8731A]">{pkg.routeLine}</p>
              <p className="mt-4 text-base leading-relaxed text-[#6B645C]">{pkg.overview}</p>
            </div>

            {/* Day-Wise Itinerary */}
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#6E1423] sm:text-3xl">
                Day-Wise Sacred Itinerary
              </h3>
              <p className="mt-1 text-sm text-[#6B645C]">
                Thoughtfully paced with morning darshan slots and comfortable evening rest.
              </p>
              <div className="mt-5">
                <ItineraryAccordion pkg={pkg} />
              </div>
            </div>

            {/* Route Map Strip */}
            <div className="rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-6">
              <h3 className="font-serif text-2xl font-semibold text-[#6E1423]">Sacred Route Flow</h3>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {pkg.routeLine.split("·").map((stop, i, arr) => (
                  <React.Fragment key={`${stop}-${i}`}>
                    <span className="rounded-full border border-[#C9A24B]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E1B18]">
                      {stop.trim()}
                    </span>
                    {i < arr.length - 1 && <span className="text-[#C9A24B]">→</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Temples Covered */}
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#6E1423] sm:text-3xl">
                Temples &amp; Tirthas Covered
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {pkg.templesCovered.map((t) => (
                  <div key={t.name} className="card-sacred flex items-center gap-4 p-3.5">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={t.image} alt={t.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-[#1E1B18]">{t.name}</h4>
                      <p className="text-xs font-medium text-[#E8731A]">{t.location}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#6B645C]">{t.significance}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0]/70 p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#6E1423]">Inclusions</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#1E1B18]">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6B43]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#EDE6DB] bg-white p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#6E1423]">Exclusions</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#6B645C]">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1423]/70" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Hotels & Food */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="card-sacred overflow-hidden">
                <div className="relative h-44 w-full">
                  <Image
                    src="/images/yatras/tour-manager.webp"
                    alt="Verified family hotels and assistance"
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[#6E1423]">
                    <Building2 className="h-5 w-5 text-[#C9A24B]" />
                    <h4 className="font-serif text-xl font-semibold">Verified Hotels</h4>
                  </div>
                  <p className="mt-2 text-sm text-[#6B645C]">{pkg.hotelsSummary}</p>
                </div>
              </div>

              <div className="card-sacred overflow-hidden">
                <div className="relative h-44 w-full">
                  <Image
                    src="/images/yatras/satvik-thali.webp"
                    alt="Pure-veg Maharashtrian and Jain meals"
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[#6E1423]">
                    <Utensils className="h-5 w-5 text-[#C9A24B]" />
                    <h4 className="font-serif text-xl font-semibold">Satvik &amp; Jain Food</h4>
                  </div>
                  <p className="mt-2 text-sm text-[#6B645C]">{pkg.foodDetails}</p>
                </div>
              </div>
            </div>

            {/* Add-ons & Things to Carry */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#6E1423]">
                  Optional Yatra Add-Ons
                </h3>
                <div className="mt-4 space-y-3">
                  {pkg.addOns.map((a) => (
                    <div
                      key={a.id}
                      className="flex items-start justify-between gap-3 rounded-xl bg-white p-3.5 border border-[#EDE6DB]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#1E1B18]">{a.label}</p>
                        <p className="text-xs text-[#6B645C]">{a.description}</p>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-[#6E1423]">
                        +{formatINR(a.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#EDE6DB] bg-white p-6">
                <div className="flex items-center gap-2 text-[#6E1423]">
                  <Luggage className="h-5 w-5 text-[#C9A24B]" />
                  <h3 className="font-serif text-2xl font-semibold">Things to Carry</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#6B645C]">
                  {pkg.thingsToCarry.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8731A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/cancellation-policy"
                  className="mt-5 inline-block text-xs font-semibold text-[#E8731A] hover:underline"
                >
                  Read Transparent Cancellation &amp; Refund Policy →
                </Link>
              </div>
            </div>

            {/* Pilgrim Reviews for this Yatra */}
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#6E1423]">
                Pilgrim Experiences
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {shownReviews.map((rev) => (
                  <div key={rev.id} className="card-sacred p-5">
                    <div className="flex gap-1 text-[#C9A24B]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <h4 className="mt-2 font-serif text-lg font-semibold text-[#1E1B18]">
                      &ldquo;{rev.title}&rdquo;
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6B645C]">{rev.comment}</p>
                    <p className="mt-3 text-xs font-semibold text-[#6E1423]">
                      {rev.authorName} · {rev.authorCity}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Sidebar */}
          <aside className="lg:col-span-4">
            <YatraBookingSidebar pkg={pkg} departures={departures} />
          </aside>
        </div>
      </section>

      {/* Related Yatras */}
      {related.length > 0 && (
        <section className="bg-[#FBF7F0] py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <SacredDivider variant="lotus" className="mb-8" />
            <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
              Related Sacred Yatras
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <PackageCard key={r.code} pkg={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
