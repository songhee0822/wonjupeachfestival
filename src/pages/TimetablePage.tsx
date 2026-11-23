import React, { useState, useEffect, useCallback } from 'react';
import {
  Play,
  Bookmark,
  BookmarkCheck,
  MapPin,
  Volume2,
  X,
  Sun,
  Moon,
  Sparkles,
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
  const [selectedDay, setSelectedDay] = useState<'day1' | 'day2' | 'day3'>('day2');

  useEffect(() => {
    if (jumpDay) {
      setSelectedDay(jumpDay.day);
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
  const [playingTrack, setPlayingTrack] = useState<{ artist: string; title: string } | null>(null);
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
      LINEUP_SCHEDULE.find((item) => item.day === selectedDay && bookmarkedIds.includes(item.id)) ||
      LINEUP_SCHEDULE.find((item) => bookmarkedIds.includes(item.id)) ||
      LINEUP_SCHEDULE.find((item) => item.day === selectedDay) ||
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
  const daySchedule = LINEUP_SCHEDULE.filter(
    (item) => item.day === selectedDay && item.session === 'day'
  );
  const nightSchedule = LINEUP_SCHEDULE.filter(
    (item) => item.day === selectedDay && item.session === 'night'
  );

  const renderScheduleCard = (item: ArtistSchedule) => {
    const isBookmarked = bookmarkedIds.includes(item.id);
    return (
      <div
        key={item.id}
        className={`group rounded-2xl sm:rounded-3xl bg-white border overflow-hidden transition-all flex flex-col ${
          item.isHeadline
            ? 'border-rose-200/90 shadow-sm hover:border-[#FF6565] hover:shadow-lg hover:shadow-rose-100/70'
            : 'border-slate-200/80 shadow-xs hover:border-rose-200 hover:shadow-md hover:shadow-slate-200/60'
        }`}
      >
        {/* Top Large Poster Visual */}
        <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
          {item.image && (
            <img
              src={item.image}
              alt={item.artist}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />

          {/* Top Left: Time Pill */}
          <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] sm:text-xs font-black font-mono tabular-nums border border-white/20">
              {item.time}
            </span>
          </div>

          {/* Top Right: Headline / Event Badges */}
          <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 flex items-center gap-1.5">
            {item.isHeadline && (
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-white bg-gradient-to-r from-[#FF788F] to-[#FF6565] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-sm">
                <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                <span>SPECIAL</span>
              </span>
            )}
            {item.hasGiveaway && !item.isHeadline && (
              <span className="text-[10px] font-extrabold text-white bg-rose-500/90 backdrop-blur-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-sm">
                EVENT
              </span>
            )}
          </div>

          {/* Bottom Poster Title & Stage Badge */}
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-3.5 sm:left-4 sm:right-4 flex items-end justify-between gap-2">
            <div className="min-w-0">
              {item.artistBadge && (
                <div className="text-lg sm:text-2xl font-black tracking-tight text-white drop-shadow-md leading-none truncate">
                  {item.artistBadge}
                </div>
              )}
              <div className="mt-1 sm:mt-1.5 inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-white/90">
                <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20">
                  {item.stageName}
                </span>
                <span className="text-white/80 truncate">{item.genre}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Text & Actions Area */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5 sm:gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#FF6565] transition-colors">
                {item.artist}
              </h3>
              {isBookmarked && alarmEnabled && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  <BellRing className="w-3 h-3" />
                  <span>{alarmLeadMinutes}분 전 알람</span>
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              {item.summary}
            </p>

            {item.highlightTrack && (
              <button
                type="button"
                onClick={() =>
                  setPlayingTrack({
                    artist: item.artist,
                    title: item.highlightTrack || '',
                  })
                }
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500 hover:text-rose-600 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-rose-500" />
                <span>대표곡: {item.highlightTrack}</span>
              </button>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(item.id)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-rose-50 text-[#FF6565] border border-rose-200'
                  : 'text-slate-700 bg-slate-50 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {isBookmarked ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5 text-[#FF6565]" />
                  <span>담김 · 알람 설정됨</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>일정 담기</span>
                </>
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
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-[#FF6565] bg-slate-50 hover:bg-rose-50 rounded-full border border-slate-200/70 transition-colors cursor-pointer"
              title={t.timetable.locBtn}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>위치</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="timetable"
      className="w-full bg-[#F7F6F5] border-y border-slate-200/80 py-14 md:py-28 scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Prominent Section Headline */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            02 · {t.timetable.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.timetable.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.timetable.desc}
          </p>

          {/* Clean Segmented Day Tabs (Always 3 Columns Side-by-Side on Mobile) */}
          <div className="mt-6 sm:mt-8 grid grid-cols-3 w-full sm:w-auto sm:inline-flex p-1 sm:p-1.5 bg-slate-200/60 rounded-2xl sm:rounded-full border border-slate-200/80 gap-1">
            {[
              { id: 'day1', label: t.timetable.day1, sub: t.timetable.day1Sub },
              { id: 'day2', label: t.timetable.day2, sub: t.timetable.day2Sub },
              { id: 'day3', label: t.timetable.day3, sub: t.timetable.day3Sub },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDay(d.id as 'day1' | 'day2' | 'day3')}
                className={`px-2 py-2 sm:px-5 sm:py-2 rounded-xl sm:rounded-full transition-all cursor-pointer text-center min-w-0 ${
                  selectedDay === d.id
                    ? 'bg-white text-[#FF6565] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="text-[11px] sm:text-xs font-extrabold whitespace-nowrap">{d.label}</div>
                <div
                  className={`text-[10px] font-medium mt-0.5 truncate ${
                    selectedDay === d.id ? 'text-rose-400' : 'text-slate-400'
                  }`}
                >
                  {d.sub}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* My Saved Schedule & Stage Alarm Control Bar */}
        <div className="mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl border border-rose-200/80 shadow-xs p-4 sm:p-6 space-y-3.5 sm:space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  alarmEnabled ? 'bg-rose-50 text-[#FF6565]' : 'bg-slate-100 text-slate-400'
                }`}
              >
                {alarmEnabled ? <BellRing className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    내 타임테이블 & 공연 알람
                  </h3>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-[#FF6565] border border-rose-100">
                    담은 일정 {savedItems.length}개
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  원하는 공연을 담아두면 시작 {alarmLeadMinutes}분 전에 사이트·브라우저 알람으로 알려드려요.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {/* Lead Time Selector */}
              <div className="inline-flex items-center bg-slate-100 p-1 rounded-full border border-slate-200/80">
                {([10, 20, 30] as const).map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setAlarmLeadMinutes(mins)}
                    className={`px-2 sm:px-2.5 py-1 text-[11px] font-bold rounded-full transition-all cursor-pointer ${
                      alarmLeadMinutes === mins
                        ? 'bg-white text-[#FF6565] shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {mins}분 전
                  </button>
                ))}
              </div>

              {/* Alarm ON/OFF */}
              <button
                type="button"
                onClick={handleToggleAlarm}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold border transition-all cursor-pointer ${
                  alarmEnabled
                    ? 'bg-[#FF6565] text-white border-[#FF6565] shadow-2xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Bell className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>{alarmEnabled ? '알람 ON' : '알람 OFF'}</span>
              </button>

              {/* Alarm Preview Test */}
              <button
                type="button"
                onClick={handlePreviewAlarm}
                className="px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
              >
                미리보기
              </button>

              {/* Expand/Collapse Saved Drawer */}
              <button
                type="button"
                onClick={() => setShowSavedDrawer((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <span>목록</span>
                {showSavedDrawer ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Saved Schedule Quick Chips / Drawer */}
          {showSavedDrawer && (
            <div className="pt-3 border-t border-slate-100">
              {savedItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#FAF9F8] border border-slate-200/80"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedDay(item.day)}
                        className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
                      >
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.artist}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-xl object-cover shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-[#FF6565]">
                            {item.dayLabel} · {item.time}
                          </div>
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {item.artist}
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-full hover:bg-white cursor-pointer"
                        title="담긴 일정 해제"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center py-2">
                  아직 담은 공연 일정이 없습니다. 관심 있는 무대의 &lsquo;일정 담기&rsquo; 버튼을 눌러보세요!
                </p>
              )}
            </div>
          )}
        </div>

        {/* Day & Night Stage Sections */}
        <div className="space-y-12">
          {/* 낮 무대 (DAY STAGE) */}
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200/80 text-amber-500 flex items-center justify-center">
                  <Sun className="w-4 h-4" />
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {t.timetable.dayStageLabel}
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-400">
                {daySchedule.length > 0 ? '13:30 — 18:00' : '운영 없음'}
              </span>
            </div>

            {daySchedule.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {daySchedule.map((item) => renderScheduleCard(item))}
              </div>
            ) : (
              <div className="p-7 rounded-2xl bg-white/80 border border-dashed border-slate-300 text-center space-y-1.5">
                <div className="text-sm font-bold text-slate-700">
                  낮 무대 없음
                </div>
                <p className="text-xs sm:text-sm text-slate-500">
                  {t.timetable.noDayStageNotice}
                </p>
              </div>
            )}
          </div>

          {/* 저녁 무대 (NIGHT STAGE) */}
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-rose-50 border border-rose-200 text-[#FF6565] flex items-center justify-center">
                  <Moon className="w-4 h-4" />
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {t.timetable.nightStageLabel}
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#FF6565]">
                19:00 — 23:00
              </span>
            </div>

            <div
              className={`grid gap-6 ${
                nightSchedule.length === 4
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-3'
              }`}
            >
              {nightSchedule.map((item) => renderScheduleCard(item))}
            </div>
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

        {/* Floating Sound Preview */}
        {playingTrack && (
          <div className="fixed bottom-6 left-6 z-40 bg-white p-4 rounded-2xl shadow-xl border border-slate-200 flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-[#FF6565] animate-pulse" />
            <div className="text-xs">
              <div className="font-bold text-slate-900">{playingTrack.title}</div>
              <div className="text-slate-400 text-[11px]">{playingTrack.artist}</div>
            </div>
            <button
              type="button"
              onClick={() => setPlayingTrack(null)}
              className="p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded-full cursor-pointer ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
