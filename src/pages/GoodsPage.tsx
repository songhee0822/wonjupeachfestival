import React, { useState, useEffect } from 'react';
import { Gift } from 'lucide-react';
import { GOODS_LIST, GoodsItem } from '../data/festivalData';
import { Translations } from '../data/translations';
import { GoodsDetailModal } from '../components/GoodsDetailModal';

interface GoodsPageProps {
  t: Translations;
  jumpGoodsId?: { id: string; ts: number } | null;
}

const GoodsCard: React.FC<{
  goods: GoodsItem;
  fadeTick: number;
  onSelect: (item: GoodsItem) => void;
}> = ({ goods, fadeTick, onSelect }) => {
  const activeIdx = goods.images.length > 1 ? fadeTick % goods.images.length : 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(goods)}
      className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg hover:shadow-rose-100/60 hover:border-rose-300 transition-all duration-300 overflow-hidden text-left flex flex-col cursor-pointer"
    >
      {/* Image Stage */}
      <div className="relative aspect-square w-full bg-white p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
          {goods.images.map((img, idx) => (
            <img
              key={img.src}
              src={img.src}
              alt={`${goods.name} - ${img.label}`}
              className={`absolute inset-0 m-auto max-h-[84%] max-w-[84%] object-contain transition-opacity duration-700 ease-in-out ${
                idx === activeIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}
        </div>

        {/* Subtle variant dots for fading multi-image items */}
        {goods.images.length > 1 && (
          <div className="absolute bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-0.5 sm:py-1 rounded-full bg-white/80 backdrop-blur-2xs border border-slate-100">
            {goods.images.map((img, idx) => (
              <span
                key={img.src}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIdx ? 'w-3.5 bg-[#FF6565]' : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Minimal Name Bar */}
      <div className="px-3.5 py-3 sm:px-4 sm:py-3.5 border-t border-slate-100 bg-[#FFFCFC] group-hover:bg-rose-50/40 transition-colors text-center">
        <h3 className="text-xs sm:text-base font-bold text-slate-900 group-hover:text-[#FF6565] transition-colors leading-snug break-keep">
          {goods.name}
        </h3>
      </div>
    </button>
  );
};

export const GoodsPage: React.FC<GoodsPageProps> = ({ t, jumpGoodsId }) => {
  const [selectedGoods, setSelectedGoods] = useState<GoodsItem | null>(null);
  const [fadeTick, setFadeTick] = useState<number>(0);

  useEffect(() => {
    if (jumpGoodsId) {
      const match = GOODS_LIST.find((g) => g.id === jumpGoodsId.id);
      if (match) {
        setSelectedGoods(match);
      }
    }
  }, [jumpGoodsId]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeTick((prev) => prev + 1);
    }, 2300);
    return () => clearInterval(interval);
  }, []);

  const generalGoods = GOODS_LIST.filter((item) => item.category === 'general');
  const keyringGoods = GOODS_LIST.filter((item) => item.category === 'keyring');

  return (
    <section
      id="goods"
      className="w-full bg-[#F7F6F5] border-y border-slate-200/80 py-14 md:py-28 scroll-mt-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-20">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            04 · {t.goods.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.goods.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.goods.desc}
          </p>

          <div className="mt-6 sm:mt-7 inline-flex items-center gap-2 px-4 py-2.5 sm:py-2 rounded-2xl sm:rounded-full bg-white border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700 shadow-2xs text-left sm:text-center leading-snug">
            <Gift className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6565] shrink-0" />
            <span>{t.goods.banner}</span>
          </div>
        </div>

        {/* General Merchandise Grid */}
        <div className="mb-10 md:mb-16">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-base sm:text-xl font-extrabold text-slate-900">
              {t.goods.generalTitle}
            </h3>
            <span className="text-xs font-medium text-slate-400">
              {generalGoods.length} ITEMS
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-7">
            {generalGoods.map((goods) => (
              <GoodsCard
                key={goods.id}
                goods={goods}
                fadeTick={fadeTick}
                onSelect={setSelectedGoods}
              />
            ))}
          </div>
        </div>

        {/* Keyrings Grouped Together on One Row */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-base sm:text-xl font-extrabold text-slate-900">
              {t.goods.keyringTitle}
            </h3>
            <span className="text-xs font-medium text-slate-400">
              {keyringGoods.length} KEYRINGS
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {keyringGoods.map((goods) => (
              <GoodsCard
                key={goods.id}
                goods={goods}
                fadeTick={fadeTick}
                onSelect={setSelectedGoods}
              />
            ))}
          </div>
        </div>

        {/* Concise Booth & Event Cross-Reference Strip */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 shadow-2xs">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-[#FF6565] uppercase tracking-wider">
              GOODS PICKUP GUIDE
            </span>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
              티셔츠·복조리 파우치는 <strong className="text-slate-900">2F 스탬프 투어 응모 부스</strong>, 키링·핀뱃지는{' '}
              <strong className="text-slate-900">2F 인스타 공유 이벤트 부스</strong> 및 라동 굿즈샵에서 만나보실 수 있습니다.
            </p>
          </div>
          <a
            href="#map-shuttle"
            className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-full bg-rose-50 hover:bg-rose-100 text-[#FF6565] text-xs font-bold border border-rose-200 transition-colors w-fit"
          >
            2F 부스 위치 보기
          </a>
        </div>
      </div>

      {/* Product Detail Popup Modal */}
      <GoodsDetailModal
        item={selectedGoods}
        onClose={() => setSelectedGoods(null)}
      />
    </section>
  );
};
