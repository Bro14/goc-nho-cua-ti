"use client";

import React from "react";
import { SITE_CONFIG } from "@/config/site";
import { TinyHouseSvg } from "./AnimatedBackground";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative bg-[#342E46] px-5 pb-10 pt-8 text-center text-[#FBEFD8]"
      style={{ paddingBottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
    >
      <button
        type="button"
        onClick={scrollToTop}
        className="mx-auto mb-5 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border-2 border-[#FFE8A3]/60 bg-[#4A4160] px-5 py-2 text-[14.5px] font-bold text-[#FFF8ED] shadow-md transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
      >
        <TinyHouseSvg className="h-6 w-6" />
        <span>Quay lại đầu trang</span>
      </button>

      <p className="font-hand text-[19px] text-[#FFD8E5]">
        {SITE_CONFIG.footerTagline}
      </p>
      <p className="mt-1.5 text-[13.5px] font-semibold text-[#FBEFD8]/75">
        {SITE_CONFIG.copyright}
      </p>
    </footer>
  );
}
