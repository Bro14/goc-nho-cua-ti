"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { CharacterSection } from "@/components/CharacterSection";
import { MemoriesSection } from "@/components/MemoriesSection";
import { DonationSection } from "@/components/DonationSection";
import { ThankYouSection } from "@/components/ThankYouSection";
import { Footer } from "@/components/Footer";
import { FloatingCharacter } from "@/components/FloatingCharacter";
import { FloatingDonateButton } from "@/components/FloatingDonateButton";

export default function HomePage() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen w-full overflow-x-clip">
        {/* SECTION 01 — HERO */}
        <HeroSection
          onScrollToStory={() => scrollToSection("cau-chuyen")}
          onScrollToDonate={() => scrollToSection("tang-qua")}
        />

        {/* SECTION 02 — CÂU CHUYỆN CỦA TÍ */}
        <StorySection />

        {/* SECTION 03 — GẶP GỠ CÁC NHÂN VẬT */}
        <CharacterSection />

        {/* SECTION 04 — NHỮNG KHOẢNH KHẮC NHỎ */}
        <MemoriesSection />

        {/* SECTION 05 & 06 — TẶNG TÍ MỘT MÓN QUÀ & GỬI YÊU THƯƠNG + QR */}
        <DonationSection />

        {/* SECTION 07 — LỜI CẢM ƠN */}
        <ThankYouSection />

        {/* FOOTER */}
        <Footer />

        {/* FLOATING INTERACTIVE COMPANIONS */}
        <FloatingCharacter />
        <FloatingDonateButton onClick={() => scrollToSection("tang-qua")} />
      </main>
    </MotionConfig>
  );
}
