import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { SacredDivider } from "@/components/ornaments/SacredOrnaments";
import { SITE_INFO } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | Darshan Wala",
};

export default function CancellationPolicyPage() {
  return (
    <SiteShell>
      <section className="bg-[#FBF7F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[860px] rounded-2xl border border-[#EDE6DB] bg-white p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A24B]">
            Transparent Pilgrimage Policies
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#6E1423]">
            Cancellation &amp; Refund Policy
          </h1>
          <SacredDivider variant="diya" className="my-5 justify-start" />
          <div className="space-y-4 text-sm leading-relaxed text-[#6B645C]">
            <p>
              We understand that health and family emergencies can arise unexpectedly, especially
              when planning journeys for senior citizens. Our cancellation slabs are structured
              fairly:
            </p>
            <div className="overflow-hidden rounded-xl border border-[#EDE6DB]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FBF7F0] text-[#6E1423]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Notice Before Departure</th>
                    <th className="px-4 py-3 font-semibold">Refund / Credit Policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE6DB]">
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1E1B18]">30+ Days Before</td>
                    <td className="px-4 py-3">100% refund minus actual airline/rail/helicopter fees</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1E1B18]">15 – 29 Days Before</td>
                    <td className="px-4 py-3">50% refund OR 100% free credit toward a future yatra</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1E1B18]">7 – 14 Days Before</td>
                    <td className="px-4 py-3">25% refund (subject to hotel &amp; transport partner rules)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1E1B18]">Under 7 Days / No-Show</td>
                    <td className="px-4 py-3">Non-refundable; substitute family traveller allowed up to 48 hrs</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Approved refunds are credited to the original Razorpay / bank account within 5–7
              working days. For urgent rescheduling assistance, call {SITE_INFO.owner} on{" "}
              {SITE_INFO.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
