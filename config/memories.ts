export interface MemoryItem {
  id: string;
  caption: string;
  episodeTag: string;
  image: string;
  tiltDeg: number;
  platform?: "tiktok" | "youtube" | "facebook";
  url?: string; // Chủ kênh điền đường dẫn video thật; nếu để trống sẽ hiển thị xem ảnh phóng to
}

export const MEMORIES: MemoryItem[] = [
  {
    id: "mem-1",
    caption: "Tí và rổ cá linh đầu mùa nước nổi",
    episodeTag: "Tập Cá linh",
    image: "/images/memories/mem-1-ti-ca-linh.webp",
    tiltDeg: -2.2,
  },
  {
    id: "mem-2",
    caption: "Nụ cười hiền của nội bên rổ cá tươi",
    episodeTag: "Nhà Nội",
    image: "/images/memories/mem-2-noi-ca-linh.webp",
    tiltDeg: 1.9,
  },
  {
    id: "mem-3",
    caption: "Chú Út chống xuồng ghé bến nhà mình",
    episodeTag: "Bến sông",
    image: "/images/memories/mem-3-chu-ut-xuong.webp",
    tiltDeg: -1.6,
  },
  {
    id: "mem-4",
    caption: "Bông điên điển vàng rực cả một góc sông",
    episodeTag: "Mùa nước nổi",
    image: "/images/memories/mem-4-hai-bong-dien-dien.webp",
    tiltDeg: 2.3,
  },
  {
    id: "mem-5",
    caption: "Bữa cơm nóng hổi hai bà cháu cười tít mắt",
    episodeTag: "Bữa cơm nhà",
    image: "/images/memories/mem-6-bua-com-am-ap.webp",
    tiltDeg: -1.8,
  },
  {
    id: "mem-6",
    caption: "Khoảnh khắc hai chị em Tí và chị Hai Ngọc",
    episodeTag: "Chị Hai Ngọc",
    image: "/images/memories/ti-va-chi-ngoc.webp",
    tiltDeg: 1.5,
  },
];
