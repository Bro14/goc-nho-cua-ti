"use client";

import React from "react";
import { motion } from "framer-motion";
import { CHARACTERS } from "@/config/characters";
import { CharacterCard } from "./CharacterCard";
import { CloudDivider } from "./AnimatedBackground";

export function CharacterSection() {
  const featured = CHARACTERS.filter((c) => c.featured);
  const others = CHARACTERS.filter((c) => !c.featured);

  return (
    <section
      id="nhan-vat"
      className="relative overflow-hidden bg-[#FFF0F5]/65 pb-16 pt-4"
    >
      <CloudDivider fill="#FFF0F5" className="-mt-4 mb-10 opacity-70" />

      <div className="relative mx-auto w-full max-w-[600px] px-5">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <span className="mb-2 inline-block rounded-full border border-[#E6CFC0] bg-white px-3.5 py-1 text-[13px] font-bold text-[#694635]">
            Cả nhà thương nhau
          </span>
          <h2 className="font-display text-[32px] font-extrabold leading-tight text-[#694635] sm:text-[38px]">
            Nhà Tí có những ai?
          </h2>
          <p className="mt-1.5 text-[16px] font-semibold text-[#543D32]">
            Chắc bạn cũng quen mặt mấy người này rồi ha!
          </p>
          <p className="mt-1 font-hand text-[17px] text-[#C85A77]">
            (Chạm vào mặt từng người để nghe câu thoại nha!)
          </p>
        </motion.div>

        {/* Featured Duo: Tí & Bà Nội */}
        <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {featured.map((char) => (
            <CharacterCard key={char.id} character={char} featured />
          ))}
        </div>

        {/* Supporting Cast: 2-column grid on mobile */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
          {others.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </div>
      </div>
    </section>
  );
}
