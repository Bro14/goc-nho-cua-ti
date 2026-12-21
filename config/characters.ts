export interface CharacterItem {
  id: string;
  name: string;
  roleTitle: string;
  description: string;
  quote: string;
  easterEgg?: string;
  image: string;
  bgColor: string;
  accentColor: string;
  badgeColor: string;
  featured?: boolean;
  audioUrl?: string; // Điền đường dẫn audio thật nếu chủ kênh muốn phát thoại khi chạm
  tiltDeg: number;
}

export const CHARACTERS: CharacterItem[] = [
  {
    id: "ti",
    name: "Tí",
    roleTitle: "Chủ nhân của những rắc rối",
    description:
      "Một cậu bé lanh lợi mặc áo vàng tay dài, hơi hậu đậu, đôi lúc nghịch ngợm nhưng thương bà nhất nhà.",
    quote: "Bà ơi, con có làm gì đâu!",
    easterEgg: "Đừng có chọc Tí nữa mà!",
    image: "/images/characters/ti.webp",
    bgColor: "#FFE8A3",
    accentColor: "#E09B1B",
    badgeColor: "#FFF5D6",
    featured: true,
    tiltDeg: -1.8,
  },
  {
    id: "ba-noi",
    name: "Bà Nội",
    roleTitle: "Người quyền lực nhất nhà",
    description:
      "Miệng thì hay la, tay lúc nào cũng bận rộn chuyện bếp núc, nhưng có món gì ngon cũng để dành cho cháu.",
    quote: "Cha tổ cái thằng Tí!",
    easterEgg: "Thôi lo học bài đi con!",
    image: "/images/characters/ba-noi.webp",
    bgColor: "#FFD8E5",
    accentColor: "#B34B72",
    badgeColor: "#FFF0F5",
    featured: true,
    tiltDeg: 1.6,
  },
  {
    id: "chu-ut",
    name: "Chú Út",
    roleTitle: "Người kể chuyện trên sông",
    description:
      "Áo chàm, khăn rằn, chiếc xuồng nhỏ. Chú Út luôn mang tới những điều hay ho từ đồng nước miền Tây.",
    quote: "Cá linh non đó, Tí ơi!",
    image: "/images/characters/chu-ut.webp",
    bgColor: "#DDEFFF",
    accentColor: "#3B6E99",
    badgeColor: "#EEF7FF",
    tiltDeg: -1.2,
  },
  {
    id: "chi-hai-ngoc",
    name: "Chị Hai Ngọc",
    roleTitle: "Bậc thầy bắt quả tang",
    description:
      "Tóc bím lệch cài hoa cúc trắng, giọng miền Nam trong trẻo, hay trêu em trai nhưng rất thương Tí.",
    quote: "Hồi nãy em giấu cái gì đó, khai mau!",
    image: "/images/characters/chi-hai-ngoc.webp",
    bgColor: "#DCEFD3",
    accentColor: "#2C8A7A",
    badgeColor: "#EFFAF5",
    tiltDeg: 2.1,
  },
  {
    id: "cun",
    name: "Cún",
    roleTitle: "Vệ sĩ sân nhà",
    description:
      "Tai cụp, vòng cổ đỏ gắn chuông vàng. Hễ thấy Tí đi học về là chạy ra vẫy đuôi rối rít.",
    quote: "Gâu! Cho tui đi chơi với!",
    image: "/images/characters/cun.webp",
    bgColor: "#FFC9A9",
    accentColor: "#A95B2E",
    badgeColor: "#FFF1E8",
    tiltDeg: -1.9,
  },
  {
    id: "meo",
    name: "Mèo Mướp",
    roleTitle: "Trùm ngủ trưa",
    description:
      "Mèo vàng mắt cười, mê sưởi nắng bên hiên nhà và hay nằm chờ bà làm xong nồi cá kho.",
    quote: "Meo~ Có cá kho chưa bà ơi?",
    image: "/images/characters/meo.webp",
    bgColor: "#FFE8A3",
    accentColor: "#C87725",
    badgeColor: "#FFF7DE",
    tiltDeg: 1.4,
  },
];
