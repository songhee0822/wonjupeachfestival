import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Ticket,
  ArrowRight,
  Eye,
  X,
  Play,
  Pause,
  Film,
  Sparkles,
  Volume2,
  Volume1,
  VolumeX,
  Maximize,
} from 'lucide-react';
import { Translations } from '../data/translations';

interface AboutPageProps {
  t: Translations;
  onOpenTicketModal: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  t,
  onOpenTicketModal,
  onScrollToSection,
}) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
  const [isPromoPlaying, setIsPromoPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [posterZoomed, setPosterZoomed] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!posterZoomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterZoomed(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [posterZoomed]);

  useEffect(() => {
    const targetDate = new Date('2027-07-09T12:00:00+09:00').getTime();
    const updateCountdown = () => {
      const difference = targetDate - new Date().getTime();
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft({ days, hours, minutes });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = volume;
    video.muted = isMuted;
  }, [volume, isMuted]);

  const formatVideoTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleTogglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.muted = isMuted;
      video.volume = volume;
      try {
        await video.play();
        setIsPromoPlaying(true);
      } catch {
        setIsPromoPlaying(false);
      }
    } else {
      video.pause();
      setIsPromoPlaying(false);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    setVolume(next);
    if (next === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (volume === 0) setVolume(0.7);
    } else {
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = next;
    setCurrentTime(next);
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  };

  const effectiveVolume = isMuted ? 0 : volume;
  const progressPercent = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  return (
    <section id="about" className="w-full bg-white py-12 md:py-24 scroll-mt-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-20">
        {/* FESTIVAL INTRO & POSTER (Top Priority) */}
        <div>
          {/* Top D-Day Strip */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-7 sm:mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] sm:text-xs font-bold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-[#FF6565] shrink-0" />
              <span>{t.about.specs.scheduleVal} · {t.about.specs.placeVal}</span>
            </span>
            <span className="text-xs font-mono text-slate-400 font-semibold tabular-nums">
              D-{timeLeft.days}일 {timeLeft.hours}시간 {timeLeft.minutes}분
            </span>
          </div>

          {/* 2-Column Split: Frameless Official Poster on Left, Info on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column: Frameless Official Festival Poster */}
            <div className="lg:col-span-5">
              <div className="relative max-w-[290px] sm:max-w-sm mx-auto lg:mx-0 group">
                <button
                  type="button"
                  onClick={() => setPosterZoomed(true)}
                  className="relative w-full block cursor-zoom-in focus:outline-none"
                  aria-label="공식 포스터 크게 보기"
                >
                  <img
                    src="/assets/aistudio/____167dd06d.png"
                    alt="원주 피치 페스티벌 2027 공식 포스터"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white/95 text-slate-900 rounded-full shadow-md backdrop-blur-xs group-hover:text-[#FF6565] transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    <span>크게보기</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Prominent Title & Key Specs */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-7">
              <div className="space-y-2.5 sm:space-y-3">
                <span className="inline-block text-xs font-bold tracking-widest text-[#FF6565] uppercase">
                  01 · {t.about.subtitle}
                </span>

                <h2 className="text-2xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                  {t.about.title}
                </h2>

                <p className="text-sm sm:text-base font-normal text-slate-600 max-w-xl leading-relaxed pt-1">
                  {t.about.desc1} {t.about.desc2}
                </p>
              </div>

              {/* 3 Clean Key Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1">
                <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6565]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{t.about.specs.scheduleTitle}</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {t.about.specs.scheduleVal}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">{t.about.specs.scheduleSub}</div>
                </div>

                <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6565]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t.about.specs.placeTitle}</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {t.about.specs.placeVal}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">{t.about.specs.placeSub}</div>
                </div>

                <div className="p-3.5 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6565]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{t.about.specs.timeTitle}</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {t.about.specs.timeVal}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">{t.about.specs.timeSub}</div>
                </div>
              </div>

              {/* Clean Action Buttons + Compact Pre-booking Benefit Badge */}
              <div className="pt-1 space-y-3">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    onClick={onOpenTicketModal}
                    className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white bg-[#FF6565] hover:bg-[#fa5050] active:scale-[0.98] transition-all rounded-full shadow-lg shadow-rose-200/50 cursor-pointer"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>{t.actions.ticketBooking}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onScrollToSection('timetable')}
                    className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#FF6565] transition-colors cursor-pointer"
                  >
                    <span>{t.actions.viewTimetable}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="inline-flex items-start sm:items-center gap-2 text-xs font-semibold text-rose-600 bg-rose-50/80 border border-rose-100 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full">
                  <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0" />
                  <span>{t.about.welcomeCouponTitle} ({t.ticketModal.subtitle})</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* OFFICIAL PROMO FILM SHOWCASE (Below Intro & Poster) */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#FAF9F8] border border-slate-200/80 p-4 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-4 sm:mb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold tracking-widest text-[#FF6565] uppercase">
                <Film className="w-3.5 h-3.5" />
                <span>OFFICIAL PROMO FILM</span>
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
                원주 피치 페스티벌 2027 공식 홍보 영상
              </h2>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-black border border-slate-200 shadow-lg w-full group">
            <video
              ref={videoRef}
              src="/assets/aistudio/___efffd4fd.mp4"
              playsInline
              preload="metadata"
              onClick={handleTogglePlay}
              onPlay={() => setIsPromoPlaying(true)}
              onPause={() => setIsPromoPlaying(false)}
              onEnded={() => setIsPromoPlaying(false)}
              onLoadedMetadata={(e) => {
                const vid = e.currentTarget;
                setDuration(vid.duration || 0);
                vid.volume = volume;
                vid.muted = isMuted;
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              className="w-full h-auto block cursor-pointer"
              aria-label="원주 피치 페스티벌 2027 공식 홍보 영상"
            />

            {/* Center Play Button Overlay when paused */}
            {!isPromoPlaying && (
              <button
                type="button"
                onClick={handleTogglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors cursor-pointer"
                aria-label="공식 홍보 영상 재생"
              >
                <span className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white/95 hover:bg-white text-[#FF6565] shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center">
                  <Play className="w-6 h-6 sm:w-9 sm:h-9 ml-0.5 fill-[#FF6565]" />
                </span>
              </button>
            )}

            {/* Slim Semi-Transparent Single-Row Overlay Control Bar */}
            <div className="absolute bottom-0 inset-x-0 px-2 sm:px-4 py-1.5 sm:py-2 bg-black/35 backdrop-blur-xs text-white flex items-center gap-1.5 sm:gap-3">
              {/* Play / Pause */}
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer shrink-0"
                aria-label={isPromoPlaying ? '일시정지' : '재생'}
              >
                {isPromoPlaying ? (
                  <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
                ) : (
                  <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5 fill-white" />
                )}
              </button>

              {/* Current Time */}
              <span className="text-[10px] sm:text-[11px] font-mono text-white/90 tabular-nums shrink-0">
                {formatVideoTime(currentTime)}
              </span>

              {/* Thin Seek Bar */}
              <div className="relative flex-1 flex items-center h-4 min-w-[36px]">
                <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FF6565] rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div
                  className="w-2.5 h-2.5 rounded-full bg-white shadow-sm pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                  style={{ left: `${progressPercent}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="영상 재생 위치"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>

              {/* Duration */}
              <span className="hidden sm:inline text-[11px] font-mono text-white/75 tabular-nums shrink-0">
                {formatVideoTime(duration)}
              </span>

              {/* Mute + Slim Volume Bar */}
              <div className="flex items-center gap-1.5 shrink-0 pl-1 border-l border-white/20">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className="inline-flex items-center justify-center w-6 h-6 text-white/90 hover:text-white transition-colors cursor-pointer shrink-0"
                  aria-label={isMuted || volume === 0 ? '음소거 해제' : '음소거'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/75" />
                  ) : volume < 0.5 ? (
                    <Volume1 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  )}
                </button>

                <div className="relative w-11 sm:w-20 flex items-center h-4">
                  <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full"
                      style={{ width: `${effectiveVolume * 100}%` }}
                    />
                  </div>
                  <div
                    className="w-2.5 h-2.5 rounded-full bg-white shadow-sm pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                    style={{ left: `${effectiveVolume * 100}%` }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={effectiveVolume}
                    onChange={handleVolumeChange}
                    aria-label="볼륨 조절"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              {/* Fullscreen */}
              <button
                type="button"
                onClick={handleFullscreen}
                className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="전체 화면"
                title="전체 화면"
              >
                <Maximize className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Official Poster Lightbox Modal (Frameless) */}
      {posterZoomed && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setPosterZoomed(false)}
        >
          <div
            className="relative max-w-md w-full cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPosterZoomed(false)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-slate-700 shadow-md flex items-center justify-center cursor-pointer"
              aria-label="포스터 닫기"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src="/assets/aistudio/____167dd06d.png"
              alt="원주 피치 페스티벌 2027 공식 포스터 확대"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[88vh] object-contain mx-auto block"
            />
          </div>
        </div>
      )}
    </section>
  );
};

