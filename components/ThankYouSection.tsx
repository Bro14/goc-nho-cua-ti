"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CloudDivider, CloudSvg } from "./AnimatedBackground";
import { CircularSocialRow } from "./SocialButtons";

const FIREFLIES = [
  { left: "12%", top: "24%", delay: "0s" },
  { left: "84%", top: "18%", delay: "1.1s" },
  { left: "24%", top: "48%", delay: "2.2s" },
  { left: "78%", top: "56%", delay: "0.8s" },
  { left: "52%", top: "16%", delay: "1.7s" },
  { left: "90%", top: "40%", delay: "2.9s" },
  { left: "8%", top: "68%", delay: "1.5s" },
];

export function ThankYouSection() {
  return (
    <section
      id="cam-on"
      className="relative overflow-hidden pb-14 pt-6 text-[#FFF8ED]"
      style={{
        background:
          "linear-gradient(180deg, #FFE4CC 0%, #DF9B92 22%, #6E5875 58%, #3F3853 100%)",
      }}
    >
      <CloudDivider fill="#FFF4E7" flip className="-mt-6 mb-10 opacity-95" />

      {/* Warm glowing house window ambiance & fireflies */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-28 h-60 w-60 -translate-x-1/2 rounded-full bg-[#FFD280]/30 blur-3xl"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-4 top-16 opacity-25 animate-drift-cloud-slow">
          <CloudSvg className="w-28 h-14" fill="#FFD9C8" />
        </div>
        <div className="absolute right-6 top-28 opacity-20 animate-drift-cloud">
          <CloudSvg className="w-24 h-12" fill="#FFD9C8" />
        </div>
        {FIREFLIES.map((fly, idx) => (
          <span
            key={idx}
            className="animate-firefly absolute h-2 w-2 rounded-full bg-[#FFE98F] shadow-[0_0_12px_4px_rgba(255,233,143,0.75)]"
            style={{
              left: fly.left,
              top: fly.top,
              animationDelay: fly.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[540px] px-5 text-center">
        {/* Cozy framed evening picture of Tí & Bà Nội */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 w-full max-w-[260px] rotate-[-1.5deg] rounded-[24px] border-[3px] border-[#FFF8ED]/90 bg-[#FFF8ED] p-2.5 pb-4 shadow-[0_18px_36px_-10px_rgba(24,14,28,0.55)]"
        >
          <div className="overflow-hidden rounded-[16px]">
            <img
              src="/images/characters/ti-ba-bua-com.webp"
              alt="Tí và bà nội quây quần bên bữa cơm ấm áp"
              className="aspect-[4/4.2] w-full object-cover object-center"
            />
          </div>
          <p className="mt-2 font-hand text-[17px] text-[#694635]">
            Bữa cơm nhỏ trước hiên nhà ♡
          </p>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="font-display text-[32px] font-extrabold leading-tight text-[#FFF8ED] sm:text-[38px]"
          style={{ textShadow: "0 3px 14px rgba(34,20,40,0.45)" }}
        >
          {SITE_CONFIG.thankYouTitle}
        </motion.h2>

        {/* Thank you paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-5 space-y-3.5 rounded-[28px] border border-white/20 bg-white/10 p-6 text-[16px] font-medium leading-relaxed text-[#FFF8ED] backdrop-blur-[2px]"
        >
          {SITE_CONFIG.thankYouParagraphs.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
          <p className="pt-2 font-hand text-[23px] text-[#FFE8A3]">
            {SITE_CONFIG.thankYouSignature}
          </p>
        </motion.div>

        {/* Link to Góc Tri Ân & Vinh Danh */}
        <div className="mt-7">
          <Link
            href="/vinhdanh"
            className="btn-sticker inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#FFE8A3] bg-[#FFF8ED] px-6 py-2.5 font-display text-[17px] font-extrabold text-[#694635] transition-transform hover:-translate-y-0.5"
          >
            <Sparkles className="h-4.5 w-4.5 text-[#EB5D7F]" />
            <span>Góc Tri Ân &amp; Vinh Danh</span>
          </Link>
        </div>

        {/* Circular Avatar-Style Social Links (TikTok, YouTube, Facebook) */}
        <CircularSocialRow size="lg" showLabels className="mt-7" />
      </div>
    </section>
  );
}
