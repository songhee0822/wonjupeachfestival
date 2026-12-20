import React from 'react';
import {
  WineOff,
  Flame,
  Wine,
  Tent,
  CloudRain,
  ShieldCheck,
  Ticket,
  BadgeCheck,
  Sparkles,
} from 'lucide-react';
import { Translations } from '../data/translations';
import wornPeachWristbandImg from '../assets/images/peach_wristband_front_white_bg_1795197938362.jpg';
import wornAdultWristbandImg from '../assets/images/adult_wristband_olive_worn_white_bg_1795415598675.jpg';

interface GuidePageProps {
  t: Translations;
  onOpenTicketModal: () => void;
}

export const GuidePage: React.FC<GuidePageProps> = ({ t, onOpenTicketModal }) => {
  return (
    <section
      id="guide"
      className="w-full bg-[#F7F6F5] border-y border-slate-200/80 py-14 md:py-28 scroll-mt-32"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-20">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            07 · {t.guide.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.guide.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.guide.desc}
          </p>
        </div>

        {/* 1. Prohibited Items 4 Cards */}
        <div className="mb-10 md:mb-20">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-5 sm:mb-7 text-center sm:text-left">
            {t.guide.prohibitedTitle}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6">
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs text-center space-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-100 text-[#FF6565] flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <WineOff className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">{t.guide.prohibited1Title}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                {t.guide.prohibited1Desc}
              </div>
            </div>

            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs text-center space-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-100 text-[#FF6565] flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Flame className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">{t.guide.prohibited2Title}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                {t.guide.prohibited2Desc}
              </div>
            </div>

            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs text-center space-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-100 text-[#FF6565] flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Wine className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">{t.guide.prohibited3Title}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                {t.guide.prohibited3Desc}
              </div>
            </div>

            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs text-center space-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-100 text-[#FF6565] flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Tent className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">{t.guide.prohibited4Title}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                {t.guide.prohibited4Desc}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Rain Policy Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-5 sm:p-10 mb-10 md:mb-20 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-slate-100 text-[#FF6565] flex items-center justify-center shrink-0">
                <CloudRain className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {t.guide.rainTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 sm:mt-1.5 leading-relaxed">
                  {t.guide.rainDesc}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-xs font-semibold text-slate-700 bg-slate-100 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-slate-200 text-center w-fit">
              {t.guide.rainBadge}
            </span>
          </div>
        </div>

        {/* 3. Admission Rules + Completely Separated Wristband Guides */}
        <div className="bg-white p-5 sm:p-10 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-7 sm:space-y-9">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FF6565] shrink-0" />
            <span>{t.guide.stepTitle}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
            <div className="p-5 bg-slate-50/90 rounded-2xl border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-[#FF6565] block">STEP 01</span>
              <strong className="text-sm text-slate-900 block">{t.guide.step1Title}</strong>
              <p className="text-xs text-slate-500 leading-relaxed">
                {t.guide.step1Desc}
              </p>
            </div>
            <div className="p-5 bg-slate-50/90 rounded-2xl border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-[#FF6565] block">STEP 02</span>
              <strong className="text-sm text-slate-900 block">{t.guide.step2Title}</strong>
              <p className="text-xs text-slate-500 leading-relaxed">
                {t.guide.step2Desc}
              </p>
            </div>
            <div className="p-5 bg-slate-50/90 rounded-2xl border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-[#FF6565] block">STEP 03</span>
              <strong className="text-sm text-slate-900 block">{t.guide.step3Title}</strong>
              <p className="text-xs text-slate-500 leading-relaxed">
                {t.guide.step3Desc}
              </p>
            </div>
          </div>

          {/* SECTION A: 온라인 사전 예약 입장 팔찌 (완전 분리) */}
          <div className="pt-7 border-t border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF6565]" />
                <h4 className="text-base font-extrabold text-slate-900">
                  ① 온라인 사전 예약 입장 팔찌 (전 연령 공통)
                </h4>
              </div>
              <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100 w-fit">
                수령처: 1F 본인확인부스 (티켓부스)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl overflow-hidden border border-rose-100 bg-[#FFF9FA] flex flex-col">
                <div className="aspect-[4/3] bg-white p-4 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/__________1__9d8faa21.png"
                    alt="원주 피치 페스티벌 요일별 사전 예약 입장 팔찌 3종 펼친 이미지"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 border-t border-rose-100/80 space-y-1">
                  <span className="text-[11px] font-bold text-[#FF6565] uppercase tracking-wider">
                    PRE-BOOKING BAND · 펼친 디자인
                  </span>
                  <h5 className="text-sm font-bold text-slate-900">
                    요일별 입장 종이 팔찌 3종 (7.11 FRI · 7.12 SAT · 7.13 SUN)
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    예매하신 방문 요일에 맞는 핑크·코랄·라벤더 피치 페스티벌 입장 팔찌가 발급됩니다.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-rose-100 bg-[#FFF9FA] flex flex-col">
                <div className="aspect-[4/3] bg-white p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={wornPeachWristbandImg}
                    alt="사전 예약 PEACH FESTIVAL 입장 팔찌 착용 예시"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 border-t border-rose-100/80 space-y-1">
                  <span className="text-[11px] font-bold text-[#FF6565] uppercase tracking-wider">
                    ADMISSION WEAR SHOT · 착용 예시
                  </span>
                  <h5 className="text-sm font-bold text-slate-900">
                    가볍고 톡톡 튀는 피치 컬러 손목밴드 착용 모습
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    생활 방수 타이벡 소재로 물놀이나 여름 야외 활동 중에도 찢어지지 않으며 자유로운 재입장이 가능합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION B: 성인 인증 팔찌 (완전 분리) */}
          <div className="pt-7 border-t border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-slate-900" />
                <h4 className="text-base font-extrabold text-slate-900">
                  ② 성인 인증 팔찌 (ADULT · 주류 시음·구매 전용)
                </h4>
              </div>
              <span className="text-xs font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 w-fit">
                신분증 확인 후 별도 착용 (만 19세 이상)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-[#FAF9F8] flex flex-col">
                <div className="aspect-[4/3] bg-white p-4 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/__________1__fd7e2af5.png"
                    alt="ADULT 성인 인증 올리브 그린 팔찌 펼친 이미지"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 border-t border-slate-200/70 space-y-1">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                    ADULT VERIFICATION · 펼친 디자인
                  </span>
                  <h5 className="text-sm font-bold text-slate-900">
                    올리브 그린 ADULT 성인 인증 전용 팔찌
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    입장 팔찌와 한눈에 구분되는 세이지·올리브 그린 컬러 팔찌로, 실물 신분증(주민등록증·운전면허증·모바일 신분증) 확인 후 발급됩니다.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-[#FAF9F8] flex flex-col">
                <div className="aspect-[4/3] bg-white p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={wornAdultWristbandImg}
                    alt="ADULT 성인 인증 팔찌 착용 예시"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 border-t border-slate-200/70 space-y-1">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                    ADULT WEAR SHOT · 착용 예시
                  </span>
                  <h5 className="text-sm font-bold text-slate-900">
                    주류 시음 + 판매 부스 & 하이볼 커스텀 바 이용 시 필수
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    착용 시 2F 주류 시음+판매 부스 및 나만의 피치 하이볼/칵테일 커스텀 바에서 매번 신분증을 꺼낼 필요 없이 빠르게 주문할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onOpenTicketModal}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold text-white bg-[#FF6565] hover:bg-[#fa5050] rounded-full shadow-sm transition-all cursor-pointer"
            >
              <Ticket className="w-4 h-4" />
              <span>{t.actions.ticketBooking}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
