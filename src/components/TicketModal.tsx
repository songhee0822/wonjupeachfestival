import React, { useState, useEffect } from 'react';
import {
  X,
  Ticket,
  Calendar,
  Clock,
  ShieldCheck,
  ArrowRight,
  Phone,
  UserCheck,
  CheckCircle2,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  BellRing,
} from 'lucide-react';
import { TICKET_PACKAGES } from '../data/festivalData';
import { Translations } from '../data/translations';
import wornPeachWristbandImg from '../assets/images/peach_wristband_front_white_bg_1795197938362.jpg';
import wornAdultWristbandImg from '../assets/images/adult_wristband_olive_worn_white_bg_1795415598675.jpg';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackageId?: string;
  t: Translations;
}

interface ReservationRecord {
  code: string;
  packageId: string;
  packageName: string;
  date: string;
  timeSlot: 'day' | 'night';
  quantity: number;
  ageGroup: string;
  gender: string;
  phoneNumber: string;
  privacyAgreed: boolean;
  marketingAgreed: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'wpf_2027_reservation';
const ALARM_PREFS_KEY = 'wpf_2027_alarm_prefs';

export const TicketModal: React.FC<TicketModalProps> = ({
  isOpen,
  onClose,
  initialPackageId = 'ticket-1day',
  t,
}) => {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(initialPackageId);
  const [selectedDate, setSelectedDate] = useState<string>('2027.07.09 (금)');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<'day' | 'night'>('day');
  const [ageGroup, setAgeGroup] = useState<string>('20');
  const [gender, setGender] = useState<string>('female');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [privacyAgreed, setPrivacyAgreed] = useState<boolean>(false);
  const [marketingAgreed, setMarketingAgreed] = useState<boolean>(false);
  const [consentError, setConsentError] = useState<string>('');
  const [showPrivacyDetail, setShowPrivacyDetail] = useState<boolean>(false);
  const [showMarketingDetail, setShowMarketingDetail] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    setSelectedPackageId(initialPackageId);
  }, [initialPackageId]);

  useEffect(() => {
    if (!isOpen) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ReservationRecord;
        if (parsed && parsed.code) {
          setConfirmedReservation(parsed);
        }
      }
    } catch {
      // Ignore storage read error
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    let formatted = raw;
    if (raw.length > 3 && raw.length <= 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3)}`;
    } else if (raw.length > 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7, 11)}`;
    }
    setPhoneNumber(formatted);
    if (phoneError) setPhoneError('');
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = phoneNumber.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 10) {
      setPhoneError(t.ticketModal.phoneError);
      return;
    }

    if (!privacyAgreed) {
      setConsentError('필수 개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    setIsSubmitting(true);
    const pkg = TICKET_PACKAGES.find((p) => p.id === selectedPackageId) || TICKET_PACKAGES[0];
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const code = `WPF27-${digitsOnly.slice(-4)}-${randomDigits}`;

    const record: ReservationRecord = {
      code,
      packageId: pkg.id,
      packageName: pkg.name,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      quantity: 1,
      ageGroup,
      gender,
      phoneNumber,
      privacyAgreed: true,
      marketingAgreed,
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
        if (marketingAgreed) {
          const existingPrefs = localStorage.getItem(ALARM_PREFS_KEY);
          const parsedPrefs = existingPrefs ? JSON.parse(existingPrefs) : {};
          localStorage.setItem(
            ALARM_PREFS_KEY,
            JSON.stringify({
              enabled: true,
              leadMinutes: parsedPrefs.leadMinutes || 10,
            })
          );
          window.dispatchEvent(new Event('wpf-alarm-sync'));
        }
      } catch {
        // Ignore storage write error
      }
      setConfirmedReservation(record);
      setIsSubmitting(false);
    }, 300);
  };

  const handleResetToNewBooking = () => {
    setConfirmedReservation(null);
    setPhoneError('');
    setConsentError('');
  };

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-rose-100 overflow-hidden max-h-[90dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Soft, Light Header */}
        <div className="bg-gradient-to-r from-rose-50 via-pink-50 to-white px-4 sm:px-6 py-3.5 sm:py-4 border-b border-rose-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white text-[#FF6565] flex items-center justify-center shadow-xs">
              <Ticket className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                {t.ticketModal.title}
              </h3>
              <p className="text-xs text-rose-500 font-medium">
                {t.ticketModal.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-white transition-colors cursor-pointer"
            aria-label={t.actions.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedReservation ? (
          /* CONFIRMED IN-WEBSITE RESERVATION PASS */
          <>
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-extrabold text-slate-900">
                  {t.ticketModal.confirmedTitle}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed break-keep">
                  {t.ticketModal.confirmedDesc}
                </p>
              </div>

              {/* Mobile Ticket Card */}
              <div className="bg-[#FAF9F8] rounded-2xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      {t.ticketModal.reservationCodeLabel}
                    </div>
                    <div className="text-lg font-black font-mono tabular-nums text-[#FF6565] tracking-wider mt-0.5">
                      {confirmedReservation.code}
                    </div>
                  </div>
                  {/* Clean Inline SVG Pass Barcode */}
                  <svg
                    viewBox="0 0 88 32"
                    className="w-20 h-8 text-slate-800 shrink-0"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="3" height="28" fill="currentColor" />
                    <rect x="7" y="2" width="2" height="28" fill="currentColor" />
                    <rect x="12" y="2" width="5" height="28" fill="currentColor" />
                    <rect x="20" y="2" width="2" height="28" fill="currentColor" />
                    <rect x="25" y="2" width="4" height="28" fill="currentColor" />
                    <rect x="32" y="2" width="2" height="28" fill="currentColor" />
                    <rect x="37" y="2" width="6" height="28" fill="currentColor" />
                    <rect x="46" y="2" width="2" height="28" fill="currentColor" />
                    <rect x="51" y="2" width="4" height="28" fill="currentColor" />
                    <rect x="58" y="2" width="3" height="28" fill="currentColor" />
                    <rect x="64" y="2" width="2" height="28" fill="currentColor" />
                    <rect x="69" y="2" width="5" height="28" fill="currentColor" />
                    <rect x="77" y="2" width="2" height="28" fill="currentColor" />
                    <rect x="82" y="2" width="4" height="28" fill="currentColor" />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block mb-0.5">{t.ticketModal.step1}</span>
                    <strong className="text-slate-900">{confirmedReservation.packageName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">{t.ticketModal.step2Qty}</span>
                    <strong className="text-slate-900">본인 1인 (개별 예매)</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">{t.ticketModal.step2Date}</span>
                    <strong className="text-slate-900">{confirmedReservation.date}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">{t.ticketModal.step2Time}</span>
                    <strong className="text-slate-900">
                      {confirmedReservation.timeSlot === 'day'
                        ? t.ticketModal.timeDay
                        : t.ticketModal.timeNight}
                    </strong>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-slate-200/70 flex items-center justify-between">
                    <span className="text-slate-400">{t.ticketModal.phoneLabel}</span>
                    <strong className="font-mono text-slate-900">
                      {confirmedReservation.phoneNumber}
                    </strong>
                  </div>
                </div>

                {/* Consent Summary Badges */}
                <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    개인정보 수집 동의 완료
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border inline-flex items-center gap-1 ${
                      confirmedReservation.marketingAgreed
                        ? 'bg-rose-50 text-[#FF6565] border-rose-200'
                        : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}
                  >
                    <BellRing className="w-3 h-3" />
                    <span>
                      {confirmedReservation.marketingAgreed
                        ? '공연 알람·이벤트 수신 동의'
                        : '마케팅·공연 알람 미동의'}
                    </span>
                  </span>
                </div>

                {/* Issued Welcome Drink Coupon Cutout */}
                <div className="pt-3 border-t border-dashed border-rose-200 flex flex-col items-center text-center gap-2">
                  <span className="text-[11px] font-extrabold text-[#FF6565]">
                    {t.about.welcomeCouponBadge} · 현장 1F/2F 바 사용 가능
                  </span>
                  <img
                    src="/assets/welcome_drink_coupon_cutout.png"
                    alt="사전예약 웰컴 드링크 쿠폰"
                    className="w-56 h-auto drop-shadow-md select-none"
                  />
                </div>

                {/* Completely Separated Pickup Wristband Guides */}
                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <div className="text-[11px] font-bold text-slate-700">
                    1F 본인확인부스(티켓부스) 팔찌 수령 안내
                  </div>

                  {/* ① 사전 예약 입장 팔찌 */}
                  <div className="p-2.5 rounded-xl bg-white border border-rose-100 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-[#FF6565]">
                        ① 사전 예약 입장 팔찌
                      </span>
                      <span className="text-[10px] text-slate-400">전 연령 공통 지급</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <img
                        src="/assets/aistudio/image_59c36331.png"
                        alt="요일별 입장 팔찌 3종"
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/10] object-contain rounded-lg border border-rose-50 bg-white p-1"
                      />
                      <img
                        src={wornPeachWristbandImg}
                        alt="사전 예약 입장 팔찌 착용 예시"
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/10] object-cover rounded-lg border border-rose-50"
                      />
                    </div>
                  </div>

                  {/* ② 성인 인증 팔찌 */}
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-slate-900">
                        ② 성인 인증 팔찌 (ADULT)
                      </span>
                      <span className="text-[10px] text-slate-400">신분증 확인 · 만 19세 이상</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <img
                        src="/assets/aistudio/__________1__fd7e2af5.png"
                        alt="ADULT 성인 인증 올리브 그린 팔찌"
                        className="w-full aspect-[16/10] object-contain rounded-lg border border-slate-100 bg-white p-1"
                      />
                      <img
                        src={wornAdultWristbandImg}
                        alt="ADULT 성인 인증 팔찌 착용 예시"
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/10] object-cover rounded-lg border border-slate-100"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-slate-100 shrink-0 flex items-center gap-3">
              <button
                type="button"
                onClick={handleResetToNewBooking}
                className="flex-1 py-3 px-4 text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.ticketModal.newBookingBtn}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 text-xs sm:text-sm font-bold text-white bg-[#FF6565] hover:bg-[#fa5050] transition-colors rounded-full shadow-sm cursor-pointer"
              >
                {t.ticketModal.doneBtn}
              </button>
            </div>
          </>
        ) : (
          /* DIRECT IN-WEBSITE BOOKING FORM */
          <form onSubmit={handleConfirmBooking} className="flex flex-col flex-1 min-h-0">
            <div className="p-4 sm:p-6 space-y-5 overflow-y-auto">
              {/* Welcome Drink Coupon & Separated Wristbands Perk Banner */}
              <div className="rounded-2xl bg-gradient-to-r from-[#FFF3F6] via-[#FFF9FA] to-white border border-rose-200 p-3.5 space-y-2.5">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/assets/welcome_drink_coupon_cutout.png"
                    alt="웰컴 드링크 쿠폰"
                    className="w-20 sm:w-28 h-auto shrink-0 drop-shadow-sm select-none"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#FF6565] text-white text-[10px] font-extrabold">
                      {t.about.welcomeCouponBadge}
                    </span>
                    <p className="text-xs font-bold text-slate-800 leading-snug">
                      {t.about.welcomeCouponTitle}
                    </p>
                  </div>
                </div>

                {/* Separated 2 Wristbands Preview */}
                <div className="pt-2 border-t border-rose-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="p-2 rounded-xl bg-white border border-rose-100 flex items-center gap-2">
                    <img
                      src="/assets/aistudio/image_59c36331.png"
                      alt="사전 예약 입장 팔찌"
                      referrerPolicy="no-referrer"
                      className="w-16 h-10 object-contain bg-white rounded-lg shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold text-[#FF6565] truncate">
                        ① 사전 예약 팔찌
                      </div>
                      <div className="text-[10px] text-slate-500 leading-tight">
                        요일별 3종 지급
                      </div>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                    <img
                      src={wornAdultWristbandImg}
                      alt="성인 인증 ADULT 팔찌"
                      referrerPolicy="no-referrer"
                      className="w-14 h-10 object-contain bg-white rounded-lg shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold text-slate-900 truncate">
                        ② 성인 인증 팔찌
                      </div>
                      <div className="text-[10px] text-slate-500 leading-tight">
                        주류 부스 별도 발급
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 1. Ticket Package Selection */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700">{t.ticketModal.step1}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {TICKET_PACKAGES.map((pkg) => {
                    const isSelected = selectedPackageId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-rose-50/70 border-[#FF6565] shadow-2xs'
                            : 'bg-white border-slate-200 hover:border-rose-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-bold text-xs sm:text-sm text-slate-900">
                            {pkg.name}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                            {pkg.badge}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 line-clamp-1">
                          {pkg.summary}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Pure Dates & Time Slot */}
              <div className="space-y-3 p-4 bg-[#FAF9F8] rounded-2xl border border-slate-200/80">
                <div>
                  <div className="text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#FF6565]" />
                    <span>{t.ticketModal.step2Date}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['2027.07.09 (금)', '2027.07.10 (토)', '2027.07.11 (일)'].map((date) => {
                      const isSelected = selectedDate === date;
                      return (
                        <button
                          key={date}
                          type="button"
                          onClick={() => setSelectedDate(date)}
                          className={`py-2 px-1 sm:px-2 text-[11px] sm:text-xs font-bold rounded-xl border text-center transition-all cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#FF6565] text-white border-[#FF6565] shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-rose-200'
                          }`}
                        >
                          {date.replace('2027.', '')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Daytime vs Nighttime Slot Selection */}
                <div>
                  <div className="text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FF6565]" />
                    <span>{t.ticketModal.step2Time}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTimeSlot('day')}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        selectedTimeSlot === 'day'
                          ? 'bg-white border-[#FF6565] text-[#FF6565] ring-2 ring-rose-200 shadow-2xs'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span>{t.ticketModal.timeDay}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTimeSlot('night')}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        selectedTimeSlot === 'night'
                          ? 'bg-slate-900 border-slate-900 text-white shadow-2xs'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-purple-400" />
                      <span>{t.ticketModal.timeNight}</span>
                    </button>
                  </div>
                </div>

                {/* Individual Booking Policy Notice (1 person per booking) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 px-3 py-2 rounded-xl bg-white border border-rose-100 text-[11px]">
                  <span className="font-bold text-[#FF6565] shrink-0">1인 1매 개별 예매</span>
                  <span className="text-slate-500 leading-snug">동반인도 각자 본인 번호로 따로 예매해 주세요.</span>
                </div>
              </div>

              {/* 3. Visitor Registration */}
              <div className="space-y-3 pt-1 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <UserCheck className="w-3.5 h-3.5 text-[#FF6565]" />
                  <span>{t.ticketModal.userInfoTitle}</span>
                </div>

                {/* Age Group */}
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    {t.ticketModal.ageLabel}
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { id: '10', label: t.ticketModal.age10 },
                      { id: '20', label: t.ticketModal.age20 },
                      { id: '30', label: t.ticketModal.age30 },
                      { id: '40', label: t.ticketModal.age40 },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setAgeGroup(item.id)}
                        className={`py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer text-center ${
                          ageGroup === item.id
                            ? 'bg-[#FF6565] text-white border-[#FF6565] font-bold'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-rose-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    {t.ticketModal.genderLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'female', label: t.ticketModal.genderF },
                      { id: 'male', label: t.ticketModal.genderM },
                      { id: 'none', label: t.ticketModal.genderNone },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setGender(item.id)}
                        className={`py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer text-center ${
                          gender === item.id
                            ? 'bg-[#FF6565] text-white border-[#FF6565] font-bold'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-rose-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-[#FF6565]" />
                    <span>{t.ticketModal.phoneLabel}</span>
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    maxLength={13}
                    placeholder={t.ticketModal.phonePlaceholder}
                    className={`w-full px-3.5 py-2 text-xs font-mono bg-slate-50 border rounded-xl text-slate-900 focus:outline-none focus:bg-white transition-all placeholder:text-slate-400 ${
                      phoneError
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-[#FF6565]'
                    }`}
                  />
                  {phoneError && (
                    <p className="mt-1 text-[11px] font-medium text-red-600">{phoneError}</p>
                  )}
                </div>
              </div>

              {/* 4. Privacy & Marketing/Alarm Consent */}
              <div className="p-3.5 bg-[#FAF9F8] rounded-2xl border border-slate-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    개인정보 및 알람 수신 동의
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !(privacyAgreed && marketingAgreed);
                      setPrivacyAgreed(next);
                      setMarketingAgreed(next);
                      if (next) setConsentError('');
                    }}
                    className="text-[11px] font-bold text-[#FF6565] hover:underline cursor-pointer"
                  >
                    전체 동의하기
                  </button>
                </div>

                {/* Required Privacy Consent */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={privacyAgreed}
                        onChange={(e) => {
                          setPrivacyAgreed(e.target.checked);
                          if (e.target.checked) setConsentError('');
                        }}
                        className="w-4 h-4 accent-[#FF6565] rounded cursor-pointer"
                      />
                      <span>
                        <strong className="text-[#FF6565]">[필수]</strong> 개인정보 수집 및 이용 동의
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPrivacyDetail((prev) => !prev)}
                      className="text-[11px] text-slate-400 hover:text-slate-700 inline-flex items-center gap-0.5 shrink-0 cursor-pointer"
                    >
                      <span>상세</span>
                      {showPrivacyDetail ? (
                        <ChevronUp className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                  {showPrivacyDetail && (
                    <div className="text-[11px] text-slate-500 bg-slate-50 rounded-lg p-2 leading-relaxed">
                      · 수집 항목: 휴대전화 번호, 연령대, 성별, 예매 일정<br />
                      · 이용 목적: 사전예매 본인확인, 모바일 입장권 및 팔찌 발급, 현장 안전 운영 안내<br />
                      · 보유 기간: 페스티벌 종료 후 30일 이내 지체 없이 파기
                    </div>
                  )}
                </div>

                {/* Optional Marketing & Stage Alarm Consent */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={marketingAgreed}
                        onChange={(e) => setMarketingAgreed(e.target.checked)}
                        className="w-4 h-4 accent-[#FF6565] rounded cursor-pointer"
                      />
                      <span>
                        <strong className="text-slate-500">[선택]</strong> 공연 알람 · 이벤트/마케팅 수신 동의
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowMarketingDetail((prev) => !prev)}
                      className="text-[11px] text-slate-400 hover:text-slate-700 inline-flex items-center gap-0.5 shrink-0 cursor-pointer"
                    >
                      <span>상세</span>
                      {showMarketingDetail ? (
                        <ChevronUp className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                  {showMarketingDetail && (
                    <div className="text-[11px] text-slate-500 bg-slate-50 rounded-lg p-2 leading-relaxed">
                      · 안내 내용: 타임테이블에 담아둔 공연 시작 전 알람, 경품/드레스코드 이벤트 안내, 차기 원주 피치 페스티벌 소식<br />
                      · 동의 시 웹사이트 내 공연 알람 기능이 자동으로 활성화됩니다. (미동의 시에도 예매 가능)
                    </div>
                  )}
                </div>

                {consentError && (
                  <p className="text-[11px] font-semibold text-red-600">{consentError}</p>
                )}
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{t.ticketModal.supportNote}</span>
              </div>
            </div>

            {/* Direct In-Website Booking Submit Button */}
            <div className="p-4 sm:p-5 bg-white border-t border-slate-100 shrink-0">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 text-sm font-bold text-white bg-[#FF6565] hover:bg-[#fa5050] active:scale-[0.98] transition-all rounded-full shadow-lg shadow-rose-200/60 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span>{isSubmitting ? t.ticketModal.redirecting : t.ticketModal.btnSubmit}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
