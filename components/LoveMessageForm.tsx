"use client";

import React from "react";
import { DONATION_LIMITS, SITE_CONFIG } from "@/config/site";
import { MessageCircleHeart } from "lucide-react";

interface LoveMessageFormProps {
  senderName: string;
  message: string;
  onSenderNameChange: (val: string) => void;
  onMessageChange: (val: string) => void;
}

export function LoveMessageForm({
  senderName,
  message,
  onSenderNameChange,
  onMessageChange,
}: LoveMessageFormProps) {
  const remaining = DONATION_LIMITS.maxMessageLength - message.length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFD8E5] text-[#C8486B]">
          <MessageCircleHeart className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-[22px] font-extrabold leading-tight text-[#694635]">
            Nhắn gửi đôi lời cho Tí
          </h3>
          <p className="text-[13px] font-medium text-[#8B6A55]">
            Tên và lời nhắn chỉ gửi riêng cho Tí, không hiển thị công khai.
          </p>
        </div>
      </div>

      {/* Sender Name */}
      <div>
        <label
          htmlFor="sender-name-input"
          className="mb-1.5 block text-[14.5px] font-extrabold text-[#694635]"
        >
          Tên của bạn <span className="font-semibold text-[#9C7E69]">(không bắt buộc)</span>
        </label>
        <input
          id="sender-name-input"
          type="text"
          maxLength={DONATION_LIMITS.maxNameLength}
          placeholder="Bạn muốn Tí gọi bạn là gì?"
          value={senderName}
          onChange={(e) => onSenderNameChange(e.target.value)}
          className="min-h-[48px] w-full rounded-[18px] border-2 border-[#DEC5B1] bg-white px-4 text-[16px] font-semibold text-[#694635] outline-none placeholder:font-normal placeholder:text-[#AE927E] focus:border-[#FF809D]"
        />
      </div>

      {/* Message Textarea styled like cozy letter paper */}
      <div>
        <div className="mb-1.5 flex items-baseline justify-between">
          <label
            htmlFor="love-message-textarea"
            className="text-[14.5px] font-extrabold text-[#694635]"
          >
            Lời nhắn gửi yêu thương
          </label>
          <span
            className={`text-[12.5px] font-bold ${
              remaining < 25 ? "text-[#C94463]" : "text-[#9C7E69]"
            }`}
          >
            {message.length}/{DONATION_LIMITS.maxMessageLength}
          </span>
        </div>

        <textarea
          id="love-message-textarea"
          rows={3}
          maxLength={DONATION_LIMITS.maxMessageLength}
          placeholder="Ví dụ: Chúc Tí và bà luôn vui vẻ, nhớ ra video thường xuyên nha!"
          value={message}
          onChange={(e) => onMessageChange(e.target.value.slice(0, DONATION_LIMITS.maxMessageLength))}
          className="letter-lines w-full resize-none rounded-[20px] border-2 border-[#DEC5B1] px-4 py-3 text-[16px] font-semibold leading-[1.6] text-[#694635] outline-none placeholder:font-normal placeholder:text-[#AE927E] focus:border-[#FF809D]"
        />
      </div>

      {/* Quick Suggestion Chips */}
      <div>
        <p className="mb-2 text-[13px] font-bold text-[#8B6A55]">
          Chọn nhanh một lời nhắn:
        </p>
        <div className="flex flex-wrap gap-2">
          {SITE_CONFIG.messageChips.map((chip) => {
            const active = message === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => onMessageChange(chip)}
                className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1 text-[13.5px] font-bold transition-colors ${
                  active
                    ? "border-[#EB5D7F] bg-[#FFD8E5] text-[#8E2F49]"
                    : "border-[#E6CFC0] bg-[#FFF8ED] text-[#694635] hover:bg-[#FFE8A3]/55"
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
