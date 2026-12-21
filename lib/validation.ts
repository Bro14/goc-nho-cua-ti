import { DONATION_LIMITS } from "@/config/site";

export interface DonationIntentInput {
  senderName?: string;
  message?: string;
  giftId: string;
  amount: number;
  referenceCode?: string;
}

export interface ValidatedDonationIntent {
  senderName: string;
  message: string;
  giftId: string;
  amount: number;
  referenceCode: string;
}

export function sanitizePlainText(value: string, maxLength: number): string {
  return value
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidAmount(amount: unknown): amount is number {
  if (typeof amount !== "number") return false;
  if (!Number.isInteger(amount)) return false;
  return amount >= DONATION_LIMITS.minAmount && amount <= DONATION_LIMITS.maxAmount;
}

export function validateDonationIntent(
  input: Partial<DonationIntentInput>,
  allowedGiftIds: string[]
): { ok: true; data: ValidatedDonationIntent } | { ok: false; error: string } {
  const giftId = typeof input.giftId === "string" ? input.giftId.trim() : "";
  if (!giftId || !allowedGiftIds.includes(giftId)) {
    return { ok: false, error: "Món quà bạn chọn không hợp lệ." };
  }

  if (!isValidAmount(input.amount)) {
    return {
      ok: false,
      error: `Số tiền cần là số nguyên từ 1.000đ trở lên nha.`,
    };
  }

  const rawName = typeof input.senderName === "string" ? input.senderName : "";
  const cleanedName = sanitizePlainText(rawName, DONATION_LIMITS.maxNameLength);
  const senderName = cleanedName || "Một người bạn";

  const rawMessage = typeof input.message === "string" ? input.message : "";
  const message = sanitizePlainText(rawMessage, DONATION_LIMITS.maxMessageLength);

  const rawRef = typeof input.referenceCode === "string" ? input.referenceCode : "";
  const referenceCode = rawRef
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 20);

  if (!referenceCode || !/^TI [A-Z0-9]{4,10}$/.test(referenceCode)) {
    return { ok: false, error: "Mã tham chiếu không hợp lệ." };
  }

  return {
    ok: true,
    data: {
      senderName,
      message,
      giftId,
      amount: input.amount,
      referenceCode,
    },
  };
}
