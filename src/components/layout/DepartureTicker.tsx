import React from "react";
import Link from "next/link";
import { CalendarDays, Sparkles } from "lucide-react";

export interface TickerEntry {
  id: string;
  text: string;
  href: string;
  badge?: string | null;
}

export function DepartureTicker({ items }: { items: TickerEntry[] }) {
  if (!items.length) return null;

  const doubled = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-[#EDE6DB] bg-[#FBF7F0] py-2.5"
      aria-label="Upcoming Yatra Departures"
    >
      <div className="animate-ticker flex items-center gap-8 whitespace-nowrap">
        {doubled.map((item, idx) => (
          <Link
            key={`${item.id}-${idx}`}
            href={item.href}
            className="inline-flex items-center gap-2.5 text-xs font-medium text-[#1E1B18] transition hover:text-[#6E1423] sm:text-sm"
          >
            <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#C9A24B]" />
            <span>{item.text}</span>
            {item.badge && (
              <span className="rounded-full bg-[#6E1423]/10 px-2 py-0.5 text-[11px] font-semibold text-[#6E1423]">
                {item.badge}
              </span>
            )}
            <Sparkles className="ml-4 h-3 w-3 text-[#C9A24B]/70" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
