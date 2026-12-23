import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Crown, Heart, Star, Sparkles, Gift, ShieldCheck } from "lucide-react";
import { HONORS_PAGE_COPY, type HonorItem } from "@/config/honors";
import { getHonorsCombined } from "@/lib/honors-store";

export const dynamic = "force-dynamic";
import { CircularSocialRow } from "@/components/SocialButtons";
import {
  CloudSvg,
  DaisySticker,
  HandHeartSticker,
  TinyHouseSvg,
} from "@/components/AnimatedBackground";

export const metadata: Metadata = {
  title: "Góc Tri Ân & Vinh Danh — Góc nhỏ của Tí",
  description:
    "Nơi Tí lưu giữ tên những người bạn đã gửi yêu thương và ủng hộ Tí cùng bà nội.",
};

const PASTEL_STYLES = [
  { bg: "bg-[#FFF0F5]", border: "border-[#F6B9CE]", text: "text-[#8E2F49]" },
  { bg: "bg-[#FFF8E4]", border: "border-[#EED08E]", text: "text-[#7A5216]" },
  { bg: "bg-[#EEF8EA]", border: "border-[#B7DAA8]", text: "text-[#355E2E]" },
  { bg: "bg-[#EDF6FF]", border: "border-[#B2D2F5]", text: "text-[#2E5580]" },
  { bg: "bg-[#FFF4E3]", border: "border-[#F3C89C]", text: "text-[#8A4E22]" },
];

function HonorBadgeIcon({ badge }: { badge?: HonorItem["badge"] }) {
  switch (badge) {
    case "vip":
      return <Crown className="h-4 w-4 text-[#D48D14] fill-[#FFE8A3]" />;
    case "star":
      return <Star className="h-4 w-4 text-[#E09B1B] fill-[#FFE8A3]" />;
    case "flower":
      return <Sparkles className="h-4 w-4 text-[#2C8A7A]" />;
    case "heart":
    default:
      return <Heart className="h-4 w-4 text-[#EB5D7F] fill-[#FF809D]" />;
  }
}

