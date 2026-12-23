import { getNeonSql, isNeonConfigured } from "@/lib/neon";

/**
 * Kiểm tra đã cấu hình database (ưu tiên Neon Postgres qua DATABASE_URL).
 */
export function isSupabaseServerConfigured(): boolean {
  return isNeonConfigured();
}

export interface DonationIntentRecord {
  reference_code: string;
  sender_name: string;
  message: string;
  gift_id: string;
  amount: number;
  payment_status: "pending";
}

export async function insertDonationIntentServer(
  record: DonationIntentRecord
): Promise<{ saved: true } | { saved: false; reason: "not_configured" | "error" }> {
  if (!isNeonConfigured()) {
    return { saved: false, reason: "not_configured" };
  }

  try {
    const sql = getNeonSql();
    await sql`
      INSERT INTO public.donation_intents (
        reference_code,
        sender_name,
        message,
        gift_id,
        amount,
        payment_status
      ) VALUES (
        ${record.reference_code},
        ${record.sender_name},
        ${record.message},
        ${record.gift_id},
        ${record.amount},
        'pending'
      )
    `;
    return { saved: true };
  } catch (err) {
    console.error("[neon] insert donation_intent failed:", err);
    return { saved: false, reason: "error" };
  }
}
