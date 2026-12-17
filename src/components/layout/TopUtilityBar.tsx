"use client";

import React, { useTransition } from "react";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { buildWhatsAppUrl, SITE_INFO } from "@/lib/utils";
import { setAppLocale } from "@/app/actions/locale";

export function TopUtilityBar() {
  const t = useTranslations("topbar");
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  const handleLocaleChange = (nextLocale: string) => {
    startTransition(async () => {
      await setAppLocale(nextLocale);
    });
  };

  return (
    <div className="bg-[#6E1423] text-white border-b border-[#C9A24B]/30">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
        <div className="flex items-center gap-2 text-[#FBF7F0]">
          <span className="font-devanagari text-[#E4CB89]" aria-hidden="true">
            ॐ
          </span>
          <span className="truncate font-medium tracking-wide">{t("blessing")}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-white/95 transition hover:text-[#E4CB89]"
          >
            <Phone className="h-3.5 w-3.5 text-[#E4CB89]" />
            <span className="font-semibold">{SITE_INFO.phoneDisplay}</span>
          </a>

          <a
            href={buildWhatsAppUrl("Namaste Pravinji, I would like to enquire about a yatra.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-white/90 transition hover:text-[#E4CB89] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#E4CB89]" />
            <span>WhatsApp</span>
          </a>

          <span className="hidden items-center gap-1 text-white/80 lg:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[#E4CB89]" />
            <span>{t("office")}</span>
          </span>

          <div
            className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-0.5"
            aria-label="Language switcher"
          >
            {[
              { code: "en", label: "EN" },
              { code: "mr", label: "मराठी" },
              { code: "hi", label: "हिंदी" },
            ].map((item, idx) => (
              <React.Fragment key={item.code}>
                {idx > 0 && <span className="text-white/30">|</span>}
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleLocaleChange(item.code)}
                  className={`px-1 py-0.5 text-[11px] font-medium transition ${
                    locale === item.code
                      ? "text-[#E4CB89] underline underline-offset-2"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
