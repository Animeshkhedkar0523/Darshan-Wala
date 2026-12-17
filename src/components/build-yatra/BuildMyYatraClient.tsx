"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MessageCircle,
  UserPlus,
  Search,
  CheckCircle2,
} from "lucide-react";
import { submitCustomYatraRequest } from "@/app/actions/custom-yatra";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";
import { isDemoMode } from "@/lib/demo/config";
import { writeDemoState } from "@/lib/demo/store";
import type { CircuitData } from "@/types/yatra";

const STORAGE_KEY = "darshan_wala_build_yatra_v1";

const STEP_TITLES = [
  "Temples & Circuits",
  "Days & Budget",
  "Group & Travel",
  "Preferred Dates",
  "Stay & Satvik Food",
  "Senior & Puja Care",
  "Review & Submit",
];

const CITIES = ["Pune", "Mumbai", "Nashik", "Nagpur", "Chh. Sambhajinagar", "Kolhapur", "Solapur", "Other"];
const MODES = ["Train + AC Tempo Traveller", "Flight + Private AC Cab", "AC Luxury Bus (Ex-Pune)", "Private Innova / Crysta", "Pure Train Yatra"];
const STAY_TIERS = [
  { name: "Dharamshala / Ashram", multiplier: 0.75, desc: "Clean, peaceful temple guest stays" },
  { name: "3 Star Comfort", multiplier: 1.0, desc: "Elevator-equipped verified hotels" },
  { name: "4 Star Deluxe", multiplier: 1.38, desc: "Spacious rooms & concierge care" },
  { name: "Premium Heritage", multiplier: 1.85, desc: "Taj / Aman-level serene hospitality" },
];
const CARE_OPTIONS = [
  "Wheelchair Assistance",
  "Doli / Palki Arrangement",
  "Pony / Mule Support",
  "Medical Oxygen / Nurse Check",
  "VIP / Sugam Darshan Pass",
  "Special Rudrabhishek / Sankalp Puja",
];

