import React, { useState, useEffect } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Ticket,
  ArrowRight,
  Eye,
  X,
  Play,
  Pause,
  Film,
  Sparkles,
} from 'lucide-react';
import { Translations } from '../data/translations';
import marketAlleyNightImg from '../assets/images/market_alley_night_1794209098465.jpg';

interface AboutPageProps {
  t: Translations;
  onOpenTicketModal: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  t,
  onOpenTicketModal,
  onScrollToSection,
}) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
  const [isPromoPlaying, setIsPromoPlaying] = useState<boolean>(false);
  const [posterZoomed, setPosterZoomed] = useState<boolean>(false);

  useEffect(() => {
    const targetDate = new Date('2027-07-09T12:00:00+09:00').getTime();
    const updateCountdown = () => {
      const difference = targetDate - new Date().getTime();
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft({ days, hours, minutes });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="w-full bg-white py-12 md:py-24 scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-20">
        {/* TOP OFFICIAL PROMO FILM SHOWCASE */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#FAF9F8] border border-slate-200/80 p-4 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-4 sm:mb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold tracking-widest text-[#FF6565] uppercase">
                <Film className="w-3.5 h-3.5" />
                <span>OFFICIAL PROMO FILM</span>
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
                원주 피치 페스티벌 2027 공식 홍보 영상
              </h2>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-[#FF6565] border border-rose-200 w-fit">
              본편 영상 공개 예정 · 티저
            </span>
          </div>

          <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-lg">
            <div className="relative aspect-video w-full group">
              <img
                src={marketAlleyNightImg}
                alt="원주 피치 페스티벌 2027 공식 홍보 영상 썸네일"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-700 ${
                  isPromoPlaying ? 'scale-105 opacity-95' : 'opacity-75 group-hover:opacity-85'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/20" />

              {/* Top Player Metadata */}
              <div className="hidden sm:flex absolute top-4 left-4 right-4 items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold border border-white/15">
                  WONJU PEACH FESTIVAL 2027 TEASER
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FF6565]/90 text-white text-[10px] font-extrabold">
                  16:9 HD SLOT
                </span>
              </div>

              {/* Center Play / Pause Button */}
              <button
                type="button"
                onClick={() => setIsPromoPlaying((prev) => !prev)}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white/95 hover:bg-white text-[#FF6565] shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                aria-label={isPromoPlaying ? '홍보 영상 일시정지' : '홍보 영상 미리보기 재생'}
              >
                {isPromoPlaying ? (
                  <Pause className="w-6 h-6 sm:w-8 sm:h-8" />
                ) : (
                  <Play className="w-6 h-6 sm:w-8 sm:h-8 ml-0.5 fill-[#FF6565]" />
                )}
              </button>

              {/* Desktop Bottom Caption Overlay */}
              <div className="hidden sm:flex absolute bottom-0 inset-x-0 p-6 items-end justify-between gap-2">
                <div className="text-white">
                  <div className="text-base font-extrabold">
                    {isPromoPlaying
                      ? '티저 프리뷰 재생 중 · 치악산 복숭아와 미로예술시장의 여름 밤'
                      : '재생 버튼을 눌러 홍보 영상 플레이어 프리뷰를 확인해 보세요'}
                  </div>
                  <p className="text-xs text-white/75 mt-0.5">
                    제작 완료되는 공식 홍보 영상이 이 영역에 바로 연결됩니다.
                  </p>
                </div>
                {isPromoPlaying && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-mono w-fit">
                    <span className="w-2 h-2 rounded-full bg-[#FF6565] animate-pulse" />
                    PREVIEWING
                  </span>
                )}
              </div>
            </div>

            {/* Mobile Clean Caption Footer Below Video */}
            <div className="sm:hidden p-3.5 bg-slate-900 text-white flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">
                  {isPromoPlaying ? '티저 프리뷰 재생 중' : '공식 홍보 영상 플레이어 슬롯'}
                </div>
                <p className="text-[11px] text-white/70 mt-0.5">
                  공식 영상 제작 완료 시 바로 연결됩니다.
                </p>
              </div>
              {isPromoPlaying && (
                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6565] animate-pulse" />
                  PLAY
                </span>
              )}
            </div>
          </div>
        </div>

        {/* FESTIVAL INTRO & POSTER */}
        <div>
          {/* Top D-Day Strip */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-7 sm:mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-[#FF6565] shrink-0" />
              <span>{t.about.specs.scheduleVal} · {t.about.specs.placeVal}</span>
            </span>
            <span className="text-xs font-mono text-slate-400 font-semibold tabular-nums">
              D-{timeLeft.days}일 {timeLeft.hours}시간 {timeLeft.minutes}분
            </span>
          </div>

          {/* 2-Column Split: Poster Placeholder on Left, Info on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column: Official Festival Poster */}
            <div className="lg:col-span-5">
              <div className="relative max-w-[280px] sm:max-w-sm mx-auto lg:mx-0 group">
                <div className="relative bg-white p-2.5 sm:p-3.5 rounded-2xl sm:rounded-3xl shadow-md sm:shadow-lg shadow-slate-200/70 border border-rose-100 transition-all duration-300 group-hover:shadow-xl">
                  <button
                    type="button"
                    onClick={() => setPosterZoomed(true)}
                    className="relative aspect-[3/4] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#FAF9F8] block cursor-zoom-in"
                    aria-label="공식 포스터 크게 보기"
                  >
                    <img
                      src="/assets/aistudio/____1ea04d3f.png"
                      alt="원주 피치 페스티벌 2027 공식 포스터"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white/95 text-slate-900 rounded-full shadow-md backdrop-blur-xs group-hover:text-[#FF6565] transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                      <span>크게보기</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Prominent Title & Key Specs */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-7">
              <div className="space-y-2.5 sm:space-y-3">
                <span className="inline-block text-xs font-bold tracking-widest text-[#FF6565] uppercase">
                  01 · {t.about.subtitle}
                </span>

                <h2 className="text-2xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                  {t.about.title}
                </h2>

                <p className="text-sm sm:text-base font-normal text-slate-600 max-w-xl leading-relaxed pt-1">
                  {t.about.desc1} {t.about.desc2}
                </p>
              </div>

              {/* 3 Clean Key Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1">
                <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6565]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{t.about.specs.scheduleTitle}</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {t.about.specs.scheduleVal}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">{t.about.specs.scheduleSub}</div>
                </div>

                <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6565]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t.about.specs.placeTitle}</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {t.about.specs.placeVal}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">{t.about.specs.placeSub}</div>
                </div>

                <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6565]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{t.about.specs.timeTitle}</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {t.about.specs.timeVal}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">{t.about.specs.timeSub}</div>
                </div>
              </div>

              {/* Clean Action Buttons + Compact Pre-booking Benefit Badge */}
              <div className="pt-1 space-y-3">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    onClick={onOpenTicketModal}
                    className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white bg-[#FF6565] hover:bg-[#fa5050] active:scale-98 transition-all rounded-full shadow-lg shadow-rose-200/50 cursor-pointer"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>{t.actions.ticketBooking}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onScrollToSection('timetable')}
                    className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#FF6565] transition-colors cursor-pointer"
                  >
                    <span>{t.actions.viewTimetable}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="inline-flex items-start sm:items-center gap-2 text-xs font-semibold text-rose-600 bg-rose-50/80 border border-rose-100 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full">
                  <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0" />
                  <span>{t.about.welcomeCouponTitle} ({t.ticketModal.subtitle})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official Poster Lightbox Modal */}
      {posterZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setPosterZoomed(false)}
        >
          <div
            className="relative max-w-md w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border border-rose-100 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPosterZoomed(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md flex items-center justify-center cursor-pointer"
              aria-label="포스터 닫기"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src="/assets/aistudio/____1ea04d3f.png"
              alt="원주 피치 페스티벌 2027 공식 포스터 확대"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[82vh] object-contain rounded-2xl"
            />
            <div className="mt-2.5 text-center text-xs font-semibold text-slate-500">
              원주 피치 페스티벌 2027 공식 포스터 · 2027.07.09 — 07.11
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

