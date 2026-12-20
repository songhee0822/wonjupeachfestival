import React, { useState, useEffect } from 'react';
import {
  Stamp,
  MapPin,
  Gift,
  ArrowRight,
  Eye,
  X,
} from 'lucide-react';
import { Translations } from '../data/translations';

interface StampTourPageProps {
  t: Translations;
  onNavigateToMap: (poiId?: string) => void;
  onSelectGoods?: (goodsId: string) => void;
}

export const StampTourPage: React.FC<StampTourPageProps> = ({
  t,
  onNavigateToMap,
  onSelectGoods,
}) => {
  const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!zoomedImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomedImage]);

  return (
    <section
      id="stamp-tour"
      className="w-full bg-white border-b border-slate-200/80 py-14 md:py-28 scroll-mt-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            05 · {t.stampTour.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.stampTour.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.stampTour.desc}
          </p>
        </div>

        {/* Balanced 2-Column Layout: Booth + Compact Paper Stamp Card Preview on Left, Steps & Rewards on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column: Booth Photo + Supplemental Paper Stamp Card Thumbnail */}
          <div className="lg:col-span-6 bg-[#FAF9F8] rounded-2xl sm:rounded-3xl border border-rose-100 p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold text-[#FF6565]">
                  <Stamp className="w-3.5 h-3.5" />
                  <span>2F 나동 스탬프 투어 응모 부스</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  12:00 - 21:30
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setZoomedImage({
                    src: '/assets/aistudio/____d180b905.png',
                    alt: '원주 피치 페스티벌 스탬프 투어 부스',
                  })
                }
                className="relative w-full aspect-[16/10] bg-white rounded-2xl border border-slate-200/80 overflow-hidden group cursor-zoom-in block"
                aria-label="스탬프 투어 부스 크게 보기"
              >
                <img
                  src="/assets/aistudio/____d180b905.png"
                  alt="원주 피치 페스티벌 스탬프 투어 부스"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-slate-200/80 text-[10px] font-bold text-slate-700 shadow-xs group-hover:text-[#FF6565]">
                  <Eye className="w-3 h-3" />
                  <span>확대</span>
                </span>
              </button>
            </div>

            {/* Compact Supplemental Physical Stamp Card Preview */}
            <div className="bg-white rounded-2xl border border-rose-100/90 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setZoomedImage({
                    src: '/assets/aistudio/image_8ef79fb0.png',
                    alt: '원주 피치 페스티벌 실물 지류 도장판 예시',
                  })
                }
                className="flex items-center gap-3 text-left group cursor-zoom-in min-w-0 flex-1"
                aria-label="실물 지류 도장판 크게 보기"
              >
                <div className="relative w-20 sm:w-24 aspect-[3/2] rounded-xl overflow-hidden border border-rose-100 bg-[#FAF9F8] shrink-0">
                  <img
                    src="/assets/aistudio/image_8ef79fb0.png"
                    alt="실물 지류 도장판 미리보기"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold text-[#FF6565]">
                    현장 배부 지류 도장판 (예시)
                  </div>
                  <div className="text-xs font-bold text-slate-800 leading-snug mt-0.5">
                    1F 인포메이션 · 부스 수령
                  </div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 group-hover:text-[#FF6565] mt-0.5">
                    <Eye className="w-3 h-3" />
                    <span>클릭 시 도장판 크게 보기</span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigateToMap('poi-event-stamp')}
                className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[#FF6565] text-[11px] font-bold transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>부스 위치 보기</span>
              </button>
            </div>
          </div>

          {/* Right Column: 3-Step Rules + Selectable Gift Preview */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {/* Participation 3 Steps */}
            <div className="bg-[#FAF9F8] rounded-2xl sm:rounded-3xl border border-slate-200/80 p-5 sm:p-6 space-y-3.5">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                스탬프 투어 참여 방법
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    step: 'STEP 01',
                    title: '지류 도장판 수령',
                    desc: '1F 인포메이션 또는 체험 부스에서 실물 스탬프 용지 수령',
                  },
                  {
                    step: 'STEP 02',
                    title: '스탬프 6개 수집',
                    desc: '체험·포토·이벤트 부스 방문해 복숭아 스탬프 6개 날인',
                  },
                  {
                    step: 'STEP 03',
                    title: '굿즈 선택 교환',
                    desc: '2F 나동 스탬프 투어 응모 부스에서 기념품 1종 수령',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="bg-white rounded-2xl border border-slate-200/70 p-3.5 space-y-1"
                  >
                    <div className="text-[10px] font-black text-[#FF6565] tracking-wider">
                      {item.step}
                    </div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {item.title}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Selectable Completion Gifts */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-rose-200/80 p-5 sm:p-6 shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-[#FF6565]" />
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    완주 기념품 (택 1 선택 증정)
                  </h3>
                </div>
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100">
                  일일 한정 수량
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    goodsId: 'g-tshirt',
                    name: '페스티벌 티셔츠',
                    sub: '화이트 / 블랙 2종',
                    img: '/assets/aistudio/______0215715b.png',
                  },
                  {
                    goodsId: 'g-pouch',
                    name: '도도 복조리 파우치',
                    sub: '자수 플러시 파우치',
                    img: '/assets/aistudio/___________df654085.PNG',
                  },
                ].map((reward) => (
                  <button
                    key={reward.goodsId}
                    type="button"
                    onClick={() => onSelectGoods && onSelectGoods(reward.goodsId)}
                    className="group bg-[#FAF9F8] hover:bg-rose-50/50 rounded-2xl border border-slate-200/80 hover:border-rose-200 p-3 flex items-center gap-2.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 p-1 flex items-center justify-center shrink-0">
                      <img
                        src={reward.img}
                        alt={reward.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900 group-hover:text-[#FF6565] truncate">
                        {reward.name}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate mt-0.5">
                        {reward.sub}
                      </div>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#FF6565] mt-1">
                        <span>상세보기</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border border-rose-100 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-slate-700 shadow-md flex items-center justify-center cursor-pointer"
              aria-label="이미지 닫기"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[82vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};
