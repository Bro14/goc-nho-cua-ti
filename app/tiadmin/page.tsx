import React from "react";
import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isSupabaseServerConfigured } from "@/lib/supabase";
import { TiAdminClient } from "@/components/TiAdminClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ti Admin — Góc nhỏ của Tí",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function TiAdminPage() {
  const authenticated = await isAdminAuthenticated();
  const supabaseConfigured = isSupabaseServerConfigured();

  return (
    <TiAdminClient
      initialAuthenticated={authenticated}
      initialSupabaseConfigured={supabaseConfigured}
    />
  );
}
