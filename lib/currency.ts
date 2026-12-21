const vndFormatter = new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: 0,
});

export function formatVND(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) return "0đ";
  return `${vndFormatter.format(Math.floor(amount))}đ`;
}

export function formatNumberInput(amount: number | null): string {
  if (!amount || !Number.isFinite(amount) || amount <= 0) return "";
  return vndFormatter.format(Math.floor(amount));
}

export function parseVNDInput(raw: string): number | null {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return null;
  const parsed = Number.parseInt(digits, 10);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) return null;
  return parsed;
}
