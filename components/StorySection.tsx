"use client";

import React from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";
import { DaisySticker, HandHeartSticker } from "./AnimatedBackground";

export function StorySection() {
  return (
    <section
      id="cau-chuyen"
      className="relative overflow-hidden py-14 sm:py-20"
    >
      {/* Soft side decorative blobs for desktop breathing space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-24 h-64 w-64 rounded-full bg-[#FFE8A3]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-24 h-64 w-64 rounded-full bg-[#FFD8E5]/45 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[560px] px-5">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-8 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#E6CFC0] bg-[#FFF0F5] px-3.5 py-1 text-[13px] font-bold text-[#B34B72]">
            <HandHeartSticker className="h-4 w-4" color="#FF809D" />
            Trang nhật ký đầu tiên
          </span>
          <h2 className="font-display text-[32px] font-extrabold leading-tight text-[#694635] sm:text-[38px]">
            {SITE_CONFIG.storyTitle}
          </h2>
        </motion.div>

        {/* Handwritten Cream Letter Card */}
        <motion.article
          initial={{ opacity: 0, y: 28, rotate: -0.6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, type: "spring", stiffness: 110 }}
          className="letter-lines relative rounded-[28px] border-2 border-[#DEC5B1] px-6 pb-8 pt-10 shadow-[0_18px_36px_-18px_rgba(105,70,53,0.28),0_6px_0_rgba(222,197,177,0.5)] sm:px-9"
        >
          {/* Washi tape top-left */}
          <div
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3.5 left-5 h-7 w-24 -rotate-6 rounded-[3px] bg-[#FFD8E5]/85 shadow-sm"
          />
          {/* Washi tape top-right */}
          <div
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3.5 right-6 h-7 w-24 rotate-6 rounded-[3px] bg-[#DCEFD3]/90 shadow-sm"
          />

          {/* Tiny pencil heart doodle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-7 rotate-12 opacity-80"
          >
            <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none">
              <path
                d="M20 33C20 33 7 24.5 7 15C7 10.6 10.2 8 13.8 8C16.2 8 18.4 9.3 20 11.5C21.6 9.3 23.8 8 26.2 8C29.8 8 33 10.6 33 15C33 24.5 20 33 20 33Z"
                stroke="#E47E97"
                strokeWidth="2"
                strokeDasharray="3 2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Tilted Polaroid Pair inside top of letter */}
          <div className="mb-6 flex items-center justify-center gap-3 sm:gap-5">
            <motion.figure
              whileHover={{ rotate: 0, scale: 1.04 }}
              className="w-[126px] -rotate-3 rounded-[16px] border border-[#E6CFC0] bg-white p-2 pb-4 shadow-[0_10px_20px_-10px_rgba(105,70,53,0.3)] sm:w-[144px]"
            >
              <div className="aspect-square overflow-hidden rounded-[10px] bg-[#FFF5E2]">
                <img
                  src="/images/characters/ti-story.webp"
                  alt="Tí trong một cảnh video cá linh"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-1.5 text-center font-hand text-[14px] text-[#694635]">
                Đây là Tí nè!
              </figcaption>
            </motion.figure>

            <motion.figure
              whileHover={{ rotate: 0, scale: 1.04 }}
              className="w-[126px] rotate-3 rounded-[16px] border border-[#E6CFC0] bg-white p-2 pb-4 shadow-[0_10px_20px_-10px_rgba(105,70,53,0.3)] sm:w-[144px]"
            >
              <div className="aspect-square overflow-hidden rounded-[10px] bg-[#FFF0F5]">
                <img
                  src="/images/characters/ba-noi-polaroid.webp"
                  alt="Bà nội hiền hậu bên rổ cá"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-1.5 text-center font-hand text-[14px] text-[#694635]">
                Bà nội của Tí ♡
              </figcaption>
            </motion.figure>
          </div>

          {/* Story Paragraphs */}
          <div className="space-y-4 text-[16px] font-medium leading-[1.75] text-[#543D32]">
            {SITE_CONFIG.storyParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={idx === 0 ? "font-display text-[20px] font-bold text-[#694635]" : ""}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Signature */}
          <div className="mt-7 flex items-end justify-between gap-4 border-t-2 border-dashed border-[#E6CFC0] pt-5">
            <div className="whitespace-pre-line font-hand text-[23px] leading-[1.3] text-[#C85A77]">
              {SITE_CONFIG.storySignature}
            </div>
            <DaisySticker className="h-10 w-10 shrink-0 animate-float-slow" />
          </div>
        </motion.article>

        {/* Highlighted Pull Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="relative mx-auto mt-7 max-w-[460px] rotate-[0.8deg] rounded-[24px] border-2 border-[#EED08E] bg-[#FFE8A3]/75 px-6 py-5 text-center shadow-[0_10px_22px_-12px_rgba(105,70,53,0.22)]"
        >
          <span
            aria-hidden="true"
            className="absolute -top-3.5 left-5 rounded-full bg-white px-2.5 py-0.5 font-display text-[20px] font-extrabold leading-none text-[#E09B1B] shadow-sm"
          >
            “
          </span>
          <p className="font-hand text-[21px] leading-snug text-[#694635] sm:text-[22px]">
            {SITE_CONFIG.storyQuote}
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
