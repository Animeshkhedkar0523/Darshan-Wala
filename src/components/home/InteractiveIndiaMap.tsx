"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { INDIA_MAP_STATES } from "@/data/circuits-temples";

export function InteractiveIndiaMap() {
  const [selectedId, setSelectedId] = useState<string>("maharashtra");
  const active = INDIA_MAP_STATES.find((s) => s.id === selectedId) ?? INDIA_MAP_STATES[5];

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12">
      {/* Left: Stylized Sacred India Map */}
      <div className="relative rounded-2xl border border-[#EDE6DB] bg-[#FBF7F0] p-6 lg:col-span-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24B]">
            Tap or Hover a Sacred Region
          </span>
          <span className="text-xs text-[#6B645C]">Pune Base Hub</span>
        </div>

        <svg
          viewBox="0 0 420 500"
          className="mx-auto h-auto w-full max-w-[380px]"
          role="img"
          aria-label="Interactive sacred pilgrimage map of India"
        >
          {/* Refined Artistic Silhouette of India */}
          <path
            d="M150 28 L195 25 L220 55 L205 90 L235 120 L285 155 L345 170 L395 155 L385 195 L345 215 L335 250 L295 280 L255 320 L225 380 L205 450 L185 478 L165 445 L145 380 L125 320 L95 275 L58 245 L72 205 L110 185 L108 145 L128 95 L120 62 Z"
            fill="#FFFFFF"
            stroke="#C9A24B"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Subtle Pilgrimage Route Arcs from Pune */}
          {INDIA_MAP_STATES.filter((s) => s.id !== "maharashtra").map((spot) => (
            <line
              key={`line-${spot.id}`}
              x1={148}
              y1={300}
              x2={spot.cx}
              y2={spot.cy}
              stroke="#C9A24B"
              strokeOpacity={spot.id === active.id ? "0.85" : "0.28"}
              strokeWidth={spot.id === active.id ? "1.8" : "1"}
              strokeDasharray="4 4"
            />
          ))}

          {/* Interactive State Nodes */}
          {INDIA_MAP_STATES.map((spot) => {
            const isSelected = spot.id === active.id;
            return (
              <g
                key={spot.id}
                className="cursor-pointer"
                onClick={() => setSelectedId(spot.id)}
                onMouseEnter={() => setSelectedId(spot.id)}
                tabIndex={0}
                role="button"
                aria-label={`Explore ${spot.name} temples`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(spot.id);
                  }
                }}
              >
                {isSelected && (
                  <circle
                    cx={spot.cx}
                    cy={spot.cy}
                    r="18"
                    fill="#E8731A"
                    fillOpacity="0.18"
                  />
                )}
                <circle
                  cx={spot.cx}
                  cy={spot.cy}
                  r={isSelected ? "10" : "7"}
                  fill={isSelected ? "#E8731A" : spot.id === "maharashtra" ? "#6E1423" : "#C9A24B"}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <text
                  x={spot.cx}
                  y={spot.cy + 20}
                  textAnchor="middle"
                  className="fill-[#1E1B18] text-[9px] font-semibold"
                >
                  {spot.name.split(" ")[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Right: State Selector Pills & Selected Temples Panel */}
      <div className="lg:col-span-6">
        <div className="mb-5 flex flex-wrap gap-2">
          {INDIA_MAP_STATES.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedId(spot.id)}
              className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                spot.id === active.id
                  ? "bg-[#6E1423] text-white shadow-xs"
                  : "border border-[#EDE6DB] bg-white text-[#1E1B18] hover:border-[#C9A24B]"
              }`}
            >
              {spot.name.split(" (")[0]}
            </button>
          ))}
        </div>

        <div className="card-sacred p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8731A]">
            <MapPin className="h-4 w-4" />
            <span>Sacred Region</span>
          </div>
          <h3 className="mt-2 font-serif text-3xl font-semibold text-[#6E1423]">{active.name}</h3>
          <p className="mt-2 text-sm text-[#6B645C]">
            Revered temples &amp; circuits covered with Pune-managed pure-veg hospitality:
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {active.temples.map((temple) => (
              <span
                key={temple}
                className="rounded-xl border border-[#EDE6DB] bg-[#FBF7F0] px-3.5 py-2 text-xs font-semibold text-[#1E1B18]"
              >
                {temple}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDE6DB] pt-5">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#6B645C]">
                Signature Recommendation
              </span>
              <span className="font-serif text-lg font-semibold text-[#1E1B18]">
                {active.recommendedYatraTitle}
              </span>
            </div>
            <Link
              href={`/yatras/${active.recommendedYatraSlug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E8731A] px-5 text-xs font-semibold text-white transition hover:bg-[#CF5F0C]"
            >
              <span>View Yatra</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
