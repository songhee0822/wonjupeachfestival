import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { FOOD_MENU } from '../data/festivalData';
import { Translations } from '../data/translations';

interface FoodPageProps {
  t: Translations;
  jumpTimeType?: { timeType: 'day' | 'night'; ts: number } | null;
}

export const FoodPage: React.FC<FoodPageProps> = ({ t, jumpTimeType }) => {
  const [foodTimeFilter, setFoodTimeFilter] = useState<'day' | 'night'>('night');
  const [selectedBase, setSelectedBase] = useState<string>('치악산 복숭아 증류주');
  const [selectedMixer, setSelectedMixer] = useState<string>('스파클링 탄산수');
  const [selectedTopping, setSelectedTopping] = useState<string>('생복숭아 슬라이스');

  useEffect(() => {
    if (jumpTimeType) {
      setFoodTimeFilter(jumpTimeType.timeType);
    }
  }, [jumpTimeType]);

  const filteredFood = FOOD_MENU.filter((item) => item.timeType === foodTimeFilter);

  return (
    <section id="food" className="w-full bg-white py-14 md:py-28 scroll-mt-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-20">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            03 · {t.food.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.food.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.food.desc}
          </p>

          {/* Clean Day/Night Switcher */}
          <div className="mt-6 sm:mt-9 inline-flex flex-wrap justify-center p-1 sm:p-1.5 bg-slate-100 rounded-2xl sm:rounded-full border border-slate-200/80 max-w-full gap-1 sm:gap-0">
            <button
              onClick={() => setFoodTimeFilter('day')}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold rounded-full transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                foodTimeFilter === 'day'
                  ? 'bg-white text-[#FF6565] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sun className="w-3.5 h-3.5 shrink-0" />
              <span>{t.food.dayTab}</span>
            </button>
            <button
              onClick={() => setFoodTimeFilter('night')}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold rounded-full transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                foodTimeFilter === 'night'
                  ? 'bg-white text-[#FF6565] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Moon className="w-3.5 h-3.5 shrink-0" />
              <span>{t.food.nightTab}</span>
            </button>
          </div>
        </div>

        {/* Food Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7 mb-10 md:mb-14">
          {filteredFood.map((food) => (
            <div
              key={food.id}
              className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-rose-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-2.5">
                  <span className="text-xs font-medium text-slate-400">
                    {food.vendor}
                  </span>
                  {food.badge && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/80">
                      {food.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {food.name}
                </h3>
                <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                  {food.summary}
                </p>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-[#FF6565]">
                  {food.timeType === 'day' ? '낮 디저트' : '밤 야시장'}
                </span>
                <span className="text-[11px] text-slate-400">
                  {food.timeType === 'day' ? '1F 아케이드' : '1F 골목거리'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Chiaksan Peach Purchase Sources - Horizontal Banner Strip */}
        <div className="mb-12 md:mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 mb-3.5">
            <div className="text-xs sm:text-sm font-extrabold text-slate-900">
              디저트 · 음식 사용 <span className="text-[#FF6565]">치악산 복숭아 산지 구매처</span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              당일 수확 생복숭아 · 선물세트 현장 및 산지 구매 안내
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                tag: '산지 직송',
                name: '원주농협 치악산 복숭아 직판장',
                sub: '백도·황도 선물세트 & 생복숭아',
                bg: 'from-[#FFF1F3] to-[#FFE4E8]',
                border: 'border-rose-200/80',
                accent: 'text-[#E11D48]',
              },
              {
                tag: '공식 공급처',
                name: '소초면 치악산 복숭아 작목반',
                sub: '디저트 팝업 전용 고당도 원과',
                bg: 'from-[#FFF6EE] to-[#FFEAD8]',
                border: 'border-orange-200/80',
                accent: 'text-[#EA580C]',
              },
              {
                tag: '상시 판매',
                name: '원주 로컬푸드 직매장 중앙점',
                sub: '복숭아청·잼 · 중앙시장 도보 3분',
                bg: 'from-[#FFF0F6] to-[#FCE7F3]',
                border: 'border-pink-200/80',
                accent: 'text-[#DB2777]',
              },
              {
                tag: '택배 주문',
                name: '판부면 햇살 치악산 복숭아 농원',
                sub: '새벽 수확 직배송 · 현장 부스 예약',
                bg: 'from-[#F7FEE7] to-[#ECFCCB]',
                border: 'border-lime-200/80',
                accent: 'text-[#4D7C0F]',
              },
            ].map((partner) => (
              <div
                key={partner.name}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${partner.bg} border ${partner.border} px-4 py-3.5 flex items-center justify-between gap-3 shadow-2xs`}
              >
                <div className="min-w-0">
                  <div className={`text-[10px] font-extrabold tracking-wide ${partner.accent}`}>
                    {partner.tag}
                  </div>
                  <div className="text-xs sm:text-[13px] font-extrabold text-slate-900 leading-snug mt-0.5">
                    {partner.name}
                  </div>
                  <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                    {partner.sub}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/90 border border-white flex items-center justify-center shrink-0 shadow-2xs" aria-hidden="true">
                  <svg viewBox="0 0 32 32" className="w-6 h-6">
                    <path d="M16 7c2.5-3 6.5-3 8.5-1-1.8 2.2-4.8 3-8.5 1Z" fill="#65A30D" />
                    <path d="M16 9.5c-4.5-2.5-9.5 1-9.5 6.8 0 5.5 4.8 9.9 9.5 11.7 4.7-1.8 9.5-6.2 9.5-11.7 0-5.8-5-9.3-9.5-6.8Z" fill="#FF758F" />
                    <path d="M16 10.5c3.8-1.4 7.5 1.4 7.5 6 0 4.5-3.6 8.3-7.5 10.2V10.5Z" fill="#FF9E7D" opacity="0.65" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Peach Cocktail Bar DIY */}
        <div className="bg-[#FAF9F8] rounded-2xl sm:rounded-3xl border border-slate-200/80 p-5 sm:p-12 mb-8 sm:mb-10 shadow-xs">
          <div className="max-w-2xl mb-6 sm:mb-10">
            <span className="text-xs font-bold tracking-wider text-[#FF6565] uppercase">
              NIGHT SPECIAL · DIY COCKTAIL
            </span>
            <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              {t.food.diyTitle}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.food.diyDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-6 sm:mb-10">
            {/* Step 1 */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
              <div className="text-xs font-bold text-slate-700 mb-3.5 pb-2.5 border-b border-slate-100">
                {t.food.step1}
              </div>
              <div className="space-y-2">
                {['치악산 복숭아 증류주', '복숭아 과실 와인', '무알콜 피치 퓌레'].map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBase(b)}
                    className={`w-full py-2.5 px-3 text-xs font-medium rounded-xl text-left transition-all cursor-pointer ${
                      selectedBase === b
                        ? 'bg-rose-50/70 text-[#FF6565] font-bold border border-rose-200'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
              <div className="text-xs font-bold text-slate-700 mb-3 pb-2 border-b border-slate-100">
                {t.food.step2}
              </div>
              <div className="space-y-2">
                {['스파클링 탄산수', '달콤 진저에일 토닉', '얼그레이 홍차 티'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMixer(m)}
                    className={`w-full py-2.5 px-3 text-xs font-medium rounded-xl text-left transition-all cursor-pointer ${
                      selectedMixer === m
                        ? 'bg-rose-50/70 text-[#FF6565] font-bold border border-rose-200'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
              <div className="text-xs font-bold text-slate-700 mb-3.5 pb-2.5 border-b border-slate-100">
                {t.food.step3}
              </div>
              <div className="space-y-2">
                {['생복숭아 슬라이스', '핑크 식용 글리터', '복숭아 보바 젤리'].map((tG) => (
                  <button
                    key={tG}
                    onClick={() => setSelectedTopping(tG)}
                    className={`w-full py-2.5 px-3 text-xs font-medium rounded-xl text-left transition-all cursor-pointer ${
                      selectedTopping === tG
                        ? 'bg-rose-50/70 text-[#FF6565] font-bold border border-rose-200'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tG}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Combination Preview */}
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <div>
              <span className="font-bold text-[#FF6565] mr-2">레시피 조합:</span>
              <strong className="text-slate-800">{selectedBase} + {selectedMixer} + {selectedTopping}</strong>
            </div>
            <span className="font-semibold text-slate-700 bg-slate-100 px-4 py-1.5 rounded-full text-center text-xs">
              {t.food.diyNote}
            </span>
          </div>
        </div>

        {/* Alcohol Rules Banner: Larger text with colorful peach/rose styling */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-rose-50 via-pink-50/90 to-orange-50/80 rounded-2xl border border-rose-200/80 text-center shadow-2xs">
          <p className="text-sm sm:text-base md:text-lg font-semibold text-rose-800 leading-relaxed break-keep">
            {t.food.ruleNotice}
          </p>
        </div>
      </div>
    </section>
  );
};
