"use client";

import React from "react";
import { getActiveSocialLinks, type SocialLink } from "@/config/social";

export function SocialBrandIcon({
  id,
  className = "h-6 w-6",
}: {
  id: SocialLink["id"];
  className?: string;
}) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
      </svg>
    );
  }
  if (id === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.34 6.34 0 0 0-.86-.06A6.33 6.33 0 0 0 3.14 15.67 6.33 6.33 0 0 0 12.95 21a6.34 6.34 0 0 0 2.86-5.33V8.76a8.27 8.27 0 0 0 4.78 1.52V6.83c-.34 0-.67-.05-1-.14Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
      <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.95C18.15 5.6 12 5.6 12 5.6s-6.15 0-7.86.45A2.75 2.75 0 0 0 2.2 8C1.75 9.72 1.75 12 1.75 12s0 2.28.45 4a2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.86.45 7.86.45s6.15 0 7.86-.45a2.75 2.75 0 0 0 1.94-1.95c.45-1.72.45-4 .45-4s0-2.28-.45-4ZM9.9 14.85v-5.7L15.1 12l-5.2 2.85Z" />
    </svg>
  );
}

interface CircularSocialRowProps {
  size?: "sm" | "md" | "lg";
  showLabels?: boolean;
  labelClassName?: string;
  className?: string;
}

export function CircularSocialRow({
  size = "lg",
  showLabels = true,
  labelClassName = "text-[#FFF8ED]",
  className = "",
}: CircularSocialRowProps) {
  const activeSocials = getActiveSocialLinks();
  if (activeSocials.length === 0) return null;

  const sizeClasses =
    size === "sm"
      ? "h-10 w-10 border-2"
      : size === "md"
      ? "h-12 w-12 border-[3px]"
      : "h-14 w-14 border-[3px]";

  const iconClasses =
    size === "sm" ? "h-4.5 w-4.5" : size === "md" ? "h-5.5 w-5.5" : "h-6.5 w-6.5";

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      {activeSocials.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Mở kênh ${social.label} của Tí`}
          title={`${social.label} (${social.handle})`}
          className="group flex flex-col items-center gap-1.5"
        >
          <span
            className={`flex ${sizeClasses} items-center justify-center rounded-full border-white shadow-[0_10px_22px_-6px_rgba(105,70,53,0.42)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-110 group-active:scale-95`}
            style={{
              backgroundColor: social.bgColor,
              color: social.textColor,
            }}
          >
            <SocialBrandIcon id={social.id} className={iconClasses} />
          </span>
          {showLabels && (
            <span className={`text-[12.5px] font-extrabold tracking-wide ${labelClassName}`}>
              {social.label}
            </span>
          )}
        </a>
      ))}
    </div>
  );
}
