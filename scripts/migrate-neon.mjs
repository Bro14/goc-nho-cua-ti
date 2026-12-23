import fs from "fs";
import { neon } from "@neondatabase/serverless";

const envText = fs.readFileSync(".env.local", "utf8");
const line = envText.split(/\r?\n/).find((l) => l.startsWith("DATABASE_URL="));
if (!line) {
  console.error("NO_DATABASE_URL");
  process.exit(1);
}
const dbUrl = line.slice("DATABASE_URL=".length).trim().replace(/^["']|["']$/g, "");
const sql = neon(dbUrl);

await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto`;

await sql`
  CREATE TABLE IF NOT EXISTS public.donation_intents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference_code TEXT NOT NULL UNIQUE,
    sender_name TEXT NOT NULL DEFAULT 'Một người bạn',
    message TEXT NOT NULL DEFAULT '',
    gift_id TEXT NOT NULL,
    amount BIGINT NOT NULL CHECK (amount >= 1000 AND amount <= 500000000),
    payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'expired')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    paid_at TIMESTAMPTZ NULL
  )
`;

await sql`CREATE INDEX IF NOT EXISTS idx_donation_intents_created_at ON public.donation_intents (created_at DESC)`;

await sql`
  CREATE TABLE IF NOT EXISTS public.honors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tiktok_id TEXT NOT NULL,
    name TEXT NULL,
    gift_label TEXT NOT NULL,
    message TEXT NOT NULL DEFAULT '',
    display_date TEXT NULL,
    badge TEXT NOT NULL DEFAULT 'heart' CHECK (badge IN ('vip', 'heart', 'star', 'flower')),
    featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;

await sql`CREATE INDEX IF NOT EXISTS idx_honors_created_at ON public.honors (created_at DESC)`;

const tables = await sql`
  SELECT table_name
  FROM information_schema.tables
  WHERE table_schema = 'public'
  ORDER BY table_name
`;
console.log("TABLES_READY:", tables.map((t) => t.table_name).join(", "));
