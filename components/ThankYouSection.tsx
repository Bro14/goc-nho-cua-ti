"use client";

import React from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";
import { getActiveSocialLinks } from "@/config/social";
import { CloudDivider, CloudSvg } from "./AnimatedBackground";

const FIREFLIES = [
  { left: "12%", top: "24%", delay: "0s" },
  { left: "84%", top: "18%", delay: "1.1s" },
  { left: "24%", top: "48%", delay: "2.2s" },
  { left: "78%", top: "56%", delay: "0.8s" },
  { left: "52%", top: "16%", delay: "1.7s" },
  { left: "90%", top: "40%", delay: "2.9s" },
  { left: "8%", top: "68%", delay: "1.5s" },
];

function SocialBrandIcon({ id }: { id: "tiktok" | "youtube" | "facebook" }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
      </svg>
    );
  }
  if (id === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.34 6.34 0 0 0-.86-.06A6.33 6.33 0 0 0 3.14 15.67 6.33 6.33 0 0 0 12.95 21a6.34 6.34 0 0 0 2.86-5.33V8.76a8.27 8.27 0 0 0 4.78 1.52V6.83c-.34 0-.67-.05-1-.14Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.95C18.15 5.6 12 5.6 12 5.6s-6.15 0-7.86.45A2.75 2.75 0 0 0 2.2 8C1.75 9.72 1.75 12 1.75 12s0 2.28.45 4a2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.86.45 7.86.45s6.15 0 7.86-.45a2.75 2.75 0 0 0 1.94-1.95c.45-1.72.45-4 .45-4s0-2.28-.45-4ZM9.9 14.85v-5.7L15.1 12l-5.2 2.85Z" />
    </svg>
  );
}

export function ThankYouSection() {
  const activeSocials = getActiveSocialLinks();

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

        {/* Social Links — only rendered if owner configured real URLs */}
        {activeSocials.length > 0 && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {activeSocials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sticker inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-white/40 px-5 py-2.5 text-[15px] font-extrabold shadow-md"
                style={{
                  backgroundColor: social.bgColor,
                  color: social.textColor,
                }}
              >
                <SocialBrandIcon id={social.id} />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
