"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { PackageCard } from "@/components/yatras/PackageCard";
import { formatINR } from "@/lib/utils";
import type { YatraPackage, RegionKey } from "@/types/yatra";

const REGIONS: { value: RegionKey | "ALL"; label: string }[] = [
  { value: "ALL", label: "All Regions" },
  { value: "MAHARASHTRA", label: "Maharashtra & Pune" },
  { value: "NORTH", label: "North India & Himalayas" },
  { value: "SOUTH", label: "South India" },
  { value: "WEST", label: "West India (Gujarat)" },
  { value: "CENTRAL", label: "Central India (MP)" },
  { value: "EAST", label: "East India" },
  { value: "INTERNATIONAL", label: "Nepal · Kailash · Sri Lanka" },
];

const MONTHS = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function YatrasCatalogClient({
  packages,
  circuits,
}: {
  packages: YatraPackage[];
  circuits: { slug: string; name: string }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [region, setRegion] = useState(searchParams.get("region") || "ALL");
  const [circuit, setCircuit] = useState(searchParams.get("circuit") || "");
  const [durationFilter, setDurationFilter] = useState(searchParams.get("duration") || "");
  const [maxBudget, setMaxBudget] = useState(
    Number(searchParams.get("budget")) || 220000
  );
  const [month, setMonth] = useState(searchParams.get("month") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [tourType, setTourType] = useState(searchParams.get("tourType") || "");
  const [seniorOnly, setSeniorOnly] = useState(searchParams.get("senior") === "1");
  const [heliOnly, setHeliOnly] = useState(searchParams.get("heli") === "1");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  // Sync filters to URL params for shareable links
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (region !== "ALL") params.set("region", region);
    if (circuit) params.set("circuit", circuit);
    if (durationFilter) params.set("duration", durationFilter);
    if (maxBudget < 220000) params.set("budget", String(maxBudget));
    if (month) params.set("month", month);
    if (city && city !== "Any") params.set("city", city);
    if (tourType) params.set("tourType", tourType);
    if (seniorOnly) params.set("senior", "1");
    if (heliOnly) params.set("heli", "1");
    if (sortBy !== "popular") params.set("sort", sortBy);

    const qs = params.toString();
    router.replace(`/yatras${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [
    query,
    region,
    circuit,
    durationFilter,
    maxBudget,
    month,
    city,
    tourType,
    seniorOnly,
    heliOnly,
    sortBy,
    router,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = packages.filter((p) => {
      if (
        q &&
        !`${p.title} ${p.subtitle} ${p.routeLine} ${p.circuitName} ${p.code}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (region !== "ALL" && p.region !== region) return false;
      if (circuit && p.circuitSlug !== circuit) return false;
      if (durationFilter === "1-3" && p.durationDays > 3) return false;
      if (durationFilter === "4-7" && (p.durationDays < 4 || p.durationDays > 7)) return false;
      if (durationFilter === "8+" && p.durationDays < 8) return false;
      if (p.basePrice > maxBudget) return false;
      if (month && !p.departureMonths.includes(month)) return false;
      if (
        city &&
        city !== "Any" &&
        !p.startCity.toLowerCase().includes(city.toLowerCase()) &&
        p.region !== "MAHARASHTRA"
      ) {
        // Most tours support Pune departure connection; filter strictly only when startCity specifies otherwise
      }
      if (tourType && p.tourType !== "BOTH" && p.tourType !== tourType) return false;
      if (seniorOnly && !p.seniorFriendly) return false;
      if (heliOnly && !p.helicopterOption) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.basePrice - b.basePrice);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.basePrice - a.basePrice);
    else if (sortBy === "duration-asc") sorted.sort((a, b) => a.durationDays - b.durationDays);
    else {
      sorted.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || Number(b.isFeatured) - Number(a.isFeatured));
    }
    return sorted;
  }, [
    packages,
    query,
    region,
    circuit,
    durationFilter,
    maxBudget,
    month,
    city,
    tourType,
    seniorOnly,
    heliOnly,
    sortBy,
  ]);

  const resetAll = () => {
    setQuery("");
    setRegion("ALL");
    setCircuit("");
    setDurationFilter("");
    setMaxBudget(220000);
    setMonth("");
    setCity("");
    setTourType("");
    setSeniorOnly(false);
    setHeliOnly(false);
    setSortBy("popular");
    setVisibleCount(12);
  };

  const FiltersPanel = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[#EDE6DB] pb-3">
        <h3 className="font-serif text-xl font-semibold text-[#6E1423]">Filter Yatras</h3>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8731A] hover:underline"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Region
        </label>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm"
        >
          {REGIONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Sacred Circuit
        </label>
        <select
          value={circuit}
          onChange={(e) => setCircuit(e.target.value)}
          className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm"
        >
          <option value="">All Circuits</option>
          {circuits.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Duration
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { v: "", l: "Any" },
            { v: "1-3", l: "1–3 Days" },
            { v: "4-7", l: "4–7 Days" },
            { v: "8+", l: "8+ Days" },
          ].map((opt) => (
            <button
              key={opt.v || "any"}
              type="button"
              onClick={() => setDurationFilter(opt.v)}
              className={`min-h-[38px] rounded-xl border text-xs font-semibold transition ${
                durationFilter === opt.v
                  ? "border-[#6E1423] bg-[#6E1423] text-white"
                  : "border-[#EDE6DB] bg-white text-[#1E1B18]"
              }`}
            >
              {opt.l}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          <span>Max Budget</span>
          <span className="text-[#6E1423]">{formatINR(maxBudget)}</span>
        </div>
        <input
          type="range"
          min={2000}
          max={220000}
          step={1000}
          value={maxBudget}
          onChange={(e) => setMaxBudget(Number(e.target.value))}
          className="w-full accent-[#E8731A]"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Month
          </label>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-2.5 text-sm"
          >
            {MONTHS.map((m) => (
              <option key={m || "any"} value={m}>
                {m || "Any"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
            Tour Type
          </label>
          <select
            value={tourType}
            onChange={(e) => setTourType(e.target.value)}
            className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-2.5 text-sm"
          >
            <option value="">Group &amp; Private</option>
            <option value="GROUP">Group Tour</option>
            <option value="PRIVATE">Private Family</option>
          </select>
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        <label className="flex min-h-[38px] cursor-pointer items-center gap-2.5 text-sm font-medium text-[#1E1B18]">
          <input
            type="checkbox"
            checked={seniorOnly}
            onChange={(e) => setSeniorOnly(e.target.checked)}
            className="h-4 w-4 accent-[#E8731A]"
          />
          <span>Senior-Friendly Pacing Only</span>
        </label>

        <label className="flex min-h-[38px] cursor-pointer items-center gap-2.5 text-sm font-medium text-[#1E1B18]">
          <input
            type="checkbox"
            checked={heliOnly}
            onChange={(e) => setHeliOnly(e.target.checked)}
            className="h-4 w-4 accent-[#E8731A]"
          />
          <span>Helicopter Option Available</span>
        </label>
      </div>
    </div>
  );

  const visiblePackages = filtered.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Top Toolbar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search temples, cities, circuits or code (e.g. Kedarnath, Ashtavinayak, DW-MH001)..."
            className="min-h-[44px] w-full rounded-full border border-[#EDE6DB] bg-white pl-10 pr-4 text-sm outline-none focus:border-[#C9A24B]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6E1423] bg-white px-4 text-xs font-semibold text-[#6E1423] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort yatras"
            className="min-h-[44px] rounded-full border border-[#EDE6DB] bg-white px-4 text-xs font-semibold text-[#1E1B18]"
          >
            <option value="popular">Sort: Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration-asc">Duration: Short First</option>
          </select>

          <div className="hidden items-center rounded-full border border-[#EDE6DB] bg-white p-1 sm:flex">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                viewMode === "grid" ? "bg-[#6E1423] text-white" : "text-[#6B645C]"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                viewMode === "list" ? "bg-[#6E1423] text-white" : "text-[#6B645C]"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Sticky Sidebar + Results */}
      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-[#EDE6DB] bg-white p-5 shadow-xs">
            {FiltersPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-5 flex items-center justify-between text-sm text-[#6B645C]">
            <span>
              Showing <strong className="text-[#1E1B18]">{visiblePackages.length}</strong> of{" "}
              <strong className="text-[#1E1B18]">{filtered.length}</strong> sacred yatra plans
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="card-sacred p-10 text-center">
              <h3 className="font-serif text-2xl font-semibold text-[#6E1423]">
                No matching yatras found
              </h3>
              <p className="mt-2 text-sm text-[#6B645C]">
                Try widening your budget or filters—or craft this exact pilgrimage in Build My
                Yatra.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAll}
                  className="min-h-[44px] rounded-full border border-[#6E1423] px-5 text-xs font-semibold text-[#6E1423]"
                >
                  Clear All Filters
                </button>
                <Link
                  href="/build-my-yatra"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E8731A] px-6 text-xs font-semibold text-white"
                >
                  <Sparkles className="h-4 w-4" /> Build My Yatra
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div
                className={
                  viewMode === "list"
                    ? "space-y-5"
                    : "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                }
              >
                {visiblePackages.map((pkg) => (
                  <PackageCard key={pkg.code} pkg={pkg} layout={viewMode} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="min-h-[46px] rounded-full border border-[#6E1423] px-8 text-sm font-semibold text-[#6E1423] transition hover:bg-[#6E1423] hover:text-white"
                  >
                    Load More Yatras ({filtered.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}

          {/* Build It Banner */}
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#6E1423] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E4CB89]">
                Custom Pilgrimage Planner
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">
                Can&apos;t Find Your Exact Yatra? Build It in 2 Minutes
              </h3>
              <p className="mt-1 text-sm text-white/85">
                Pick your own temples, departure city, stay comfort, and elder-care options.
              </p>
            </div>
            <Link
              href="/build-my-yatra"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white transition hover:bg-[#CF5F0C]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Build My Yatra</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm overflow-y-auto bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE6DB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FiltersPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 min-h-[46px] w-full rounded-full bg-[#E8731A] text-sm font-semibold text-white"
            >
              Apply Filters ({filtered.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
