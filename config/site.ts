export interface BankConfig {
  bankName: string;
  bankCode: string;
  bankBin: string;
  accountNumber: string; // Bắt buộc giữ dạng string để bảo toàn số 0 đầu tiên
  accountName: string; // Chỉ hiển thị sau khi chủ website điền và xác nhận
  currency: "VND";
}

export const BANK_CONFIG: BankConfig = {
  bankName: "MB Bank",
  bankCode: "MB",
  bankBin: "970422",
  accountNumber: "030517032005",
  accountName: "", // Chủ kênh tự điền tên chủ tài khoản khi xác nhận
  currency: "VND",
};

export const SITE_CONFIG = {
  name: "Góc nhỏ của Tí",
  slogan: "Một chút yêu thương, thêm nhiều câu chuyện.",
  heroBubble: "Ủa, bạn ghé nhà Tí chơi hả? 🥺",
  heroSubtitle:
    "Ở đây có Tí, có bà và có những câu chuyện nhỏ xíu nhưng đầy yêu thương.",
  heroScrollHint: "Kéo xuống chơi với Tí nha!",
  storyTitle: "Chuyện nhỏ của Tí",
  storyParagraphs: [
    "Xin chào, mình là Tí!",
    "Mình hiện vẫn đang là một sinh viên, tranh thủ những khoảng thời gian rảnh sau giờ học để tạo nên những video nhỏ gửi đến mọi người.",
    "Có một điều mà có lẽ chưa nhiều bạn biết…",
    "Nhân vật bà nội trong những video của mình được lấy cảm hứng từ chính bà nội của mình.",
    "Từ những lời la mắng đầy yêu thương, những câu nói quen thuộc, cho đến những điều giản dị nhất trong cuộc sống hằng ngày.",
    "Mình muốn lưu giữ những kỷ niệm về bà theo cách riêng của mình, để mỗi khi xem lại, mình vẫn có thể cảm nhận được sự ấm áp ấy.",
    "Mình cũng hy vọng đâu đó trong những câu chuyện của Tí, bạn sẽ bắt gặp một chút tuổi thơ, một chút hình bóng của bà và gia đình mình.",
    "Cảm ơn bạn vì đã dành thời gian ghé qua góc nhỏ này.",
  ],
  storySignature: "Thương mọi người,\nTí ♡",
  storyQuote:
    "Có những điều bình dị mà lớn lên rồi, chúng ta mới biết quý giá đến nhường nào.",
  donationTitle: "Tặng Tí một chút yêu thương",
  donationIntro: [
    "Tí vẫn đang là sinh viên nên để duy trì kênh và có thêm thời gian làm những video mới, Tí rất mong nhận được sự ủng hộ từ mọi người.",
    "Một bông hoa nhỏ, một ly trà sữa hay đơn giản là một lời động viên cũng đủ khiến Tí vui cả ngày rồi đó!",
    "Bạn cứ tùy tâm nha, việc bạn ở đây xem video cũng đã là một món quà rất lớn với Tí rồi.",
  ],
  thankYouTitle: "Cảm ơn vì bạn đã ghé chơi!",
  thankYouParagraphs: [
    "Dù bạn có gửi quà hay không, Tí vẫn rất vui vì bạn đã ở đây.",
    "Mỗi lượt xem, mỗi bình luận, mỗi lần chia sẻ đều là một chút động lực để Tí tiếp tục kể những câu chuyện của mình.",
    "Mong rằng những video nhỏ của Tí sẽ mang đến cho bạn một chút niềm vui sau một ngày dài.",
    "Và nếu còn có thể, hôm nay hãy dành chút thời gian gọi điện hoặc về thăm bà nha!",
  ],
  thankYouSignature: "Tí và bà gửi bạn một cái ôm thật to ♡",
  footerTagline: "Được tạo nên từ tình yêu thương và những kỷ niệm.",
  copyright: "© Góc nhỏ của Tí",
  floatingBubbles: [
    "Bạn vẫn còn ở đây hả?",
    "Đọc tiếp đi, sắp tới đoạn hay rồi!",
    "Hôm nay bạn có vui không?",
    "Nhớ uống nước nha!",
  ],
  messageChips: [
    "Cố lên Tí ơi!",
    "Thương bà nội quá!",
    "Chúc Tí học tốt nha!",
    "Mong Tí ra nhiều video hơn!",
    "Xem video lại nhớ bà của mình.",
    "Gửi Tí một cái ôm!",
  ],
  easterEggs: {
    ti: "Đừng có chọc Tí nữa mà!",
    baNoi: "Thôi lo học bài đi con!",
  },
} as const;

export const DONATION_LIMITS = {
  minAmount: 1000,
  maxAmount: 500_000_000,
  maxMessageLength: 200,
  maxNameLength: 60,
} as const;
