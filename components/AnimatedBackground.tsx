"use client";

import React from "react";

export function CloudDivider({
  fill = "#FFF8ED",
  flip = false,
  className = "",
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-10 w-full sm:h-14 md:h-16"
        preserveAspectRatio="none"
      >
        <path
          d="M0 58C56 26 112 22 164 44C212 10 296 8 346 44C398 18 474 20 520 48C576 14 662 12 716 46C772 16 848 14 900 46C962 12 1044 10 1098 44C1156 18 1228 20 1278 46C1334 18 1396 22 1440 48V96H0V58Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function WavyPaperDivider({
  fill = "#FFF8ED",
  className = "",
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-8 w-full sm:h-12"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24L45 34L98 18L152 36L210 20L272 34L332 16L392 32L454 20L518 38L584 18L644 34L706 16L774 36L838 22L902 34L968 18L1034 36L1098 20L1162 34L1226 18L1294 36L1360 22L1440 30V64H0V24Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function DaisySticker({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g fill="#FFFFFF" stroke="#D9BEA9" strokeWidth="1.6">
        <ellipse cx="24" cy="11" rx="6" ry="9" />
        <ellipse cx="24" cy="37" rx="6" ry="9" />
        <ellipse cx="11" cy="24" rx="9" ry="6" />
        <ellipse cx="37" cy="24" rx="9" ry="6" />
        <ellipse cx="14.8" cy="14.8" rx="6" ry="8.5" transform="rotate(-45 14.8 14.8)" />
        <ellipse cx="33.2" cy="33.2" rx="6" ry="8.5" transform="rotate(-45 33.2 33.2)" />
        <ellipse cx="33.2" cy="14.8" rx="6" ry="8.5" transform="rotate(45 33.2 14.8)" />
        <ellipse cx="14.8" cy="33.2" rx="6" ry="8.5" transform="rotate(45 14.8 33.2)" />
      </g>
      <circle cx="24" cy="24" r="7.5" fill="#FFE07D" stroke="#C98D32" strokeWidth="1.6" />
      <circle cx="21.8" cy="22.3" r="1.4" fill="#FFF7D6" />
    </svg>
  );
}

export function HandHeartSticker({
  className = "w-6 h-6",
  color = "#FF809D",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M18 30.5C18 30.5 6 22.8 6 13.8C6 9.6 9.2 6.5 13 6.5C15.4 6.5 17.2 7.8 18 9.7C18.8 7.8 20.6 6.5 23 6.5C26.8 6.5 30 9.6 30 13.8C30 22.8 18 30.5 18 30.5Z"
        fill={color}
        stroke="#694635"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11.2 12.2C11.4 10.6 12.6 9.6 14 9.5"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function ButterflySvg({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M23 24C16 14 6 13 7 22C7.8 29 17 29 23 25"
        fill="#FFE8A3"
        stroke="#694635"
        strokeWidth="1.6"
      />
      <path
        d="M25 24C32 14 42 13 41 22C40.2 29 31 29 25 25"
        fill="#FFD8E5"
        stroke="#694635"
        strokeWidth="1.6"
      />
      <path
        d="M23 26C17 27 12 33 16 37C20 40 23 33 23.5 27"
        fill="#FFD8E5"
        stroke="#694635"
        strokeWidth="1.4"
      />
      <path
        d="M25 26C31 27 36 33 32 37C28 40 25 33 24.5 27"
        fill="#FFE8A3"
        stroke="#694635"
        strokeWidth="1.4"
      />
      <rect x="22.4" y="18" width="3.2" height="14" rx="1.6" fill="#694635" />
      <path d="M23 18C21 13 18 11 16 11" stroke="#694635" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M25 18C27 13 30 11 32 11" stroke="#694635" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function CloudSvg({ className = "w-28 h-14", fill = "#FFFFFF" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 140 70" fill="none" aria-hidden="true" className={className}>
      <path
        d="M28 58H110C122.15 58 132 49.0457 132 38C132 27.9598 123.86 19.6502 113.23 18.2155C108.99 8.70593 99.03 2 87.4 2C74.08 2 62.9 10.8966 59.98 22.8669C56.83 21.6626 53.36 21 49.7 21C37.3 21 27.14 29.7492 25.35 41.1743C15.61 42.3693 8 49.3652 8 54.5C8 56.433 17.1 58 28 58Z"
        fill={fill}
      />
    </svg>
  );
}

export function TinyHouseSvg({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 20L20 8L34 20"
        fill="#E57A6D"
        stroke="#694635"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="10"
        y="19"
        width="20"
        height="15"
        rx="3"
        fill="#FFF3DE"
        stroke="#694635"
        strokeWidth="2.2"
      />
      <rect x="17" y="25" width="6" height="9" rx="2" fill="#D59A6A" stroke="#694635" strokeWidth="1.8" />
      <circle cx="29" cy="12" r="2.2" fill="#FFE8A3" />
    </svg>
  );
}

export function FloatingDecorDots() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-4 top-8 opacity-80 animate-drift-cloud">
        <CloudSvg className="w-24 h-12 sm:w-32 sm:h-16" fill="rgba(255,255,255,0.78)" />
      </div>
      <div className="absolute right-3 top-20 opacity-75 animate-drift-cloud-slow">
        <CloudSvg className="w-20 h-10 sm:w-28 sm:h-14" fill="rgba(255,255,255,0.68)" />
      </div>
      <div className="absolute left-6 top-36 animate-flutter opacity-90">
        <ButterflySvg className="w-8 h-8 sm:w-10 sm:h-10" />
      </div>
      <div className="absolute right-6 top-44 animate-float-slow">
        <DaisySticker className="w-6 h-6 sm:w-7 sm:h-7" />
      </div>
    </div>
  );
}
