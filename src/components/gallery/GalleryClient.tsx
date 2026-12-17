"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, Camera, PlayCircle } from "lucide-react";
import type { GalleryItemData } from "@/types/yatra";

export function GalleryClient({ items }: { items: GalleryItemData[] }) {
  const [yatraFilter, setYatraFilter] = useState("ALL");
  const [yearFilter, setYearFilter] = useState("ALL");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const yatras = useMemo(
    () => ["ALL", ...Array.from(new Set(items.map((i) => i.yatraName)))],
    [items]
  );

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (yatraFilter !== "ALL" && item.yatraName !== yatraFilter) return false;
        if (yearFilter !== "ALL" && String(item.year) !== yearFilter) return false;
        return true;
      }),
    [items, yatraFilter, yearFilter]
  );

  const currentItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Filters & Upload CTA */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-3">
          <select
            value={yatraFilter}
            onChange={(e) => setYatraFilter(e.target.value)}
            aria-label="Filter gallery by yatra"
            className="min-h-[42px] rounded-full border border-[#EDE6DB] bg-white px-4 text-xs font-semibold"
          >
            {yatras.map((y) => (
              <option key={y} value={y}>
                {y === "ALL" ? "All Yatras" : y}
              </option>
            ))}
          </select>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            aria-label="Filter gallery by year"
            className="min-h-[42px] rounded-full border border-[#EDE6DB] bg-white px-4 text-xs font-semibold"
          >
            <option value="ALL">All Years</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
          </select>
        </div>

        <Link
          href="/account"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#6E1423] px-5 text-xs font-semibold text-white"
        >
          <Camera className="h-4 w-4 text-[#E4CB89]" />
          <span>Share Your Yatra Photos</span>
        </Link>
      </div>

      {/* Masonry Photo Grid */}
      <div className="columns-2 gap-4 space-y-4 md:columns-3 lg:columns-4">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="card-sacred group relative block w-full break-inside-avoid overflow-hidden text-left"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#E4CB89]">
                  {item.yatraName} · {item.year}
                </span>
                <span className="mt-0.5 block font-serif text-sm font-semibold sm:text-base">
                  {item.title}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lazy Video Highlights Section */}
      <div className="mt-16">
        <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
          Aarti &amp; Yatra Film Moments
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            { title: "Dashashwamedh Ganga Aarti", yatra: "Kashi–Ayodhya–Prayagraj", img: "/images/yatras/varanasi.webp" },
            { title: "Kedarnath Sunrise Darshan", yatra: "Char Dham Yatra", img: "/images/yatras/kedarnath.webp" },
            { title: "Pandharpur Warkari Bhajan", yatra: "Pandharpur Vitthal–Rukmini", img: "/images/yatras/pandharpur-wari.webp" },
          ].map((vid) => (
            <div key={vid.title} className="card-sacred overflow-hidden">
              <div className="relative aspect-video">
                <Image src={vid.img} alt={vid.title} fill sizes="33vw" className="object-cover" />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white">
                  <PlayCircle className="h-12 w-12 text-[#E4CB89]" />
                  <span className="mt-2 text-xs font-semibold">{vid.yatra}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-xl font-semibold text-[#1E1B18]">{vid.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {currentItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
            }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[82vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={currentItem.imageUrl}
                alt={currentItem.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="bg-[#1E1B18] px-6 py-4 text-white">
              <p className="text-xs font-semibold text-[#E4CB89]">
                {currentItem.yatraName} · {currentItem.year}
              </p>
              <p className="font-serif text-xl">{currentItem.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % filtered.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
