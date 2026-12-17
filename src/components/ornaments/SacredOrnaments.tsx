import React from "react";

export function TempleShikharLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Kalash & Flag */}
      <path d="M20 3V8" stroke="#C9A24B" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M20 3.5L26 5.5L20 7.5" fill="#E8731A" />
      <circle cx="20" cy="9.5" r="1.5" fill="#C9A24B" />
      {/* Temple Shikhar Dome Tiers */}
      <path
        d="M14.5 16C16 13 18 11.5 20 11C22 11.5 24 13 25.5 16H14.5Z"
        stroke="#6E1423"
        strokeWidth="1.5"
        fill="#FBF7F0"
      />
      <path
        d="M11 23C12.5 19.5 14 17.5 14.5 16H25.5C26 17.5 27.5 19.5 29 23H11Z"
        stroke="#6E1423"
        strokeWidth="1.5"
        fill="#FFFFFF"
      />
      {/* Garbhagriha Arch & Diya Flame */}
      <path
        d="M9 32V23H31V32"
        stroke="#6E1423"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 32V27.5C16.5 25.6 18.1 24 20 24C21.9 24 23.5 25.6 23.5 27.5V32"
        stroke="#C9A24B"
        strokeWidth="1.5"
      />
      <path
        d="M20 26.2C20 26.2 21.5 27.8 21.5 28.9C21.5 29.7 20.8 30.4 20 30.4C19.2 30.4 18.5 29.7 18.5 28.9C18.5 27.8 20 26.2 20 26.2Z"
        fill="#E8731A"
      />
      {/* Base Plinth */}
      <path d="M6 34.5H34" stroke="#C9A24B" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 32H32" stroke="#6E1423" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function SacredDivider({
  variant = "lotus",
  className = "",
}: {
  variant?: "lotus" | "diya" | "om";
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C9A24B]" />
      {variant === "lotus" && (
        <svg viewBox="0 0 32 24" className="h-5 w-7 text-[#C9A24B]" fill="none">
          <path
            d="M16 3C18.5 7.5 19.5 12 16 17C12.5 12 13.5 7.5 16 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="#FBF7F0"
          />
          <path
            d="M16 17C11.5 15 8.5 11.5 7.5 7.5C11 8.5 14 11 16 17Z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M16 17C20.5 15 23.5 11.5 24.5 7.5C21 8.5 18 11 16 17Z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path d="M5 19.5H27" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}
      {variant === "diya" && (
        <svg viewBox="0 0 32 24" className="h-5 w-7 text-[#C9A24B]" fill="none">
          <path
            d="M16 3C16 3 18.5 6.2 18.5 8.2C18.5 9.6 17.4 10.7 16 10.7C14.6 10.7 13.5 9.6 13.5 8.2C13.5 6.2 16 3 16 3Z"
            fill="#E8731A"
          />
          <path
            d="M6 13.5C6 17.5 10.5 20 16 20C21.5 20 26 17.5 26 13.5H6Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="#FBF7F0"
          />
        </svg>
      )}
      {variant === "om" && (
        <span className="font-devanagari text-lg leading-none text-[#C9A24B] select-none">
          ॐ
        </span>
      )}
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C9A24B]" />
    </div>
  );
}

export function MandalaWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none opacity-[0.04] ${className}`}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="190" stroke="#6E1423" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="150" stroke="#C9A24B" strokeWidth="1.2" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="110" stroke="#6E1423" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="65" stroke="#C9A24B" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="24" stroke="#6E1423" strokeWidth="1.2" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x2 = 200 + Math.cos(angle) * 190;
        const y2 = 200 + Math.sin(angle) * 190;
        return (
          <line
            key={i}
            x1="200"
            y1="200"
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke="#C9A24B"
            strokeWidth="0.9"
          />
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const deg = i * 45;
        return (
          <path
            key={i}
            d="M200 50C220 95 220 140 200 175C180 140 180 95 200 50Z"
            stroke="#6E1423"
            strokeWidth="1"
            transform={`rotate(${deg} 200 200)`}
          />
        );
      })}
    </svg>
  );
}
