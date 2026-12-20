import React, { useState, useEffect } from 'react';
import { X, Check, Sparkles, FileImage, Eye } from 'lucide-react';
import { GoodsItem } from '../data/festivalData';

interface GoodsDetailModalProps {
  item: GoodsItem | null;
  onClose: () => void;
}

export const GoodsDetailModal: React.FC<GoodsDetailModalProps> = ({ item, onClose }) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [showReferenceSheet, setShowReferenceSheet] = useState<boolean>(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setShowReferenceSheet(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const activeImage = item.images[selectedVariantIdx] || item.images[0];
  const isTshirt = item.id === 'g-tshirt';
  const dimBox = activeImage.dimBox ?? item.dimBox ?? { top: 4, bottom: 4, left: 4, right: 4 };
  const activeDimHeight = activeImage.dimensionHeight ?? item.dimensionHeight;
  const activeDimWidth = activeImage.dimensionWidth ?? item.dimensionWidth;
  const guideBottomPct = dimBox.guideBottom ?? dimBox.bottom;

  const splitParen = (text: string) => {
    const idx = text.indexOf('(');
    if (idx === -1) return { main: text, sub: '' };
    return {
      main: text.slice(0, idx).trim(),
      sub: text.slice(idx).trim(),
    };
  };
  const heightLabel = activeDimHeight ? splitParen(activeDimHeight) : null;
  const widthLabel = activeDimWidth ? splitParen(activeDimWidth) : null;

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative bg-[#FFFDFD] rounded-3xl max-w-5xl w-full shadow-2xl border-2 border-[#F8C8D2] overflow-hidden max-h-[90dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-gradient-to-r from-[#FFF0F3] via-[#FFF6F8] to-white px-4 sm:px-7 py-3 sm:py-4 border-b border-[#FAD7DF] flex items-center justify-between gap-2 sm:gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wide bg-gradient-to-r from-[#FF8EA3] to-[#FF6E89] text-white shadow-2xs shrink-0">
                OFFICIAL MD GUIDE
              </span>
              <h3 className="text-base sm:text-xl font-extrabold text-slate-900 truncate">
                {item.name}
              </h3>
            </div>
            {item.subtitle && (
              <p className="text-[11px] sm:text-xs text-[#C84A66] font-medium mt-0.5 sm:mt-1 truncate">
                {item.subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {item.referenceSheetImage && (
              <button
                type="button"
                onClick={() => setShowReferenceSheet((prev) => !prev)}
                className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold border transition-all cursor-pointer ${
                  showReferenceSheet
                    ? 'bg-[#FF748E] text-white border-[#FF748E] shadow-xs'
                    : 'bg-white text-[#D64B68] border-[#F6B9C6] hover:bg-[#FFF0F3]'
                }`}
              >
                {showReferenceSheet ? <Eye className="w-3.5 h-3.5" /> : <FileImage className="w-3.5 h-3.5" />}
                <span>{showReferenceSheet ? '상세 카드' : '가이드 원본'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-white border border-transparent hover:border-[#F8C8D2] transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-7 overflow-y-auto space-y-5 sm:space-y-6">
          {showReferenceSheet && item.referenceSheetImage ? (
            /* Exact Reference Sheet View (하얀색티셔츠상세설명페이지.png) */
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#F8C8D2] bg-white p-2 sm:p-4 shadow-xs">
                <img
                  src={item.referenceSheetImage}
                  alt={`${item.name} 상세 설명 가이드`}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-slate-500">
                <span>* 화이트 · 블랙 컬러 모두 앞면 입체 자수 및 뒷면 Peach Festival 레터링 동일 사양으로 제작됩니다.</span>
                <button
                  type="button"
                  onClick={() => setShowReferenceSheet(false)}
                  className="font-bold text-[#FF6565] hover:underline cursor-pointer"
                >
                  컬러별 상세 보기로 돌아가기 →
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Upper Grid: Product Preview + Pink Header Guide Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Showcase Area (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-2xl border border-[#F8CBD5] p-5 sm:p-6 shadow-2xs">
                  {/* Top Pill Tag */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center px-4 py-1 rounded-full bg-gradient-to-r from-[#FF92A6] to-[#FF7690] text-white text-xs font-extrabold shadow-2xs">
                      {activeImage.label}
                    </span>
                    {item.frontBackNote && (
                      <span className="text-[11px] font-medium text-slate-400 text-right hidden sm:inline">
                        {item.frontBackNote}
                      </span>
                    )}
                  </div>

                  {/* Main Visual with Exact Edge-to-Edge Dimension Rulers */}
                  <div className="relative flex items-center justify-center flex-1 min-h-[230px] sm:min-h-[300px] pl-14 sm:pl-20 pr-2 sm:pr-5 pt-2 pb-12 sm:pb-16">
                    <div className="relative inline-block select-none">
                      <img
                        src={activeImage.src}
                        alt={`${item.name} - ${activeImage.label}`}
                        className="block w-auto h-auto max-h-[210px] sm:max-h-[260px] max-w-full rounded-xl"
                      />

                      {/* Vertical Height Witness Guide Lines */}
                      {heightLabel && (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute border-t border-dashed border-slate-400/55 pointer-events-none"
                            style={{
                              top: `${dimBox.top}%`,
                              left: '-1.5rem',
                              right: `${100 - dimBox.left}%`,
                            }}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute border-t border-dashed border-slate-400/55 pointer-events-none"
                            style={{
                              bottom: `${dimBox.bottom}%`,
                              left: '-1.5rem',
                              right: `${100 - dimBox.left}%`,
                            }}
                          />
                        </>
                      )}

                      {/* Vertical Height Dimension Ruler (left, locked to exact top & bottom %) */}
                      {heightLabel && (
                        <div
                          className="absolute -translate-x-1/2 flex flex-col items-center pointer-events-none"
                          style={{
                            left: '-1.5rem',
                            top: `${dimBox.top}%`,
                            bottom: `${dimBox.bottom}%`,
                          }}
                        >
                          <div className="w-2.5 h-[1.5px] bg-slate-700 shrink-0" />
                          <div className="w-[1.5px] flex-1 bg-slate-700 relative flex items-center justify-center">
                            <div className="bg-white/95 px-1.5 py-0.5 rounded-sm text-center leading-tight whitespace-nowrap shadow-2xs border border-slate-100">
                              <span className="block text-[10px] sm:text-[11px] font-bold text-slate-800">
                                {heightLabel.main}
                              </span>
                              {heightLabel.sub && (
                                <span className="block text-[9px] font-semibold text-slate-500">
                                  {heightLabel.sub}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="w-2.5 h-[1.5px] bg-slate-700 shrink-0" />
                        </div>
                      )}

                      {/* Horizontal Width Witness Guide Lines */}
                      {widthLabel && (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute border-l border-dashed border-slate-400/55 pointer-events-none"
                            style={{
                              left: `${dimBox.left}%`,
                              top: `${100 - guideBottomPct}%`,
                              bottom: '-1.55rem',
                            }}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute border-r border-dashed border-slate-400/55 pointer-events-none"
                            style={{
                              right: `${dimBox.right}%`,
                              top: `${100 - guideBottomPct}%`,
                              bottom: '-1.55rem',
                            }}
                          />
                        </>
                      )}

                      {/* Horizontal Width Dimension Ruler (bottom, locked to exact left & right %) */}
                      {widthLabel && (
                        <div
                          className="absolute flex flex-col items-center pointer-events-none"
                          style={{
                            top: 'calc(100% + 1.25rem)',
                            left: `${dimBox.left}%`,
                            right: `${dimBox.right}%`,
                          }}
                        >
                          <div className="w-full flex items-center">
                            <div className="w-[1.5px] h-2.5 bg-slate-700 shrink-0" />
                            <div className="h-[1.5px] flex-1 bg-slate-700" />
                            <div className="w-[1.5px] h-2.5 bg-slate-700 shrink-0" />
                          </div>
                          <div className="mt-1 text-center leading-tight whitespace-nowrap">
                            <span className="text-[10px] sm:text-[11px] font-bold text-slate-800">
                              {widthLabel.main}
                            </span>
                            {widthLabel.sub && (
                              <span className="ml-1 text-[9.5px] font-semibold text-slate-500">
                                {widthLabel.sub}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Variant Switcher & Design Breakdown if multiple images */}
                  {item.images.length > 1 && (
                    <div className="mt-5 pt-4 border-t border-[#FCE3E9] space-y-3">
                      <div className="text-[11px] font-bold text-slate-500">
                        디자인 구성 ({item.images.length}종)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.images.map((variant, idx) => {
                          const isSelected = idx === selectedVariantIdx;
                          return (
                            <button
                              key={variant.src}
                              type="button"
                              onClick={() => setSelectedVariantIdx(idx)}
                              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FFF0F3] border-[#FF748E] text-[#D64B68] shadow-2xs'
                                  : 'bg-white border-slate-200 text-slate-600 hover:border-[#F6B9C6]'
                              }`}
                            >
                              <img
                                src={variant.src}
                                alt={variant.label}
                                className="w-6 h-6 rounded-md object-contain bg-white border border-slate-100"
                              />
                              <span>{variant.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {item.variantDetails && item.variantDetails[selectedVariantIdx] && (
                        <div className="p-3 rounded-xl bg-[#FFF6F8] border border-[#FAD7DF] text-xs text-slate-700 leading-relaxed">
                          <strong className="text-[#C84A66] block mb-0.5">
                            {item.variantDetails[selectedVariantIdx].label}
                          </strong>
                          <span>{item.variantDetails[selectedVariantIdx].desc}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Column: 상품 정보 / 제작 가이드 Panel (5 cols) */}
                <div className="lg:col-span-5 rounded-2xl border-2 border-[#F8BBD0] bg-white overflow-hidden shadow-xs flex flex-col">
                  {/* Solid Pink Header */}
                  <div className="bg-gradient-to-r from-[#FF91A4] to-[#FF748E] px-5 py-3 text-center">
                    <h4 className="text-base sm:text-lg font-extrabold text-white tracking-wide">
                      {item.guideTitle}
                    </h4>
                  </div>

                  <div className="p-5 space-y-4 flex-1 text-left">
                    {/* Spec Rows with Pink Pills */}
                    {item.specRows.map((row) => (
                      <div key={row.label} className="space-y-1">
                        <span className="inline-block px-3 py-0.5 rounded-full bg-[#FDE0E7] text-[#9E354D] text-[11px] font-extrabold">
                          {row.label}
                        </span>
                        <div className="text-sm font-extrabold text-slate-900 leading-snug">
                          {row.value}
                        </div>
                        {row.sub && (
                          <div className="text-xs text-slate-500">{row.sub}</div>
                        )}
                      </div>
                    ))}

                    <div className="border-t border-[#FDE2E8] pt-3 space-y-1.5">
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#FDE0E7] text-[#9E354D] text-[11px] font-extrabold">
                        규격 & 특징
                      </span>
                      <ul className="space-y-1 pt-0.5">
                        {item.sizeBullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-700"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF8299] shrink-0 mt-1.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#FDE2E8] pt-3 space-y-2">
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#FDE0E7] text-[#9E354D] text-[11px] font-extrabold">
                        안내 및 유의사항
                      </span>
                      <ul className="space-y-1.5">
                        {item.precautions.map((note) => (
                          <li
                            key={note}
                            className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#FFA1B2] text-white flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* 🎁 굿즈 획득 방법 Banner (when provided) */}
              {item.howToGetDesc && (
                <div className="rounded-2xl border border-[#F6B9C6] bg-gradient-to-r from-[#FFF3F6] via-[#FFF9FA] to-white p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FF92A6] to-[#FF7690] text-white text-xs font-extrabold shadow-2xs">
                      🎁 {item.howToGetTitle || '굿즈 획득 방법'}
                    </span>
                    {item.howToGetBadge && (
                      <span className="text-[11px] font-bold text-[#C84A66] bg-white px-3 py-1 rounded-full border border-[#FAD7DF]">
                        {item.howToGetBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                    {item.howToGetDesc}
                  </p>
                  {item.howToGetNotes && item.howToGetNotes.length > 0 && (
                    <ul className="space-y-1 pt-2 border-t border-[#FAD7DF]/70">
                      {item.howToGetNotes.map((notice) => (
                        <li key={notice} className="text-[11px] text-slate-500 leading-relaxed">
                          ※ {notice}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Bottom 3 Detail Cards (Matching 하얀색티셔츠상세설명페이지.png) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {/* 1. 디자인 확대 이미지 */}
                <div className="rounded-2xl border border-[#F8C8D2] bg-gradient-to-b from-[#FFF9FA] to-white p-4 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FF92A6] to-[#FF7690] text-white text-[11px] font-extrabold shadow-2xs mb-3">
                      {item.zoomTitle}
                    </span>
                    <div className="h-32 rounded-xl bg-white border border-[#FCE5EA] flex items-center justify-center overflow-hidden p-2">
                      <img
                        src={activeImage.src}
                        alt={`${item.name} 확대 디테일`}
                        className={`h-full w-auto object-contain ${
                          isTshirt ? 'scale-[2.2] -translate-x-5 translate-y-4' : 'scale-125'
                        }`}
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-600 leading-relaxed">
                    {item.zoomNote}
                  </p>
                </div>

                {/* 2. 뒷면 디테일 / 디테일 포인트 */}
                <div className="rounded-2xl border border-[#F8C8D2] bg-gradient-to-b from-[#FFF9FA] to-white p-4 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FF92A6] to-[#FF7690] text-white text-[11px] font-extrabold shadow-2xs mb-3">
                      {item.backDetailTitle}
                    </span>
                    <div className="h-32 rounded-xl bg-[#FFFDFD] border border-[#FCE5EA] flex flex-col items-center justify-center px-4 text-center">
                      <Sparkles className="w-5 h-5 text-[#FF7690] mb-1.5" />
                      <div className="text-lg font-extrabold text-[#FF7690] tracking-tight">
                        {item.backDetailText}
                      </div>
                      <span className="mt-1 text-[10px] font-semibold text-rose-300 uppercase tracking-widest">
                        WONJU PEACH FESTIVAL
                      </span>
                    </div>
                  </div>
                  {item.backDetailSub && (
                    <p className="mt-3 text-[11px] text-slate-600 leading-relaxed">
                      {item.backDetailSub}
                    </p>
                  )}
                </div>

                {/* 3. 디자인 설명 */}
                <div className="rounded-2xl border border-[#F8C8D2] bg-gradient-to-b from-[#FFF9FA] to-white p-4 flex flex-col justify-between relative overflow-hidden">
                  <div>
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FF92A6] to-[#FF7690] text-white text-[11px] font-extrabold shadow-2xs mb-3">
                      디자인 설명
                    </span>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed whitespace-pre-line pr-2">
                      {item.designStory}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#FCE5EA]">
                    <span className="text-[11px] font-bold text-[#D64B68]">
                      {item.howToGetBadge || '원주 피치 페스티벌 공식 굿즈'}
                    </span>
                    <img
                      src={activeImage.src}
                      alt=""
                      aria-hidden="true"
                      className="w-10 h-10 object-contain opacity-85"
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