export function BuildMyYatraClient({ circuits }: { circuits: CircuitData[] }) {
  const searchParams = useSearchParams();
  const prefillCircuit = searchParams.get("circuit");

  const [step, setStep] = useState(1);
  const [selectedCircuits, setSelectedCircuits] = useState<string[]>(
    prefillCircuit ? [prefillCircuit] : []
  );
  const [selectedTemples, setSelectedTemples] = useState<string[]>([]);
  const [templeSearch, setTempleSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("ALL");

  const [durationDays, setDurationDays] = useState(5);
  const [budgetPerPerson, setBudgetPerPerson] = useState(18000);
  const [budgetFlexible, setBudgetFlexible] = useState(true);

  const [adultsCount, setAdultsCount] = useState(2);
  const [seniorsCount, setSeniorsCount] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [departureCity, setDepartureCity] = useState("Pune");
  const [travelMode, setTravelMode] = useState("Train + AC Tempo Traveller");

  const [startDate, setStartDate] = useState("");
  const [dateFlexible, setDateFlexible] = useState(true);

  const [stayTier, setStayTier] = useState("3 Star Comfort");
  const [mealPreference, setMealPreference] = useState("Pure Veg + Maharashtrian Meals");
  const [mealPlan, setMealPlan] = useState("Full Board (All Meals)");

  const [specialCare, setSpecialCare] = useState<string[]>(["VIP / Sugam Darshan Pass"]);
  const [notes, setNotes] = useState("");

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);

  // Restore draft from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!prefillCircuit && Array.isArray(saved.selectedCircuits)) {
        setSelectedCircuits(saved.selectedCircuits);
      }
      if (Array.isArray(saved.selectedTemples)) setSelectedTemples(saved.selectedTemples);
      if (typeof saved.durationDays === "number") setDurationDays(saved.durationDays);
      if (typeof saved.budgetPerPerson === "number") setBudgetPerPerson(saved.budgetPerPerson);
      if (typeof saved.adultsCount === "number") setAdultsCount(saved.adultsCount);
      if (typeof saved.seniorsCount === "number") setSeniorsCount(saved.seniorsCount);
      if (typeof saved.childrenCount === "number") setChildrenCount(saved.childrenCount);
      if (saved.departureCity) setDepartureCity(saved.departureCity);
      if (saved.travelMode) setTravelMode(saved.travelMode);
      if (saved.stayTier) setStayTier(saved.stayTier);
      if (saved.mealPreference) setMealPreference(saved.mealPreference);
      if (saved.mealPlan) setMealPlan(saved.mealPlan);
    } catch {
      // Ignore invalid localStorage
    }
  }, [prefillCircuit]);

  // Autosave to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          selectedCircuits,
          selectedTemples,
          durationDays,
          budgetPerPerson,
          adultsCount,
          seniorsCount,
          childrenCount,
          departureCity,
          travelMode,
          stayTier,
          mealPreference,
          mealPlan,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [
    selectedCircuits,
    selectedTemples,
    durationDays,
    budgetPerPerson,
    adultsCount,
    seniorsCount,
    childrenCount,
    departureCity,
    travelMode,
    stayTier,
    mealPreference,
    mealPlan,
  ]);

  const allTemples = useMemo(() => {
    const map = new Map<string, { name: string; state: string; city: string }>();
    circuits.forEach((c) => {
      c.temples.forEach((t) => {
        if (!map.has(t.name)) {
          map.set(t.name, { name: t.name, state: t.state, city: t.city });
        }
      });
    });
    return Array.from(map.values());
  }, [circuits]);

  const states = useMemo(
    () => ["ALL", ...Array.from(new Set(allTemples.map((t) => t.state)))],
    [allTemples]
  );

  const filteredTemples = useMemo(() => {
    const q = templeSearch.trim().toLowerCase();
    return allTemples.filter((t) => {
      if (stateFilter !== "ALL" && t.state !== stateFilter) return false;
      if (q && !`${t.name} ${t.city} ${t.state}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allTemples, stateFilter, templeSearch]);

  // Live Estimate Calculation (mirrors admin pricing_rules formula)
  const estimate = useMemo(() => {
    const tierObj = STAY_TIERS.find((t) => t.name === stayTier) ?? STAY_TIERS[1];
    const modeFactor = travelMode.includes("Flight") ? 1.45 : travelMode.includes("Innova") ? 1.2 : 1.0;
    const mealFactor = mealPlan.includes("Full") ? 1.0 : mealPlan.includes("Half") ? 0.9 : 0.82;
    const careAddon = specialCare.length * 650;
    const basePerDay = 2650 * tierObj.multiplier * modeFactor * mealFactor;
    const totalTravellers = Math.max(1, adultsCount + seniorsCount + childrenCount);
    const groupDiscount = totalTravellers >= 6 ? 0.92 : 1.0;

    const minPerPerson = Math.round(((durationDays * basePerDay + careAddon) * groupDiscount) / 100) * 100;
    const maxPerPerson = Math.round((minPerPerson * 1.18) / 100) * 100;

    return { minPerPerson, maxPerPerson, totalTravellers };
  }, [stayTier, travelMode, mealPlan, specialCare.length, adultsCount, seniorsCount, childrenCount, durationDays]);

  const toggleItem = (list: string[], setList: (v: string[]) => void, val: string) => {
    setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = await submitCustomYatraRequest({
      contactName,
      contactPhone,
      contactEmail,
      selectedCircuits,
      selectedTemples,
      durationDays,
      budgetPerPerson,
      budgetFlexible,
      adultsCount,
      seniorsCount,
      childrenCount,
      departureCity,
      travelMode,
      startDate,
      dateFlexible,
      stayTier,
      mealPreference,
      mealPlan,
      specialCare,
      notes,
      estimatedMin: estimate.minPerPerson,
      estimatedMax: estimate.maxPerPerson,
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }
    if (isDemoMode()) {
      const templesLabel =
        [...selectedCircuits, ...selectedTemples].join(", ") || "Custom Pilgrimage";
      writeDemoState(
        (prev) => ({
          ...prev,
          customRequests: [
            {
              id: `cr-${Date.now()}`,
              ref: res.referenceNumber,
              customer: contactName,
              phone: contactPhone,
              temples: templesLabel,
              days: durationDays,
              travellers: `${adultsCount} Adults, ${seniorsCount} Seniors, ${childrenCount} Kids`,
              stay: stayTier,
              meals: mealPreference,
              care: specialCare.join(", ") || "Standard Care",
              estimate: `${formatINR(estimate.minPerPerson)} – ${formatINR(estimate.maxPerPerson)} / person`,
              status: "submitted",
            },
            ...prev.customRequests,
          ],
          leads: [
            {
              id: `l-${Date.now()}`,
              name: contactName,
              phone: contactPhone,
              email: contactEmail || undefined,
              city: departureCity,
              yatra: `Custom (${durationDays}D): ${templesLabel}`,
              travellers: estimate.totalTravellers,
              source: "build_my_yatra",
              status: "new",
              staff: "Pravin",
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...prev.leads,
          ],
        }),
        "New Custom Yatra Request",
        `${contactName} submitted ${res.referenceNumber}`
      );
    }
    localStorage.removeItem(STORAGE_KEY);
    setReferenceNumber(res.referenceNumber);
  };

  if (referenceNumber) {
    const waText = `Namaste Pravinji, I submitted a Build My Yatra request.\nReference: ${referenceNumber}\nName: ${contactName}\nMobile: ${contactPhone}\nDuration: ${durationDays} Days · Travellers: ${estimate.totalTravellers}\nEstimate: ${formatINR(estimate.minPerPerson)} - ${formatINR(estimate.maxPerPerson)} / person`;
    return (
      <div className="mx-auto max-w-[780px] px-4 py-16 sm:px-6">
        <div className="card-sacred p-8 text-center sm:p-12">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#E8731A]" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
            Reference Number · {referenceNumber}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423] sm:text-5xl">
            Your Sacred Yatra Plan Is Ready for Pravin&apos;s Review
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B645C] sm:text-base">
            Our Pune desk has received your preferences and will prepare a transparent day-by-day
            quotation for you within a few hours.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1E6B43] px-7 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Discuss on WhatsApp Now</span>
            </a>

            <Link
              href="/register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#6E1423] px-7 text-sm font-semibold text-[#6E1423] hover:bg-[#FBF7F0]"
            >
              <UserPlus className="h-4 w-4" />
              <span>Create Account to Track Quotation</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Progress Bar */}
      <div className="mb-8 rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-4 sm:p-6">
        <div className="flex items-center justify-between text-xs font-semibold text-[#6E1423]">
          <span>
            Step {step} of 7: {STEP_TITLES[step - 1]}
          </span>
          <span>{Math.round((step / 7) * 100)}% Complete</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-[#E8731A] transition-all duration-300"
            style={{ width: `${(step / 7) * 100}%` }}
          />
        </div>
        <div className="mt-3 hidden grid-cols-7 gap-2 lg:grid">
          {STEP_TITLES.map((t, idx) => (
            <button
              key={t}
              type="button"
              onClick={() => setStep(idx + 1)}
              className={`rounded-lg px-2 py-1 text-left text-[11px] font-semibold transition ${
                step === idx + 1
                  ? "bg-[#6E1423] text-white"
                  : step > idx + 1
                    ? "text-[#1E6B43]"
                    : "text-[#6B645C]"
              }`}
            >
              {idx + 1}. {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Wizard Card */}
        <div className="card-sacred p-6 sm:p-8 lg:col-span-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
                  Select Circuits or Individual Temples
                </h2>
                <p className="mt-1 text-sm text-[#6B645C]">
                  Choose one or more circuits below, or search individual temples across states.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {circuits.slice(0, 6).map((c) => {
                  const selected = selectedCircuits.includes(c.slug);
                  return (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => toggleItem(selectedCircuits, setSelectedCircuits, c.slug)}
                      className={`group relative h-32 overflow-hidden rounded-xl border-2 text-left transition ${
                        selected ? "border-[#E8731A]" : "border-[#EDE6DB]"
                      }`}
                    >
                      <Image
                        src={c.coverImage}
                        alt={c.name}
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/55" />
                      <div className="relative z-10 flex h-full flex-col justify-between p-3 text-white">
                        <span className="self-end">
                          {selected && (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8731A]">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </span>
                        <div>
                          <p className="font-serif text-lg font-semibold leading-tight">{c.name}</p>
                          <p className="text-[10px] text-[#E4CB89]">{c.templeCountLabel}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#EDE6DB] pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  Or Pick Specific Temples ({selectedTemples.length} selected)
                </p>
                <div className="mb-3 flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645C]" />
                    <input
                      value={templeSearch}
                      onChange={(e) => setTempleSearch(e.target.value)}
                      placeholder="Search Kedarnath, Tirupati, Somnath, Pandharpur..."
                      className="min-h-[42px] w-full rounded-xl border border-[#EDE6DB] pl-9 pr-3 text-sm"
                    />
                  </div>
                  <select
                    value={stateFilter}
                    onChange={(e) => setStateFilter(e.target.value)}
                    className="min-h-[42px] rounded-xl border border-[#EDE6DB] px-3 text-sm"
                  >
                    {states.map((st) => (
                      <option key={st} value={st}>
                        {st === "ALL" ? "All States" : st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto rounded-xl bg-[#FBF7F0] p-3">
                  {filteredTemples.map((t) => {
                    const active = selectedTemples.includes(t.name);
                    return (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => toggleItem(selectedTemples, setSelectedTemples, t.name)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "bg-[#6E1423] text-white"
                            : "border border-[#EDE6DB] bg-white text-[#1E1B18] hover:border-[#C9A24B]"
                        }`}
                      >
                        {t.name} ({t.state})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
                Trip Length &amp; Comfortable Budget
              </h2>
              <div>
                <div className="mb-2 flex justify-between text-sm font-semibold">
                  <span>Preferred Duration</span>
                  <span className="text-[#6E1423]">{durationDays} Days</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full accent-[#E8731A]"
                />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm font-semibold">
                  <span>Target Budget Per Person</span>
                  <span className="text-[#6E1423]">{formatINR(budgetPerPerson)}</span>
                </div>
                <input
                  type="range"
                  min={3000}
                  max={250000}
                  step={1000}
                  value={budgetPerPerson}
                  onChange={(e) => setBudgetPerPerson(Number(e.target.value))}
                  className="w-full accent-[#E8731A]"
                />
              </div>

              <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={budgetFlexible}
                  onChange={(e) => setBudgetFlexible(e.target.checked)}
                  className="h-4 w-4 accent-[#E8731A]"
                />
                <span>I am flexible if a better hotel or helicopter/flight option improves elder comfort</span>
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
                Group Size, Departure City &amp; Travel Mode
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Adults (13–59)", val: adultsCount, set: setAdultsCount, min: 1 },
                  { label: "Senior Citizens (60+)", val: seniorsCount, set: setSeniorsCount, min: 0 },
                  { label: "Children (Under 12)", val: childrenCount, set: setChildrenCount, min: 0 },
                ].map((grp) => (
                  <div key={grp.label} className="rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] p-4">
                    <p className="text-xs font-semibold text-[#6B645C]">{grp.label}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => grp.set(Math.max(grp.min, grp.val - 1))}
                        className="h-9 w-9 rounded-lg bg-white font-bold text-[#6E1423]"
                      >
                        -
                      </button>
                      <span className="font-serif text-2xl font-bold">{grp.val}</span>
                      <button
                        type="button"
                        onClick={() => grp.set(grp.val + 1)}
                        className="h-9 w-9 rounded-lg bg-white font-bold text-[#6E1423]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Departure City
                  </label>
                  <select
                    value={departureCity}
                    onChange={(e) => setDepartureCity(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Preferred Travel Mode
                  </label>
                  <select
                    value={travelMode}
                    onChange={(e) => setTravelMode(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                  >
                    {MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
                Preferred Travel Dates
              </h2>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  Tentative Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="min-h-[44px] w-full max-w-xs rounded-xl border border-[#EDE6DB] px-3.5 text-sm"
                />
              </div>
              <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={dateFlexible}
                  onChange={(e) => setDateFlexible(e.target.checked)}
                  className="h-4 w-4 accent-[#E8731A]"
                />
                <span>My dates are flexible by ±3 days for auspicious muhurat / better train or flight fares</span>
              </label>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
                Accommodation &amp; Satvik Food Preferences
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {STAY_TIERS.map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setStayTier(t.name)}
                    className={`rounded-xl border p-4 text-left transition ${
                      stayTier === t.name
                        ? "border-[#E8731A] bg-[#FBF7F0]"
                        : "border-[#EDE6DB] bg-white"
                    }`}
                  >
                    <p className="font-serif text-xl font-semibold text-[#6E1423]">{t.name}</p>
                    <p className="mt-1 text-xs text-[#6B645C]">{t.desc}</p>
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Dietary Style
                  </label>
                  <select
                    value={mealPreference}
                    onChange={(e) => setMealPreference(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                  >
                    <option value="Pure Veg + Maharashtrian Meals">Pure Veg + Maharashtrian Meals</option>
                    <option value="Pure Jain (No Onion / Garlic / Root Veg)">Pure Jain (No Onion / Garlic / Root Veg)</option>
                    <option value="Satvik Light Senior Diet">Satvik Light Senior Diet</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Meal Plan
                  </label>
                  <select
                    value={mealPlan}
                    onChange={(e) => setMealPlan(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3 text-sm"
                  >
                    <option value="Full Board (All Meals)">Full Board (Breakfast + Lunch + Dinner)</option>
                    <option value="Half Board (Breakfast + Dinner)">Half Board (Breakfast + Dinner)</option>
                    <option value="Breakfast Only">Breakfast Only</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
                Special Elder Care &amp; Puja Support
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {CARE_OPTIONS.map((opt) => {
                  const active = specialCare.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleItem(specialCare, setSpecialCare, opt)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 text-left text-sm font-medium transition ${
                        active
                          ? "border-[#6E1423] bg-[#FBF7F0] text-[#6E1423]"
                          : "border-[#EDE6DB] bg-white text-[#1E1B18]"
                      }`}
                    >
                      <span>{opt}</span>
                      {active && <Check className="h-4 w-4 text-[#E8731A]" />}
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  Additional Medical or Puja Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Share any knee/mobility notes, specific gotra puja wishes, or hotel preferences..."
                  className="w-full rounded-xl border border-[#EDE6DB] p-3.5 text-sm"
                />
              </div>
            </div>
          )}

          {step === 7 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-3xl font-semibold text-[#6E1423]">
                Review &amp; Receive Your Custom Quotation
              </h2>

              <div className="rounded-xl bg-[#FBF7F0] p-4 text-xs leading-relaxed text-[#1E1B18]">
                <p>
                  <strong>Circuits / Temples:</strong>{" "}
                  {[...selectedCircuits, ...selectedTemples].join(", ") || "Open to recommendation"}
                </p>
                <p className="mt-1">
                  <strong>Duration &amp; Departure:</strong> {durationDays} Days · Ex-{departureCity} ({travelMode})
                </p>
                <p className="mt-1">
                  <strong>Group:</strong> {adultsCount} Adults, {seniorsCount} Seniors 60+, {childrenCount} Children
                </p>
                <p className="mt-1">
                  <strong>Stay &amp; Food:</strong> {stayTier} · {mealPreference} ({mealPlan})
                </p>
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Your Name *
                  </label>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Kulkarni Family"
                    className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 98906 71071"
                    className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#6B645C]">
                  Email (For PDF Quotation)
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-h-[44px] w-full rounded-xl border border-[#EDE6DB] px-3.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white transition hover:bg-[#CF5F0C]"
              >
                <Sparkles className="h-4 w-4" />
                <span>{submitting ? "Generating Reference..." : "Submit Custom Yatra Request"}</span>
              </button>
            </form>
          )}

          {/* Step Navigation Footer */}
          {step < 7 && (
            <div className="mt-8 flex items-center justify-between border-t border-[#EDE6DB] pt-5">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#EDE6DB] px-5 text-xs font-semibold text-[#1E1B18] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(7, s + 1))}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#6E1423] px-6 text-xs font-semibold text-white"
              >
                Next Step <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right Live Estimated Budget Panel */}
        <aside className="lg:col-span-4">
          <div className="card-sacred sticky top-24 overflow-hidden">
            <div className="relative h-40 w-full">
              <Image
                src="/images/yatras/senior-couple.webp"
                alt="Custom pilgrimage planning preview"
                fill
                sizes="380px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute bottom-3 left-4 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E4CB89]">
                  Live Budget Estimate
                </p>
                <p className="font-serif text-xl font-semibold">Custom Yatra Summary</p>
              </div>
            </div>

            <div className="space-y-4 p-6">
              <div className="rounded-xl bg-[#FBF7F0] p-4">
                <p className="text-xs font-semibold text-[#6B645C]">Estimated Range / Person</p>
                <p className="mt-1 font-serif text-2xl font-bold text-[#6E1423]">
                  {formatINR(estimate.minPerPerson)} – {formatINR(estimate.maxPerPerson)}
                </p>
                <p className="mt-1 text-[11px] text-[#6B645C]">
                  Total group ({estimate.totalTravellers} pilgrims):{" "}
                  {formatINR(estimate.minPerPerson * estimate.totalTravellers)} –{" "}
                  {formatINR(estimate.maxPerPerson * estimate.totalTravellers)}
                </p>
              </div>

              <div className="space-y-2 text-xs text-[#6B645C]">
                <div className="flex justify-between">
                  <span>Duration</span>
                  <strong className="text-[#1E1B18]">{durationDays} Days</strong>
                </div>
                <div className="flex justify-between">
                  <span>Departure City</span>
                  <strong className="text-[#1E1B18]">{departureCity}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Stay Comfort</span>
                  <strong className="text-[#1E1B18]">{stayTier}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Meals</span>
                  <strong className="text-[#1E1B18]">{mealPreference.split("+")[0]}</strong>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-[#6B645C]">
                Autosaved in your browser. Final quotation includes transparent hotel names, train/flight
                options, and senior-care arrangements.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
