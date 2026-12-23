export interface HonorItem {
  id: string;
  name: string; // Tên người ủng hộ muốn vinh danh
  giftLabel?: string; // Ví dụ: "Đóa bông", "Ly trà sữa", "Mâm cơm cùng bà", "Tùy tâm"
  message?: string; // Lời nhắn ngắn (không bắt buộc)
  date?: string; // Ví dụ: "23/12/2026"
  badge?: "vip" | "heart" | "star" | "flower"; // Kiểu sticker trang trí
  featured?: boolean; // true = hiển thị nổi bật trên khung vàng riêng
}

/**
 * =====================================================================
 *  DANH SÁCH VINH DANH (CHỈ CHỦ KÊNH TỰ THÊM ĐƯỢC QUA GITHUB)
 * =====================================================================
 *  Vì trang web này KHÔNG mở form thêm công khai nên không ai khác có thể
 *  chèn tên giả hay spam. Chỉ mình bạn (chủ repo GitHub) mới sửa được
 *  file này để thêm những người đã chuyển khoản thật.
 *
 *  Cách thêm 1 người mới:
 *  1. Copy mẫu bên dưới vào giữa dấu [ ... ] của mảng HONORS.
 *  2. Điền tên, món quà / lời nhắn thật của người đó.
 *  3. Commit & Push lên GitHub (nhánh main) -> Netlify tự cập nhật sau ~1 phút!
 *
 *  MẪU COPY:
 *  {
 *    id: "hon-001",
 *    name: "Tên người ủng hộ",
 *    giftLabel: "Ly trà sữa",
 *    message: "Chúc Tí và bà luôn mạnh khỏe!",
 *    date: "23/12/2026",
 *    badge: "heart", // "vip" | "heart" | "star" | "flower"
 *    featured: false, // đổi thành true nếu muốn nổi bật
 *  },
 */
export const HONORS: HonorItem[] = [
  // Thêm người vinh danh thật vào đây (xem mẫu copy phía trên).
];

export const HONORS_PAGE_COPY = {
  title: "Góc Tri Ân & Vinh Danh",
  subtitle: "Nơi Tí lưu giữ tên những người bạn đã gửi yêu thương cho hai bà cháu ♡",
  ownerNote:
    "Danh sách này được chính Tí tự tay kiểm tra và ghi lên để đảm bảo trân trọng đúng từng tấm lòng.",
  emptyHeadline: "Bảng vàng đang chờ những cái tên đầu tiên…",
  emptyBody:
    "Tí sẽ tự tay ghi tên và lời nhắn của từng người bạn đã gửi yêu thương lên góc nhỏ này. Cảm ơn bạn vì đã luôn dõi theo và ủng hộ hai bà cháu!",
  emptyMarqueeItems: [
    "Một chút yêu thương, thêm nhiều câu chuyện",
    "Cảm ơn bạn đã ghé nhà Tí ♡",
    "Chúc bạn một ngày thật an lành và ấm áp",
    "Tí và bà nội thương mọi người nhiều lắm",
    "Mỗi lượt xem cũng là một món quà quý giá",
  ],
} as const;
