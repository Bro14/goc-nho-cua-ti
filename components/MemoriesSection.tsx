"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ExternalLink, Camera } from "lucide-react";
import { MEMORIES, type MemoryItem } from "@/config/memories";
import { WavyPaperDivider } from "./AnimatedBackground";

export function MemoriesSection() {
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);

  const handleCardClick = (memory: MemoryItem) => {
    if (memory.url?.trim()) {
      window.open(memory.url, "_blank", "noopener,noreferrer");
      return;
    }
    setActiveMemory(memory);
  };

  return (
    <section
      id="khoanh-khac"
      className="relative overflow-hidden bg-[#FFF8ED] pb-16 pt-2"
    >
      <WavyPaperDivider fill="#FFF8ED" className="-mt-8 mb-8" />

      <div className="mx-auto w-full max-w-[680px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-6 px-5 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#C6DEC0] bg-[#DCEFD3] px-3.5 py-1 text-[13px] font-bold text-[#41643A]">
            <Camera className="h-3.5 w-3.5" />
            Album ảnh gia đình
          </span>
          <h2 className="font-display text-[32px] font-extrabold leading-tight text-[#694635] sm:text-[38px]">
            Những mẩu chuyện nhà Tí
          </h2>
          <p className="mt-1 font-hand text-[18px] text-[#8B6A55]">
            Vuốt ngang để xem từng tấm ảnh kỷ niệm nha →
          </p>
        </motion.div>

        {/* Horizontal Swipeable Polaroid Album */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 pt-3">
          {MEMORIES.map((mem, idx) => (
            <motion.button
              key={mem.id}
              type="button"
              onClick={() => handleCardClick(mem)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              style={{ transform: `rotate(${mem.tiltDeg}deg)` }}
              className="group relative w-[228px] shrink-0 cursor-pointer snap-center rounded-[18px] border-2 border-[#E6CFC0] bg-white p-3 pb-4 text-left shadow-[0_14px_26px_-14px_rgba(105,70,53,0.3)] sm:w-[244px]"
            >
              {/* Washi tape */}
              <div
                aria-hidden="true"
                className="washi-tape pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 rounded-[3px] bg-[#FFE8A3]/90 shadow-sm"
              />

              {/* Photo container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#FFF5E2]">
                <img
                  src={mem.image}
                  alt={mem.caption}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                {/* Play icon badge */}
                <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#FF809D]/95 text-white shadow-md transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-4 w-4 fill-white" />
                </span>
                {/* Episode pill */}
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-extrabold text-[#694635] shadow-sm">
                  {mem.episodeTag}
                </span>
              </div>

              {/* Handwritten caption */}
              <p className="mt-3 font-hand text-[17px] leading-snug text-[#694635]">
                {mem.caption}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (for memories without an external video URL yet) */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B261C]/65 p-5 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 12, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[380px] rounded-[28px] border-2 border-[#E6CFC0] bg-[#FFFDF8] p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                aria-label="Đóng ảnh kỷ niệm"
                className="absolute -right-2 -top-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#E6CFC0] bg-white text-[#694635] shadow-md hover:bg-[#FFF0F5]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="overflow-hidden rounded-[20px] bg-[#FFF5E2]">
                <img
                  src={activeMemory.image}
                  alt={activeMemory.caption}
                  className="max-h-[62svh] w-full object-contain"
                />
              </div>

              <div className="mt-3 text-center">
                <p className="font-hand text-[20px] text-[#694635]">
                  {activeMemory.caption}
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#8B6A55]">
                  {activeMemory.url
                    ? "Nhấn nút bên dưới để mở video."
                    : "Khung hình trích từ video gốc của Chuyện Nhà Thằng Tí."}
                </p>
                {activeMemory.url && (
                  <a
                    href={activeMemory.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pink mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#FF809D] px-5 py-2 text-[14px] font-bold text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Xem video
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
