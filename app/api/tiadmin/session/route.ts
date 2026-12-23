import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isSupabaseServerConfigured } from "@/lib/supabase";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    supabaseConfigured: isSupabaseServerConfigured(),
  });
}
