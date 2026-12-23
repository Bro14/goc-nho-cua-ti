export interface HonorItem {
  id: string;
  tiktokId?: string; // ID TikTok của người ủng hộ (ví dụ: "@minh_yeu_ba")
  name?: string; // Tên hiển thị thêm (không bắt buộc; nếu bỏ trống sẽ hiện ID TikTok)
  giftLabel: string; // Món quà đã gửi (ví dụ: "Đóa bông", "Ly trà sữa", "Mâm cơm")
  message?: string; // Lời nhắn của người ủng hộ
  date?: string; // Ngày ủng hộ (ví dụ: "23/12/2026")
  badge?: "vip" | "heart" | "star" | "flower"; // Kiểu icon sticker
  featured?: boolean; // true = hiện nổi bật ở khung "Cảm ơn đặc biệt"
}

/**
 * =====================================================================
 *  DANH SÁCH VINH DANH (CHỈ CHỦ KÊNH TỰ THÊM ĐƯỢC QUA GITHUB)
 * =====================================================================
 *  Mỗi người ủng hộ sẽ hiển thị đầy đủ trên trang /vinhdanh:
 *   - Đã gửi quà gì (giftLabel)
 *   - ID TikTok gì (tiktokId)
 *   - Lời nhắn gì (message)
 *
 *  MẪU COPY ĐỂ THÊM 1 NGƯỜI MỚI VÀO MẢNG HONORS:
 *  {
 *    id: "hon-001",
 *    tiktokId: "@ten_tiktok_cua_ban",
 *    giftLabel: "Ly trà sữa",
 *    message: "Chúc Tí và bà luôn mạnh khỏe!",
 *    date: "23/12/2026",
 *    badge: "heart", // "vip" | "heart" | "star" | "flower"
 *    featured: false, // đổi thành true nếu muốn nổi bật khung vàng
 *  },
 */
export const HONORS: HonorItem[] = [
  // Thêm người vinh danh thật vào đây (xem mẫu copy phía trên).
];

export const HONORS_PAGE_COPY = {
  title: "Góc Tri Ân & Vinh Danh",
  subtitle: "Nơi Tí lưu giữ ID TikTok, món quà và lời nhắn từ những người bạn yêu quý ♡",
  ownerNote:
    "Danh sách này được chính Tí tự tay kiểm tra và ghi lên để đảm bảo trân trọng đúng từng tấm lòng.",
  emptyHeadline: "Bảng vàng đang chờ những cái tên đầu tiên…",
  emptyBody:
    "Tí sẽ tự tay ghi lại ID TikTok, món quà và lời nhắn của từng người bạn đã gửi yêu thương lên góc nhỏ này. Cảm ơn bạn vì đã luôn dõi theo hai bà cháu!",
  emptyMarqueeItems: [
    "Một chút yêu thương, thêm nhiều câu chuyện",
    "Cảm ơn bạn đã ghé nhà Tí ♡",
    "Chúc bạn một ngày thật an lành và ấm áp",
    "Tí và bà nội thương mọi người nhiều lắm",
    "Mỗi lượt xem cũng là một món quà quý giá",
  ],
} as const;