export default async function VinhDanhPage() {
  const honorsList = await getHonorsCombined();
  const hasHonors = honorsList.length > 0;
  const featuredHonors = honorsList.filter((item) => item.featured);

  // Repeat items enough so the infinite horizontal marquee track looks seamless
  const baseMarquee = hasHonors
    ? honorsList.map((item) => ({
        key: item.id,
        label: item.tiktokId || item.name || "Một người bạn",
        sub: item.giftLabel,
        badge: item.badge,
      }))
    : HONORS_PAGE_COPY.emptyMarqueeItems.map((text, i) => ({
        key: `empty-${i}`,
        label: text,
        sub: undefined,
        badge: i % 2 === 0 ? ("heart" as const) : ("star" as const),
      }));

  const marqueeLoop =
    baseMarquee.length < 4
      ? [...baseMarquee, ...baseMarquee, ...baseMarquee, ...baseMarquee]
      : [...baseMarquee, ...baseMarquee];

  const reverseLoop = [...marqueeLoop].reverse();

  return (
    <main
      className="paper-bg relative min-h-screen w-full overflow-x-clip pb-16"
      style={{
        background:
          "linear-gradient(180deg, #CFE8FF 0%, #FFF8ED 28%, #FFF0F5 68%, #FFE6EE 100%)",
      }}
    >
      {/* Floating clouds & daisies */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-8 top-10 animate-drift-cloud opacity-85">
          <CloudSvg className="w-28 h-14 sm:w-36 sm:h-18" />
        </div>
        <div className="absolute -right-6 top-20 animate-drift-cloud-slow opacity-80">
          <CloudSvg className="w-24 h-12 sm:w-32 sm:h-16" />
        </div>
        <div className="absolute left-5 top-40 animate-float-slow opacity-85">
          <DaisySticker className="h-7 w-7" />
        </div>
        <div className="absolute right-6 top-48 animate-float-slow opacity-85">
          <HandHeartSticker className="h-7 w-7" color="#FF809D" />
        </div>
      </div>

      {/* Top Navigation Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[880px] items-center justify-between px-5 pt-6">
        <Link
          href="/"
          className="btn-sticker inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#DEC5B1] bg-[#FFFDF8] px-4 py-1.5 text-[14px] font-extrabold text-[#694635]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Về nhà Tí</span>
        </Link>

        <Link
          href="/#tang-qua"
          className="btn-pink inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-[#FFF8ED] bg-[#FF809D] px-4 py-1.5 text-[14px] font-extrabold text-white"
        >
          <Gift className="h-4 w-4" />
          <span>Tặng quà</span>
        </Link>
      </div>

      {/* Hero Header */}
      <section className="relative z-10 mx-auto mt-8 w-full max-w-[680px] px-5 text-center">
        <div className="mx-auto mb-4 flex items-center justify-center -space-x-3">
          <img
            src="/images/characters/ti.webp"
            alt="Tí"
            className="h-20 w-20 rounded-full border-[4px] border-white bg-[#FFE8A3] object-cover shadow-md sm:h-24 sm:w-24"
          />
          <img
            src="/images/characters/ba-noi.webp"
            alt="Bà Nội"
            className="h-20 w-20 rounded-full border-[4px] border-white bg-[#FFD8E5] object-cover shadow-md sm:h-24 sm:w-24"
          />
          <img
            src="/images/characters/chi-hai-ngoc.webp"
            alt="Chị Hai Ngọc"
            className="h-20 w-20 rounded-full border-[4px] border-white bg-[#DCEFD3] object-cover shadow-md sm:h-24 sm:w-24"
          />
        </div>

        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#EED08E] bg-[#FFF8E4] px-3.5 py-1 text-[13px] font-bold text-[#8A5A16]">
          <Crown className="h-4 w-4 text-[#D48D14] fill-[#FFE8A3]" />
          Bảng vàng yêu thương
        </span>

        <h1
          className="font-display text-[36px] font-extrabold leading-tight text-[#694635] sm:text-[46px]"
          style={{ textShadow: "0 3px 0 #FFFFFF, 0 6px 14px rgba(105,70,53,0.12)" }}
        >
          {HONORS_PAGE_COPY.title}
        </h1>

        <p className="mx-auto mt-2.5 max-w-[460px] font-hand text-[20px] leading-snug text-[#745646] sm:text-[22px]">
          {HONORS_PAGE_COPY.subtitle}
        </p>

        {/* Owner-only trust note */}
        <p className="mx-auto mt-3 inline-flex max-w-[460px] items-center gap-1.5 rounded-2xl border border-[#E6CFC0] bg-white/80 px-3.5 py-1.5 text-[12.5px] font-bold text-[#8B6A55]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#2C8A7A]" />
          <span>{HONORS_PAGE_COPY.ownerNote}</span>
        </p>
      </section>

      {/* Flowing Infinite Marquee Ribbons ("Tên vinh danh chạy chạy") */}
      <section aria-label="Dải tên tri ân đang chạy" className="marquee-track relative z-10 mt-9 space-y-3.5 overflow-hidden py-2">
        {/* Ribbon 1 — Left */}
        <div className="flex w-max animate-marquee-left gap-3.5 px-2">
          {[...marqueeLoop, ...marqueeLoop].map((item, idx) => {
            const st = PASTEL_STYLES[idx % PASTEL_STYLES.length];
            return (
              <div
                key={`r1-${item.key}-${idx}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border-2 ${st.border} ${st.bg} px-5 py-2.5 shadow-[0_8px_16px_-10px_rgba(105,70,53,0.28)]`}
              >
                <HonorBadgeIcon badge={item.badge} />
                <span className={`font-display text-[17px] font-extrabold ${st.text}`}>
                  {item.label}
                </span>
                {item.sub && (
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[12px] font-bold text-[#694635]">
                    {item.sub}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Ribbon 2 — Right */}
        <div className="flex w-max animate-marquee-right gap-3.5 px-2">
          {[...reverseLoop, ...reverseLoop].map((item, idx) => {
            const st = PASTEL_STYLES[(idx + 2) % PASTEL_STYLES.length];
            return (
              <div
                key={`r2-${item.key}-${idx}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border-2 ${st.border} ${st.bg} px-5 py-2.5 shadow-[0_8px_16px_-10px_rgba(105,70,53,0.28)]`}
              >
                <HonorBadgeIcon badge={item.badge} />
                <span className={`font-display text-[17px] font-extrabold ${st.text}`}>
                  {item.label}
                </span>
                {item.sub && (
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[12px] font-bold text-[#694635]">
                    {item.sub}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content Area: Featured + Full Grid OR Warm Empty State */}
      <section className="relative z-10 mx-auto mt-10 w-full max-w-[880px] px-5">
        {!hasHonors ? (
          <div className="relative mx-auto max-w-[540px] rounded-[30px] border-2 border-dashed border-[#E6CFC0] bg-[#FFFDF8]/95 px-6 py-10 text-center shadow-[0_14px_30px_-16px_rgba(105,70,53,0.22)]">
            <div
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-1 rounded-[3px] bg-[#FFE8A3]/90 shadow-sm"
            />
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F5]">
              <HandHeartSticker className="h-9 w-9" color="#FF809D" />
            </div>
            <h2 className="font-display text-[24px] font-extrabold text-[#694635] sm:text-[28px]">
              {HONORS_PAGE_COPY.emptyHeadline}
            </h2>
            <p className="mt-2.5 text-[15.5px] font-medium leading-relaxed text-[#745646]">
              {HONORS_PAGE_COPY.emptyBody}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/#tang-qua"
                className="btn-pink inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-[#FFF8ED] bg-[#FF809D] px-6 py-2.5 font-display text-[17px] font-extrabold text-white"
              >
                <Gift className="h-4.5 w-4.5" />
                <span>Tặng Tí một món quà</span>
              </Link>
              <Link
                href="/"
                className="btn-sticker inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-[#DEC5B1] bg-white px-6 py-2.5 font-display text-[16px] font-bold text-[#694635]"
              >
                <TinyHouseSvg className="h-5 w-5" />
                <span>Về trang chính</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured / Spotlight Supporters */}
            {featuredHonors.length > 0 && (
              <div>
                <h2 className="mb-4 text-center font-display text-[26px] font-extrabold text-[#694635]">
                  <Crown className="mr-1.5 inline h-6 w-6 text-[#D48D14] fill-[#FFE8A3]" />
                  Cảm ơn đặc biệt
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {featuredHonors.map((item) => {
                    const displayId = item.tiktokId
                      ? item.tiktokId.startsWith("@")
                        ? item.tiktokId
                        : `@${item.tiktokId}`
                      : item.name || "Một người bạn";
                    return (
                      <article
                        key={item.id}
                        className="relative rounded-[26px] border-2 border-[#EED08E] bg-gradient-to-br from-[#FFFDF4] to-[#FFF2D4] p-5 shadow-[0_14px_26px_-14px_rgba(180,120,20,0.3)]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                              <HonorBadgeIcon badge={item.badge ?? "vip"} />
                            </span>
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold uppercase tracking-wide text-[#A27C47]">
                                ID TikTok
                              </p>
                              <h3 className="truncate font-display text-[21px] font-extrabold leading-tight text-[#694635]">
                                {displayId}
                              </h3>
                            </div>
                          </div>
                          {item.giftLabel && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FF809D] px-3 py-1 text-[12.5px] font-extrabold text-white">
                              <Gift className="h-3.5 w-3.5" />
                              {item.giftLabel}
                            </span>
                          )}
                        </div>
                        {item.message && (
                          <p className="mt-3 rounded-[16px] bg-white/75 px-3.5 py-2.5 font-hand text-[19px] leading-snug text-[#694635]">
                            “{item.message}”
                          </p>
                        )}
                        {item.date && (
                          <p className="mt-2 text-[12px] font-bold text-[#A27C47]">
                            {item.date}
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* All Supporters Grid */}
            <div>
              <h2 className="mb-4 text-center font-display text-[26px] font-extrabold text-[#694635]">
                Danh sách yêu thương ({honorsList.length})
              </h2>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {honorsList.map((item, idx) => {
                  const st = PASTEL_STYLES[idx % PASTEL_STYLES.length];
                  const displayId = item.tiktokId
                    ? item.tiktokId.startsWith("@")
                      ? item.tiktokId
                      : `@${item.tiktokId}`
                    : item.name || "Một người bạn";
                  return (
                    <article
                      key={item.id}
                      className={`rounded-[22px] border-2 ${st.border} bg-[#FFFDF8] p-4 shadow-[0_10px_20px_-14px_rgba(105,70,53,0.28)]`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${st.bg}`}
                          >
                            <HonorBadgeIcon badge={item.badge} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-bold uppercase tracking-wide text-[#9C7E69]">
                              ID TikTok
                            </p>
                            <h3 className="truncate font-display text-[17.5px] font-extrabold leading-tight text-[#694635]">
                              {displayId}
                            </h3>
                          </div>
                        </div>
                        {item.giftLabel && (
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full ${st.bg} px-2.5 py-0.5 text-[11.5px] font-extrabold ${st.text}`}
                          >
                            <Gift className="h-3 w-3" />
                            {item.giftLabel}
                          </span>
                        )}
                      </div>
                      {item.message && (
                        <p className="mt-2.5 rounded-[14px] bg-[#FFF8ED] px-3 py-2 font-hand text-[17px] leading-snug text-[#694635]">
                          “{item.message}”
                        </p>
                      )}
                      {item.date && (
                        <p className="mt-1.5 text-[11.5px] font-semibold text-[#9C7E69]">
                          {item.date}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Circular Social Row & Footer */}
      <footer className="relative z-10 mt-14 px-5 text-center">
        <p className="mb-4 font-hand text-[19px] text-[#694635]">
          Ghé thăm Tí và bà nội trên mạng xã hội nha!
        </p>
        <CircularSocialRow
          size="lg"
          showLabels
          labelClassName="text-[#694635]"
        />
        <p className="mt-8 text-[13px] font-semibold text-[#8B6A55]">
          © Góc nhỏ của Tí • Chuyện Nhà Thằng Tí
        </p>
      </footer>
    </main>
  );
}
