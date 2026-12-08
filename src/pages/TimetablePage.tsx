import React, { useState, useEffect, useCallback } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  MapPin,
  X,
  Bell,
  BellRing,
  BellOff,
  Clock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { LINEUP_SCHEDULE, ArtistSchedule } from '../data/festivalData';
import { Translations } from '../data/translations';

interface TimetablePageProps {
  t: Translations;
  onNavigateToMap: (poiId?: string) => void;
  jumpDay?: { day: 'day1' | 'day2' | 'day3'; ts: number } | null;
}

interface AlarmToastData {
  id: string;
  artist: string;
  dayLabel: string;
  time: string;
  stageName: string;
  stage: ArtistSchedule['stage'];
  leadMinutes: number;
  isPreview?: boolean;
}

const SAVED_SCHEDULE_KEY = 'wpf_2027_saved_schedule';
const ALARM_PREFS_KEY = 'wpf_2027_alarm_prefs';

const DAY_DATE_MAP: Record<ArtistSchedule['day'], string> = {
  day1: '2027-07-09',
  day2: '2027-07-10',
  day3: '2027-07-11',
};

function playSoftAlarmChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [587.33, 880]; // D5 -> A5 gentle chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.14 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.45);
    });
  } catch {
    // Audio playback blocked or unavailable
  }
}

