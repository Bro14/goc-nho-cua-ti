import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 8;
const attempts = new Map<string, { count: number; resetAt: number }>();

function checkLoginLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = attempts.get(ip);
  if (!bucket || now > bucket.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (bucket.count >= MAX_ATTEMPTS) return false;
  bucket.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

  if (!checkLoginLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Thử sai hơi nhiều rồi, đợi 1 phút rồi đăng nhập lại nha!" },
      { status: 429 }
    );
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { username?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu đăng nhập chưa hợp lệ." },
      { status: 400 }
    );
  }

  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.json(
      { ok: false, error: "Sai tài khoản hoặc mật khẩu." },
      { status: 401 }
    );
  }

  const token = createSessionToken(username.trim());
  const response = NextResponse.json({ ok: true, username: username.trim() });
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24, // 24 giờ
  });

  return response;
}
