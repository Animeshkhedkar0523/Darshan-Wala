import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";
import { SITE_INFO } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy | Darshan Wala",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[860px] rounded-2xl border border-[#EDE6DB] bg-white p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
            Darshan Wala · Pune
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#6E1423]">Privacy Policy</h1>
          <SacredDivider variant="lotus" className="my-5 justify-start" />
          <div className="space-y-4 text-sm leading-relaxed text-[#6B645C]">
            <p>
              Darshan Wala respects the privacy and dignity of every pilgrim family. Information
              collected during enquiries, bookings, or Build My Yatra submissions is used strictly
              to coordinate hotel check-ins, Shrine Board passes, helicopter/rail tickets, and
              emergency support during your yatra.
            </p>
            <h2 className="pt-2 font-serif text-2xl font-semibold text-[#1E1B18]">
              1. Protection of Traveller ID &amp; Medical Records
            </h2>
            <p>
              Aadhaar, passport copies, and senior medical notes uploaded in your Customer Portal are
              stored in encrypted private storage accessible only to you and authorised Darshan Wala
              tour managers assigned to your departure.
            </p>
            <h2 className="pt-2 font-serif text-2xl font-semibold text-[#1E1B18]">
              2. Payment Security
            </h2>
            <p>
              Online payments are processed via Razorpay over encrypted TLS connections. Darshan
              Wala never stores card numbers or UPI PINs on our servers.
            </p>
            <p className="pt-4 text-xs">
              Contact our Pune office at {SITE_INFO.email} or {SITE_INFO.phoneDisplay} for data
              updates or deletion requests.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
