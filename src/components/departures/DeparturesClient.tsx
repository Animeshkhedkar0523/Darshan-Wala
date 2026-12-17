"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, Users, Bell, Sparkles } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { useEnquiry } from "@/components/layout/EnquiryModal";
import { isDemoMode } from "@/lib/demo/config";
import { readDemoState } from "@/lib/demo/store";
import type { DepartureData } from "@/types/yatra";

export function DeparturesClient({ departures: initialDepartures }: { departures: DepartureData[] }) {
  const { openEnquiry } = useEnquiry();
  const [selectedMonth, setSelectedMonth] = useState("ALL");
  const [selectedCity, setSelectedCity] = useState("ALL");
  const [seatDeltas, setSeatDeltas] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!isDemoMode()) return;
    const sync = () => setSeatDeltas(readDemoState().departureSeatDeltas || {});
    sync();
    window.addEventListener("dw:demo-updated", sync);
    return () => window.removeEventListener("dw:demo-updated", sync);
  }, []);

  const departures = useMemo(
    () =>
      initialDepartures.map((d) => {
        const extra = seatDeltas[d.id] || 0;
        const booked = Math.min(d.totalSeats, d.bookedSeats + extra);
        const status: DepartureData["status"] =
          booked >= d.totalSeats ? "FULL" : booked >= d.totalSeats - 6 ? "FILLING_FAST" : "OPEN";
        return { ...d, bookedSeats: booked, status };
      }),
    [initialDepartures, seatDeltas]
  );

  const months = useMemo(() => {
    const set = new Set<string>();
    departures.forEach((d) => {
      const m = new Date(d.departureDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
      set.add(m);
    });
    return ["ALL", ...Array.from(set)];
  }, [departures]);

  const cities = useMemo(() => {
    return ["ALL", ...Array.from(new Set(departures.map((d) => d.departureCity)))];
  }, [departures]);

  const filtered = useMemo(() => {
    return departures.filter((d) => {
      const m = new Date(d.departureDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
      if (selectedMonth !== "ALL" && m !== selectedMonth) return false;
      if (selectedCity !== "ALL" && d.departureCity !== selectedCity) return false;
      return true;
    });
  }, [departures, selectedMonth, selectedCity]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Month Tabs + City Filter */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {months.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setSelectedMonth(m)}
              className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition ${
                selectedMonth === m
                  ? "bg-[#6E1423] text-white"
                  : "border border-[#EDE6DB] bg-white text-[#1E1B18] hover:border-[#C9A24B]"
              }`}
            >
              {m === "ALL" ? "All Upcoming Months" : m}
            </button>
          ))}
        </div>

        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          aria-label="Filter by departure city"
          className="min-h-[42px] rounded-full border border-[#EDE6DB] bg-white px-4 text-xs font-semibold text-[#1E1B18]"
        >
          {cities.map((c) => (
            <option key={c} value={c}>
              {c === "ALL" ? "All Departure Cities" : `Ex-${c}`}
            </option>
          ))}
        </select>
      </div>

      {/* Cards / Table Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((d) => {
          const seatsLeft = Math.max(d.totalSeats - d.bookedSeats, 0);
          const pct = Math.min(100, Math.round((d.bookedSeats / d.totalSeats) * 100));
          const statusStyle =
            d.status === "FULL"
              ? "bg-neutral-200 text-neutral-700"
              : d.status === "FILLING_FAST"
                ? "bg-[#E8731A]/15 text-[#E8731A]"
                : "bg-emerald-50 text-emerald-700";

          return (
            <article key={d.id} className="card-sacred flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#C9A24B]">
                    {d.packageCode} · {d.durationLabel}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${statusStyle}`}>
                    {d.status === "FILLING_FAST"
                      ? "Filling Fast"
                      : d.status === "FULL"
                        ? "Batch Full"
                        : "Seats Open"}
                  </span>
                </div>

                <Link href={`/yatras/${d.packageSlug}`}>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#6E1423] hover:underline">
                    {d.packageTitle}
                  </h3>
                </Link>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#6B645C]">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#C9A24B]" />
                    {new Date(d.departureDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    →{" "}
                    {new Date(d.returnDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#C9A24B]" /> Ex-{d.departureCity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#C9A24B]" /> {d.tourManager}
                  </span>
                </div>

                {/* Seats Progress Bar */}
                <div className="mt-4">
                  <div className="mb-1 flex justify-between text-xs font-medium">
                    <span className="text-[#6B645C]">
                      {seatsLeft > 0 ? `${seatsLeft} of ${d.totalSeats} seats left` : "Waitlist open"}
                    </span>
                    <span className="text-[#6E1423]">{pct}% filled</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EDE6DB]">
                    <div
                      className={`h-full rounded-full ${
                        d.status === "FULL"
                          ? "bg-neutral-500"
                          : d.status === "FILLING_FAST"
                            ? "bg-[#E8731A]"
                            : "bg-[#6E1423]"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDE6DB] pt-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#6B645C]">from </span>
                  <span className="font-serif text-2xl font-bold text-[#6E1423]">
                    {formatINR(d.price)}
                  </span>
                </div>

                {d.status === "FULL" ? (
                  <button
                    type="button"
                    onClick={() => openEnquiry(`${d.packageTitle} (${d.departureDate} Waitlist)`)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#6E1423] px-5 text-xs font-semibold text-[#6E1423] hover:bg-[#FBF7F0]"
                  >
                    <Bell className="h-3.5 w-3.5" /> Notify Me
                  </button>
                ) : (
                  <Link
                    href={`/book/${d.packageSlug}?departure=${encodeURIComponent(d.id)}`}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white hover:bg-[#CF5F0C]"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Reserve Seats
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
