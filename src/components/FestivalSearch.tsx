import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  X,
  Music,
  MapPin,
  Utensils,
  ShoppingBag,
  HelpCircle,
  Bus,
  ShieldCheck,
  Ticket,
  ArrowUpRight,
} from 'lucide-react';
import {
  LINEUP_SCHEDULE,
  MAP_POIS,
  FOOD_MENU,
  GOODS_LIST,
  FAQS,
} from '../data/festivalData';

export type SearchResultTarget =
  | { kind: 'timetable'; day: 'day1' | 'day2' | 'day3' }
  | { kind: 'map'; poiId: string }
  | { kind: 'shuttle' }
  | { kind: 'food'; timeType: 'day' | 'night' }
  | { kind: 'goods'; goodsId: string }
  | { kind: 'stamp-tour' }
  | { kind: 'faq'; index: number }
  | { kind: 'guide' }
  | { kind: 'about' }
  | { kind: 'ticket' };

export interface SearchEntry {
  id: string;
  group: '공연 · 타임테이블' | '부스 · 현장 맵' | '먹거리 · 바' | '공식 굿즈' | '셔틀 · 이용안내 · FAQ';
  title: string;
  subtitle: string;
  meta: string;
  keywords: string;
  image?: string;
  target: SearchResultTarget;
}

const POPULAR_KEYWORDS = [
  '이영지',
  '보넥도',
  '예나',
  '스탬프',
  '인생네컷',
  '하이볼',
  '티셔츠',
  '키링',
  '셔틀버스',
  '성인인증',
];

