"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { GIFTS, type GiftItem } from "@/config/gifts";
import { DONATION_LIMITS, SITE_CONFIG } from "@/config/site";
import { isValidAmount } from "@/lib/validation";
import { formatVND } from "@/lib/currency";
import { generateReferenceCode } from "@/lib/vietqr";
import { GiftCard } from "./GiftCard";
import { CustomAmount } from "./CustomAmount";
import { LoveMessageForm } from "./LoveMessageForm";
import { DonationSummary } from "./DonationSummary";
import { QRBottomSheet } from "./QRBottomSheet";
import { CloudDivider, DaisySticker, HandHeartSticker } from "./AnimatedBackground";

export function DonationSection() {
  const [selectedGiftId, setSelectedGiftId] = useState<string>("flower");
  const [customAmount, setCustomAmount] = useState<number | null>(null);
  const [senderName, setSenderName] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSheetOpen, setIsSheetOpen] = useState<boolean>(false);
  const [referenceCode, setReferenceCode] = useState<string>("");
  const [saveStatus, setSaveStatus] = useState<{
    checked: boolean;
    saved: boolean;
    note?: string;
  }>({ checked: false, saved: false });

  const selectedGift = useMemo<GiftItem | null>(
    () => GIFTS.find((g) => g.id === selectedGiftId) ?? null,
    [selectedGiftId]
  );

  const effectiveAmount = useMemo<number | null>(() => {
    if (!selectedGift) return null;
    if (selectedGift.amount === null) return customAmount;
    return selectedGift.amount;
  }, [selectedGift, customAmount]);

  const customAmountError = useMemo<string | null>(() => {
    if (selectedGift?.amount !== null) return null;
    if (customAmount === null) return null;
    if (!Number.isInteger(customAmount) || customAmount < DONATION_LIMITS.minAmount) {
      return `Bạn nhập số tiền từ ${formatVND(DONATION_LIMITS.minAmount)} trở lên nha.`;
    }
    if (customAmount > DONATION_LIMITS.maxAmount) {
      return `Số tiền tối đa là ${formatVND(DONATION_LIMITS.maxAmount)} nha.`;
    }
    return null;
  }, [selectedGift, customAmount]);

  const isAmountValid = useMemo(
    () => effectiveAmount !== null && isValidAmount(effectiveAmount),
    [effectiveAmount]
  );

  const handleSelectGift = (gift: GiftItem) => {
    setSelectedGiftId(gift.id);
  };

  const handleSubmit = async () => {
    if (!selectedGift || !isAmountValid || effectiveAmount === null) return;
    setIsSubmitting(true);
    const refCode = generateReferenceCode();
    setReferenceCode(refCode);

    try {
      const response = await fetch("/api/donation-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: senderName.trim() || "Một người bạn",
          message: message.trim(),
          giftId: selectedGift.id,
          amount: effectiveAmount,
          referenceCode: refCode,
        }),
      });
      const data = (await response.json()) as {
        saved?: boolean;
        message?: string;
      };
      setSaveStatus({
        checked: true,
        saved: Boolean(data.saved),
        note: data.message,
      });
    } catch {
      setSaveStatus({
        checked: true,
        saved: false,
        note: "Tí chưa kết nối được máy chủ lưu lời nhắn. Bạn vẫn có thể quét QR hoặc sao chép lời nhắn gửi riêng cho Tí nha!",
      });
    } finally {
      setIsSubmitting(false);
      setIsSheetOpen(true);
    }
  };

  return (
    <section
      id="tang-qua"
      className="relative overflow-hidden pb-16 pt-4"
      style={{
        background:
          "linear-gradient(180deg, #FFF0F5 0%, #FFE6EE 38%, #FFF4E7 100%)",
      }}
    >
      <CloudDivider fill="#FFF0F5" className="-mt-4 mb-8" />

      {/* Gentle corner decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-24 animate-float-slow opacity-70"
      >
        <DaisySticker className="h-8 w-8" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-36 animate-float-slow opacity-75"
      >
        <HandHeartSticker className="h-7 w-7" color="#FF809D" />
      </div>

      <div className="relative mx-auto w-full max-w-[580px] px-5">
        {/* Heading & Warm Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-center"
        >
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#F5B8C8] bg-white px-3.5 py-1 text-[13px] font-bold text-[#B34B72]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF809D]" />
            Cửa hàng quà nhỏ của Tí
          </span>
          <h2 className="font-display text-[32px] font-extrabold leading-tight text-[#694635] sm:text-[38px]">
            {SITE_CONFIG.donationTitle}
          </h2>
          <div className="mx-auto mt-3 max-w-[490px] space-y-2.5 text-[15.5px] font-medium leading-relaxed text-[#543D32]">
            {SITE_CONFIG.donationIntro.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </motion.div>

        {/* Live Tí & Bà Nội Reaction Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-6 flex items-center gap-3 rounded-[26px] border-2 border-[#FFFFFF] bg-[#FFFDF8]/95 p-3 shadow-[0_12px_24px_-14px_rgba(105,70,53,0.28)]"
        >
          <div className="flex shrink-0 -space-x-3">
            <img
              src="/images/characters/ti.webp"
              alt="Tí"
              className="h-14 w-14 rounded-full border-2 border-white bg-[#FFE8A3] object-cover shadow-sm"
            />
            <img
              src="/images/characters/ba-noi.webp"
              alt="Bà Nội"
              className="h-14 w-14 rounded-full border-2 border-white bg-[#FFD8E5] object-cover shadow-sm"
            />
          </div>
          <div className="relative min-w-0 flex-1 rounded-[18px] bg-[#FFF3DE] px-3.5 py-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={selectedGift?.id ?? "default"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="font-hand text-[18px] leading-snug text-[#694635]"
              >
                “{selectedGift?.tiReaction ?? "Bạn chọn một món quà nha!"}”
              </motion.p>
            </AnimatePresence>
            <p className="mt-0.5 text-[11.5px] font-bold text-[#9C7E69]">
              Lời của Tí khi bạn chọn món quà (chưa phải xác nhận đã nhận tiền)
            </p>
          </div>
        </motion.div>

        {/* 2-Column Gift Grid on Mobile */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
          {GIFTS.map((gift) => (
            <GiftCard
              key={gift.id}
              gift={gift}
              isSelected={selectedGiftId === gift.id}
              isDimmed={selectedGiftId !== "" && selectedGiftId !== gift.id}
              onSelect={handleSelectGift}
            />
          ))}
        </div>

        {/* Custom Amount Input (shown when Món quà bí mật is selected) */}
        <AnimatePresence>
          {selectedGift?.amount === null && (
            <CustomAmount
              value={customAmount}
              error={customAmountError}
              onChange={setCustomAmount}
            />
          )}
        </AnimatePresence>

        {/* Section 06 — Love Message Card & Submit directly below */}
        <motion.div
          id="gui-yeu-thuong"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative mt-9 rounded-[28px] border-2 border-[#DEC5B1] bg-[#FFFDF8] p-5 shadow-[0_16px_32px_-18px_rgba(105,70,53,0.3),0_5px_0_rgba(222,197,177,0.45)] sm:p-7"
        >
          {/* Decorative tape */}
          <div
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-1 rounded-[3px] bg-[#FFE8A3]/90 shadow-sm"
          />

          <LoveMessageForm
            senderName={senderName}
            message={message}
            onSenderNameChange={setSenderName}
            onMessageChange={setMessage}
          />

          <DonationSummary
            selectedGift={selectedGift}
            amount={effectiveAmount}
            senderName={senderName}
            isValid={isAmountValid}
            isSubmitting={isSubmitting}
            onSubmit={() => void handleSubmit()}
          />
        </motion.div>
      </div>

      {/* Dynamic VietQR Bottom Sheet */}
      <QRBottomSheet
        isOpen={isSheetOpen}
        gift={selectedGift}
        amount={effectiveAmount}
        referenceCode={referenceCode}
        senderName={senderName}
        message={message}
        saveStatus={saveStatus}
        onClose={() => setIsSheetOpen(false)}
        onChangeGift={() => {
          setIsSheetOpen(false);
          document.getElementById("tang-qua")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
    </section>
  );
}
