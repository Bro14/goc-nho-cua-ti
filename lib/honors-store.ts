import { HONORS, type HonorItem } from "@/config/honors";
import { isSupabaseServerConfigured } from "@/lib/supabase";

export interface HonorRow extends HonorItem {
  source: "supabase" | "static";
}

function getSupabaseEnv() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, "") ?? "",
    serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "",
  };
}

export async function fetchSupabaseHonors(): Promise<HonorRow[]> {
  if (!isSupabaseServerConfigured()) return [];
  const { url, serviceKey } = getSupabaseEnv();

  try {
    const res = await fetch(
      `${url}/rest/v1/honors?select=id,tiktok_id,name,gift_label,message,display_date,badge,featured,created_at&order=created_at.desc`,
      {
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      id: string;
      tiktok_id: string | null;
      name: string | null;
      gift_label: string;
      message: string | null;
      display_date: string | null;
      badge: HonorItem["badge"] | null;
      featured: boolean | null;
    }>;

    return rows.map((r) => ({
      id: r.id,
      tiktokId: r.tiktok_id || undefined,
      name: r.name || undefined,
      giftLabel: r.gift_label,
      message: r.message || undefined,
      date: r.display_date || undefined,
      badge: r.badge || "heart",
      featured: Boolean(r.featured),
      source: "supabase",
    }));
  } catch {
    return [];
  }
}

export async function getHonorsCombined(): Promise<HonorRow[]> {
  const staticRows: HonorRow[] = HONORS.map((item) => ({
    ...item,
    source: "static",
  }));
  const dbRows = await fetchSupabaseHonors();
  return [...dbRows, ...staticRows];
}

export async function createSupabaseHonor(input: {
  tiktokId: string;
  giftLabel: string;
  message: string;
  date: string;
  badge: NonNullable<HonorItem["badge"]>;
  featured: boolean;
}): Promise<{ ok: true; id?: string } | { ok: false; error: string }> {
  if (!isSupabaseServerConfigured()) {
    return { ok: false, error: "Supabase chưa được cấu hình." };
  }
  const { url, serviceKey } = getSupabaseEnv();

  try {
    const res = await fetch(`${url}/rest/v1/honors`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        tiktok_id: input.tiktokId,
        gift_label: input.giftLabel,
        message: input.message,
        display_date: input.date,
        badge: input.badge,
        featured: input.featured,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      return { ok: false, error: `Không lưu được lên Supabase (HTTP ${res.status}).` };
    }
    const created = (await res.json()) as Array<{ id?: string }>;
    return { ok: true, id: created[0]?.id };
  } catch {
    return { ok: false, error: "Lỗi kết nối khi lưu lên Supabase." };
  }
}

export async function updateSupabaseHonor(
  id: string,
  input: {
    tiktokId: string;
    giftLabel: string;
    message: string;
    date: string;
    badge: NonNullable<HonorItem["badge"]>;
    featured: boolean;
  }
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSupabaseServerConfigured()) {
    return { ok: false, error: "Supabase chưa được cấu hình." };
  }
  const { url, serviceKey } = getSupabaseEnv();

  try {
    const res = await fetch(`${url}/rest/v1/honors?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
      body: JSON.stringify({
        tiktok_id: input.tiktokId,
        gift_label: input.giftLabel,
        message: input.message,
        display_date: input.date,
        badge: input.badge,
        featured: input.featured,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      return { ok: false, error: `Không cập nhật được (HTTP ${res.status}).` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Lỗi kết nối khi cập nhật." };
  }
}

export async function deleteSupabaseHonor(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSupabaseServerConfigured()) {
    return { ok: false, error: "Supabase chưa được cấu hình." };
  }
  const { url, serviceKey } = getSupabaseEnv();

  try {
    const res = await fetch(`${url}/rest/v1/honors?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
      cache: "no-store",
    });
    if (!res.ok) {
      return { ok: false, error: `Không xóa được (HTTP ${res.status}).` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Lỗi kết nối khi xóa." };
  }
}