function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  // 1. Timetable & Lineup
  for (const item of LINEUP_SCHEDULE) {
    entries.push({
      id: `lineup-${item.id}`,
      group: '공연 · 타임테이블',
      title: item.artist,
      subtitle: item.summary,
      meta: `${item.dayLabel} ${item.time} · ${item.stageName}`,
      keywords: [
        item.artist,
        item.artistBadge || '',
        item.genre,
        item.stageName,
        item.summary,
        item.highlightTrack || '',
        item.dayLabel,
        item.session === 'day' ? '낮무대 낮공연' : '저녁무대 밤공연 야간',
        '공연 라인업 타임테이블 무대 가수 연예인',
      ].join(' '),
      target: { kind: 'timetable', day: item.day },
    });
  }

  // 2. Map POIs & Booths
  for (const poi of MAP_POIS) {
    entries.push({
      id: `poi-${poi.id}`,
      group: '부스 · 현장 맵',
      title: poi.name,
      subtitle: poi.summary,
      meta: `${poi.floor} · ${poi.zone || poi.categoryName} · ${poi.hours}`,
      keywords: [
        poi.name,
        poi.categoryName,
        poi.zone || '',
        poi.floor,
        poi.summary,
        poi.tip,
        '부스 지도 위치 맵 체험 이벤트',
      ].join(' '),
      image: poi.image,
      target: { kind: 'map', poiId: poi.id },
    });
  }

  // 3. Food & DIY Cocktail Bar
  for (const food of FOOD_MENU) {
    entries.push({
      id: `food-${food.id}`,
      group: '먹거리 · 바',
      title: food.name,
      subtitle: `${food.vendor} · ${food.summary}`,
      meta: food.timeType === 'day' ? '낮 디저트 팝업 (1F)' : '밤 야시장 골목 (1F)',
      keywords: [
        food.name,
        food.vendor,
        food.summary,
        food.badge || '',
        food.timeType === 'day' ? '낮 디저트 카페 빙수 타르트' : '밤 야시장 안주 먹거리 음식',
      ].join(' '),
      target: { kind: 'food', timeType: food.timeType },
    });
  }

  entries.push({
    id: 'food-diy-bar',
    group: '먹거리 · 바',
    title: '나만의 피치 하이볼 / 칵테일 커스텀 바',
    subtitle: '원주 로컬 복숭아 증류주·과실와인 또는 무알콜 퓌레로 조합하는 DIY 칵테일',
    meta: '2F 다동 커스텀 바 · 성인인증 팔찌 필수 (무알콜 가능)',
    keywords: '하이볼 칵테일 주류 술 복숭아주 증류주 커스텀바 논알콜 무알콜 에이드 토핑',
    image: '/assets/aistudio/________973e4a86.png',
    target: { kind: 'food', timeType: 'night' },
  });

  entries.push({
    id: 'food-peach-sources',
    group: '먹거리 · 바',
    title: '치악산 복숭아 산지 구매처 안내',
    subtitle: '원주농협 직판장 · 소초면 작목반 · 원주 로컬푸드 중앙점 · 판부면 햇살 농원',
    meta: '디저트 · 음식 사용 원과 구매처',
    keywords: '복숭아 구매처 산지 직송 원주농협 작목반 로컬푸드 농원 선물세트 백도 황도',
    target: { kind: 'food', timeType: 'day' },
  });

  // 4. Official Goods
  for (const g of GOODS_LIST) {
    entries.push({
      id: `goods-${g.id}`,
      group: '공식 굿즈',
      title: g.name,
      subtitle: g.summary,
      meta: g.howToGetBadge || (g.category === 'keyring' ? '키링 컬렉션' : '페스티벌 공식 굿즈'),
      keywords: [
        g.name,
        g.subtitle || '',
        g.summary,
        g.designStory,
        g.howToGetBadge || '',
        g.howToGetDesc || '',
        g.variantDetails?.map((v) => `${v.label} ${v.desc}`).join(' ') || '',
        '굿즈 기념품 MD 상품 스탬프 룰렛',
      ].join(' '),
      image: g.images[0]?.src,
      target: { kind: 'goods', goodsId: g.id },
    });
  }

  // 5. Stamp Tour, Shuttle, Guides, Wristbands, Ticket, Poster & FAQs
  entries.push(
    {
      id: 'stamp-tour-main',
      group: '셔틀 · 이용안내 · FAQ',
      title: '스탬프 투어 미션 & 굿즈 교환 안내',
      subtitle: '6개 부스 스탬프 수집 후 2F 나동 응모 부스에서 티셔츠 또는 도도 복조리 파우치 선택 증정',
      meta: '스탬프 투어 카테고리',
      keywords: '스탬프 스탬프투어 도장판 미션 6개 티셔츠 복조리 파우치 기념품 응모부스',
      image: '/assets/aistudio/____d180b905.png',
      target: { kind: 'stamp-tour' },
    },
    {
      id: 'guide-shuttle',
      group: '셔틀 · 이용안내 · FAQ',
      title: '무료 순환 셔틀버스 & 시간표',
      subtitle: 'KTX 원주역 ↔ 원주터미널 ↔ 중앙시장 정문 (20분 간격 순환 · 사전예매자 무료)',
      meta: '11:00 — 23:30 · 야간 15분 탄력 증차',
      keywords: '셔틀 셔틀버스 버스 교통 오시는길 원주역 터미널 정류장 시간표 무료',
      image: '/assets/aistudio/___f6033e41.png',
      target: { kind: 'shuttle' },
    },
    {
      id: 'guide-wristband-admission',
      group: '셔틀 · 이용안내 · FAQ',
      title: '온라인 사전예약 입장 팔찌 (요일별 3종)',
      subtitle: '1F 본인확인부스(티켓부스)에서 예매 내역 확인 후 수령 · 생활 방수 타이벡 소재',
      meta: '이용안내 · 전 연령 공통',
      keywords: '팔찌 입장팔찌 손목밴드 사전예약 티켓부스 본인확인 재입장',
      image: '/assets/aistudio/__________1__9d8faa21.png',
      target: { kind: 'guide' },
    },
    {
      id: 'guide-wristband-adult',
      group: '셔틀 · 이용안내 · FAQ',
      title: '성인 인증 팔찌 (ADULT · 올리브 그린)',
      subtitle: '만 19세 이상 실물·모바일 신분증 확인 후 별도 발급 (주류 시음·하이볼 바 필수)',
      meta: '이용안내 · 만 19세 이상',
      keywords: '성인인증 성인팔찌 어덜트 ADULT 신분증 주류 술 복숭아주 하이볼',
      image: '/assets/aistudio/__________1__fd7e2af5.png',
      target: { kind: 'guide' },
    },
    {
      id: 'guide-ticket-booking',
      group: '셔틀 · 이용안내 · FAQ',
      title: '온라인 사전예매 & 웰컴 드링크 쿠폰',
      subtitle: '1인 1매 개별 예매 · 사전예약 완료 시 웰컴 드링크 쿠폰 즉시 발급',
      meta: '사전예매 바로가기',
      keywords: '예매 사전예매 예약 티켓 입장권 웰컴드링크 쿠폰 무료',
      image: '/assets/welcome_drink_coupon_cutout.png',
      target: { kind: 'ticket' },
    },
    {
      id: 'guide-poster-about',
      group: '셔틀 · 이용안내 · FAQ',
      title: '원주 피치 페스티벌 2027 공식 포스터 · 홍보영상',
      subtitle: '2027.07.09(금) — 07.11(일) 미로예술 원주중앙시장 · D-Day 카운트다운',
      meta: '페스티벌 소개',
      keywords: '포스터 공식포스터 홍보영상 티저 날짜 일정 장소 원주중앙시장 미로예술시장',
      image: '/assets/aistudio/____167dd06d.png',
      target: { kind: 'about' },
    }
  );

  FAQS.forEach((faq, index) => {
    entries.push({
      id: `faq-${index}`,
      group: '셔틀 · 이용안내 · FAQ',
      title: `FAQ · ${faq.question}`,
      subtitle: faq.answer,
      meta: '자주 묻는 질문',
      keywords: `${faq.question} ${faq.answer} FAQ 질문 반려동물 유모차 주차 할인 신분증 동반인`,
      target: { kind: 'faq', index },
    });
  });

  return entries;
}

