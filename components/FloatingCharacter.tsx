"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { getActiveSocialLinks } from "@/config/social";
import { SocialBrandIcon } from "./SocialButtons";

export function FloatingCharacter() {
  const [tiVisible, setTiVisible] = useState(false);
  const [tiDismissed, setTiDismissed] = useState(false);
  const [bubbleIdx, setBubbleIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  const activeSocials = getActiveSocialLinks();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroHeight = window.innerHeight * 0.72;
      const donateEl = document.getElementById("tang-qua");
      const donateTop = donateEl ? donateEl.getBoundingClientRect().top : 9999;
      const donateBottom = donateEl ? donateEl.getBoundingClientRect().bottom : 9999;
      const insideForm = donateTop < window.innerHeight * 0.5 && donateBottom > 120;

      setTiVisible(y > heroHeight && !insideForm);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!tiVisible || tiDismissed) return;
    const interval = setInterval(() => {
      setShowBubble(true);
      setBubbleIdx((prev) => (prev + 1) % SITE_CONFIG.floatingBubbles.length);
      setTimeout(() => setShowBubble(false), 3800);
    }, 11000);
    return () => clearInterval(interval);
  }, [tiVisible, tiDismissed]);

  return (
    <div
      className="pointer-events-none fixed bottom-5 left-3.5 z-40 flex flex-col items-start gap-2.5 sm:left-5"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* 3 Circular Social Logos — ALWAYS visible continuously, slightly larger */}
      {activeSocials.length > 0 && (
        <div className="pointer-events-auto flex flex-col gap-2">
          {activeSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Mở ${social.label} của Tí`}
              title={`${social.label} (${social.handle})`}
              className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white shadow-[0_8px_18px_-4px_rgba(105,70,53,0.45)] transition-transform duration-150 hover:scale-110 active:scale-95"
              style={{
                backgroundColor: social.bgColor,
                color: social.textColor,
              }}
            >
              <SocialBrandIcon id={social.id} className="h-5.5 w-5.5" />
            </a>
          ))}
        </div>
      )}

      {/* Chibi Tí avatar — dismissible separately without ever hiding social logos */}
      <AnimatePresence>
        {tiVisible && !tiDismissed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            className="pointer-events-auto flex items-end gap-2"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => setTiDismissed(true)}
                aria-label="Ẩn Tí nhỏ"
                className="absolute -right-1.5 -top-1.5 z-10 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#DEC5B1] bg-white text-[#694635] shadow-sm"
              >
                <X className="h-3 w-3" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setBubbleIdx((prev) => (prev + 1) % SITE_CONFIG.floatingBubbles.length);
                  setShowBubble(true);
                }}
                aria-label="Bấm vào Tí nhỏ để xem lời nhắn"
                className="h-14 w-14 cursor-pointer overflow-hidden rounded-full border-[3px] border-white bg-[#FFE8A3] shadow-[0_10px_22px_-6px_rgba(105,70,53,0.4)] transition-transform hover:scale-105"
              >
                <img
                  src="/images/characters/ti.webp"
                  alt="Chibi Tí"
                  className="h-full w-full object-cover"
                />
              </button>
            </div>

            <AnimatePresence>
              {showBubble && (
                <motion.div
                  initial={{ opacity: 0, x: -8, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -6, scale: 0.9 }}
                  className="max-w-[190px] rounded-[18px] border-2 border-[#DEC5B1] bg-white px-3 py-1.5 shadow-md"
                >
                  <p className="font-hand text-[15px] leading-snug text-[#694635]">
                    {SITE_CONFIG.floatingBubbles[bubbleIdx]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
