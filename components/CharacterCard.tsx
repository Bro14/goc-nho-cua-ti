"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2 } from "lucide-react";
import type { CharacterItem } from "@/config/characters";
import { HandHeartSticker } from "./AnimatedBackground";

interface CharacterCardProps {
  character: CharacterItem;
  featured?: boolean;
}

export function CharacterCard({ character, featured = false }: CharacterCardProps) {
  const [tapCount, setTapCount] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleText, setBubbleText] = useState(character.quote);
  const [hearts, setHearts] = useState<number[]>([]);
  const [bouncing, setBouncing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleTap = () => {
    const nextCount = tapCount + 1;
    setTapCount(nextCount);

    // Easter egg on 3rd tap for Tí & Bà Nội
    const isEasterEgg = Boolean(character.easterEgg && nextCount % 3 === 0);
    setBubbleText(isEasterEgg ? character.easterEgg! : character.quote);
    setShowBubble(true);

    setBouncing(true);
    setTimeout(() => setBouncing(false), 420);

    // Burst mini hearts
    const batch = [Date.now(), Date.now() + 1, Date.now() + 2];
    setHearts((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((id) => !batch.includes(id)));
    }, 900);

    // Optional voice clip playback (only if owner configured audioUrl)
    if (character.audioUrl) {
      try {
        if (!audioRef.current) {
          audioRef.current = new Audio(character.audioUrl);
        }
        audioRef.current.currentTime = 0;
        void audioRef.current.play();
      } catch {
        // Ignore playback errors in restricted browsers
      }
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setShowBubble(false);
    }, 3200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 130 }}
      className="relative"
      style={{
        transform: `rotate(${character.tiltDeg}deg)`,
      }}
    >
      {/* Floating Speech Bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            className="pointer-events-none absolute -top-11 left-1/2 z-30 w-[92%] max-w-[240px] -translate-x-1/2 rounded-[20px] border-2 border-[#694635]/20 bg-white px-3.5 py-2 text-center shadow-[0_10px_22px_-10px_rgba(105,70,53,0.3)]"
          >
            <p className="font-hand text-[16px] leading-snug text-[#694635]">
              “{bubbleText}”
            </p>
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#694635]/20 bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heart burst particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 z-20 -translate-x-1/2"
      >
        <AnimatePresence>
          {hearts.map((id, idx) => (
            <motion.div
              key={id}
              initial={{ opacity: 1, y: 0, x: 0, scale: 0.6 }}
              animate={{
                opacity: 0,
                y: -58 - idx * 8,
                x: (idx - 1) * 28,
                scale: 1.1,
                rotate: (idx - 1) * 18,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="absolute"
            >
              <HandHeartSticker className="h-5 w-5" color="#FF809D" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Interactive Card */}
      <button
        type="button"
        onClick={handleTap}
        aria-label={`Chạm để nghe ${character.name} nói chuyện`}
        className={`group flex h-full w-full cursor-pointer flex-col items-center rounded-[28px] border-2 border-[#DEC5B1] bg-[#FFFDF8] text-center shadow-[0_12px_26px_-14px_rgba(105,70,53,0.28),0_4px_0_rgba(222,197,177,0.5)] transition-transform hover:-translate-y-1 active:translate-y-0.5 ${
          featured ? "p-4 sm:p-5" : "p-3 sm:p-4"
        }`}
      >
        {/* Portrait in soft pastel rounded scalloped-feeling frame */}
        <motion.div
          animate={bouncing ? { scale: [1, 1.12, 0.94, 1.04, 1], rotate: [0, -4, 4, 0] } : {}}
          transition={{ duration: 0.4 }}
          className={`relative mb-3 overflow-hidden rounded-full border-[4px] border-white shadow-[0_8px_18px_-8px_rgba(105,70,53,0.28)] ${
            featured ? "h-32 w-32 sm:h-36 sm:w-36" : "h-24 w-24 sm:h-28 sm:w-28"
          }`}
          style={{ backgroundColor: character.bgColor }}
        >
          <img
            src={character.image}
            alt={`Nhân vật ${character.name}`}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </motion.div>

        {/* Sticker Name Badge */}
        <span
          className="mb-1 inline-flex items-center gap-1 rounded-full border px-3 py-0.5 font-display text-[17px] font-extrabold leading-snug text-[#694635] sm:text-[18px]"
          style={{
            backgroundColor: character.badgeColor,
            borderColor: character.bgColor,
          }}
        >
          {character.name}
          {character.audioUrl && <Volume2 className="h-3.5 w-3.5 text-[#FF809D]" />}
        </span>

        {/* Role title */}
        <p
          className="mb-2 text-[12px] font-extrabold uppercase tracking-wide"
          style={{ color: character.accentColor }}
        >
          {character.roleTitle}
        </p>

        {/* Short description */}
        <p
          className={`mb-2.5 flex-1 font-medium leading-snug text-[#543D32] ${
            featured ? "text-[14.5px]" : "text-[13px] sm:text-[14px]"
          }`}
        >
          {character.description}
        </p>

        {/* Signature quote tag */}
        <div className="w-full rounded-[16px] bg-[#FFF8ED] px-2.5 py-1.5">
          <p className="font-hand text-[14.5px] leading-snug text-[#694635] sm:text-[15.5px]">
            “{character.quote}”
          </p>
        </div>
      </button>
    </motion.div>
  );
}