const SEARCH_INDEX = buildSearchIndex();

function filterResults(query: string): SearchEntry[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];
  const tokens = trimmed.split(/\s+/).filter(Boolean);

  return SEARCH_INDEX.filter((entry) => {
    const haystack = `${entry.title} ${entry.subtitle} ${entry.meta} ${entry.keywords}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  }).slice(0, 18);
}

function getGroupIcon(group: SearchEntry['group'], target: SearchResultTarget) {
  if (target.kind === 'shuttle') return <Bus className="w-4 h-4 text-[#FF6565]" />;
  if (target.kind === 'ticket') return <Ticket className="w-4 h-4 text-[#FF6565]" />;
  if (target.kind === 'guide') return <ShieldCheck className="w-4 h-4 text-[#FF6565]" />;
  switch (group) {
    case '공연 · 타임테이블':
      return <Music className="w-4 h-4 text-[#FF6565]" />;
    case '부스 · 현장 맵':
      return <MapPin className="w-4 h-4 text-[#FF6565]" />;
    case '먹거리 · 바':
      return <Utensils className="w-4 h-4 text-[#FF6565]" />;
    case '공식 굿즈':
      return <ShoppingBag className="w-4 h-4 text-[#FF6565]" />;
    default:
      return <HelpCircle className="w-4 h-4 text-[#FF6565]" />;
  }
}

interface ResultListProps {
  query: string;
  results: SearchEntry[];
  onPick: (entry: SearchEntry) => void;
  onQuickKeyword: (kw: string) => void;
}

const SearchResultsView: React.FC<ResultListProps> = ({
  query,
  results,
  onPick,
  onQuickKeyword,
}) => {
  if (!query.trim()) {
    return (
      <div className="p-4 sm:p-5 space-y-3">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          추천 검색 키워드
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {POPULAR_KEYWORDS.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => onQuickKeyword(kw)}
              className="px-3 py-1.5 rounded-full bg-[#FAF9F8] hover:bg-rose-50 border border-slate-200/80 hover:border-rose-200 text-xs font-bold text-slate-700 hover:text-[#FF6565] transition-colors cursor-pointer"
            >
              # {kw}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="p-8 text-center space-y-2">
        <div className="text-sm font-bold text-slate-800">
          &ldquo;{query}&rdquo;에 대한 검색 결과가 없습니다.
        </div>
        <p className="text-xs text-slate-500">
          아티스트명(예: 예나, 보넥도, 이영지), 부스(인생네컷, 스탬프, 향수), 굿즈(키링, 티셔츠), 셔틀, 팔찌 등으로 검색해 보세요.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100 max-h-[60vh] overflow-y-auto">
      {results.map((entry) => (
        <button
          key={entry.id}
          type="button"
          onClick={() => onPick(entry)}
          className="w-full p-3 sm:p-4 text-left hover:bg-rose-50/50 transition-colors flex items-center gap-3 cursor-pointer group"
        >
          {entry.image ? (
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white border border-slate-200/80 overflow-hidden shrink-0 flex items-center justify-center p-0.5">
              <img
                src={entry.image}
                alt={entry.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
          ) : (
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-rose-50/70 border border-rose-100 shrink-0 flex items-center justify-center">
              {getGroupIcon(entry.group, entry.target)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-[#FF6565]">
              <span>{entry.group}</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-400 font-semibold truncate">{entry.meta}</span>
            </div>
            <div className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-[#FF6565] transition-colors truncate mt-0.5">
              {entry.title}
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 truncate mt-0.5">
              {entry.subtitle}
            </p>
          </div>

          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#FF6565] shrink-0 transition-colors" />
        </button>
      ))}
    </div>
  );
};

interface InlineQuickSearchProps {
  onSelectResult: (target: SearchResultTarget) => void;
}

export const InlineFestivalSearchBar: React.FC<InlineQuickSearchProps> = ({
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => filterResults(query), [query]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handlePick = (entry: SearchEntry) => {
    setIsFocused(false);
    onSelectResult(entry.target);
  };

  return (
    <div className="w-full bg-[#FFF9FA] border-b border-rose-100/80 py-4 sm:py-5">
      <div ref={containerRef} className="max-w-4xl mx-auto px-4 sm:px-6 relative z-30">
        <div className="relative">
          <div className="flex items-center gap-2.5 bg-white rounded-2xl border border-rose-200 shadow-xs focus-within:border-[#FF6565] focus-within:ring-3 focus-within:ring-rose-100 px-3.5 sm:px-4 py-2.5 sm:py-3 transition-all">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF6565] shrink-0" />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onFocus={() => setIsFocused(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsFocused(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setIsFocused(false);
                } else if (e.key === 'Enter' && results.length > 0) {
                  e.preventDefault();
                  handlePick(results[0]);
                }
              }}
              placeholder="공연(예나·보넥도·이영지), 부스(인생네컷·스탬프), 먹거리, 굿즈, 셔틀 키워드 검색..."
              className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
              aria-label="페스티벌 통합 키워드 검색"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
                aria-label="검색어 지우기"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Live Dropdown Panel */}
          {isFocused && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-rose-100 shadow-2xl overflow-hidden z-40">
              {query.trim() && (
                <div className="px-4 py-2 bg-[#FAF9F8] border-b border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>검색 결과 {results.length}건</span>
                  <button
                    type="button"
                    onClick={() => setIsFocused(false)}
                    className="text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    닫기
                  </button>
                </div>
              )}
              <SearchResultsView
                query={query}
                results={results}
                onPick={handlePick}
                onQuickKeyword={(kw) => {
                  setQuery(kw);
                  setIsFocused(true);
                }}
              />
            </div>
          )}
        </div>

        {/* Always-Visible Quick Keyword Chips */}
        <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <span className="text-[11px] font-extrabold text-[#FF6565] shrink-0 mr-0.5">
            인기 검색:
          </span>
          {POPULAR_KEYWORDS.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => {
                setQuery(kw);
                setIsFocused(true);
              }}
              className="px-2.5 py-1 rounded-full bg-white hover:bg-rose-50 border border-rose-100 text-[11px] font-bold text-slate-600 hover:text-[#FF6565] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {kw}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (target: SearchResultTarget) => void;
}

export const FestivalSearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => filterResults(query), [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePick = (entry: SearchEntry) => {
    onClose();
    onSelectResult(entry.target);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-rose-100 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-3.5 sm:p-4 border-b border-rose-100 bg-[#FFF9FA] flex items-center gap-2.5">
          <Search className="w-5 h-5 text-[#FF6565] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) {
                e.preventDefault();
                handlePick(results[0]);
              }
            }}
            placeholder="원하는 공연, 부스, 먹거리, 굿즈, 셔틀 키워드를 입력하세요"
            className="w-full bg-transparent text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-white cursor-pointer"
              aria-label="검색어 지우기"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
          >
            닫기
          </button>
        </div>

        <SearchResultsView
          query={query}
          results={results}
          onPick={handlePick}
          onQuickKeyword={(kw) => setQuery(kw)}
        />
      </div>
    </div>
  );
};
