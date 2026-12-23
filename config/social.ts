export interface SocialLink {
  id: "tiktok" | "youtube" | "facebook";
  label: string;
  handle: string;
  url: string; // Chỉ hiển thị nút khi URL là đường dẫn thật bắt đầu bằng https://
  bgColor: string;
  textColor: string;
  ringColor: string;
}

/**
 * Điền đường dẫn thật của kênh vào trường `url`.
 * Theo nguyên tắc trung thực, nút mạng xã hội chỉ hiển thị trên giao diện
 * khi `url` đã được cấu hình đường dẫn hợp lệ.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@chuyennhathangti",
    url: "https://www.tiktok.com/@chuyennhathangti",
    bgColor: "#262020",
    textColor: "#FFFFFF",
    ringColor: "#FFFFFF",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@Chuyennhathangti",
    url: "https://www.youtube.com/@Chuyennhathangti",
    bgColor: "#E63946",
    textColor: "#FFFFFF",
    ringColor: "#FFFFFF",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Chuyện Nhà Thằng Tí",
    url: "https://web.facebook.com/profile.php?id=100039883562676",
    bgColor: "#1877F2",
    textColor: "#FFFFFF",
    ringColor: "#FFFFFF",
  },
];

export function getActiveSocialLinks(): SocialLink[] {
  return SOCIAL_LINKS.filter((link) => {
    const trimmed = link.url.trim();
    if (!trimmed) return false;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  });
}
