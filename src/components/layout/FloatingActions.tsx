"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, SITE_INFO } from "@/lib/utils";

export function FloatingActions() {
  const waUrl = buildWhatsAppUrl(
    "Namaste Pravinji, I am browsing Darshan Wala and would like guidance for a sacred yatra."
  );

  return (
    <>
      {/* Desktop Bottom-Right Floating Pills */}
      <div className="fixed bottom-6 right-6 z-30 hidden flex-col gap-3 md:flex">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Darshan Wala"
          className="group flex h-12 items-center gap-2.5 rounded-full bg-[#1E6B43] px-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#175535]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>

        <a
          href={SITE_INFO.phoneHref}
          aria-label="Call Pravin on +91 98906 71071"
          className="group flex h-12 items-center gap-2.5 rounded-full border border-[#C9A24B]/60 bg-[#6E1423] px-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#4F0D18]"
        >
          <Phone className="h-4 w-4 text-[#E4CB89]" />
          <span>{SITE_INFO.phoneDisplay}</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#EDE6DB] bg-white/95 px-3 py-2 shadow-[0_-6px_24px_rgba(30,27,24,0.08)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={SITE_INFO.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#6E1423] text-xs font-semibold text-[#6E1423]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#1E6B43] text-xs font-semibold text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/build-my-yatra"
            className="flex min-h-[44px] items-center justify-center gap-1 rounded-full bg-[#E8731A] text-xs font-semibold text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Build Yatra</span>
          </Link>
        </div>
      </div>
    </>
  );
}
