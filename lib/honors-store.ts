import { HONORS, type HonorItem } from "@/config/honors";
import { getNeonSql, isNeonConfigured } from "@/lib/neon";

export interface HonorRow extends HonorItem {
  source: "neon" | "static";
}

export async function fetchDbHonors(): Promise<HonorRow[]> {
  if (!isNeonConfigured()) return [];

  try {
    const sql = getNeonSql();
    const rows = (await sql`
      SELECT id, tiktok_id, name, gift_label, message, display_date, badge, featured
      FROM public.honors
      ORDER BY created_at DESC
    `) as Array<{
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
      id: String(r.id),
      tiktokId: r.tiktok_id || undefined,
      name: r.name || undefined,
      giftLabel: r.gift_label,
      message: r.message || undefined,
      date: r.display_date || undefined,
      badge: r.badge || "heart",
      featured: Boolean(r.featured),
      source: "neon",
    }));
  } catch (err) {
    console.error("[neon] fetch honors failed:", err);
    return [];
  }
}

export async function getHonorsCombined(): Promise<HonorRow[]> {
  const staticRows: HonorRow[] = HONORS.map((item) => ({
    ...item,
    source: "static",
  }));
  const dbRows = await fetchDbHonors();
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
  if (!isNeonConfigured()) {
    return { ok: false, error: "Neon Postgres chưa được cấu hình (DATABASE_URL)." };
  }

  try {
    const sql = getNeonSql();
    const rows = (await sql`
      INSERT INTO public.honors (
        tiktok_id,
        gift_label,
        message,
        display_date,
        badge,
        featured
      ) VALUES (
        ${input.tiktokId},
        ${input.giftLabel},
        ${input.message},
        ${input.date},
        ${input.badge},
        ${input.featured}
      )
      RETURNING id
    `) as Array<{ id: string }>;
    return { ok: true, id: rows[0]?.id ? String(rows[0].id) : undefined };
  } catch (err) {
    console.error("[neon] create honor failed:", err);
    return { ok: false, error: "Không lưu được lên Neon Postgres." };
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
  if (!isNeonConfigured()) {
    return { ok: false, error: "Neon Postgres chưa được cấu hình (DATABASE_URL)." };
  }

  try {
    const sql = getNeonSql();
    await sql`
      UPDATE public.honors
      SET
        tiktok_id = ${input.tiktokId},
        gift_label = ${input.giftLabel},
        message = ${input.message},
        display_date = ${input.date},
        badge = ${input.badge},
        featured = ${input.featured}
      WHERE id = ${id}::uuid
    `;
    return { ok: true };
  } catch (err) {
    console.error("[neon] update honor failed:", err);
    return { ok: false, error: "Không cập nhật được lời chúc trên Neon Postgres." };
  }
}

export async function deleteSupabaseHonor(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isNeonConfigured()) {
    return { ok: false, error: "Neon Postgres chưa được cấu hình (DATABASE_URL)." };
  }

  try {
    const sql = getNeonSql();
    await sql`DELETE FROM public.honors WHERE id = ${id}::uuid`;
    return { ok: true };
  } catch (err) {
    console.error("[neon] delete honor failed:", err);
    return { ok: false, error: "Không xóa được trên Neon Postgres." };
  }
}
