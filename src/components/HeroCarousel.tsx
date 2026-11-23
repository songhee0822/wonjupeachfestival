import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Calendar, MapPin, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { Translations } from '../data/translations';

interface HeroCarouselProps {
  t: Translations;
  onOpenTicketModal: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const MEDIA_ART_PANELS = [
  {
    src: '/assets/aistudio/1_55a799f5.webp',
    alt: '원주 피치 페스티벌 성벽 3D 미디어 파사드',
    label: 'WALL FACADE 01',
  },
  {
    src: '/assets/aistudio/2_368f3d54.png',
    alt: '복숭아 물결 & 벽면 라이트 프로젝션',
    label: 'WALL & FLOOR 02',
  },
  {
    src: '/assets/aistudio/3_c5db72bd.JPG',
    alt: '관람차 & 복숭아 바닥 미디어아트 프로젝션',
    label: 'FLOOR ART 03',
  },
  {
    src: '/assets/aistudio/4_f9769463.webp',
    alt: '마스코트 도도와 벚꽃 바닥 라이트 아트워크',
    label: 'DO-DO LIGHT 04',
  },
];

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  t,
  onOpenTicketModal,
  onScrollToSection,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slides = t.hero.slides;
  const slideCount = slides.length;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, slideCount]);

  return (
    <div className="relative w-full bg-[#18181B] text-white overflow-hidden select-none">
      {/* Grand Rotating Visual Stage */}
      <div
        className="relative h-[470px] sm:h-[600px] md:h-[680px] lg:h-[720px] w-full flex items-center justify-center overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Carousel Slides */}
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          const isPrev = index === (currentSlide - 1 + slideCount) % slideCount;
          const isNext = index === (currentSlide + 1) % slideCount;

          return (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-out flex items-center justify-center ${
                isActive
                  ? 'opacity-100 scale-100 z-20 pointer-events-auto'
                  : isPrev
                  ? 'opacity-0 -translate-x-full scale-95 z-10 pointer-events-none'
                  : isNext
                  ? 'opacity-0 translate-x-full scale-95 z-10 pointer-events-none'
                  : 'opacity-0 scale-90 z-0 pointer-events-none'
              }`}
            >
              {/* Slide Background Visual */}
              {index === 0 ? (
                /* Unified 4-Panel Media Art Canvas naturally merged into one top visual */
                <div className="absolute inset-0 bg-[#140F16] overflow-hidden">
                  <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-0.5 sm:gap-1 p-0.5 sm:p-1">
                    {MEDIA_ART_PANELS.map((panel) => (
                      <div key={panel.src} className="relative w-full h-full overflow-hidden rounded-lg sm:rounded-xl">
                        <img
                          src={panel.src}
                          alt={panel.alt}
                          className={`w-full h-full object-cover transition-transform duration-7000 ease-out ${
                            isActive ? 'scale-105' : 'scale-100'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                        {/* Soft edge blend so all 4 night-lighting scenes fuse naturally */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25 pointer-events-none" />
                      </div>
                    ))}
                  </div>
                  {/* Soft radial center seam glow & bottom-left contrast scrim */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(20,15,22,0.55)_100%)] pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent sm:bg-gradient-to-tr sm:from-black/85 sm:via-black/30 sm:to-transparent pointer-events-none" />
                </div>
              ) : (
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className={`w-full h-full object-cover transition-transform duration-7000 ease-out ${
                      isActive ? 'scale-105' : 'scale-100'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  {/* Asymmetric Gradient Overlay: Darkens only bottom-left so the main image is crystal clear! */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent sm:bg-gradient-to-tr sm:from-black/90 sm:via-black/35 sm:to-transparent" />
                </div>
              )}

              {/* Slide Content Layer: Positioned at the BOTTOM LEFT */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 pb-12 sm:pb-20 text-left flex flex-col items-start justify-end h-full">
                <div className="max-w-2xl w-full">
                  {/* Tag Badge */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[10px] sm:text-xs font-extrabold tracking-widest uppercase text-white shadow-lg mb-2.5 sm:mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FFC49A]" />
                    <span>{slide.tag}</span>
                  </span>

                  {/* Big Stylized Festival Headline */}
                  <h2 className="text-[28px] sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.15] text-white drop-shadow-2xl whitespace-pre-line mb-2.5 sm:mb-3 text-balance animate-in fade-in slide-in-from-bottom-3 duration-600">
                    {slide.title}
                  </h2>

                  {/* Description */}
                  <p className="text-xs sm:text-sm md:text-base text-white/90 font-medium leading-relaxed drop-shadow-md mb-4 sm:mb-6 max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
                    {slide.desc}
                  </p>

                  {/* Date & Location Strip */}
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-3 text-[11px] sm:text-xs font-semibold text-white/95 bg-black/50 backdrop-blur-md px-3.5 py-2 rounded-xl sm:rounded-full border border-white/20 mb-5 sm:mb-6 shadow-lg w-fit max-w-full">
                    <div className="flex items-center gap-1.5 text-[#FCBBAF]">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.hero.dates}</span>
                    </div>
                    <span className="hidden sm:inline text-white/40">•</span>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6565] shrink-0" />
                      <span>{t.hero.location}</span>
                    </div>
                  </div>

                  {/* Action CTA Buttons */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <button
                      onClick={() => {
                        if (slide.targetId === 'about') {
                          onOpenTicketModal();
                        } else {
                          onScrollToSection(slide.targetId);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#FF6565] hover:bg-[#fa5050] active:scale-95 text-white text-xs sm:text-sm font-bold shadow-xl shadow-rose-900/50 transition-all cursor-pointer"
                    >
                      <span>{slide.btnText}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>

                    <button
                      onClick={onOpenTicketModal}
                      className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer"
                    >
                      <span>{t.actions.ticketBooking}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel Navigation Arrows (Desktop/Tablet so mobile text stays clear) */}
        <button
          onClick={prevSlide}
          aria-label={t.actions.prev}
          className="hidden sm:flex absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={nextSlide}
          aria-label={t.actions.next}
          className="hidden sm:flex absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Slide Indicator Dots: Positioned at Bottom Right */}
        <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-10 z-30 flex items-center gap-1.5 sm:gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentSlide
                  ? 'w-6 sm:w-7 h-1.5 sm:h-2 bg-[#FF6565]'
                  : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/50 hover:bg-white/90'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* High-Impact Ticker Bar Directly Beneath Hero */}
      <div className="relative bg-[#FF6565] text-white py-2 sm:py-3 border-y border-rose-400 overflow-hidden font-extrabold text-[11px] sm:text-sm tracking-wider uppercase flex items-center">
        <div className="flex shrink-0 animate-marquee whitespace-nowrap items-center gap-6">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            {t.hero.tickerText}
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-mono">
            2027.07.09 — 07.11
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white" />
            {t.hero.tickerText}
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-mono">
            WONJU JUNGANG MARKET
          </span>
        </div>

        <div className="flex shrink-0 animate-marquee whitespace-nowrap items-center gap-6" aria-hidden="true">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            {t.hero.tickerText}
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-mono">
            2027.07.09 — 07.11
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white" />
            {t.hero.tickerText}
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-mono">
            WONJU JUNGANG MARKET
          </span>
        </div>
      </div>
    </div>
  );
};
