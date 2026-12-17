"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqData } from "@/types/yatra";

export function FaqAccordion({ faqs }: { faqs: FaqData[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen ? "border-[#C9A24B] bg-white shadow-sm" : "border-[#EDE6DB] bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9A24B]">
                  {faq.category}
                </span>
                <span className="mt-0.5 block font-serif text-lg font-semibold text-[#1E1B18] sm:text-xl">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#6E1423] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-[#EDE6DB]/70 bg-[#FBF7F0]/50 px-5 py-4 text-sm leading-relaxed text-[#6B645C]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
