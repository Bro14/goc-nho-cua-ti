import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  createSupabaseHonor,
  deleteSupabaseHonor,
  getHonorsCombined,
  updateSupabaseHonor,
} from "@/lib/honors-store";
import { isSupabaseServerConfigured } from "@/lib/supabase";
import { sanitizePlainText } from "@/lib/validation";

const ALLOWED_BADGES = new Set(["vip", "heart", "star", "flower"]);

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const honors = await getHonorsCombined();
  return NextResponse.json({
    ok: true,
    supabaseConfigured: isSupabaseServerConfigured(),
    honors,
  });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const rawId = typeof body.tiktokId === "string" ? body.tiktokId : "";
  const cleanedId = sanitizePlainText(rawId, 40).replace(/^@+/, "");
  const tiktokId = cleanedId ? `@${cleanedId}` : "";
  const giftLabel = sanitizePlainText(
    typeof body.giftLabel === "string" ? body.giftLabel : "",
    50
  );
  const message = sanitizePlainText(
    typeof body.message === "string" ? body.message : "",
    200
  );
  const date = sanitizePlainText(
    typeof body.date === "string" ? body.date : "",
    20
  );
  const rawBadge = typeof body.badge === "string" ? body.badge : "heart";
  const badge = (ALLOWED_BADGES.has(rawBadge) ? rawBadge : "heart") as
    | "vip"
    | "heart"
    | "star"
    | "flower";
  const featured = Boolean(body.featured);

  if (!tiktokId) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng nhập ID TikTok của người ủng hộ." },
      { status: 400 }
    );
  }
  if (!giftLabel) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng chọn hoặc nhập món quà đã gửi." },
      { status: 400 }
    );
  }

  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({
      ok: true,
      saved: false,
      reason: "not_configured",
    });
  }

  const result = await createSupabaseHonor({
    tiktokId,
    giftLabel,
    message,
    date,
    badge,
    featured,
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 500 });
  }

  return NextResponse.json({ ok: true, saved: true, id: result.id });
}

export async function PATCH(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json({ ok: false, error: "Thiếu id cần sửa." }, { status: 400 });
  }

  const rawId = typeof body.tiktokId === "string" ? body.tiktokId : "";
  const cleanedId = sanitizePlainText(rawId, 40).replace(/^@+/, "");
  const tiktokId = cleanedId ? `@${cleanedId}` : "";
  const giftLabel = sanitizePlainText(
    typeof body.giftLabel === "string" ? body.giftLabel : "",
    50
  );
  const message = sanitizePlainText(
    typeof body.message === "string" ? body.message : "",
    200
  );
  const date = sanitizePlainText(
    typeof body.date === "string" ? body.date : "",
    20
  );
  const rawBadge = typeof body.badge === "string" ? body.badge : "heart";
  const badge = (ALLOWED_BADGES.has(rawBadge) ? rawBadge : "heart") as
    | "vip"
    | "heart"
    | "star"
    | "flower";
  const featured = Boolean(body.featured);

  if (!tiktokId) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng nhập ID TikTok." },
      { status: 400 }
    );
  }
  if (!giftLabel) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng nhập món quà đã gửi." },
      { status: 400 }
    );
  }

  const result = await updateSupabaseHonor(id, {
    tiktokId,
    giftLabel,
    message,
    date,
    badge,
    featured,
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const id = request.nextUrl.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ ok: false, error: "Thiếu id cần xóa." }, { status: 400 });
  }

  const result = await deleteSupabaseHonor(id);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
