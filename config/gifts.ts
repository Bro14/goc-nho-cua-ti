export interface GiftItem {
  id: string;
  name: string;
  amount: number | null; // null = tùy tâm
  priceLabel: string;
  description: string;
  tiReaction: string;
  image: string;
  bgColor: string;
  borderColor: string;
  tiltDeg: number;
}

export const GIFTS: GiftItem[] = [
  {
    id: "flower",
    name: "Tặng Tí đóa bông",
    amount: 10000,
    priceLabel: "10.000đ",
    description: "Cho Tí một ngày thật xinh!",
    tiReaction: "Ui, bông xinh quá trời luôn!",
    image: "/images/gifts/gift-flower.webp",
    bgColor: "#FFF0F5",
    borderColor: "#F6B9CE",
    tiltDeg: -1.4,
  },
  {
    id: "banhmi",
    name: "Tặng Tí ổ bánh mì",
    amount: 20000,
    priceLabel: "20.000đ",
    description: "Ăn no rồi làm video tiếp!",
    tiReaction: "Đúng lúc Tí đang đói luôn á!",
    image: "/images/gifts/gift-banhmi.webp",
    bgColor: "#FFF4E3",
    borderColor: "#F3C89C",
    tiltDeg: 1.2,
  },
  {
    id: "milktea",
    name: "Tặng Tí ly trà sữa",
    amount: 50000,
    priceLabel: "50.000đ",
    description: "Nạp năng lượng sáng tạo!",
    tiReaction: "Trân châu nhiều nhiều nha!",
    image: "/images/gifts/gift-milktea.webp",
    bgColor: "#FFF8E4",
    borderColor: "#EED08E",
    tiltDeg: -1.1,
  },
  {
    id: "meal",
    name: "Mời Tí và bà ăn cơm",
    amount: 100000,
    priceLabel: "100.000đ",
    description: "Hôm nay nhà mình có món ngon!",
    tiReaction: "Bà ơi, nay mình được mời ăn cơm nè!",
    image: "/images/gifts/gift-meal.webp",
    bgColor: "#EEF8EA",
    borderColor: "#B7DAA8",
    tiltDeg: 1.5,
  },
  {
    id: "support",
    name: "Tiếp sức cho Tí",
    amount: 500000,
    priceLabel: "500.000đ",
    description: "Thêm động lực cho những tập phim mới!",
    tiReaction: "Trời ơi, Tí cảm động muốn khóc luôn!",
    image: "/images/gifts/gift-box.webp",
    bgColor: "#EDF6FF",
    borderColor: "#B2D2F5",
    tiltDeg: -1.6,
  },
  {
    id: "custom",
    name: "Món quà bí mật",
    amount: null,
    priceLabel: "Tùy tâm",
    description: "Bao nhiêu cũng là yêu thương!",
    tiReaction: "Tí tò mò món quà của bạn quá!",
    image: "/images/gifts/gift-envelope.webp",
    bgColor: "#FFF1F4",
    borderColor: "#F5B8C8",
    tiltDeg: 1.1,
  },
];

export const CUSTOM_GIFT_PRESETS = [15000, 35000, 75000, 200000];
