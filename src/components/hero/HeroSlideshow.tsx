"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Search, Sparkles } from "lucide-react";
import { isDemoMode } from "@/lib/demo/config";
import { readDemoState } from "@/lib/demo/store";
import type { HeroSlideData } from "@/types/yatra";

interface HeroSlideshowProps {
  slides: HeroSlideData[];
  variant?: "home" | "inner";
  showSearchBar?: boolean;
}

function renderHeadlineWithAccent(headline: string, accentWord?: string) {
  if (!accentWord) return headline;
  const idx = headline.toLowerCase().indexOf(accentWord.toLowerCase());
  if (idx === -1) return headline;
  const before = headline.slice(0, idx);
  const match = headline.slice(idx, idx + accentWord.length);
  const after = headline.slice(idx + accentWord.length);
  return (
    <>
      {before}
      <span className="text-[#E4CB89] italic">{match}</span>
      {after}
    </>
  );
}

export function HeroSlideshow({
  slides,
  variant = "inner",
  showSearchBar = false,
}: HeroSlideshowProps) {
  const [slidesList, setSlidesList] = useState(slides);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setSlidesList(slides);
    if (!isDemoMode()) return;
    const syncSlides = () => {
      const overrides = readDemoState().heroSlides;
      if (overrides && Object.keys(overrides).length > 0) {
        setSlidesList(slides.map((s) => overrides[s.id] ?? s));
      } else {
        setSlidesList(slides);
      }
    };
    syncSlides();
    window.addEventListener("dw:demo-updated", syncSlides);
    return () => window.removeEventListener("dw:demo-updated", syncSlides);
  }, [slides]);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slidesList.length);
  }, [slidesList.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slidesList.length) % slidesList.length);
  }, [slidesList.length]);

  // Auto-advance every 3 seconds
  useEffect(() => {
    if (isPaused || slidesList.length <= 1) return;
    const timer = setInterval(nextSlide, 3000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, slidesList.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const current = slidesList[activeIndex] ?? slidesList[0];
  if (!current) return null;

  const heightClasses =
    variant === "home"
      ? "h-[85svh] min-h-[560px] lg:h-[92svh] lg:max-h-[880px]"
      : "h-[58vh] min-h-[430px] max-h-[620px]";

  return (
    <section
      className="relative w-full"
      aria-roledescription="carousel"
      aria-label="Pilgrimage highlights slideshow"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={`relative w-full overflow-hidden bg-[#1E1B18] ${heightClasses}`}>
        {/* Crossfade Slides + Ken Burns Zoom */}
        {slidesList.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
            >
              <div
                key={isActive ? `kb-active-${slide.id}-${activeIndex}` : slide.id}
                className={`relative h-full w-full ${isActive ? "animate-ken-burns" : ""}`}
              >
                <Image
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
              {/* Editorial dark gradient scrim for crisp WCAG contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/25" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
            </div>
          );
        })}

        {/* Bottom-Left Glass Card Content */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1280px] flex-col justify-end px-4 pb-14 sm:px-6 md:px-16 sm:pb-16 lg:pb-24">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="rounded-2xl border border-white/25 bg-white/10 p-5 text-white shadow-2xl backdrop-blur-md sm:p-8"
              >
                <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E4CB89]">
                  <span>ॐ</span>
                  <span>Darshan Wala · Pune</span>
                </p>

                <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                  {renderHeadlineWithAccent(current.headline, current.accentWord)}
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                  {current.subline}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={current.ctaHref || "/yatras"}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#E8731A] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#CF5F0C]"
                  >
                    {current.ctaLabel || "Explore Yatras"}
                  </Link>
                  <Link
                    href={current.secondaryCtaHref || "/build-my-yatra"}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/75 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#6E1423]"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{current.secondaryCtaLabel || "Build My Yatra"}</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 3-Second Progress Bar Indicators */}
            {slidesList.length > 1 && (
              <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Slide controls">
                {slidesList.map((s, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to slide ${idx + 1}: ${s.headline}`}
                      onClick={() => setActiveIndex(idx)}
                      className="group relative h-2 flex-1 max-w-[68px] overflow-hidden rounded-full bg-white/30 py-2 bg-clip-content"
                    >
                      <span className="absolute inset-0 block h-1.5 rounded-full bg-white/30" />
                      {isActive && (
                        <motion.span
                          key={`bar-${activeIndex}-${isPaused}`}
                          initial={{ width: "0%" }}
                          animate={{ width: isPaused ? "35%" : "100%" }}
                          transition={{ duration: isPaused ? 0.2 : 3, ease: "linear" }}
                          className="absolute left-0 top-0 block h-1.5 rounded-full bg-[#E4CB89]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Prev / Next Arrows */}
        {slidesList.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-3 top-[38%] z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-md transition hover:bg-[#6E1423] md:flex lg:top-1/2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-3 top-[38%] z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-md transition hover:bg-[#6E1423] md:flex lg:top-1/2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Kesari-Style Overlapping Hero Search Bar (Home Page) */}
      {showSearchBar && <HeroSearchBar />}
    </section>
  );
}

function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState("");
  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");
  const [city, setCity] = useState("Pune");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (month) params.set("month", month);
    if (duration) params.set("duration", duration);
    if (budget) params.set("budget", budget);
    if (city) params.set("city", city);
    router.push(`/yatras${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="relative z-30 mx-auto -mt-8 max-w-[1220px] px-4 sm:px-6 lg:-mt-10">
      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-2xl border border-[#EDE6DB] bg-white p-4 shadow-[0_18px_50px_rgba(30,27,24,0.12)] sm:grid-cols-2 lg:grid-cols-6 lg:items-end lg:gap-4 lg:p-5"
      >
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B645C]">
            Temple / Circuit
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kedarnath, Kashi, Tirupati..."
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm text-[#1E1B18] outline-none focus:border-[#C9A24B] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B645C]">
            Month
          </label>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm text-[#1E1B18] outline-none focus:border-[#C9A24B]"
          >
            <option value="">Any Month</option>
            <option value="Jan">January</option>
            <option value="Feb">February</option>
            <option value="Mar">March</option>
            <option value="May">May (Char Dham)</option>
            <option value="Aug">Shravan (Aug)</option>
            <option value="Oct">Oct – Dec</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B645C]">
            Duration
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm text-[#1E1B18] outline-none focus:border-[#C9A24B]"
          >
            <option value="">Any Duration</option>
            <option value="1-3">1 – 3 Days (Short)</option>
            <option value="4-7">4 – 7 Days</option>
            <option value="8+">8+ Days (Grand)</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B645C]">
            Budget
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm text-[#1E1B18] outline-none focus:border-[#C9A24B]"
          >
            <option value="">Any Budget</option>
            <option value="10000">Under ₹10,000</option>
            <option value="25000">Up to ₹25,000</option>
            <option value="50000">Up to ₹50,000</option>
            <option value="250000">Premium / Helicopter</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#6B645C]">
            Departure City
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm text-[#1E1B18] outline-none focus:border-[#C9A24B]"
          >
            <option value="Pune">Pune</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Nashik">Nashik</option>
            <option value="Nagpur">Nagpur</option>
            <option value="Any">Any City</option>
          </select>
        </div>

        <button
          type="submit"
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#CF5F0C]"
        >
          <Search className="h-4 w-4" />
          <span>Search Yatras</span>
        </button>
      </form>
    </div>
  );
}
