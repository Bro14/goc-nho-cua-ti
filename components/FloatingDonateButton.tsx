"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface FloatingDonateButtonProps {
  onClick: () => void;
}

export function FloatingDonateButton({ onClick }: FloatingDonateButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroThreshold = window.innerHeight * 0.72;
      const donateEl = document.getElementById("tang-qua");
      const donateRect = donateEl?.getBoundingClientRect();
      const isInDonate = donateRect
        ? donateRect.top < window.innerHeight * 0.8 && donateRect.bottom > 120
        : false;

      setVisible(y > heroThreshold && !isInDonate);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onClick}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="btn-pink fixed bottom-5 right-4 z-40 flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#FFF8ED] bg-[#FF809D] px-5 py-2.5 font-display text-[16px] font-extrabold text-white sm:right-6"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <span>Tặng Tí</span>
          <Heart className="h-4 w-4 fill-white" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
