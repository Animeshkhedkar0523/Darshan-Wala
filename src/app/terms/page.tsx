import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";
import { SITE_INFO } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Terms & Conditions | Darshan Wala",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[860px] rounded-2xl border border-[#EDE6DB] bg-white p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
            Darshan Wala · Pune
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#6E1423]">
            Terms &amp; Conditions
          </h1>
          <SacredDivider variant="lotus" className="my-5 justify-start" />
          <div className="space-y-4 text-sm leading-relaxed text-[#6B645C]">
            <p>
              By reserving a pilgrimage package or custom yatra with <strong>Darshan Wala</strong>{" "}
              (Pune, Maharashtra), you agree to the booking, health-disclosure, and temple etiquette
              guidelines outlined below.
            </p>
            <h2 className="pt-2 font-serif text-2xl font-semibold text-[#1E1B18]">
              1. Seat Confirmation &amp; Balance Payment
            </h2>
            <p>
              Seats on group departures are confirmed only upon receipt of the stated advance amount.
              Full balance payment is due 15 days prior to departure (30 days for Char Dham,
              Kailash, Nepal, and Sri Lanka departures).
            </p>
            <h2 className="pt-2 font-serif text-2xl font-semibold text-[#1E1B18]">
              2. Senior Fitness &amp; Temple Guidelines
            </h2>
            <p>
              Devotees above 70 years or travelling to high-altitude dhams (Kedarnath, Yamunotri,
              Adi Kailash, Kailash Mansarovar) must share accurate medical conditions and carry
              prescribed medicines. Darshan queue timings remain subject to Shrine Board and local
              temple administration rules.
            </p>
            <h2 className="pt-2 font-serif text-2xl font-semibold text-[#1E1B18]">
              3. Satvik Conduct on Tour
            </h2>
            <p>
              All Darshan Wala group departures are strictly 100% vegetarian, non-alcoholic, and
              tobacco-free to preserve the sanctity of the yatra for every pilgrim family.
            </p>
            <p className="pt-4 text-xs text-[#6B645C]">
              Questions? Call {SITE_INFO.owner} at {SITE_INFO.phoneDisplay} or email{" "}
              {SITE_INFO.email}.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