export const TimetablePage: React.FC<TimetablePageProps> = ({
  t,
  onNavigateToMap,
  jumpDay,
}) => {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2' | 'day3'>('day2');

  useEffect(() => {
    if (jumpDay) {
      setActiveDay(jumpDay.day);
    }
  }, [jumpDay]);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_SCHEDULE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore read error
    }
    return ['d2-5', 'd2-6'];
  });
  const [alarmEnabled, setAlarmEnabled] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(ALARM_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.enabled === 'boolean') return parsed.enabled;
      }
    } catch {
      // Ignore read error
    }
    return true;
  });
  const [alarmLeadMinutes, setAlarmLeadMinutes] = useState<10 | 20 | 30>(() => {
    try {
      const raw = localStorage.getItem(ALARM_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if ([10, 20, 30].includes(parsed.leadMinutes)) return parsed.leadMinutes;
      }
    } catch {
      // Ignore read error
    }
    return 10;
  });
  const [showSavedDrawer, setShowSavedDrawer] = useState<boolean>(false);
  const [alarmToast, setAlarmToast] = useState<AlarmToastData | null>(null);
  const [notifiedIds, setNotifiedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_SCHEDULE_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore write error
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        ALARM_PREFS_KEY,
        JSON.stringify({ enabled: alarmEnabled, leadMinutes: alarmLeadMinutes })
      );
    } catch {
      // Ignore write error
    }
  }, [alarmEnabled, alarmLeadMinutes]);

  // Listen for marketing/alarm consent changes from TicketModal
  useEffect(() => {
    const syncHandler = () => {
      try {
        const raw = localStorage.getItem(ALARM_PREFS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.enabled === 'boolean') setAlarmEnabled(parsed.enabled);
        }
      } catch {
        // Ignore sync error
      }
    };
    window.addEventListener('wpf-alarm-sync', syncHandler);
    return () => window.removeEventListener('wpf-alarm-sync', syncHandler);
  }, []);

  const fireStageAlarm = useCallback(
    (item: ArtistSchedule, leadMinutes: number, isPreview = false) => {
      setAlarmToast({
        id: item.id,
        artist: item.artist,
        dayLabel: item.dayLabel,
        time: item.time,
        stageName: item.stageName,
        stage: item.stage,
        leadMinutes,
        isPreview,
      });
      playSoftAlarmChime();

      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try {
          new Notification(`🍑 원주 피치 페스티벌 공연 알람`, {
            body: `${item.dayLabel} ${item.time} ${item.artist} 무대 시작 ${leadMinutes}분 전입니다! (${item.stageName})`,
          });
        } catch {
          // Ignore browser notification errors
        }
      }
    },
    []
  );

  // Real-time festival clock check for bookmarked stages
  useEffect(() => {
    if (!alarmEnabled || bookmarkedIds.length === 0) return;

    const checkSchedules = () => {
      const now = new Date();
      const bookmarkedItems = LINEUP_SCHEDULE.filter((item) => bookmarkedIds.includes(item.id));
      for (const item of bookmarkedItems) {
        const dateStr = DAY_DATE_MAP[item.day];
        const target = new Date(`${dateStr}T${item.time}:00`);
        const diffMs = target.getTime() - now.getTime();
        const diffMin = diffMs / 60000;
        const notifyKey = `${item.id}-${alarmLeadMinutes}`;

        if (diffMin >= 0 && diffMin <= alarmLeadMinutes && !notifiedIds.includes(notifyKey)) {
          setNotifiedIds((prev) => [...prev, notifyKey]);
          fireStageAlarm(item, alarmLeadMinutes, false);
          break;
        }
      }
    };

    checkSchedules();
    const timer = setInterval(checkSchedules, 20000);
    return () => clearInterval(timer);
  }, [alarmEnabled, alarmLeadMinutes, bookmarkedIds, notifiedIds, fireStageAlarm]);

  const handleToggleAlarm = async () => {
    const next = !alarmEnabled;
    setAlarmEnabled(next);
    if (next && typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // Ignore permission denial
      }
    }
  };

  const handlePreviewAlarm = () => {
    const firstBookmarked =
      LINEUP_SCHEDULE.find((item) => item.day === activeDay && bookmarkedIds.includes(item.id)) ||
      LINEUP_SCHEDULE.find((item) => bookmarkedIds.includes(item.id)) ||
      LINEUP_SCHEDULE[0];

    if (firstBookmarked) {
      if (!alarmEnabled) setAlarmEnabled(true);
      fireStageAlarm(firstBookmarked, alarmLeadMinutes, true);
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter((item) => item !== id) : [...prev, id];
      if (!exists && alarmEnabled) {
        const added = LINEUP_SCHEDULE.find((s) => s.id === id);
        if (added) {
          setAlarmToast({
            id: added.id,
            artist: added.artist,
            dayLabel: added.dayLabel,
            time: added.time,
            stageName: added.stageName,
            stage: added.stage,
            leadMinutes: alarmLeadMinutes,
            isPreview: true,
          });
        }
      }
      return updated;
    });
  };

  const savedItems = LINEUP_SCHEDULE.filter((item) => bookmarkedIds.includes(item.id));
  const daySchedules = LINEUP_SCHEDULE.filter((item) => item.day === activeDay);

  const dayTabs: { id: 'day1' | 'day2' | 'day3'; code: string; date: string }[] = [
    { id: 'day1', code: 'DAY 1', date: '07.09 (금)' },
    { id: 'day2', code: 'DAY 2', date: '07.10 (토)' },
    { id: 'day3', code: 'DAY 3', date: '07.11 (일)' },
  ];

  const activeTabInfo = dayTabs.find((d) => d.id === activeDay)!;

  return (
    <section
      id="timetable"
      className="w-full bg-[#F7F6F5] border-y border-slate-200/80 py-10 md:py-16 scroll-mt-28"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Section Header */}
        <div className="text-center max-w-xl mx-auto mb-5 md:mb-6">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            02 · {t.timetable.subtitle}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            {t.timetable.title}
          </h2>
        </div>

        {/* DAY 1 / DAY 2 / DAY 3 Switcher */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
          {dayTabs.map((tab) => {
            const isActive = activeDay === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDay(tab.id)}
                className={`py-2.5 sm:py-3 px-2 rounded-xl border-2 text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FF6565] border-[#FF6565] text-white shadow-sm'
                    : 'bg-white border-rose-100 text-slate-700 hover:border-rose-300'
                }`}
              >
                <div className="text-sm sm:text-base font-black tracking-tight">{tab.code}</div>
                <div
                  className={`text-[11px] sm:text-xs font-bold mt-0.5 ${
                    isActive ? 'text-white/90' : 'text-rose-500'
                  }`}
                >
                  {tab.date}
                </div>
              </button>
            );
          })}
        </div>

        {/* Compact Single-Row Alarm Utility Bar */}
        <div className="mb-3 bg-white rounded-xl border border-rose-200/80 px-3 py-2 sm:px-4 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                alarmEnabled ? 'bg-rose-50 text-[#FF6565]' : 'bg-slate-100 text-slate-400'
              }`}
            >
              {alarmEnabled ? <BellRing className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-900">내 알람</span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-[#FF6565] border border-rose-100">
              {savedItems.length}개
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-full border border-slate-200/80">
              {([10, 20, 30] as const).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setAlarmLeadMinutes(mins)}
                  className={`px-2 py-0.5 text-[11px] font-bold rounded-full transition-all cursor-pointer ${
                    alarmLeadMinutes === mins
                      ? 'bg-white text-[#FF6565] shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {mins}분 전
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleToggleAlarm}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                alarmEnabled
                  ? 'bg-[#FF6565] text-white border-[#FF6565]'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Bell className="w-3 h-3" />
              <span>{alarmEnabled ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={handlePreviewAlarm}
              className="px-2.5 py-1 rounded-full text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
            >
              미리보기
            </button>

            <button
              type="button"
              onClick={() => setShowSavedDrawer((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <span>목록</span>
              {showSavedDrawer ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>
          </div>

          {showSavedDrawer && (
            <div className="w-full pt-2 border-t border-slate-100">
              {savedItems.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF9F8] border border-slate-200 text-[11px]"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDay(item.day)}
                        className="font-bold text-slate-800 hover:text-[#FF6565] cursor-pointer"
                      >
                        <span className="text-[#FF6565] font-mono mr-1">
                          {item.dayLabel.slice(0, 5)} {item.time}
                        </span>
                        {item.artist}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(item.id)}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                        title="담긴 일정 해제"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-slate-400 text-center py-1">
                  오른쪽 책갈피 아이콘을 눌러 알람 받을 무대를 담아보세요.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Clean Spacious Single-Day Framed Timetable */}
        <div className="bg-white rounded-2xl border-2 border-rose-200/90 shadow-xs overflow-hidden">
          {/* Frame Header */}
          <div className="px-4 sm:px-6 py-3 bg-gradient-to-r from-[#FFF1F3] via-white to-[#FFF1F3] border-b border-rose-200/80 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg sm:text-xl font-black text-[#FF6565] tracking-tight">
                {activeTabInfo.code}
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-slate-800">
                {activeTabInfo.date} 타임테이블
              </span>
            </div>
            {activeDay === 'day1' && (
              <span className="text-[11px] font-bold text-slate-500">
                저녁 무대 19:00 시작
              </span>
            )}
          </div>

          {/* Unified Hourly Rows */}
          <div className="p-3 sm:p-5 space-y-2">
            {daySchedules.map((item, idx) => {
              const prevItem = idx > 0 ? daySchedules[idx - 1] : null;
              const isNightTransition = prevItem && prevItem.session === 'day' && item.session === 'night';
              const isBookmarked = bookmarkedIds.includes(item.id);
              const stageTag =
                item.stage === 'busking'
                  ? '버스킹 스퀘어'
                  : item.stageName === '메인 스테이지 상공'
                  ? '메인 상공'
                  : null;

              return (
                <React.Fragment key={item.id}>
                  {isNightTransition && (
                    <div className="my-2 border-t border-dashed border-rose-200" />
                  )}
                  <div className="flex items-stretch gap-3 sm:gap-4">
                    {/* Unified Hourly Timestamp */}
                    <div className="w-14 sm:w-16 shrink-0 flex items-center justify-center">
                      <span className="text-xs sm:text-sm font-medium font-mono text-slate-600 tabular-nums">
                        {item.time}
                      </span>
                    </div>

                    {/* Clean Minimal Program Block */}
                    <div
                      className={`relative flex-1 rounded-xl border px-4 py-3 sm:py-3.5 text-center transition-colors ${
                        item.isHeadline
                          ? 'bg-rose-50/80 border-rose-200'
                          : 'bg-[#FAF9F8] border-slate-200/90'
                      }`}
                    >
                      <div className="px-10 sm:px-12">
                        <div className="text-sm sm:text-[15px] font-normal text-slate-900 leading-snug">
                          {item.artist}
                        </div>
                        {stageTag && (
                          <div className="text-[11px] font-normal text-rose-500 mt-0.5">
                            {stageTag}
                          </div>
                        )}
                      </div>

                      {/* Discreet Bookmark & Map Pin Controls */}
                      <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-3 flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={() => toggleBookmark(item.id)}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isBookmarked
                              ? 'text-[#FF6565] bg-white shadow-2xs'
                              : 'text-slate-400 hover:text-[#FF6565] hover:bg-white'
                          }`}
                          title={isBookmarked ? '알람 해제' : '공연 알람 담기'}
                          aria-label="공연 알람 담기"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigateToMap(
                              item.stage === 'main'
                                ? 'poi-stage-main'
                                : item.stage === 'busking'
                                ? 'poi-stage-busking'
                                : 'poi-photo-mascot'
                            )
                          }
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#FF6565] hover:bg-white transition-colors cursor-pointer"
                          title="무대 위치 보기"
                          aria-label="무대 위치 보기"
                        >
                          <MapPin className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Floating Saved-Schedule Alarm Toast */}
        {alarmToast && (
          <div className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 bg-white p-4 rounded-2xl shadow-2xl border-2 border-[#FF6565] flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="w-10 h-10 rounded-full bg-rose-50 text-[#FF6565] flex items-center justify-center shrink-0">
              <BellRing className="w-5 h-5 animate-bounce" />
            </div>
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#FF6565] text-white">
                  {alarmToast.isPreview ? '공연 알람 미리보기' : '공연 시작 알람'}
                </span>
                <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {alarmToast.leadMinutes}분 전
                </span>
              </div>
              <div className="text-sm font-extrabold text-slate-900 truncate">
                {alarmToast.artist}
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                {alarmToast.dayLabel} {alarmToast.time} · {alarmToast.stageName} 무대가 곧 시작됩니다!
              </p>
              <button
                type="button"
                onClick={() => {
                  onNavigateToMap(
                    alarmToast.stage === 'main'
                      ? 'poi-stage-main'
                      : alarmToast.stage === 'busking'
                      ? 'poi-stage-busking'
                      : 'poi-photo-mascot'
                  );
                  setAlarmToast(null);
                }}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#FF6565] hover:underline cursor-pointer"
              >
                <MapPin className="w-3 h-3" />
                <span>무대 위치 바로가기</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAlarmToast(null)}
              className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full cursor-pointer"
              aria-label="알람 닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
