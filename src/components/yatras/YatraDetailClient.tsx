"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  MessageCircle,
  Users,
  Check,
  Sparkles,
  FileDown,
} from "lucide-react";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";
import { useEnquiry } from "@/components/layout/EnquiryModal";
import { isDemoMode } from "@/lib/demo/config";
import { readDemoState } from "@/lib/demo/store";
import type { YatraPackage, DepartureData } from "@/types/yatra";

export function YatraBookingSidebar({
  pkg: initialPkg,
  departures: initialDepartures,
}: {
  pkg: YatraPackage;
  departures: DepartureData[];
}) {
  const { openEnquiry } = useEnquiry();
  const [pkg, setPkg] = useState(initialPkg);
  const [seatDeltas, setSeatDeltas] = useState<Record<string, number>>({});
  const [tierIdx, setTierIdx] = useState(0);
  const [sharing, setSharing] = useState<"twin" | "triple" | "quad">("twin");
  const [selectedDepId, setSelectedDepId] = useState(initialDepartures[0]?.id || "custom");
  const [travellers, setTravellers] = useState(2);

  useEffect(() => {
    setPkg(initialPkg);
    if (!isDemoMode()) return;
    const sync = () => {
      const st = readDemoState();
      const ov = st.packageOverrides?.[initialPkg.code];
      setPkg(ov ? { ...initialPkg, ...ov } : initialPkg);
      setSeatDeltas(st.departureSeatDeltas || {});
    };
    sync();
    window.addEventListener("dw:demo-updated", sync);
    return () => window.removeEventListener("dw:demo-updated", sync);
  }, [initialPkg]);

  const departures = initialDepartures.map((d) => ({
    ...d,
    bookedSeats: Math.min(d.totalSeats, d.bookedSeats + (seatDeltas[d.id] || 0)),
  }));

  const tier = pkg.tiers[tierIdx] ?? pkg.tiers[0];
  const perPersonPrice =
    sharing === "twin"
      ? tier.twinPrice
      : sharing === "triple"
        ? tier.triplePrice
        : tier.quadPrice;

  const totalEstimate = perPersonPrice * travellers;
  const totalAdvance = pkg.advanceAmount * travellers;

  const waUrl = buildWhatsAppUrl(
    `Namaste Pravinji, I would like to book "${pkg.title}" (${pkg.code}).\nTier: ${tier.name} (${sharing})\nTravellers: ${travellers}\nEstimated Total: ${formatINR(totalEstimate)}`
  );

  const bookHref = `/book/${pkg.slug}?tier=${encodeURIComponent(tier.name)}&sharing=${sharing}&travellers=${travellers}&departure=${encodeURIComponent(selectedDepId)}`;

  return (
    <div className="card-sacred sticky top-24 p-6">
      <div className="border-b border-[#EDE6DB] pb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A24B]">
          {pkg.code} · {pkg.durationLabel}
        </span>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-serif text-3xl font-bold text-[#6E1423]">
            {formatINR(perPersonPrice)}
          </span>
          <span className="text-xs text-[#6B645C]">/ person ({sharing} sharing)</span>
        </div>
        <p className="mt-1 text-xs text-[#6B645C]">
          Confirm today with {formatINR(pkg.advanceAmount)} / person advance
        </p>
      </div>

      {/* Tier Selection */}
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Comfort Tier
        </label>
        <div className="grid grid-cols-3 gap-2">
          {pkg.tiers.map((t, idx) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setTierIdx(idx)}
              className={`min-h-[40px] rounded-xl border px-2 text-xs font-semibold transition ${
                tierIdx === idx
                  ? "border-[#6E1423] bg-[#6E1423] text-white"
                  : "border-[#EDE6DB] bg-[#FBF7F0]/60 text-[#1E1B18]"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-[#6B645C]">{tier.hotelClass}</p>
      </div>

      {/* Sharing */}
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Room Sharing
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(["twin", "triple", "quad"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSharing(s)}
              className={`min-h-[38px] rounded-xl border text-xs font-semibold capitalize transition ${
                sharing === s
                  ? "border-[#C9A24B] bg-[#FBF7F0] text-[#6E1423]"
                  : "border-[#EDE6DB] bg-white text-[#6B645C]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Departure Date Selector */}
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Departure Batch
        </label>
        <select
          value={selectedDepId}
          onChange={(e) => setSelectedDepId(e.target.value)}
          className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 text-sm"
        >
          {departures.map((d) => {
            const left = Math.max(d.totalSeats - d.bookedSeats, 0);
            return (
              <option key={d.id} value={d.id} disabled={left === 0}>
                {d.departureDate} ex-{d.departureCity} ({left > 0 ? `${left} seats left` : "Full"})
              </option>
            );
          })}
          <option value="custom">Custom Private Family Date</option>
        </select>
      </div>

      {/* Travellers Count */}
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
          Number of Travellers
        </label>
        <div className="flex items-center justify-between rounded-xl border border-[#EDE6DB] bg-[#FBF7F0]/60 px-3 py-1.5">
          <button
            type="button"
            onClick={() => setTravellers((n) => Math.max(1, n - 1))}
            aria-label="Decrease travellers"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white font-bold text-[#6E1423] shadow-2xs"
          >
            -
          </button>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
            <Users className="h-4 w-4 text-[#C9A24B]" /> {travellers} Pilgrims
          </span>
          <button
            type="button"
            onClick={() => setTravellers((n) => Math.min(30, n + 1))}
            aria-label="Increase travellers"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white font-bold text-[#6E1423] shadow-2xs"
          >
            +
          </button>
        </div>
      </div>

      {/* Totals */}
      <div className="mt-5 space-y-1.5 rounded-xl bg-[#FBF7F0] p-3.5 text-xs">
        <div className="flex justify-between text-[#6B645C]">
          <span>Estimated Total ({travellers} × {formatINR(perPersonPrice)})</span>
          <span className="font-semibold text-[#1E1B18]">{formatINR(totalEstimate)}</span>
        </div>
        <div className="flex justify-between font-semibold text-[#6E1423]">
          <span>Advance Payable Today</span>
          <span>{formatINR(totalAdvance)}</span>
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        <Link
          href={bookHref}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#CF5F0C]"
        >
          <Sparkles className="h-4 w-4" />
          <span>Book Now – Pay Advance</span>
        </Link>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => openEnquiry(pkg.title)}
            className="flex min-h-[44px] items-center justify-center rounded-full border border-[#6E1423] text-xs font-semibold text-[#6E1423] transition hover:bg-[#FBF7F0]"
          >
            Enquire
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#1E6B43] text-xs font-semibold text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        <a
          href={`/api/itinerary-pdf/${pkg.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-[#EDE6DB] text-xs font-semibold text-[#6B645C] transition hover:border-[#C9A24B] hover:text-[#1E1B18]"
        >
          <FileDown className="h-4 w-4 text-[#C9A24B]" />
          <span>Download Itinerary PDF</span>
        </a>
      </div>
    </div>
  );
}

export function ItineraryAccordion({ pkg }: { pkg: YatraPackage }) {
  const [openDay, setOpenDay] = useState<number | null>(1);

  return (
    <div className="space-y-3">
      {pkg.itinerary.map((day) => {
        const isOpen = openDay === day.dayNumber;
        return (
          <div
            key={day.dayNumber}
            className={`overflow-hidden rounded-2xl border transition ${
              isOpen ? "border-[#C9A24B] bg-white shadow-sm" : "border-[#EDE6DB] bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenDay(isOpen ? null : day.dayNumber)}
              aria-expanded={isOpen}
              className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#6E1423] font-serif text-sm font-bold text-[#E4CB89]">
                  D{day.dayNumber}
                </span>
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#1E1B18] sm:text-xl">
                    Day {day.dayNumber}: {day.title}
                  </h4>
                  <p className="text-xs text-[#6B645C]">{day.meals}</p>
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#6E1423] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="grid gap-5 border-t border-[#EDE6DB] bg-[#FBF7F0]/45 p-5 sm:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:col-span-4">
                  <Image
                    src={day.image}
                    alt={`Day ${day.dayNumber}: ${day.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 250px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between sm:col-span-8">
                  <p className="text-sm leading-relaxed text-[#1E1B18]">{day.description}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#6B645C]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 border border-[#EDE6DB]">
                      <Check className="h-3.5 w-3.5 text-[#E8731A]" /> {day.meals}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 border border-[#EDE6DB]">
                      <CalendarDays className="h-3.5 w-3.5 text-[#C9A24B]" /> {day.stay}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
