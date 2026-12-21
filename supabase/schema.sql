-- Bảng lưu lời nhắn ủng hộ cho "Góc nhỏ của Tí"
-- Chạy trong Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS pgcrypto;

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
);

CREATE INDEX IF NOT EXISTS idx_donation_intents_created_at
  ON public.donation_intents (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_donation_intents_status
  ON public.donation_intents (payment_status);

-- Bật Row Level Security (RLS)
ALTER TABLE public.donation_intents ENABLE ROW LEVEL SECURITY;

-- Không cho phép người dùng công khai (anon / authenticated) đọc lời nhắn của người khác.
-- Không cho phép frontend tự ý cập nhật payment_status = 'paid'.
-- Toàn bộ việc ghi từ website đi qua Next.js API Route (/api/donation-intent) dùng service_role key ở server.
-- Chủ website xem lời nhắn trực tiếp trong Supabase Dashboard (quyền admin/service_role).

REVOKE ALL ON TABLE public.donation_intents FROM anon, authenticated;
