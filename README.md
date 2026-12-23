# Góc nhỏ của Tí

> *"Một chút yêu thương, thêm nhiều câu chuyện."*

Website một trang (Single Page, Mobile-First) dành cho người xem từ TikTok, Facebook, YouTube ghé thăm thế giới tuổi thơ của **Tí & bà nội** và gửi ủng hộ qua **VietQR động (MB Bank)**.

## 1. Tính năng nổi bật

- **7 khu vực liền mạch** mang cảm giác cuốn nhật ký tuổi thơ miền Tây:
  1. Hero với hình gia đình len gốc (**Tí, Bà Nội, Chú Út, Cún, Mèo Mướp**), mây trôi, bướm bay và hiệu ứng parallax nhẹ.
  2. Câu chuyện của Tí viết trên giấy kẻ dòng dán băng keo washi.
  3. Gặp gỡ 6 nhân vật gốc (**Tí, Bà Nội, Chú Út, Chị Hai Ngọc, Cún, Mèo Mướp**) — chạm để bật bong bóng thoại, thả tim và Easter Egg khi chạm lần thứ 3.
  4. Album Polaroid vuốt ngang trích từ các khung hình video thật.
  5. Cửa hàng quà tặng nhỏ xinh (6 món quà minh họa len đan đồng bộ: Đóa bông 10k, Bánh mì 20k, Trà sữa 50k, Mâm cơm 100k, Hộp quà 500k, Món quà bí mật tùy tâm).
  6. Thiệp nhắn gửi yêu thương kèm chip gợi ý và **Bottom Sheet VietQR động**.
  7. Khung cảnh hoàng hôn đom đóm ấm áp và nút quay lại đầu trang.
- **VietQR động chuẩn MB Bank**:
  - Mã ngân hàng: `MB` (BIN `970422`)
  - Số tài khoản: `030517032005` (lưu dạng string để giữ số `0` đầu tiên)
  - Không đưa nội dung lời nhắn riêng tư vào URL VietQR; chỉ dùng mã tham chiếu ngắn (`TI XXXXXX`).
  - Hỗ trợ lưu ảnh QR, sao chép số tài khoản, sao chép nội dung chuyển khoản, mở ảnh QR riêng cho trình duyệt trong TikTok/Facebook.
  - Không tự ý hiển thị *"Thanh toán thành công"* khi mới tạo hoặc tải mã QR.
- **Bảo mật & minh bạch lời nhắn**:
  - Nếu chưa cấu hình Supabase, website thông báo rõ lời nhắn chưa được gửi tới Tí và cho phép sao chép lời nhắn.
  - Có sẵn API Route `/api/donation-intent`, validate server-side, chống XSS, giới hạn tần suất gửi (rate limit) và file SQL bật Row Level Security (`supabase/schema.sql`).

## 2. Cấu trúc dự án

```text
goc-nho-cua-ti/
├── app/
│   ├── api/donation-intent/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AnimatedBackground.tsx
│   ├── CharacterCard.tsx
│   ├── CharacterSection.tsx
│   ├── CustomAmount.tsx
│   ├── DonationSection.tsx
│   ├── DonationSummary.tsx
│   ├── FloatingCharacter.tsx
│   ├── FloatingDonateButton.tsx
│   ├── Footer.tsx
│   ├── GiftCard.tsx
│   ├── HeroSection.tsx
│   ├── LoveMessageForm.tsx
│   ├── MemoriesSection.tsx
│   ├── QRBottomSheet.tsx
│   ├── StorySection.tsx
│   └── ThankYouSection.tsx
├── config/
│   ├── characters.ts
│   ├── gifts.ts
│   ├── memories.ts
│   ├── site.ts
│   └── social.ts
├── lib/
│   ├── currency.ts
│   ├── supabase.ts
│   ├── validation.ts
│   └── vietqr.ts
├── public/images/
│   ├── characters/   # Nhân vật cắt từ ảnh gốc BanGiao/Mau & Ngoc-01
│   ├── gifts/        # 6 minh họa quà tặng phong cách len thủ công
│   └── memories/     # Khung hình Polaroid từ video thật
├── supabase/schema.sql
└── .env.example
```

## 3. Cài đặt & chạy local

```bash
cd goc-nho-cua-ti
npm install
npm run dev
```

Mở `http://localhost:3000` (nên thử chế độ điện thoại `390x844` trong DevTools).

## 4. Cấu hình cá nhân hóa

1. **Tên chủ tài khoản ngân hàng**: Mở `config/site.ts`, điền tên thật vào `BANK_CONFIG.accountName` sau khi xác nhận.
2. **Đường dẫn mạng xã hội (TikTok / YouTube / Facebook)**: Mở `config/social.ts`, điền URL thật (`https://...`). Nút chỉ hiển thị khi đã điền URL hợp lệ.
3. **Link video từng khoảnh khắc**: Mở `config/memories.ts`, điền trường `url` cho từng mục Polaroid.
4. **Âm thanh thoại nhân vật (tùy chọn)**: Đặt file audio vào `public/audio/` và điền `audioUrl` trong `config/characters.ts`.
5. **Trang Góc Tri Ân & Vinh Danh (`/vinhdanh`) — Chỉ mình bạn sửa được**:
   - Mở `config/honors.ts` và thêm từng người đã chuyển khoản thật vào mảng `HONORS` (có sẵn mẫu copy).
   - Không mở form công khai nên không ai khác thêm/spam được.
   - Sau khi lưu, chạy `git add . && git commit -m "Cap nhat vinh danh" && git push` → Netlify tự động cập nhật `/vinhdanh` sau ~1 phút!

## 5. Kết nối Supabase (tùy chọn để lưu lời nhắn)

1. Tạo project miễn phí tại Supabase.
2. Vào **SQL Editor**, chạy toàn bộ nội dung file `supabase/schema.sql`.
3. Sao chép `.env.example` thành `.env.local` và điền:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (chỉ dùng phía server, tuyệt đối không gắn `NEXT_PUBLIC_`)
4. Khi triển khai lên **Vercel**, thêm hai biến môi trường trên trong **Project Settings → Environment Variables**.
5. Xem lời nhắn trực tiếp trong **Supabase Dashboard → Table Editor → `donation_intents`**.

## 6. Triển khai lên Vercel

```bash
npm run build
```

Push thư mục `goc-nho-cua-ti` lên GitHub rồi import vào Vercel (framework tự nhận Next.js).
