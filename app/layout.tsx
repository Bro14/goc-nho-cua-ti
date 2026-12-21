import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito, Patrick_Hand } from "next/font/google";
import "./globals.css";

const baloo2 = Baloo_2({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-baloo-2",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  variable: "--font-patrick-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Góc nhỏ của Tí — Một chút yêu thương, thêm nhiều câu chuyện",
  description:
    "Ghé thăm ngôi nhà nhỏ của Tí và bà nội. Đọc câu chuyện phía sau những video miền Tây ấm áp và gửi tặng Tí một chút yêu thương.",
  openGraph: {
    title: "Góc nhỏ của Tí",
    description: "Một chút yêu thương, thêm nhiều câu chuyện.",
    type: "website",
    locale: "vi_VN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFF8ED",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${baloo2.variable} ${nunito.variable} ${patrickHand.variable}`}
    >
      <body className="paper-bg min-h-screen antialiased selection:bg-[#FFD8E5] selection:text-[#694635]">
        {children}
      </body>
    </html>
  );
}
