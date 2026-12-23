"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  X,
  Copy,
  Check,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Info,
  Gift,
} from "lucide-react";
import type { HonorRow } from "@/lib/honors-store";
import type { HonorItem } from "@/config/honors";

const GIFT_PRESETS = [
  "Đóa bông (10k)",
  "Ổ bánh mì (20k)",
  "Ly trà sữa (50k)",
  "Mâm cơm (100k)",
  "Tiếp sức (500k)",
  "Món quà bí mật",
];

function todayLabel(): string {
  const now = new Date();
  const d = String(now.getDate()).padStart(2, "0");
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${d}/${m}/${now.getFullYear()}`;
}

export function TiAdminClient({
  initialAuthenticated,
  initialSupabaseConfigured,
}: {
  initialAuthenticated: boolean;
  initialSupabaseConfigured: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [supabaseConfigured, setSupabaseConfigured] = useState(initialSupabaseConfigured);

  // Login form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Honors list & form state
  const [honors, setHonors] = useState<HonorRow[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [tiktokId, setTiktokId] = useState("");
  const [giftLabel, setGiftLabel] = useState("Ly trà sữa (50k)");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState(todayLabel());
  const [badge, setBadge] = useState<NonNullable<HonorItem["badge"]>>("heart");
  const [featured, setFeatured] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [submitNote, setSubmitNote] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const loadHonors = async () => {
    setLoadingList(true);
    try {
      const res = await fetch("/api/tiadmin/honors", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        honors?: HonorRow[];
        supabaseConfigured?: boolean;
      };
      if (data.ok && Array.isArray(data.honors)) {
        setHonors(data.honors);
      }
      if (typeof data.supabaseConfigured === "boolean") {
        setSupabaseConfigured(data.supabaseConfigured);
      }
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      void loadHonors();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/tiadmin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Đăng nhập không thành công.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
    } catch {
      setLoginError("Không kết nối được máy chủ đăng nhập.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/tiadmin/logout", { method: "POST" });
    setAuthenticated(false);
    setHonors([]);
  };

  const normalizedId = tiktokId.trim().replace(/^@+/, "");
  const displayId = normalizedId ? `@${normalizedId}` : "@ten_tiktok_cua_ban";

  const generatedSnippet = `{
  id: "hon-${Date.now().toString().slice(-5)}",
  tiktokId: ${JSON.stringify(displayId)},
  giftLabel: ${JSON.stringify(giftLabel.trim() || "Tùy tâm")},
  message: ${JSON.stringify(message.trim())},
  date: ${JSON.stringify(date.trim() || todayLabel())},
  badge: ${JSON.stringify(badge)},
  featured: ${featured},
},`;

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(generatedSnippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const startEdit = (item: HonorRow) => {
    setEditingId(item.id);
    setTiktokId((item.tiktokId || item.name || "").replace(/^@+/, ""));
    setGiftLabel(item.giftLabel || "");
    setMessage(item.message || "");
    setDate(item.date || todayLabel());
    setBadge(item.badge || "heart");
    setFeatured(Boolean(item.featured));
    setSubmitError(null);
    setSubmitNote(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTiktokId("");
    setGiftLabel("Ly trà sữa (50k)");
    setMessage("");
    setDate(todayLabel());
    setBadge("heart");
    setFeatured(false);
    setSubmitError(null);
    setSubmitNote(null);
  };

  const handleAddHonor = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitNote(null);

    if (!normalizedId) {
      setSubmitError("Vui lòng nhập ID TikTok của người ủng hộ.");
      return;
    }
    if (!giftLabel.trim()) {
      setSubmitError("Vui lòng nhập món quà đã gửi.");
      return;
    }

    setSubmitting(true);
    try {
      const isEditing = Boolean(editingId);
      const res = await fetch("/api/tiadmin/honors", {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isEditing ? { id: editingId } : {}),
          tiktokId: `@${normalizedId}`,
          giftLabel: giftLabel.trim(),
          message: message.trim(),
          date: date.trim() || todayLabel(),
          badge,
          featured,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        saved?: boolean;
        reason?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setSubmitError(data.error || "Chưa lưu được.");
        return;
      }

      if (isEditing) {
        setSubmitNote("Đã cập nhật lời chúc và thông tin lên /vinhdanh!");
        setEditingId(null);
        setTiktokId("");
        setMessage("");
        setFeatured(false);
        await loadHonors();
      } else if (data.saved) {
        setSubmitNote("Đã lưu trực tiếp lên bảng vàng /vinhdanh!");
        setTiktokId("");
        setMessage("");
        setFeatured(false);
        await loadHonors();
      } else {
        setSubmitNote(
          "Chưa kết nối Supabase nên chưa lưu trực tiếp lên server được. Bạn bấm “Copy đoạn code” bên dưới rồi dán vào config/honors.ts nha!"
        );
      }
    } catch {
      setSubmitError("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn chắc chắn muốn xóa mục này khỏi /vinhdanh?")) return;
    const res = await fetch(`/api/tiadmin/honors?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadHonors();
    }
  };

  if (!authenticated) {
    return (
      <main
        className="paper-bg flex min-h-screen items-center justify-center px-5 py-10"
        style={{
          background:
            "linear-gradient(180deg, #CFE8FF 0%, #FFF8ED 45%, #FFE6EE 100%)",
        }}
      >
        <div className="w-full max-w-[400px] rounded-[30px] border-2 border-[#DEC5B1] bg-[#FFFDF8] p-7 shadow-[0_18px_36px_-18px_rgba(105,70,53,0.28)]">
          <div className="mb-5 text-center">
            <img
              src="/images/characters/ti.webp"
              alt="Tí"
              className="mx-auto mb-3 h-20 w-20 rounded-full border-4 border-white bg-[#FFE8A3] object-cover shadow-md"
            />
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] px-3 py-0.5 text-[12px] font-bold text-[#B34B72]">
              <Lock className="h-3.5 w-3.5" />
              Khu vực riêng của chủ kênh
            </span>
            <h1 className="mt-2 font-display text-[28px] font-extrabold text-[#694635]">
              Đăng nhập Ti Admin
            </h1>
          </div>

          <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="mb-1 block text-[14px] font-extrabold text-[#694635]"
              >
                Tài khoản
              </label>
              <input
                id="admin-user"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tài khoản"
                className="min-h-[48px] w-full rounded-[16px] border-2 border-[#DEC5B1] bg-white px-4 text-[16px] font-semibold text-[#694635] outline-none focus:border-[#FF809D]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="mb-1 block text-[14px] font-extrabold text-[#694635]"
              >
                Mật khẩu
              </label>
              <input
                id="admin-pass"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu"
                className="min-h-[48px] w-full rounded-[16px] border-2 border-[#DEC5B1] bg-white px-4 text-[16px] font-semibold text-[#694635] outline-none focus:border-[#FF809D]"
              />
            </div>

            {loginError && (
              <p className="rounded-xl bg-[#FFF0F5] px-3 py-2 text-center text-[13.5px] font-bold text-[#C94463]">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="btn-pink flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-[22px] bg-[#FF809D] font-display text-[18px] font-extrabold text-white"
            >
              <ShieldCheck className="h-5 w-5" />
              <span>{loggingIn ? "Đang kiểm tra..." : "Đăng nhập"}</span>
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#8B6A55] hover:text-[#694635]"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay về trang chủ
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="paper-bg min-h-screen px-4 py-8 sm:px-6"
      style={{
        background:
          "linear-gradient(180deg, #E7F4FF 0%, #FFF8ED 35%, #FFF0F5 100%)",
      }}
    >
      <div className="mx-auto max-w-[780px] space-y-6">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-[26px] border-2 border-[#DEC5B1] bg-[#FFFDF8] p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <img
              src="/images/characters/ti.webp"
              alt="Tí"
              className="h-12 w-12 rounded-full border-2 border-[#FFE8A3] object-cover"
            />
            <div>
              <h1 className="font-display text-[22px] font-extrabold leading-tight text-[#694635]">
                Quản lý Góc Tri Ân
              </h1>
              <p className="text-[12.5px] font-semibold text-[#8B6A55]">
                {supabaseConfigured
                  ? "Đã kết nối Supabase — thêm/xóa lưu trực tiếp"
                  : "Chế độ tạo nhanh snippet cho config/honors.ts"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/vinhdanh"
              className="btn-sticker inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#DEC5B1] bg-[#FFF8E4] px-4 text-[13.5px] font-bold text-[#694635]"
            >
              <Sparkles className="h-4 w-4 text-[#EB5D7F]" />
              Xem /vinhdanh
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="btn-sticker inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[#DEC5B1] bg-white px-4 text-[13.5px] font-bold text-[#694635]"
            >
              <LogOut className="h-4 w-4" />
              Thoát
            </button>
          </div>
        </header>

        {/* Honest Supabase status note */}
        {!supabaseConfigured && (
          <div className="rounded-[22px] border-2 border-[#EED08E] bg-[#FFF8E4] p-4 text-[13.5px] font-medium leading-relaxed text-[#694635]">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C8844A]" />
              <p>
                Hiện chưa gắn biến môi trường <strong>Supabase</strong> trên Netlify, nên dữ liệu chưa lưu trực tiếp lên web được. Bạn cứ điền form bên dưới → bấm <strong>Copy đoạn code</strong> rồi dán vào file <code>config/honors.ts</code> trên GitHub (hoặc gắn Supabase để thêm trực tiếp tại đây).
              </p>
            </div>
          </div>
        )}

        {/* Add Honor Form */}
        <section className="rounded-[28px] border-2 border-[#DEC5B1] bg-[#FFFDF8] p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-[22px] font-extrabold text-[#694635]">
              {editingId ? (
                <Pencil className="h-5 w-5 text-[#2C8A7A]" />
              ) : (
                <Plus className="h-5 w-5 text-[#EB5D7F]" />
              )}
              {editingId ? "Sửa lời chúc & thông tin" : "Thêm người vinh danh mới"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DEC5B1] bg-white px-3 py-1 text-[12.5px] font-bold text-[#8B6A55]"
              >
                <X className="h-3.5 w-3.5" />
                Hủy sửa
              </button>
            )}
          </div>

          <form onSubmit={(e) => void handleAddHonor(e)} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[13.5px] font-extrabold text-[#694635]">
                  ID TikTok *
                </label>
                <input
                  type="text"
                  required
                  value={tiktokId}
                  onChange={(e) => setTiktokId(e.target.value)}
                  placeholder="@ten_tiktok_cua_ban"
                  className="min-h-[46px] w-full rounded-[16px] border-2 border-[#DEC5B1] bg-white px-3.5 text-[15px] font-semibold text-[#694635] outline-none focus:border-[#FF809D]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13.5px] font-extrabold text-[#694635]">
                  Ngày
                </label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="23/12/2026"
                  className="min-h-[46px] w-full rounded-[16px] border-2 border-[#DEC5B1] bg-white px-3.5 text-[15px] font-semibold text-[#694635] outline-none focus:border-[#FF809D]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[13.5px] font-extrabold text-[#694635]">
                Món quà đã gửi *
              </label>
              <input
                type="text"
                required
                value={giftLabel}
                onChange={(e) => setGiftLabel(e.target.value)}
                placeholder="Ví dụ: Ly trà sữa (50k)"
                className="min-h-[46px] w-full rounded-[16px] border-2 border-[#DEC5B1] bg-white px-3.5 text-[15px] font-semibold text-[#694635] outline-none focus:border-[#FF809D]"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {GIFT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGiftLabel(preset)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[12.5px] font-bold ${
                      giftLabel === preset
                        ? "border-[#EB5D7F] bg-[#FFD8E5] text-[#8E2F49]"
                        : "border-[#E6CFC0] bg-[#FFF8ED] text-[#694635]"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[13.5px] font-extrabold text-[#694635]">
                Lời nhắn
              </label>
              <textarea
                rows={2}
                maxLength={200}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ví dụ: Chúc Tí và bà luôn mạnh khỏe nha!"
                className="w-full resize-none rounded-[16px] border-2 border-[#DEC5B1] bg-white px-3.5 py-2.5 text-[15px] font-semibold text-[#694635] outline-none focus:border-[#FF809D]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div>
                <label className="mr-2 text-[13.5px] font-extrabold text-[#694635]">
                  Biểu tượng:
                </label>
                <select
                  value={badge}
                  onChange={(e) =>
                    setBadge(e.target.value as NonNullable<HonorItem["badge"]>)
                  }
                  className="rounded-[12px] border-2 border-[#DEC5B1] bg-white px-3 py-1.5 text-[14px] font-bold text-[#694635]"
                >
                  <option value="heart">Trái tim</option>
                  <option value="vip">Vương miện (VIP)</option>
                  <option value="star">Ngôi sao</option>
                  <option value="flower">Bông hoa</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-[14px] font-bold text-[#694635]">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4.5 w-4.5 accent-[#FF809D]"
                />
                Nổi bật ở khung vàng “Cảm ơn đặc biệt”
              </label>
            </div>

            {submitError && (
              <p className="text-[13.5px] font-bold text-[#C94463]">{submitError}</p>
            )}
            {submitNote && (
              <p className="rounded-xl bg-[#EEF8EA] px-3 py-2 text-[13.5px] font-bold text-[#355E2E]">
                {submitNote}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="btn-pink inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[20px] bg-[#FF809D] px-6 font-display text-[17px] font-extrabold text-white"
              >
                {editingId ? (
                  <Pencil className="h-4.5 w-4.5" />
                ) : (
                  <Plus className="h-4.5 w-4.5" />
                )}
                {editingId
                  ? "Cập nhật lời chúc"
                  : supabaseConfigured
                  ? "Lưu lên /vinhdanh"
                  : "Kiểm tra & Tạo"}
              </button>

              <button
                type="button"
                onClick={() => void handleCopySnippet()}
                className="btn-sticker inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[20px] border-2 border-[#DEC5B1] bg-white px-5 text-[14px] font-extrabold text-[#694635]"
              >
                {copiedSnippet ? (
                  <>
                    <Check className="h-4 w-4 text-[#2C8A7A]" />
                    Đã copy code!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy đoạn code
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Ready-to-paste snippet preview */}
          <pre className="mt-4 overflow-x-auto rounded-[16px] bg-[#3B2E2A] p-3.5 text-[12.5px] leading-relaxed text-[#FFE8A3]">
            {generatedSnippet}
          </pre>
        </section>

        {/* Current Honors List */}
        <section className="rounded-[28px] border-2 border-[#DEC5B1] bg-[#FFFDF8] p-5 shadow-sm sm:p-6">
          <h2 className="mb-3 font-display text-[21px] font-extrabold text-[#694635]">
            Danh sách đang hiện trên /vinhdanh ({honors.length})
          </h2>

          {loadingList ? (
            <p className="text-[14px] font-semibold text-[#8B6A55]">Đang tải...</p>
          ) : honors.length === 0 ? (
            <p className="text-[14px] font-semibold text-[#8B6A55]">
              Chưa có người vinh danh nào.
            </p>
          ) : (
            <div className="space-y-3">
              {honors.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-[18px] border border-[#E6CFC0] bg-[#FFF8ED] p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-[17px] font-extrabold text-[#694635]">
                        {item.tiktokId || item.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD8E5] px-2.5 py-0.5 text-[12px] font-bold text-[#8E2F49]">
                        <Gift className="h-3 w-3" />
                        {item.giftLabel}
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#8B6A55]">
                        {item.source === "supabase" ? "Supabase" : "config/honors.ts"}
                      </span>
                    </div>
                    {item.message && (
                      <p className="mt-1 font-hand text-[16px] text-[#543D32]">
                        “{item.message}”
                      </p>
                    )}
                    {item.date && (
                      <p className="mt-0.5 text-[11.5px] font-semibold text-[#9C7E69]">
                        {item.date}
                      </p>
                    )}
                  </div>

                  {item.source === "supabase" && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        aria-label="Sửa"
                        title="Sửa lời chúc & thông tin"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#B7DAA8] bg-white text-[#2C8A7A] hover:bg-[#EEF8EA]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(item.id)}
                        aria-label="Xóa"
                        title="Xóa"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F2C6D5] bg-white text-[#C94463] hover:bg-[#FFF0F5]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
