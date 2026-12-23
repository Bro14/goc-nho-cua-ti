"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Copy,
  Check,
  Download,
  RefreshCw,
  ExternalLink,
  AlertCircle,
  Info,
  Gift,
} from "lucide-react";
import { BANK_CONFIG } from "@/config/site";
import type { GiftItem } from "@/config/gifts";
import { formatVND } from "@/lib/currency";
import { buildVietQRUrl, normalizeTransferContent } from "@/lib/vietqr";

interface QRBottomSheetProps {
  isOpen: boolean;
  gift: GiftItem | null;
  amount: number | null;
  referenceCode: string;
  senderName: string;
  message: string;
  saveStatus: {
    checked: boolean;
    saved: boolean;
    note?: string;
  };
  onClose: () => void;
  onChangeGift: () => void;
}

export function QRBottomSheet({
  isOpen,
  gift,
  amount,
  referenceCode,
  senderName,
  message,
  saveStatus,
  onClose,
  onChangeGift,
}: QRBottomSheetProps) {
  const [imgLoading, setImgLoading] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [retrySeed, setRetrySeed] = useState(0);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [downloadHint, setDownloadHint] = useState<string | null>(null);

  const transferContent = normalizeTransferContent(message, referenceCode, senderName);
  const qrUrl =
    amount && referenceCode
      ? buildVietQRUrl(amount, referenceCode, message, senderName)
      : null;
  const qrSrc = qrUrl
    ? retrySeed > 0
      ? `${qrUrl}&_r=${retrySeed}`
      : qrUrl
    : null;

  useEffect(() => {
    if (isOpen) {
      setImgLoading(true);
      setImgError(false);
      setDownloadHint(null);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, qrUrl]);

  const copyText = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback for restricted in-app webviews
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const handleSaveQR = async () => {
    if (!qrUrl) return;
    setDownloadHint(null);
    try {
      const response = await fetch(qrUrl);
      if (!response.ok) throw new Error("fetch failed");
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `vietqr-goc-nho-cua-ti-${amount ?? ""}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      setDownloadHint("Đã tải mã QR! Nếu dùng iPhone/TikTok không thấy file, bạn nhấn giữ ảnh QR để lưu nha.");
    } catch {
      setDownloadHint(
        "Trình duyệt này chưa cho tải trực tiếp. Bạn nhấn giữ vào ảnh QR hoặc bấm \"Mở ảnh QR\" bên dưới để lưu nha!"
      );
    }
  };

  const handleCopyMessage = () => {
    const textToCopy = [
      senderName.trim() ? `ID TikTok: ${senderName.trim()}` : "ID TikTok: Một người bạn",
      gift ? `Món quà: ${gift.name} (${amount ? formatVND(amount) : ""})` : "",
      message.trim() ? `Lời nhắn: ${message.trim()}` : "",
      `Mã tham chiếu: ${referenceCode}`,
    ]
      .filter(Boolean)
      .join("\n");
    void copyText(textToCopy, "message");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-sheet-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#3B261C]/55 backdrop-blur-xs"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.9 }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 500) {
                onClose();
              }
            }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-[460px] flex-col rounded-t-[32px] border-t-2 border-x-2 border-[#E6CFC0] bg-[#FFFDF8] shadow-2xl sm:rounded-[32px] sm:border-2"
          >
            {/* Drag handle + Close */}
            <div className="relative flex shrink-0 items-center justify-center pb-1 pt-3">
              <div className="h-1.5 w-12 rounded-full bg-[#E0C7B5]" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng mã QR"
                className="absolute right-4 top-2.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E6CFC0] bg-white text-[#694635] shadow-sm hover:bg-[#FFF0F5]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Scrollable inner body */}
            <div className="flex-1 overflow-y-auto px-5 pb-7 pt-2">
              {/* Header with Tí holding love */}
              <div className="text-center">
                <div className="mx-auto mb-2 flex items-center justify-center gap-2">
                  <img
                    src="/images/characters/ti.webp"
                    alt="Tí cảm ơn bạn"
                    className="h-14 w-14 rounded-full border-2 border-[#FFE8A3] object-cover shadow-sm"
                  />
                  {gift && (
                    <img
                      src={gift.image}
                      alt={gift.name}
                      className="h-14 w-14 rounded-2xl border-2 border-[#FFD8E5] bg-[#FFF8ED] object-contain p-0.5 shadow-sm"
                    />
                  )}
                </div>

                <h3
                  id="qr-sheet-title"
                  className="font-display text-[25px] font-extrabold leading-tight text-[#694635]"
                >
                  Món quà nhỏ, niềm vui to!
                </h3>
                <p className="mt-1 text-[14.5px] font-semibold text-[#745646]">
                  Bạn quét mã bên dưới để gửi món quà này cho Tí nha!
                </p>
              </div>

              {/* Selected Gift & Amount Pill */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-[20px] border border-[#F2C6D5] bg-[#FFF3F7] px-4 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-extrabold text-[#694635]">
                    {gift?.name ?? "Món quà dành cho Tí"}
                  </p>
                  <p className="text-[12.5px] font-semibold text-[#8B6A55]">
                    ID TikTok: {senderName.trim() || "Một người bạn"}
                  </p>
                </div>
                <p className="shrink-0 font-display text-[22px] font-extrabold text-[#EB5D7F]">
                  {amount ? formatVND(amount) : "—"}
                </p>
              </div>

              {/* Clean Scannable QR Container — strictly white, unobstructed, zero stickers over QR */}
              <div className="mx-auto mt-4 flex w-full max-w-[300px] flex-col items-center rounded-[24px] border-2 border-[#E6CFC0] bg-white p-3 shadow-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-[#141ED2] px-2 py-0.5 text-[11px] font-black tracking-wide text-white">
                    MB
                  </span>
                  <span className="text-[13.5px] font-extrabold text-[#2A3342]">
                    {BANK_CONFIG.bankName} • VietQR
                  </span>
                </div>

                {qrSrc && !imgError ? (
                  <div className="relative flex min-h-[260px] w-full items-center justify-center bg-white">
                    {imgLoading && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-[#FFFDF8]">
                        <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#FFD8E5] border-t-[#FF809D]" />
                        <p className="text-[13px] font-bold text-[#8B6A55]">
                          Đang tạo mã QR động...
                        </p>
                      </div>
                    )}
                    <img
                      src={qrSrc}
                      alt={`Mã VietQR chuyển khoản ${amount ? formatVND(amount) : ""} tới MB Bank ${BANK_CONFIG.accountNumber}`}
                      onLoad={() => setImgLoading(false)}
                      onError={() => {
                        setImgLoading(false);
                        setImgError(true);
                      }}
                      className="h-auto w-[260px] max-w-full rounded-lg bg-white object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex min-h-[220px] w-full flex-col items-center justify-center gap-2.5 rounded-xl bg-[#FFF8ED] p-4 text-center">
                    <AlertCircle className="h-8 w-8 text-[#C94463]" />
                    <p className="text-[14px] font-bold text-[#694635]">
                      Chưa tải được ảnh QR từ VietQR.
                    </p>
                    <p className="text-[13px] text-[#745646]">
                      Bạn vẫn có thể chuyển khoản thủ công bằng thông tin bên dưới.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        setImgLoading(true);
                        setRetrySeed((s) => s + 1);
                      }}
                      className="btn-sticker mt-1 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#DEC5B1] bg-white px-4 py-1.5 text-[13.5px] font-bold text-[#694635]"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Thử tải lại QR
                    </button>
                  </div>
                )}
              </div>

              {/* Manual Bank Info Card */}
              <div className="mt-4 space-y-2.5 rounded-[22px] border border-[#E6CFC0] bg-[#FFF8ED] p-4 text-[14.5px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#8B6A55]">Ngân hàng</span>
                  <span className="font-extrabold text-[#694635]">
                    {BANK_CONFIG.bankName} ({BANK_CONFIG.bankCode})
                  </span>
                </div>

                {BANK_CONFIG.accountName.trim() && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#8B6A55]">Chủ tài khoản</span>
                    <span className="font-extrabold text-[#694635]">
                      {BANK_CONFIG.accountName}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[12.5px] font-semibold text-[#8B6A55]">
                      Số tài khoản
                    </span>
                    <span className="font-mono text-[17px] font-extrabold tracking-wide text-[#694635]">
                      {BANK_CONFIG.accountNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(BANK_CONFIG.accountNumber, "account")}
                    className="btn-sticker inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#DEC5B1] bg-white px-3.5 text-[13px] font-bold text-[#694635]"
                  >
                    {copiedField === "account" ? (
                      <>
                        <Check className="h-4 w-4 text-[#2C8A7A]" />
                        Đã chép
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Sao chép
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-dashed border-[#DEC5B1] pt-2.5">
                  <div className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold text-[#8B6A55]">
                      Nội dung chuyển khoản{" "}
                      {senderName.trim() || message.trim()
                        ? "(từ ID TikTok & lời nhắn)"
                        : ""}
                    </span>
                    <span className="break-words font-mono text-[15px] font-extrabold tracking-wide text-[#EB5D7F]">
                      {transferContent}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(transferContent, "ref")}
                    className="btn-sticker inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#DEC5B1] bg-white px-3.5 text-[13px] font-bold text-[#694635]"
                  >
                    {copiedField === "ref" ? (
                      <>
                        <Check className="h-4 w-4 text-[#2C8A7A]" />
                        Đã chép
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Sao chép
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Honest Message Storage Notice */}
              {saveStatus.checked && !saveStatus.saved && (
                <div className="mt-3 rounded-[18px] border border-[#EED08E] bg-[#FFF8E4] p-3 text-[13px] font-medium leading-relaxed text-[#694635]">
                  <div className="flex items-start gap-2">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C8844A]" />
                    <div className="flex-1">
                      <p>
                        {saveStatus.note ||
                          "Lời nhắn chưa được lưu lên máy chủ nên Tí chưa đọc được tự động. Bạn có thể sao chép lời nhắn để gửi riêng cho Tí nha!"}
                      </p>
                      {(message.trim() || senderName.trim()) && (
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="mt-2 inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E0C37C] bg-white px-3 py-1 text-[12.5px] font-bold text-[#694635]"
                        >
                          {copiedField === "message" ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#2C8A7A]" />
                              Đã sao chép lời nhắn
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Sao chép lời nhắn
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {saveStatus.checked && saveStatus.saved && (
                <div className="mt-3 rounded-[18px] border border-[#B7DAA8] bg-[#EEF8EA] p-3 text-[13px] font-semibold text-[#3C6635]">
                  Lời nhắn đã được gửi riêng tới Tí (mã: {referenceCode}). Trạng thái giao dịch hiện đang chờ chuyển khoản.
                </div>
              )}

              {/* Mobile Guidance */}
              <p className="mt-3 text-center text-[13px] font-medium leading-relaxed text-[#745646]">
                Nếu bạn đang dùng điện thoại, hãy lưu mã QR về máy, mở ứng dụng ngân hàng và chọn quét QR từ thư viện ảnh nha!
              </p>

              {/* Action Buttons */}
              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => void handleSaveQR()}
                  disabled={!qrUrl}
                  className="btn-pink flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[22px] bg-[#FF809D] px-4 py-2.5 text-[15px] font-extrabold text-white"
                >
                  <Download className="h-4.5 w-4.5" />
                  Lưu mã QR về máy
                </button>

                {downloadHint && (
                  <p className="text-center text-[12.5px] font-semibold text-[#B34B72]">
                    {downloadHint}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => void copyText(BANK_CONFIG.accountNumber, "accountBtn")}
                    className="btn-sticker flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-[20px] border-2 border-[#DEC5B1] bg-white px-3 text-[13.5px] font-bold text-[#694635]"
                  >
                    {copiedField === "accountBtn" ? (
                      <>
                        <Check className="h-4 w-4 text-[#2C8A7A]" />
                        Đã chép STK
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Chép số TK
                      </>
                    )}
                  </button>

                  {qrUrl ? (
                    <a
                      href={qrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-sticker flex min-h-[46px] items-center justify-center gap-1.5 rounded-[20px] border-2 border-[#DEC5B1] bg-[#FFF8ED] px-3 text-[13.5px] font-bold text-[#694635]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Mở ảnh QR
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={onChangeGift}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[20px] px-4 py-2 text-[14px] font-bold text-[#8B6A55] underline-offset-4 hover:text-[#694635] hover:underline"
                >
                  <Gift className="h-4 w-4" />
                  Thay đổi món quà
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
