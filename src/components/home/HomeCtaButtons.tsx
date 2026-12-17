"use client";

import React from "react";
import { useEnquiry } from "@/components/layout/EnquiryModal";

export function EnquireTriggerButton({
  label = "Enquire Now",
  defaultYatra,
  className = "",
}: {
  label?: string;
  defaultYatra?: string;
  className?: string;
}) {
  const { openEnquiry } = useEnquiry();
  return (
    <button
      type="button"
      onClick={() => openEnquiry(defaultYatra)}
      className={
        className ||
        "inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#E8731A] px-6 text-sm font-semibold text-white transition hover:bg-[#CF5F0C]"
      }
    >
      {label}
    </button>
  );
}
