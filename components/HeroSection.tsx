"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowDown, Gift, BookOpen, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  CloudDivider,
  CloudSvg,
  DaisySticker,
  HandHeartSticker,
  ButterflySvg,
} from "./AnimatedBackground";

interface HeroSectionProps {
  onScrollToStory: () => void;
  onScrollToDonate: () => void;
}

export function HeroSection({ onScrollToStory, onScrollToDonate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const skyY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const characterY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const hillY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[94svh] w-full flex-col justify-between overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #CFE8FF 0%, #E7F4FF 34%, #FFF6E3 72%, #FFE9D6 100%)",
      }}
    >
      {/* Sunbeam glow */}
      <motion.div
        style={{ y: skyY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-40px] top-[-30px] h-52 w-52 rounded-full bg-[#FFE8A3]/70 blur-3xl sm:h-72 sm:w-72"
      />
      <motion.div
        style={{ y: skyY }}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-64 w-64 -translate-x-1/2 rounded-full bg-white/40 blur-3xl"
      />

      {/* Drifting clouds & butterflies */}
      <motion.div
        style={{ y: skyY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-6 top-8 animate-drift-cloud opacity-90 sm:left-8">
          <CloudSvg className="w-28 h-14 sm:w-36 sm:h-18" />
        </div>
        <div className="absolute -right-4 top-20 animate-drift-cloud-slow opacity-85 sm:right-12">
          <CloudSvg className="w-24 h-12 sm:w-32 sm:h-16" />
        </div>
        <div className="hidden sm:block absolute left-[18%] top-32 animate-drift-cloud-slow opacity-70">
          <CloudSvg className="w-20 h-10" />
        </div>
        <div className="absolute left-5 top-[27%] animate-flutter sm:left-[16%]">
          <ButterflySvg className="w-8 h-8 sm:w-10 sm:h-10" />
        </div>
        <div className="absolute right-6 top-[35%] animate-float-slow sm:right-[16%]">
          <DaisySticker className="w-7 h-7 sm:w-9 sm:h-9" />
        </div>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[540px] flex-1 flex-col items-center justify-center px-5 pb-6 pt-10 text-center sm:pt-12">
        {/* Top Tag Pill */}
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[#D9BEA9] bg-[#FFFDF8]/90 px-4 py-1.5 shadow-sm"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF809D]" />
          <span className="font-hand text-[17px] tracking-wide text-[#694635]">
            {SITE_CONFIG.slogan}
          </span>
        </motion.div>

        {/* Logo Title with cute flanking stickers */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, type: "spring", stiffness: 160 }}
          className="relative mb-3 inline-block px-4"
        >
          <span
            aria-hidden="true"
            className="absolute -left-2 -top-2 -rotate-12 sm:-left-5"
          >
            <HandHeartSticker className="w-6 h-6 sm:w-8 sm:h-8" color="#FF809D" />
          </span>
          <span
            aria-hidden="true"
            className="absolute -right-2 -bottom-1 rotate-12 sm:-right-5"
          >
            <DaisySticker className="w-6 h-6 sm:w-8 sm:h-8" />
          </span>
          <h1
            className="font-display text-[40px] font-extrabold leading-[1.08] tracking-tight text-[#694635] sm:text-[52px]"
            style={{
              textShadow: "0 3px 0 #FFFFFF, 0 6px 14px rgba(105,70,53,0.14)",
            }}
          >
            {SITE_CONFIG.name}
          </h1>
        </motion.div>

        {/* Speech Bubble from Tí */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, type: "spring", stiffness: 220 }}
          className="relative mb-3 max-w-[320px] rounded-[24px] border-2 border-[#694635]/20 bg-white px-5 py-2.5 shadow-[0_8px_20px_-8px_rgba(105,70,53,0.22)]"
        >
          <p className="font-hand text-[19px] leading-snug text-[#694635] sm:text-[21px]">
            {SITE_CONFIG.heroBubble}
          </p>
          <span
            aria-hidden="true"
            className="absolute -bottom-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#694635]/20 bg-white"
          />
        </motion.div>

        {/* Real Characters Showcase — Original Knitted Family from Bia.png */}
        <motion.div
          style={{ y: characterY }}
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, type: "spring", stiffness: 120 }}
          className="relative mx-auto mb-5 w-full max-w-[460px]"
        >
          {/* Storybook arched frame */}
          <div className="relative overflow-hidden rounded-[32px] border-[3px] border-[#FFFFFF] bg-[#DFF2F7] shadow-[0_18px_36px_-14px_rgba(105,70,53,0.32),0_0_0_2px_rgba(217,190,169,0.75)]">
            <div className="relative aspect-[1500/610] w-full overflow-hidden">
              <img
                src="/images/characters/hero-family.webp"
                alt="Tí, bà nội, chú Út, cún và mèo mướp trước ngôi nhà quê miền Tây"
                className="h-full w-full object-cover object-center"
              />
              {/* Soft warm sunlight overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#694635]/10 via-transparent to-[#FFF8ED]/15"
              />
            </div>

            {/* Tiny cute label strip */}
            <div className="flex items-center justify-center gap-2 border-t border-[#EEDACA] bg-[#FFFDF8] px-3 py-1.5 text-[13px] font-bold text-[#694635]">
              <span>Nhà của Tí</span>
              <span className="text-[#FF809D]">•</span>
              <span>Miền Tây thương nhớ</span>
            </div>
          </div>

          {/* Floating mini stickers on frame corners */}
          <div className="pointer-events-none absolute -left-3 -top-3 rotate-[-10deg] animate-float-slow rounded-full border-2 border-[#FFF8ED] bg-[#FFE8A3] px-2.5 py-1 text-[12px] font-extrabold text-[#694635] shadow-md">
            Chào bạn!
          </div>
          <div className="pointer-events-none absolute -right-2 -bottom-2 rotate-[8deg] rounded-full bg-white p-1.5 shadow-md">
            <HandHeartSticker className="h-6 w-6" color="#FF809D" />
          </div>
        </motion.div>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="mb-6 max-w-[360px] text-[16px] font-semibold leading-relaxed text-[#543D32] sm:text-[17px]"
        >
          {SITE_CONFIG.heroSubtitle}
        </motion.p>

        {/* Two Cute Sticker CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          className="flex w-full max-w-[380px] flex-col gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={onScrollToStory}
            className="btn-sticker flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[24px] border-2 border-[#D9BEA9] bg-[#FFFDF8] px-5 py-3 text-[15px] font-extrabold text-[#694635] hover:bg-[#FFF5E2]"
          >
            <BookOpen className="h-4.5 w-4.5 shrink-0 text-[#C8844A]" />
            <span>Tìm hiểu về Tí</span>
          </button>

          <button
            type="button"
            onClick={onScrollToDonate}
            className="btn-pink flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[24px] border-2 border-[#FFF8ED] bg-[#FF809D] px-5 py-3 text-[15px] font-extrabold text-white hover:bg-[#F56C8D]"
          >
            <Gift className="h-4.5 w-4.5 shrink-0" />
            <span>Tặng Tí một món quà</span>
          </button>
        </motion.div>

        {/* Cute shortcut pill to Góc Tri Ân & Vinh Danh */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-3.5"
        >
          <Link
            href="/vinhdanh"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-[#EED08E] bg-[#FFF8E4]/95 px-4 py-1 text-[13.5px] font-extrabold text-[#694635] shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#EB5D7F]" />
            <span>Ghé Góc Tri Ân &amp; Vinh Danh</span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Hint + Countryside Rolling Hill + Cloud Divider */}
      <motion.div style={{ y: hillY }} className="relative z-10 w-full">
        <button
          type="button"
          onClick={onScrollToStory}
          className="mx-auto mb-2 flex cursor-pointer flex-col items-center gap-1 px-4 py-1 text-[#694635]/85 transition-opacity hover:opacity-100"
        >
          <span className="font-hand text-[17px]">{SITE_CONFIG.heroScrollHint}</span>
          <span className="animate-gentle-bob flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#D9BEA9] bg-[#FFFDF8]/90 shadow-sm">
            <ArrowDown className="h-4 w-4 text-[#FF809D]" />
          </span>
        </button>

        {/* Subtle illustrated Vietnamese rooftop silhouette edge */}
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none block h-8 w-full sm:h-11"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44C180 12 360 58 540 34C720 10 900 54 1080 30C1260 10 1380 36 1440 40V72H0V44Z"
            fill="#DCEFD3"
          />
        </svg>
        <CloudDivider fill="#FFF8ED" className="-mt-3" />
      </motion.div>
    </section>
  );
}
