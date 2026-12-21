"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import type { GiftItem } from "@/config/gifts";
import { HandHeartSticker } from "./AnimatedBackground";

interface GiftCardProps {
  gift: GiftItem;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: (gift: GiftItem) => void;
}

export function GiftCard({ gift, isSelected, isDimmed, onSelect }: GiftCardProps) {
  const [heartBurstKey, setHeartBurstKey] = useState<number>(0);

  const handleClick = () => {
    setHeartBurstKey((prev) => prev + 1);
    onSelect(gift);
  };

  return (
    <motion.div
      animate={{
        scale: isSelected ? 1.03 : 1,
        opacity: isDimmed ? 0.72 : 1,
        y: isSelected ? -4 : 0,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{
        transform: `rotate(${isSelected ? 0 : gift.tiltDeg}deg)`,
      }}
      className="relative"
    >
      {/* Floating heart burst ~800ms when selected */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 z-30 -translate-x-1/2"
      >
        <AnimatePresence>
          {heartBurstKey > 0 && isSelected && (
            <motion.div
              key={heartBurstKey}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              {[-24, 0, 24].map((xOffset, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 1, y: 0, x: 0, scale: 0.6 }}
                  animate={{
                    opacity: 0,
                    y: -48 - idx * 8,
                    x: xOffset,
                    scale: 1.05,
                    rotate: xOffset * 0.6,
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute"
                >
                  <HandHeartSticker className="h-4.5 w-4.5" color="#FF809D" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isSelected}
        className={`relative flex h-full w-full cursor-pointer flex-col items-center rounded-[24px] border-2 px-3 pb-3.5 pt-3 text-center transition-colors ${
          isSelected
            ? "border-[#EB5D7F] bg-white shadow-[0_14px_26px_-12px_rgba(235,93,127,0.45),0_4px_0_rgba(235,93,127,0.22)]"
            : "bg-[#FFFDF8] shadow-[0_8px_18px_-12px_rgba(105,70,53,0.26),0_3px_0_rgba(217,190,169,0.45)] hover:bg-white"
        }`}
        style={{
          borderColor: isSelected ? "#EB5D7F" : gift.borderColor,
        }}
      >
        {/* Check badge */}
        <AnimatePresence>
          {isSelected && (
            <motion.span
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              aria-hidden="true"
              className="absolute right-2.5 top-2.5 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#EB5D7F] text-white shadow-sm"
            >
              <Check className="h-3.5 w-3.5 stroke-[3]" />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Cohesive Crocheted Gift Illustration */}
        <motion.div
          animate={isSelected ? { scale: [1, 1.14, 0.96, 1.04, 1] } : { scale: 1 }}
          transition={{ duration: 0.42 }}
          className="mb-2 flex aspect-square w-24 items-center justify-center overflow-hidden rounded-[18px] p-1 sm:w-28"
          style={{ backgroundColor: "#FFF8ED" }}
        >
          <img
            src={gift.image}
            alt={gift.name}
            className="h-full w-full rounded-[14px] object-contain"
          />
        </motion.div>

        {/* Name */}
        <h3 className="font-display text-[16px] font-extrabold leading-tight text-[#694635] sm:text-[17px]">
          {gift.name}
        </h3>

        {/* Price badge */}
        <span
          className={`mt-1 inline-block rounded-full px-3 py-0.5 text-[13.5px] font-extrabold ${
            isSelected
              ? "bg-[#FF809D] text-white"
              : "bg-[#FFF3DE] text-[#8E5631]"
          }`}
        >
          {gift.priceLabel}
        </span>

        {/* Short heartwarming description */}
        <p className="mt-1.5 text-[12.5px] font-semibold leading-snug text-[#745646] sm:text-[13px]">
          “{gift.description}”
        </p>
      </button>
    </motion.div>
  );
}
