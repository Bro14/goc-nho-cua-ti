"use client";

import React from "react";
import { Heart, Loader2 } from "lucide-react";
import type { GiftItem } from "@/config/gifts";
import { formatVND } from "@/lib/currency";

interface DonationSummaryProps {
  selectedGift: GiftItem | null;
  amount: number | null;
  senderName: string;
  isValid: boolean;
  isSubmitting: boolean;
  onSubmit: () => void;
}

export function DonationSummary({
  selectedGift,
  amount,
  senderName,
  isValid,
  isSubmitting,
  onSubmit,
}: DonationSummaryProps) {
  const displaySender = senderName.trim() || "Một người bạn";

  return (
    <div className="mt-6 space-y-4">
      <div className="rounded-[22px] border-2 border-dashed border-[#DEC5B1] bg-[#FFF8ED] p-4">
        <div className="space-y-1.5 text-[15px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[#8B6A55]">Món quà:</span>
            <span className="font-extrabold text-[#694635]">
              {selectedGift ? selectedGift.name : "Chưa chọn"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[#8B6A55]">Số tiền:</span>
            <span className="font-display text-[20px] font-extrabold text-[#EB5D7F]">
              {amount && amount > 0 ? formatVND(amount) : "—"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[#8B6A55]">Người gửi:</span>
            <span className="max-w-[60%] truncate font-bold text-[#694635]">
              {displaySender}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={!isValid || isSubmitting}
        onClick={onSubmit}
        className={`flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-[26px] border-2 border-[#FFF8ED] px-6 py-3.5 font-display text-[19px] font-extrabold tracking-wide text-white ${
          isValid && !isSubmitting
            ? "btn-pink cursor-pointer bg-[#FF809D] hover:bg-[#F56C8D]"
            : "cursor-not-allowed bg-[#E5B8C4] opacity-80 shadow-none"
        }`}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Đang chuẩn bị mã QR...</span>
          </>
        ) : (
          <>
            <span>Gửi yêu thương đến Tí</span>
            <Heart className="h-5 w-5 fill-white" />
          </>
        )}
      </button>

      {!isValid && (
        <p className="text-center text-[13.5px] font-semibold text-[#A07A62]">
          Bạn chọn một món quà hoặc nhập số tiền hợp lệ để mở mã QR nha!
        </p>
      )}
    </div>
  );
}
