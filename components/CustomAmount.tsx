"use client";

import React from "react";
import { motion } from "framer-motion";
import { CUSTOM_GIFT_PRESETS } from "@/config/gifts";
import { DONATION_LIMITS } from "@/config/site";
import { formatNumberInput, formatVND, parseVNDInput } from "@/lib/currency";

interface CustomAmountProps {
  value: number | null;
  error: string | null;
  onChange: (amount: number | null) => void;
}

export function CustomAmount({ value, error, onChange }: CustomAmountProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (!raw.trim()) {
      onChange(null);
      return;
    }
    const parsed = parseVNDInput(raw);
    onChange(parsed);
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0, y: -6 }}
      animate={{ opacity: 1, height: "auto", y: 0 }}
      exit={{ opacity: 0, height: 0, y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="mt-4 rounded-[24px] border-2 border-dashed border-[#F2A7BC] bg-[#FFFDF8] p-4 shadow-sm">
        <label
          htmlFor="custom-amount-input"
          className="mb-2 block font-display text-[17px] font-bold text-[#694635]"
        >
          Bạn muốn gửi Tí bao nhiêu nè?
        </label>

        <div className="relative flex items-center">
          <input
            id="custom-amount-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Ví dụ: 35.000"
            value={formatNumberInput(value)}
            onChange={handleInputChange}
            className="min-h-[50px] w-full rounded-[18px] border-2 border-[#DEC5B1] bg-white px-4 pr-12 text-[17px] font-extrabold text-[#694635] outline-none placeholder:font-semibold placeholder:text-[#B59884] focus:border-[#FF809D]"
          />
          <span className="pointer-events-none absolute right-4 font-display text-[16px] font-bold text-[#8B6A55]">
            VND
          </span>
        </div>

        {/* Quick preset chips */}
        <div className="mt-3 flex flex-wrap gap-2">
          {CUSTOM_GIFT_PRESETS.map((preset) => {
            const active = value === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onChange(preset)}
                className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 text-[13.5px] font-bold transition-colors ${
                  active
                    ? "border-[#EB5D7F] bg-[#FF809D] text-white"
                    : "border-[#E6CFC0] bg-[#FFF8ED] text-[#694635] hover:bg-[#FFE8A3]/60"
                }`}
              >
                {formatVND(preset)}
              </button>
            );
          })}
        </div>

        {error ? (
          <p className="mt-2.5 text-[13.5px] font-bold text-[#C94463]" role="alert">
            {error}
          </p>
        ) : (
          <p className="mt-2 text-[13px] font-medium text-[#8B6A55]">
            Nhập số nguyên dương từ {formatVND(DONATION_LIMITS.minAmount)} trở lên nha.
          </p>
        )}
      </div>
    </motion.div>
  );
}
