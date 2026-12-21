import { BANK_CONFIG } from "@/config/site";
import { isValidAmount } from "@/lib/validation";

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateReferenceCode(): string {
  const bytes = new Uint8Array(6);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }

  let suffix = "";
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  }
  return `TI ${suffix}`;
}

export function stripVietnameseDiacritics(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

export function normalizeTransferContent(
  messageOrRef: string,
  fallbackRef = "UNG HO TI"
): string {
  const source = messageOrRef.trim() ? messageOrRef : fallbackRef;
  const ascii = stripVietnameseDiacritics(source);
  const clean = ascii
    .replace(/[^a-zA-Z0-9 .,!?-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 50);

  return clean || fallbackRef || "UNG HO TI";
}

export function buildVietQRUrl(
  amount: number,
  referenceCode: string,
  message?: string
): string | null {
  if (!isValidAmount(amount)) return null;

  const safeAccount = BANK_CONFIG.accountNumber.trim();
  const safeBankCode = BANK_CONFIG.bankCode.trim();
  const params = new URLSearchParams();
  params.set("amount", String(Math.floor(amount)));
  params.set(
    "addInfo",
    normalizeTransferContent(message ?? "", referenceCode)
  );
  if (BANK_CONFIG.accountName.trim()) {
    params.set("accountName", BANK_CONFIG.accountName.trim());
  }

  return `https://img.vietqr.io/image/${encodeURIComponent(safeBankCode)}-${encodeURIComponent(safeAccount)}-compact2.png?${params.toString()}`;
}
