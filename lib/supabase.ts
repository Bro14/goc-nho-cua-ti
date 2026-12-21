/**
 * Helper kiểm tra & tạo Supabase client cho server route.
 * Không bao giờ để lộ SUPABASE_SERVICE_ROLE_KEY ra client.
 */
export function isSupabaseServerConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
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
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return { saved: false, reason: "not_configured" };
  }

  try {
    const endpoint = `${url.replace(/\/$/, "")}/rest/v1/donation_intents`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        reference_code: record.reference_code,
        sender_name: record.sender_name,
        message: record.message,
        gift_id: record.gift_id,
        amount: record.amount,
        payment_status: "pending",
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("[supabase] insert failed:", response.status);
      return { saved: false, reason: "error" };
    }

    return { saved: true };
  } catch (err) {
    console.error("[supabase] insert exception:", err);
    return { saved: false, reason: "error" };
  }
}
