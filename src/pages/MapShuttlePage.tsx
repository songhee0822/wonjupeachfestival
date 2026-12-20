import React, { useState, useEffect } from 'react';
import {
  Music,
  Utensils,
  Wine,
  ShoppingBag,
  Info,
  Clock,
  Layers,
  Bus,
  Car,
  Compass,
  Sparkles,
  Camera,
  Stamp,
  Image as ImageIcon,
  MapPin,
  Eye,
  X,
} from 'lucide-react';
import { MAP_POIS, MapPOI } from '../data/festivalData';
import { Translations } from '../data/translations';

interface MapShuttlePageProps {
  t: Translations;
  initialPOIId?: string;
  externalJump?: { tab: 'map' | 'shuttle'; poiId?: string; ts: number } | null;
}

const DECODED_IMAGE_CACHE = new Map<string, HTMLImageElement>();

function preloadAndDecodeImage(src?: string) {
  if (!src || DECODED_IMAGE_CACHE.has(src)) return;
  const img = new Image();
  img.referrerPolicy = 'no-referrer';
  img.decoding = 'async';
  img.src = src;
  DECODED_IMAGE_CACHE.set(src, img);
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {
      // Ignore decode rejection for browsers that defer offscreen decode
    });
  }
}

export const MapShuttlePage: React.FC<MapShuttlePageProps> = ({ t, initialPOIId, externalJump }) => {
  const [activeTab, setActiveTab] = useState<'map' | 'shuttle'>('map');
  const [activeFloor, setActiveFloor] = useState<'1F' | '2F'>('2F');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!zoomedPhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [zoomedPhoto]);

  const [activePOI, setActivePOI] = useState<MapPOI | null>(() => {
    if (initialPOIId) {
      const match = MAP_POIS.find((p) => p.id === initialPOIId);
      if (match) return match;
    }
    return MAP_POIS.find((p) => p.id === 'poi-stage-main') || MAP_POIS[0];
  });

  useEffect(() => {
    if (initialPOIId) {
      const match = MAP_POIS.find((p) => p.id === initialPOIId);
      if (match) {
        setActiveTab('map');
        setActiveFloor(match.floor);
        setActiveCategory('all');
        setActivePOI(match);
      }
    }
  }, [initialPOIId]);

  useEffect(() => {
    if (!externalJump) return;
    setActiveTab(externalJump.tab);
    if (externalJump.tab === 'map' && externalJump.poiId) {
      const match = MAP_POIS.find((p) => p.id === externalJump.poiId);
      if (match) {
        setActiveFloor(match.floor);
        setActiveCategory('all');
        setActivePOI(match);
      }
    }
  }, [externalJump]);

  // Preload and pre-decode all map booth & shuttle images so switching pins/tabs feels instant
  useEffect(() => {
    const activeFloorPOIs = MAP_POIS.filter((p) => p.floor === activeFloor);
    const otherFloorPOIs = MAP_POIS.filter((p) => p.floor !== activeFloor);
    [...activeFloorPOIs, ...otherFloorPOIs].forEach((poi) => {
      preloadAndDecodeImage(poi.image);
      preloadAndDecodeImage(poi.secondaryImage);
    });
    preloadAndDecodeImage('/assets/aistudio/___f6033e41.png');
  }, [activeFloor]);

  const handleFloorChange = (floor: '1F' | '2F') => {
    setActiveFloor(floor);
    setActiveCategory('all');
    const firstOnFloor = MAP_POIS.find((p) => p.floor === floor);
    if (firstOnFloor) setActivePOI(firstOnFloor);
  };

  const floorAllPOIs = MAP_POIS.filter((poi) => poi.floor === activeFloor);
  const filteredPOIs = floorAllPOIs.filter((poi) => {
    if (activeCategory !== 'all' && poi.category !== activeCategory) return false;
    return true;
  });

  const getFloorNumber = (poiId: string) => {
    const idx = floorAllPOIs.findIndex((p) => p.id === poiId);
    return idx >= 0 ? idx + 1 : 1;
  };

  const getPoiIcon = (category: MapPOI['category']) => {
    switch (category) {
      case 'stage':
        return <Music className="w-3.5 h-3.5" />;
      case 'experience':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'event':
        return <Stamp className="w-3.5 h-3.5" />;
      case 'photo':
        return <Camera className="w-3.5 h-3.5" />;
      case 'food':
        return <Utensils className="w-3.5 h-3.5" />;
      case 'drink':
        return <Wine className="w-3.5 h-3.5" />;
      case 'goods':
        return <ShoppingBag className="w-3.5 h-3.5" />;
      default:
        return <Info className="w-3.5 h-3.5" />;
    }
  };

  const getPinColor = (category: MapPOI['category']) => {
    switch (category) {
      case 'stage':
        return 'bg-[#FF6565] text-white';
      case 'experience':
        return 'bg-[#F97316] text-white';
      case 'event':
        return 'bg-[#9333EA] text-white';
      case 'photo':
        return 'bg-[#EC4899] text-white';
      case 'food':
        return 'bg-[#EA580C] text-white';
      case 'drink':
        return 'bg-[#BE123C] text-white';
      case 'goods':
        return 'bg-[#65A30D] text-white';
      default:
        return 'bg-slate-800 text-white';
    }
  };

  return (
    <section id="map-shuttle" className="w-full bg-white py-14 md:py-28 scroll-mt-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-14">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            06 · {t.mapShuttle.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.mapShuttle.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.mapShuttle.desc}
          </p>

          {/* Unified Tab Switcher: Map vs Shuttle */}
          <div className="mt-6 sm:mt-8 inline-flex p-1 sm:p-1.5 bg-slate-100 rounded-full border border-slate-200/80 max-w-full">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold rounded-full transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
                activeTab === 'map'
                  ? 'bg-white text-[#FF6565] shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{t.mapShuttle.mapTab}</span>
            </button>
            <button
              onClick={() => setActiveTab('shuttle')}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold rounded-full transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
                activeTab === 'shuttle'
                  ? 'bg-white text-[#FF6565] shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Bus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{t.mapShuttle.shuttleTab}</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: INTERACTIVE FLOOR MAP */}
        {activeTab === 'map' && (
          <div className="space-y-6">
            {/* Controls: Floor switch & category filter */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
              {/* Floor Selection */}
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl shrink-0">
                <button
                  onClick={() => handleFloorChange('1F')}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeFloor === '1F'
                      ? 'bg-white text-[#FF6565] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-[#FF6565]" />
                  <span>{t.mapShuttle.floor1}</span>
                </button>
                <button
                  onClick={() => handleFloorChange('2F')}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeFloor === '2F'
                      ? 'bg-white text-[#FF6565] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-[#FF6565]" />
                  <span>{t.mapShuttle.floor2}</span>
                </button>
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-full text-xs font-medium no-scrollbar pb-1 md:pb-0">
                {[
                  { id: 'all', label: t.mapShuttle.categoryAll },
                  { id: 'stage', label: '공연 무대' },
                  { id: 'experience', label: '체험 부스' },
                  { id: 'event', label: '이벤트' },
                  { id: 'photo', label: '포토존' },
                  { id: 'food', label: '푸드 존' },
                  { id: 'drink', label: '주류·바' },
                  { id: 'goods', label: '굿즈' },
                  { id: 'facility', label: '안내·편의' },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActiveCategory(c.id)}
                    className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors cursor-pointer ${
                      activeCategory === c.id
                        ? 'bg-[#FF6565] text-white font-bold shadow-2xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-rose-200'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Map Legend Strip */}
            <div className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-[#FAF9F8] border border-slate-200/80 text-[11px]">
              <div className="flex items-center gap-x-3.5 gap-y-1.5 overflow-x-auto no-scrollbar whitespace-nowrap">
                <span className="font-extrabold text-slate-700 shrink-0">핀 범례:</span>
                {[
                  { color: 'bg-[#FF6565]', label: '무대' },
                  { color: 'bg-[#F97316]', label: '체험' },
                  { color: 'bg-[#9333EA]', label: '이벤트' },
                  { color: 'bg-[#EC4899]', label: '포토존' },
                  { color: 'bg-[#EA580C]', label: '푸드' },
                  { color: 'bg-[#BE123C]', label: '주류·바' },
                  { color: 'bg-[#65A30D]', label: '굿즈' },
                  { color: 'bg-slate-800', label: '안내·편의' },
                ].map((legend) => (
                  <span key={legend.label} className="inline-flex items-center gap-1.5 font-semibold text-slate-600 shrink-0">
                    <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${legend.color}`} />
                    <span>{legend.label}</span>
                  </span>
                ))}
              </div>
              <span className="hidden lg:inline text-rose-500 font-bold shrink-0">
                번호 핀 클릭 시 상세 위치·사진 확인
              </span>
            </div>

            {/* Map & Inspector Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Interactive Architectural Blueprint Map */}
              <div className="lg:col-span-7 bg-[#FAF9F8] rounded-3xl border border-slate-200/80 p-3 sm:p-5 shadow-xs">
                <div className="relative aspect-[16/11] bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-inner select-none">
                  {/* Architectural Blueprint SVG Base */}
                  <svg
                    viewBox="0 0 800 550"
                    className="w-full h-full object-cover"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern id="gridPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#FFE4E8" strokeWidth="0.8" />
                      </pattern>
                      <pattern id="pavingPattern" width="16" height="16" patternUnits="userSpaceOnUse">
                        <rect width="16" height="16" fill="#FCFBF9" />
                        <path d="M 0 8 L 16 8 M 8 0 L 8 16" fill="none" stroke="#F1EAE0" strokeWidth="0.8" />
                      </pattern>
                    </defs>

                    <rect width="800" height="550" fill="#FFFFFF" />
                    <rect width="800" height="550" fill="url(#gridPattern)" opacity="0.6" />
                    <rect x="36" y="28" width="728" height="494" rx="20" fill="#FCFAF8" stroke="#D6D3D1" strokeWidth="2.5" />

                    {activeFloor === '2F' ? (
                      /* ================= 2F MIRO ARTS MARKET ================= */
                      <g id="floor-2f">
                        <rect x="36" y="28" width="728" height="494" rx="20" fill="url(#pavingPattern)" />

                        {/* Wing Ga (가동 - North West) */}
                        <g id="wing-ga">
                          <text x="64" y="48" fontSize="12" fontWeight="900" fill="#C2410C">가동 · 버스킹 · 체험 부스</text>
                          <rect x="60" y="56" width="286" height="190" rx="12" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
                          <rect x="74" y="68" width="124" height="78" rx="8" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.2" />
                          <text x="136" y="136" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9A3412">버스킹 스퀘어</text>

                          <rect x="208" y="68" width="124" height="78" rx="8" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.2" />
                          <text x="270" y="136" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9A3412">한지 장식품</text>

                          <rect x="74" y="156" width="124" height="78" rx="8" fill="#FFEDD5" stroke="#FDBA74" strokeWidth="1.2" />
                          <text x="136" y="224" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9A3412">복숭아 향수</text>

                          <rect x="208" y="156" width="124" height="78" rx="8" fill="#FFEDD5" stroke="#FDBA74" strokeWidth="1.2" />
                          <text x="270" y="224" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9A3412">페이스 페인팅</text>
                        </g>

                        {/* Wing Na (나동 - North East) */}
                        <g id="wing-na">
                          <text x="454" y="48" fontSize="12" fontWeight="900" fill="#BE185D">나동 · 포토존 · 이벤트</text>
                          <rect x="454" y="56" width="286" height="190" rx="12" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2" />
                          <rect x="468" y="68" width="124" height="78" rx="8" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="1.2" />
                          <text x="530" y="136" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#BE185D">인생네컷</text>

                          <rect x="602" y="68" width="124" height="78" rx="8" fill="#FFE4E6" stroke="#FDA4AF" strokeWidth="1.2" />
                          <text x="664" y="136" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9F1239">마스코트 포토존</text>

                          <rect x="468" y="156" width="124" height="78" rx="8" fill="#FAF5FF" stroke="#D8B4FE" strokeWidth="1.2" />
                          <text x="530" y="224" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#7E22CE">스탬프 투어</text>

                          <rect x="602" y="156" width="124" height="78" rx="8" fill="#FAF5FF" stroke="#D8B4FE" strokeWidth="1.2" />
                          <text x="664" y="224" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#7E22CE">인스타 공유</text>
                        </g>

                        {/* Wing Da (다동 - South West) */}
                        <g id="wing-da">
                          <rect x="60" y="304" width="286" height="190" rx="12" fill="#FFF1F5" stroke="#F472B6" strokeWidth="2" />
                          <rect x="74" y="320" width="124" height="156" rx="8" fill="#FFE4EE" stroke="#F9A8D4" strokeWidth="1.5" />
                          <text x="136" y="458" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9D174D">주류 시음·판매</text>

                          <rect x="208" y="320" width="124" height="156" rx="8" fill="#FFFFFF" stroke="#FBCFE8" strokeWidth="1.5" />
                          <text x="270" y="458" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#BE185D">피치 커스텀 바</text>

                          <text x="64" y="514" fontSize="12" fontWeight="900" fill="#BE185D">다동 · 복숭아주 시음 · 커스텀 바</text>
                        </g>

                        {/* Wing Ra (라동 - South East) */}
                        <g id="wing-ra">
                          <rect x="454" y="304" width="286" height="190" rx="12" fill="#F7FEE7" stroke="#A3E635" strokeWidth="2" />
                          <rect x="468" y="320" width="164" height="156" rx="8" fill="#FFFFFF" stroke="#BEF264" strokeWidth="1.5" />
                          <text x="550" y="458" textAnchor="middle" fontSize="10" fontWeight="800" fill="#4D7C0F">복숭아 굿즈샵</text>

                          <rect x="642" y="320" width="84" height="156" rx="8" fill="#ECFCCB" stroke="#BEF264" strokeWidth="1.2" />
                          <text x="684" y="458" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#4D7C0F">화장실</text>

                          <text x="454" y="514" fontSize="12" fontWeight="900" fill="#4D7C0F">라동 · 굿즈샵 · 편의동</text>
                        </g>

                        {/* Central Plaza (중앙 하늘마당) & Main Stage */}
                        <g id="central-courtyard">
                          <rect x="352" y="106" width="96" height="60" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" strokeDasharray="4,4" />
                          <rect x="352" y="384" width="96" height="60" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" strokeDasharray="4,4" />
                          <rect x="160" y="248" width="88" height="54" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" strokeDasharray="4,4" />
                          <rect x="552" y="248" width="88" height="54" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" strokeDasharray="4,4" />

                          <circle cx="400" cy="275" r="96" fill="#FFF8F7" stroke="#FF6565" strokeWidth="2.5" />
                          <circle cx="400" cy="275" r="78" fill="#FFEBEF" stroke="#FDA4AF" strokeWidth="1.2" />

                          <rect x="336" y="198" width="128" height="44" rx="10" fill="#FF6565" stroke="#FFFFFF" strokeWidth="2" />
                          <text x="400" y="220" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFFFFF">MAIN STAGE</text>
                          <text x="400" y="234" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFE4E6">2F 중앙 하늘마당</text>
                        </g>
                      </g>
                    ) : (
                      /* ================= 1F CENTRAL MARKET ARCADE & SERVICE BOOTHS ================= */
                      <g id="floor-1f">
                        {/* North Gate & Shuttle Stop Area */}
                        <rect x="44" y="36" width="712" height="106" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                        <rect x="86" y="48" width="260" height="82" rx="10" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="1.8" />
                        <text x="216" y="120" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1E40AF">무료 셔틀버스 정류장 (북문)</text>

                        <rect x="454" y="48" width="260" height="82" rx="10" fill="#F0FDF4" stroke="#4ADE80" strokeWidth="1.8" />
                        <text x="584" y="120" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#166534">공영주차타워 연결 (동문)</text>

                        {/* Main Central Covered Arcade Street */}
                        <rect x="64" y="158" width="672" height="196" rx="16" fill="url(#pavingPattern)" stroke="#CBD5E1" strokeWidth="2" />

                        <rect x="86" y="176" width="286" height="158" rx="12" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2" />
                        <text x="229" y="210" textAnchor="middle" fontSize="12" fontWeight="900" fill="#C2410C">낮 디저트 & 베이커리 팝업</text>
                        <text x="229" y="316" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#EA580C">12:00 ~ 18:00 · 생복숭아 빙수·타르트</text>

                        <rect x="428" y="176" width="286" height="158" rx="12" fill="#FFF1F2" stroke="#FB7185" strokeWidth="2" />
                        <text x="571" y="210" textAnchor="middle" fontSize="12" fontWeight="900" fill="#BE123C">밤 중앙시장 야시장 골목</text>
                        <text x="571" y="316" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#E11D48">18:00 ~ 23:00 · 손만두·통닭·파전</text>

                        <path d="M 400 158 L 400 354" stroke="#FF6565" strokeWidth="2" strokeDasharray="6,4" />

                        {/* South Facilities & Service Hub: 4 Booths */}
                        <rect x="44" y="370" width="712" height="142" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />

                        <rect x="66" y="388" width="156" height="106" rx="10" fill="#FFF1F2" stroke="#FB7185" strokeWidth="1.8" />
                        <text x="144" y="480" textAnchor="middle" fontSize="10" fontWeight="800" fill="#BE123C">본인확인부스</text>

                        <rect x="236" y="388" width="156" height="106" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
                        <text x="314" y="480" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">인포메이션</text>

                        <rect x="406" y="388" width="156" height="106" rx="10" fill="#F0FDF4" stroke="#4ADE80" strokeWidth="1.8" />
                        <text x="484" y="480" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">분리수거</text>

                        <rect x="576" y="388" width="156" height="106" rx="10" fill="#FEF2F2" stroke="#F87171" strokeWidth="1.8" />
                        <text x="654" y="480" textAnchor="middle" fontSize="10" fontWeight="800" fill="#DC2626">의무실</text>
                      </g>
                    )}
                  </svg>

                  {/* Compass Indicator */}
                  <div className="hidden sm:flex absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-rose-100 text-[10px] font-mono text-slate-600 font-bold shadow-xs items-center gap-1.5 pointer-events-none">
                    <span className="text-[#FF6565]">▲</span>
                    <span>NORTH</span>
                  </div>

                  {/* Floor Label Badge */}
                  <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#FF6565] text-white px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-xs text-[10px] sm:text-xs font-black tracking-wider flex items-center gap-1.5 pointer-events-none">
                    <span>{activeFloor}</span>
                    <span className="hidden sm:inline text-[10px] font-medium opacity-90">
                      {activeFloor === '2F' ? '미로예술시장 청춘문화층' : '중앙시장 1층 & 안내·야시장'}
                    </span>
                  </div>

                  {/* Numbered Interactive POI Pins Overlay */}
                  {filteredPOIs.map((poi) => {
                    const isSelected = activePOI?.id === poi.id;
                    const pinNumber = getFloorNumber(poi.id);
                    const adjustedY = poi.id === 'poi-stage-main' ? 54 : poi.coordinates.y;
                    return (
                      <button
                        key={poi.id}
                        type="button"
                        onClick={() => setActivePOI(poi)}
                        style={{
                          left: `${poi.coordinates.x}%`,
                          top: `${adjustedY}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-transform duration-75 ${
                          isSelected ? 'scale-[1.15] z-40' : 'hover:scale-110 z-30'
                        }`}
                      >
                        <div
                          className={`w-6 h-6 sm:w-auto sm:h-8 sm:px-2 rounded-full flex items-center justify-center sm:gap-1 shadow-md sm:shadow-lg border-2 border-white transition-all ${getPinColor(
                            poi.category
                          )} ${isSelected ? 'ring-[3px] sm:ring-4 ring-[#FF6565]/40' : ''}`}
                        >
                          <span className="text-[10px] font-black font-mono leading-none">
                            {pinNumber}
                          </span>
                          <span className="hidden sm:inline-flex">
                            {getPoiIcon(poi.category)}
                          </span>
                        </div>
                        {/* Selected or Hovered Tooltip Label */}
                        <span
                          className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2.5 py-1 rounded-lg text-[10px] font-extrabold whitespace-nowrap max-w-[160px] truncate shadow-lg pointer-events-none transition-opacity ${
                            isSelected
                              ? 'opacity-100 bg-slate-900 text-white'
                              : 'opacity-0 group-hover:opacity-100 bg-white text-slate-900 border border-slate-200'
                          }`}
                        >
                          {pinNumber}. {poi.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Map Guide Notes */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>* 지도 위 번호 핀 또는 아래 부스 목록 카드를 클릭하면 상세 위치와 사진을 볼 수 있습니다.</span>
                  <span className="font-semibold text-rose-500">전 구역 실내 돔 아케이드 완비</span>
                </div>
              </div>

              {/* POI Inspector Detail + Booth Photo Preview Slot */}
              <div className="lg:col-span-5 bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm">
                {activePOI ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#FF6565] text-white text-xs font-black font-mono flex items-center justify-center">
                          {getFloorNumber(activePOI.id)}
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80">
                          {activePOI.floor} · {activePOI.categoryName}
                        </span>
                      </div>
                      <div className={`p-1.5 rounded-full ${getPinColor(activePOI.category)}`}>
                        {getPoiIcon(activePOI.category)}
                      </div>
                    </div>

                    {/* Booth Photo Slot */}
                    <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-[#FAF9F8]">
                      {activePOI.image && activePOI.secondaryImage ? (
                        activePOI.id === 'poi-photo-life4cut' ? (
                          /* Bespoke 인생네컷 부스 + 세로 도도 프레임 자연스러운 배치 */
                          <div className="p-3 bg-white space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                              <button
                                type="button"
                                onClick={() =>
                                  setZoomedPhoto({
                                    src: activePOI.image!,
                                    title: activePOI.primaryLabel || activePOI.name,
                                  })
                                }
                                className="sm:col-span-8 rounded-xl bg-[#FAF9F8] border border-rose-100 p-2 flex flex-col justify-between group cursor-zoom-in text-left"
                              >
                                <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden rounded-lg bg-white">
                                  <img
                                    src={activePOI.image}
                                    alt={activePOI.primaryLabel || activePOI.name}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform"
                                  />
                                </div>
                                <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold text-slate-700 px-0.5">
                                  <span>{activePOI.primaryLabel || '인생네컷 부스'}</span>
                                  <Eye className="w-3 h-3 text-slate-400 group-hover:text-[#FF6565]" />
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  setZoomedPhoto({
                                    src: activePOI.secondaryImage!,
                                    title: activePOI.secondaryLabel || '한정판 프레임',
                                  })
                                }
                                className="sm:col-span-4 rounded-xl bg-[#FFF6F8] border border-rose-100 p-2 flex flex-col justify-between group cursor-zoom-in text-left"
                              >
                                <div className="w-full flex-1 min-h-[120px] flex items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                                  <img
                                    src={activePOI.secondaryImage}
                                    alt={activePOI.secondaryLabel || '한정판 프레임'}
                                    referrerPolicy="no-referrer"
                                    className="max-h-36 sm:max-h-40 w-auto object-contain group-hover:scale-[1.03] transition-transform"
                                  />
                                </div>
                                <div className="mt-1.5 flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-[#FF6565] px-0.5">
                                  <span className="truncate">{activePOI.secondaryLabel || '4컷 프레임'}</span>
                                  <Eye className="w-3 h-3 shrink-0" />
                                </div>
                              </button>
                            </div>
                            {activePOI.photoNote && (
                              <div className="text-[11px] font-medium text-slate-500 px-0.5">
                                {activePOI.photoNote} · 이미지 클릭 시 확대 보기
                              </div>
                            )}
                          </div>
                        ) : (
                          /* Dual booth layout (e.g. 스탬프 투어 응모 부스 + 도장판 안내) */
                          <div className="p-3 bg-white space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setZoomedPhoto({
                                    src: activePOI.image!,
                                    title: activePOI.primaryLabel || activePOI.name,
                                  })
                                }
                                className="rounded-xl bg-[#FAF9F8] border border-rose-100 p-2 flex flex-col group cursor-zoom-in text-left"
                              >
                                <div className="w-full aspect-[4/3] bg-white rounded-lg flex items-center justify-center overflow-hidden p-1">
                                  <img
                                    src={activePOI.image}
                                    alt={activePOI.primaryLabel || activePOI.name}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform"
                                  />
                                </div>
                                <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold text-slate-800 px-0.5">
                                  <span className="truncate">{activePOI.primaryLabel || '응모 부스'}</span>
                                  <Eye className="w-3 h-3 text-slate-400 group-hover:text-[#FF6565] shrink-0" />
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  setZoomedPhoto({
                                    src: activePOI.secondaryImage!,
                                    title: activePOI.secondaryLabel || '상세 안내',
                                  })
                                }
                                className="rounded-xl bg-[#FAF9F8] border border-rose-100 p-2 flex flex-col group cursor-zoom-in text-left"
                              >
                                <div className="w-full aspect-[4/3] bg-white rounded-lg flex items-center justify-center overflow-hidden p-1">
                                  <img
                                    src={activePOI.secondaryImage}
                                    alt={activePOI.secondaryLabel || '상세 안내'}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform"
                                  />
                                </div>
                                <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold text-[#FF6565] px-0.5">
                                  <span className="truncate">{activePOI.secondaryLabel || '도장판 안내'}</span>
                                  <Eye className="w-3 h-3 shrink-0" />
                                </div>
                              </button>
                            </div>
                            {activePOI.photoNote && (
                              <div className="text-[11px] font-medium text-slate-500 px-0.5">
                                {activePOI.photoNote} · 이미지 클릭 시 확대 보기
                              </div>
                            )}
                          </div>
                        )
                      ) : activePOI.image ? (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedPhoto({
                              src: activePOI.image!,
                              title: activePOI.name,
                            })
                          }
                          className="w-full text-left group cursor-zoom-in block"
                        >
                          <div className="relative aspect-[16/10] bg-white overflow-hidden">
                            {floorAllPOIs
                              .filter((poi) => poi.image && !poi.secondaryImage)
                              .map((poi) => {
                                const isCurrent = activePOI.id === poi.id;
                                return (
                                  <img
                                    key={poi.id}
                                    src={poi.image}
                                    alt={poi.name}
                                    loading="eager"
                                    decoding="sync"
                                    referrerPolicy="no-referrer"
                                    aria-hidden={!isCurrent}
                                    className={`absolute inset-0 w-full h-full ${
                                      poi.imageFit === 'cover' ? 'object-cover' : 'object-contain p-2'
                                    } ${
                                      isCurrent
                                        ? 'opacity-100 visible z-10 group-hover:scale-[1.02] transition-transform duration-150'
                                        : 'opacity-0 invisible pointer-events-none z-0'
                                    }`}
                                  />
                                );
                              })}
                            <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-slate-200/80 text-[10px] font-bold text-slate-700 shadow-xs group-hover:text-[#FF6565]">
                              <Eye className="w-3 h-3" />
                              <span>확대</span>
                            </span>
                          </div>
                          <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 text-[11px] font-medium text-slate-600">
                            {activePOI.photoNote || `${activePOI.name} 현장 안내 이미지`}
                          </div>
                        </button>
                      ) : activePOI.id === 'poi-stage-busking' ? (
                        <div className="bg-white">
                          <div className="aspect-[16/10] bg-white p-3 flex items-center justify-center">
                            <svg viewBox="0 0 480 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                              <rect width="480" height="300" fill="#FFFFFF" />
                              <ellipse cx="240" cy="272" rx="170" ry="12" fill="#F1F5F9" />
                              {/* Pyramid White Canopy Tent */}
                              <polygon points="240,22 72,102 408,102" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                              <line x1="240" y1="22" x2="240" y2="102" stroke="#E2E8F0" strokeWidth="1.5" />
                              {/* Tent Legs & Sandbags */}
                              <line x1="82" y1="102" x2="82" y2="266" stroke="#94A3B8" strokeWidth="4" />
                              <line x1="398" y1="102" x2="398" y2="266" stroke="#94A3B8" strokeWidth="4" />
                              <rect x="70" y="252" width="24" height="18" rx="6" fill="#334155" />
                              <rect x="386" y="252" width="24" height="18" rx="6" fill="#334155" />
                              {/* Back Tent Curtain */}
                              <rect x="86" y="128" width="308" height="128" fill="#FFFDFD" stroke="#E2E8F0" strokeWidth="1" />
                              {/* Peach Gradient Banner */}
                              <defs>
                                <linearGradient id="buskingGrad" x1="0" y1="0" x2="1" y2="0">
                                  <stop offset="0%" stopColor="#FF9BB0" />
                                  <stop offset="50%" stopColor="#FF758F" />
                                  <stop offset="100%" stopColor="#FFB088" />
                                </linearGradient>
                              </defs>
                              <rect x="78" y="98" width="324" height="34" rx="4" fill="url(#buskingGrad)" />
                              <circle cx="96" cy="115" r="9" fill="#FFD1DC" />
                              <circle cx="384" cy="115" r="9" fill="#FFD1DC" />
                              <text x="240" y="120" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">미로 버스킹 스퀘어</text>
                              {/* String Lights */}
                              <path d="M 88 134 Q 240 152 392 134" fill="none" stroke="#94A3B8" strokeWidth="1" />
                              {[120, 160, 200, 240, 280, 320, 360].map((cx) => (
                                <circle key={cx} cx={cx} cy={cx === 240 ? 143 : cx === 200 || cx === 280 ? 142 : 139} r="3.5" fill="#FEF08A" stroke="#F59E0B" strokeWidth="0.6" />
                              ))}
                              {/* Acoustic Stage Platform & Props */}
                              <rect x="116" y="242" width="248" height="22" rx="4" fill="#FDE8EE" stroke="#FDA4AF" strokeWidth="1.5" />
                              {/* Mic Stand */}
                              <line x1="210" y1="168" x2="210" y2="242" stroke="#475569" strokeWidth="2.5" />
                              <line x1="196" y1="242" x2="224" y2="242" stroke="#475569" strokeWidth="3" />
                              <rect x="206" y="160" width="8" height="12" rx="4" fill="#334155" />
                              {/* Acoustic Guitar */}
                              <ellipse cx="268" cy="222" rx="16" ry="18" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
                              <ellipse cx="268" cy="204" rx="11" ry="11" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
                              <circle cx="268" cy="212" r="4.5" fill="#78350F" />
                              <line x1="268" y1="170" x2="268" y2="206" stroke="#78350F" strokeWidth="4" />
                              {/* Speakers */}
                              <rect x="132" y="206" width="32" height="36" rx="4" fill="#334155" />
                              <circle cx="148" cy="228" r="9" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
                              <rect x="316" y="206" width="32" height="36" rx="4" fill="#334155" />
                              <circle cx="332" cy="228" r="9" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
                              {/* Peach Flower Vase */}
                              <rect x="172" y="226" width="14" height="16" rx="3" fill="#FECDD3" />
                              <circle cx="176" cy="220" r="5" fill="#FF8DA1" />
                              <circle cx="183" cy="217" r="5" fill="#FDA4AF" />
                            </svg>
                          </div>
                          <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 text-[11px] font-medium text-slate-600">
                            미로 버스킹 스퀘어 (2F 가동 어쿠스틱 무대)
                          </div>
                        </div>
                      ) : activePOI.id === 'poi-facility-toilet' ? (
                        <div className="bg-white">
                          <div className="aspect-[16/10] bg-white p-3 flex items-center justify-center">
                            <svg viewBox="0 0 480 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                              <rect width="480" height="300" fill="#FFFFFF" />
                              <ellipse cx="240" cy="268" rx="165" ry="11" fill="#F1F5F9" />
                              {/* Clean Architectural Restroom Pavilion */}
                              <rect x="108" y="64" width="264" height="198" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                              {/* Top Signboard */}
                              <rect x="128" y="42" width="224" height="36" rx="10" fill="#65A30D" />
                              <text x="240" y="65" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">RESTROOM · 중앙 화장실</text>
                              {/* Left Door (Women / Pink) */}
                              <rect x="136" y="102" width="88" height="160" rx="8" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.8" />
                              <circle cx="180" cy="146" r="14" fill="#FF6565" />
                              <path d="M 168 188 L 192 188 L 186 164 L 174 164 Z" fill="#FF6565" />
                              <text x="180" y="218" textAnchor="middle" fontSize="10" fontWeight="800" fill="#BE123C">WOMEN</text>
                              {/* Right Door (Men / Slate-Blue) */}
                              <rect x="256" y="102" width="88" height="160" rx="8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.8" />
                              <circle cx="300" cy="146" r="14" fill="#475569" />
                              <rect x="289" y="164" width="22" height="26" rx="5" fill="#475569" />
                              <text x="300" y="218" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">MEN</text>
                              {/* Accessible & Care Badge */}
                              <rect x="206" y="230" width="68" height="22" rx="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                              <text x="240" y="245" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#4D7C0F">2F 라동 동편</text>
                            </svg>
                          </div>
                          <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 text-[11px] font-medium text-slate-600">
                            2F 동편 중앙 화장실 (장애인 화장실 완비)
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[16/10] flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#FFF7F8] via-white to-[#FAF9F8]">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 shadow-2xs ${getPinColor(activePOI.category)}`}>
                            <ImageIcon className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-slate-800">
                            {activePOI.name}
                          </span>
                          <span className="text-[11px] text-slate-400 mt-0.5">
                            {activePOI.photoNote || '현장 공간 안내'}
                          </span>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                        {activePOI.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1.5">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#FF6565]" />
                          {t.mapShuttle.hoursLabel}: {activePOI.hours}
                        </span>
                        {activePOI.zone && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#FF6565]" />
                            {activePOI.zone}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activePOI.summary}
                    </p>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/70 text-xs">
                      <span className="font-bold text-[#FF6565] block mb-0.5">{t.mapShuttle.tipLabel}:</span>
                      <span className="text-slate-600">{activePOI.tip}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 text-slate-400 text-xs">
                    지도에서 번호 핀을 클릭하세요
                  </div>
                )}
              </div>
            </div>

            {/* Clickable Numbered Floor Booth & Zone Directory */}
            <div className="bg-[#FAF9F8] rounded-2xl sm:rounded-3xl border border-slate-200/80 p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {activeFloor} 전체 부스 및 공간 안내 ({floorAllPOIs.length}곳)
                </h3>
                <span className="text-[11px] sm:text-xs text-slate-500">
                  번호 클릭 시 지도 위치와 상세 정보를 확인할 수 있습니다
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-2.5">
                {floorAllPOIs.map((poi, idx) => {
                  const isSelected = activePOI?.id === poi.id;
                  return (
                    <button
                      key={poi.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory('all');
                        setActivePOI(poi);
                      }}
                      className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2 ${
                        isSelected
                          ? 'bg-rose-50/80 border-[#FF6565] shadow-2xs'
                          : 'bg-white border-slate-200/80 hover:border-rose-200'
                      }`}
                    >
                      <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-[11px] font-black font-mono flex items-center justify-center shrink-0 mt-0.5 ${getPinColor(poi.category)}`}>
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] sm:text-xs font-bold text-slate-900 leading-tight line-clamp-2">
                          {poi.name}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5 sm:mt-1 truncate">
                          {poi.zone || poi.categoryName}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      {/* VIEW 2: SHUTTLE BUS & TRANSIT */}
      {activeTab === 'shuttle' && (
        <div className="space-y-8">
          {/* Uploaded Shuttle Bus Visual Photo Showcase */}
          <div className="bg-[#FAF9F8] border border-rose-100 rounded-3xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 aspect-[16/11] lg:aspect-auto lg:h-full bg-white overflow-hidden">
              <img
                src="/assets/aistudio/___f6033e41.png"
                alt="원주 피치 페스티벌 무료 셔틀버스 및 승강장 배너 실제 모습"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-[#FF6565] border border-rose-200">
                <Bus className="w-3.5 h-3.5" />
                <span>전용 핑크 셔틀버스 & 승강장</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                핑크빛 셔틀버스와 승강장 배너를 확인하고 무료로 탑승하세요!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                KTX 원주역 1번 출구와 원주고속버스터미널 정류장에 설치된{' '}
                <strong className="text-slate-900">‘원주 피치페스티벌 셔틀버스 승강장’</strong> 배너 앞에서
                20분 간격으로 순환하는 핑크 래핑 전용 버스에 탑승할 수 있습니다.
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                <div className="p-3 rounded-2xl bg-white border border-slate-200/80">
                  <span className="text-[11px] font-bold text-[#FF6565] block">탑승 요금</span>
                  <strong className="text-slate-900">사전예매자 전원 무료</strong>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-slate-200/80">
                  <span className="text-[11px] font-bold text-[#FF6565] block">배차 간격</span>
                  <strong className="text-slate-900">20분 간격 순환 (야간 증차)</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Shuttle Timetable Table (Desktop) + Stacked Cards (Mobile) */}
          <div className="bg-white border border-rose-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 sm:mb-4 pb-3 border-b border-rose-50">
              <div className="flex items-center gap-2">
                <Bus className="w-5 h-5 text-[#FF6565] shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {t.mapShuttle.shuttleTitle}
                </h3>
              </div>
              <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100 w-fit">
                {t.mapShuttle.shuttleInterval}
              </span>
            </div>

            <p className="text-xs text-slate-500 mb-5 leading-relaxed">
              {t.mapShuttle.shuttleRoute}
            </p>

            {/* Mobile Card View */}
            <div className="sm:hidden space-y-2.5">
              {[
                { type: '오전 첫차', station: '11:00', terminal: '11:15', market: '11:25', highlight: false },
                { type: '정규 운행', station: '매시 00, 20, 40분', terminal: '매시 15, 35, 55분', market: '약 10~15분 소요', highlight: false },
                { type: '야간 피크', station: '18:00 ~ 22:00', terminal: '15분 간격 탄력 증차', market: '정문 승하차장', highlight: false },
                { type: '심야 막차', station: '23:00 (회송)', terminal: '23:15', market: '23:30 (최종)', highlight: true },
              ].map((row) => (
                <div
                  key={row.type}
                  className="p-3.5 rounded-2xl bg-[#FAF9F8] border border-rose-100/80 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-slate-900">{row.type}</span>
                    <span className={`font-mono font-bold ${row.highlight ? 'text-[#FF6565]' : 'text-slate-600'}`}>
                      도착 {row.market}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-rose-100/60 text-[11px] text-slate-600">
                    <div>
                      <span className="text-slate-400 block">KTX 원주역 출발</span>
                      <span className="font-mono font-semibold text-slate-800">{row.station}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">원주터미널 경유</span>
                      <span className="font-mono font-semibold text-slate-800">{row.terminal}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-rose-50/70 text-slate-700">
                    <th className="py-3 px-4 font-semibold rounded-l-xl">구분</th>
                    <th className="py-3 px-4 font-semibold">KTX 원주역 출발</th>
                    <th className="py-3 px-4 font-semibold">원주터미널 경유</th>
                    <th className="py-3 px-4 font-semibold rounded-r-xl">중앙시장 도착</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-50 font-mono text-slate-700">
                  <tr>
                    <td className="py-3 px-4 font-sans font-medium text-slate-900">오전 첫차</td>
                    <td className="py-3 px-4">11:00</td>
                    <td className="py-3 px-4">11:15</td>
                    <td className="py-3 px-4">11:25</td>
                  </tr>
                  <tr className="bg-rose-50/20">
                    <td className="py-3 px-4 font-sans font-medium text-slate-900">정규 운행</td>
                    <td className="py-3 px-4">매시 00, 20, 40분</td>
                    <td className="py-3 px-4">매시 15, 35, 55분</td>
                    <td className="py-3 px-4">약 10~15분 소요</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-medium text-slate-900">야간 피크</td>
                    <td className="py-3 px-4">18:00 ~ 22:00</td>
                    <td className="py-3 px-4">15분 간격 탄력 증차</td>
                    <td className="py-3 px-4">정문 승하차장</td>
                  </tr>
                  <tr className="bg-slate-50/60">
                    <td className="py-3 px-4 font-sans font-medium text-slate-900">심야 막차</td>
                    <td className="py-3 px-4">23:00 (회송)</td>
                    <td className="py-3 px-4">23:15</td>
                    <td className="py-3 px-4 text-[#FF6565] font-bold">23:30 (최종)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[11px] sm:text-xs text-slate-400 pt-3 border-t border-rose-50">
              <span>* 탑승: 웹사이트 사전예매 확인 화면 또는 축제 모바일 화면 제시</span>
              <span>* 승차: KTX 원주역 1번 출구 앞 전용 셔틀 정류장</span>
            </div>
          </div>

          {/* Transit & Parking Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-3xl border border-rose-100 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Bus className="w-4 h-4 text-[#FF6565]" />
                <span>{t.mapShuttle.transitTitle}</span>
              </div>
              <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <div className="p-3 bg-slate-50/80 rounded-2xl">
                  <strong className="text-slate-900 block mb-0.5">KTX 원주역</strong>
                  셔틀버스(15분) 또는 시내버스 30번, 51번 승차 후 ‘중앙시장’ 하차
                </div>
                <div className="p-3 bg-slate-50/80 rounded-2xl">
                  <strong className="text-slate-900 block mb-0.5">원주시외·고속버스터미널</strong>
                  셔틀버스(10분) 또는 시내버스 2번, 3번, 4번 탑승 후 ‘원주중앙시장’ 하차
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Car className="w-4 h-4 text-[#FF6565]" />
                <span>{t.mapShuttle.parkingTitle}</span>
              </div>
              <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <div className="p-3.5 bg-slate-50/80 rounded-2xl">
                  <strong className="text-slate-900 block mb-0.5">원주전통시장 공영주차타워 (350대)</strong>
                  도보 2분 거리 · 축제 방문객 주차 지원
                </div>
                <div className="p-3.5 bg-slate-50/80 rounded-2xl">
                  <strong className="text-slate-900 block mb-0.5">자유시장 지하 공영주차장 (180대)</strong>
                  도보 1분 거리 공영주차장
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>

      {/* Booth Photo Lightbox Modal */}
      {zoomedPhoto && (
        <div
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setZoomedPhoto(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl p-4 shadow-2xl border border-rose-100 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
              <span className="text-sm font-extrabold text-slate-900">{zoomedPhoto.title}</span>
              <button
                type="button"
                onClick={() => setZoomedPhoto(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
                aria-label="사진 닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#FAF9F8] rounded-2xl p-2 flex items-center justify-center">
              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
