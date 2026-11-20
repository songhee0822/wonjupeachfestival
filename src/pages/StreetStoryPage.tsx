import React, { useState, useRef } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { Translations } from '../data/translations';
import marketAlleyNightImg from '../assets/images/market_alley_night_1794209098465.jpg';
import alleyTraditionalDayImg from '../assets/images/alley_traditional_day_1794209099586.jpg';

interface StreetStoryPageProps {
  t: Translations;
}

export const StreetStoryPage: React.FC<StreetStoryPageProps> = ({ t }) => {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <section id="street-story" className="w-full bg-white py-14 md:py-28 scroll-mt-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-14">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            07 · {t.streetStory.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.streetStory.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.streetStory.desc}
          </p>
        </div>

        {/* Interactive Before / After Alley Transformation Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-[16/10] sm:aspect-video w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl shadow-slate-200/70 border border-slate-200/80 select-none cursor-ew-resize">
            <div
              ref={containerRef}
              className="absolute inset-0"
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={(e) => isDragging && handleSliderMove(e.clientX)}
              onTouchMove={(e) => handleSliderMove(e.touches[0].clientX)}
            >
              {/* AFTER (Night Festival) */}
              <img
                src={marketAlleyNightImg}
                alt="미로예술 원주중앙시장 야경"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* BEFORE (Vintage Traditional Alley) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={alleyTraditionalDayImg}
                  alt="원주 중앙시장 옛 풍경"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xl pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white text-[#FF6565] rounded-full shadow-lg border border-slate-200 flex items-center justify-center text-xs font-bold">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

              {/* Tags */}
              <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-black/65 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full pointer-events-none max-w-[44%] truncate">
                {t.streetStory.beforeLabel}
              </div>
              <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 bg-[#FF6565]/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full pointer-events-none max-w-[44%] truncate">
                {t.streetStory.afterLabel}
              </div>

              <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 bg-black/65 backdrop-blur-md text-white text-[10px] sm:text-xs px-3 py-1 sm:px-4 sm:py-1.5 rounded-full pointer-events-none whitespace-nowrap">
                {t.streetStory.dragGuide}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
