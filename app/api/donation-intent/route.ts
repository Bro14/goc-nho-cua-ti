import { NextRequest, NextResponse } from "next/server";
import { GIFTS } from "@/config/gifts";
import { insertDonationIntentServer } from "@/lib/supabase";
import { validateDonationIntent } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 12;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";

  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        saved: false,
        error: "Bạn gửi hơi nhanh rồi, đợi một xíu rồi thử lại nha!",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, saved: false, error: "Dữ liệu gửi lên chưa hợp lệ." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, saved: false, error: "Dữ liệu gửi lên chưa hợp lệ." },
      { status: 400 }
    );
  }

  const allowedGiftIds = GIFTS.map((g) => g.id);
  const validated = validateDonationIntent(body as Record<string, unknown>, allowedGiftIds);

  if (!validated.ok) {
    return NextResponse.json(
      { ok: false, saved: false, error: validated.error },
      { status: 400 }
    );
  }

  const result = await insertDonationIntentServer({
    reference_code: validated.data.referenceCode,
    sender_name: validated.data.senderName,
    message: validated.data.message,
    gift_id: validated.data.giftId,
    amount: validated.data.amount,
    payment_status: "pending",
  });

  if (result.saved) {
    return NextResponse.json({
      ok: true,
      saved: true,
      referenceCode: validated.data.referenceCode,
      paymentStatus: "pending",
    });
  }

  if (result.reason === "not_configured") {
    return NextResponse.json({
      ok: true,
      saved: false,
      reason: "not_configured",
      referenceCode: validated.data.referenceCode,
      message:
        "Lời nhắn chưa được gửi tới Tí vì chưa kết nối máy chủ lưu trữ. Bạn vẫn có thể quét QR để ủng hộ, hoặc sao chép lời nhắn gửi riêng cho Tí nha!",
    });
  }

  return NextResponse.json(
    {
      ok: true,
      saved: false,
      reason: "error",
      referenceCode: validated.data.referenceCode,
      message:
        "Tí chưa lưu được lời nhắn lúc này. Bạn vẫn có thể quét QR hoặc sao chép lời nhắn để gửi riêng cho Tí nha!",
    },
    { status: 200 }
  );
}
