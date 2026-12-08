import perfKpopStageImg from '../assets/images/perf_kpop_stage_1795196589863.jpg';
import perfDjPartyImg from '../assets/images/perf_dj_party_1795196590868.jpg';
import perfMagicBandImg from '../assets/images/perf_magic_band_1795196590391.jpg';
import perfDresscodePrizeImg from '../assets/images/perf_dresscode_prize_1795196589790.jpg';
import perfFinaleFireworksImg from '../assets/images/perf_finale_fireworks_1795196589599.jpg';
import poiMainStageImg from '../assets/images/poi_main_stage_int_1796697540847.jpg';
import poiParkingTowerImg from '../assets/images/poi_parking_tower_int_1796697542757.jpg';
import poiBakeryPopupImg from '../assets/images/poi_bakery_popup_int_1796697543887.jpg';
import poiNightMarketImg from '../assets/images/poi_night_market_int_1796697544571.jpg';
import poiGoodsShopImg from '../assets/images/poi_goods_shop_1796696630370.jpg';

export interface ArtistSchedule {
  id: string;
  day: 'day1' | 'day2' | 'day3';
  dayLabel: string;
  session: 'day' | 'night';
  time: string;
  artist: string;
  artistBadge?: string;
  stage: 'main' | 'busking' | 'media';
  stageName: string;
  genre: string;
  summary: string;
  highlightTrack?: string;
  hasGiveaway?: boolean;
  isHeadline?: boolean;
  image?: string;
}

export interface MapPOI {
  id: string;
  name: string;
  floor: '1F' | '2F';
  category:
    | 'stage'
    | 'food'
    | 'drink'
    | 'goods'
    | 'facility'
    | 'experience'
    | 'photo'
    | 'event';
  categoryName: string;
  coordinates: { x: number; y: number };
  hours: string;
  summary: string;
  tip: string;
  icon: string;
  zone?: string;
  image?: string;
  secondaryImage?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  imageFit?: 'contain' | 'cover';
  photoNote?: string;
}

export interface FoodItem {
  id: string;
  timeType: 'day' | 'night';
  name: string;
  price?: string;
  vendor: string;
  summary: string;
  badge?: string;
}

export interface GoodsDimBox {
  top: number;
  bottom: number;
  left: number;
  right: number;
  guideBottom?: number;
}

export interface GoodsVariantImage {
  src: string;
  label: string;
  dimensionHeight?: string;
  dimensionWidth?: string;
  dimBox?: GoodsDimBox;
}

export interface GoodsSpecRow {
  label: string;
  value: string;
  sub?: string;
}

export interface GoodsItem {
  id: string;
  category: 'general' | 'keyring';
  name: string;
  subtitle?: string;
  price?: string;
  summary: string;
  badge?: string;
  images: GoodsVariantImage[];
  frontBackNote?: string;
  dimensionHeight?: string;
  dimensionWidth?: string;
  dimBox?: GoodsDimBox;
  referenceSheetImage?: string;
  guideTitle: string;
  specRows: GoodsSpecRow[];
  sizeBullets: string[];
  precautions: string[];
  variantDetails?: { label: string; desc: string }[];
  howToGetTitle?: string;
  howToGetBadge?: string;
  howToGetDesc?: string;
  howToGetNotes?: string[];
  zoomTitle: string;
  zoomNote: string;
  backDetailTitle: string;
  backDetailText: string;
  backDetailSub?: string;
  designStory: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'ticket' | 'alcohol' | 'venue' | 'shuttle';
}

export const FESTIVAL_INFO = {
  title: '원주 피치 페스티벌',
  year: '2027',
  dates: '2027. 07. 09 (금) ~ 07. 11 (일)',
  datesShort: '07.09(금) - 07.11(일) · 3일간',
  location: '미로예술 원주중앙시장 거리',
  locationDetail: '강원특별자치도 원주시 중앙시장길 6',
  hours: '금 16:00~23:00 / 토·일 12:00~23:00',
  tagline: '원주 치악산 복숭아 & 미로예술시장 청춘 야시장 페스티벌',
};

export const LINEUP_SCHEDULE: ArtistSchedule[] = [
  // DAY 1 (07.09 금) - 낮 무대 없음 / 저녁 무대: 연예인(예나, 빌리), 디제잉
  {
    id: 'd1-1',
    day: 'day1',
    dayLabel: '07.09 (금)',
    session: 'night',
    time: '19:00',
    artist: '예나 (YENA)',
    artistBadge: 'YENA',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '스페셜 게스트',
    summary: '금요일 밤의 시작을 여는 상큼발랄 라이브 무대',
    highlightTrack: 'SMILEY',
    isHeadline: true,
    image: perfKpopStageImg,
  },
  {
    id: 'd1-2',
    day: 'day1',
    dayLabel: '07.09 (금)',
    session: 'night',
    time: '20:00',
    artist: '빌리 (Billlie)',
    artistBadge: 'Billlie',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '스페셜 게스트',
    summary: '퍼포먼스와 보컬이 어우러진 금요 메인 라이브',
    highlightTrack: 'GingaMingaYo',
    isHeadline: true,
    image: perfKpopStageImg,
  },
  {
    id: 'd1-3',
    day: 'day1',
    dayLabel: '07.09 (금)',
    session: 'night',
    time: '21:00',
    artist: '피치 나이트 디제잉 파티',
    artistBadge: 'DJ PARTY',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '디제잉 (DJ)',
    summary: '야시장 & 복숭아 하이볼과 함께 즐기는 심야 디제잉',
    highlightTrack: 'Peach Sunset Mix',
    image: perfDjPartyImg,
  },

  // DAY 2 (07.10 토) - 낮 무대: 마술 공연, 밴드/인디, 드레스코드, 경품이벤트
  {
    id: 'd2-1',
    day: 'day2',
    dayLabel: '07.10 (토)',
    session: 'day',
    time: '13:00',
    artist: '마술 공연 · 핑크 버블 매직쇼',
    artistBadge: 'MAGIC',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '마술 공연',
    summary: '관객 참여형 일루션 마술과 환상적인 버블 퍼포먼스',
    image: perfMagicBandImg,
  },
  {
    id: 'd2-2',
    day: 'day2',
    dayLabel: '07.10 (토)',
    session: 'day',
    time: '14:00',
    artist: '밴드 & 인디 가수 라이브 스테이지',
    artistBadge: 'INDIE BAND',
    stage: 'busking',
    stageName: '버스킹 스퀘어 (2F)',
    genre: '밴드 · 인디',
    summary: '청춘 감성 인디 가수와 어쿠스틱 밴드의 오후 라이브',
    highlightTrack: '분홍빛 스니커즈',
    image: perfMagicBandImg,
  },
  {
    id: 'd2-3',
    day: 'day2',
    dayLabel: '07.10 (토)',
    session: 'day',
    time: '16:00',
    artist: '핑크·피치 컬러 드레스코드 이벤트',
    artistBadge: 'DRESS CODE',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '드레스코드 이벤트',
    summary: '핑크·피치 착장 베스트 드레서 선정 & 스페셜 굿즈 증정',
    hasGiveaway: true,
    image: perfDresscodePrizeImg,
  },
  {
    id: 'd2-4',
    day: 'day2',
    dayLabel: '07.10 (토)',
    session: 'day',
    time: '17:00',
    artist: '피치 럭키드로우 경품이벤트',
    artistBadge: 'LUCKY DRAW',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '경품 이벤트',
    summary: '페스티벌 굿즈 및 치악산 복숭아 선물 세트 추첨',
    hasGiveaway: true,
    image: perfDresscodePrizeImg,
  },

  // DAY 2 (07.10 토) - 저녁 무대: 연예인(하이키, 보넥도), 디제잉
  {
    id: 'd2-5',
    day: 'day2',
    dayLabel: '07.10 (토)',
    session: 'night',
    time: '19:00',
    artist: '하이키 (H1-KEY)',
    artistBadge: 'H1-KEY',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '스페셜 게스트',
    summary: '여름밤 골목을 수놓는 파워풀 라이브 퍼포먼스',
    highlightTrack: '건물 사이에 피어난 장미',
    isHeadline: true,
    image: perfKpopStageImg,
  },
  {
    id: 'd2-6',
    day: 'day2',
    dayLabel: '07.10 (토)',
    session: 'night',
    time: '20:00',
    artist: '보이넥스트도어 (보넥도)',
    artistBadge: 'BOYNEXTDOOR',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '스페셜 게스트',
    summary: '뜨거운 청춘 에너지가 폭발하는 토요 하이라이트 무대',
    highlightTrack: '오늘만 I LOVE YOU',
    isHeadline: true,
    image: perfKpopStageImg,
  },
  {
    id: 'd2-7',
    day: 'day2',
    dayLabel: '07.10 (토)',
    session: 'night',
    time: '21:00',
    artist: '토요 네온 피치 디제잉',
    artistBadge: 'DJ PARTY',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '디제잉 (DJ)',
    summary: '3D 미디어아트 파사드와 함께하는 토요일 밤 DJ 파티',
    highlightTrack: 'Miro Neon Drive',
    image: perfDjPartyImg,
  },

  // DAY 3 (07.11 일) - 낮 무대: 마술 공연, 밴드/인디, 드레스코드, 경품이벤트
  {
    id: 'd3-1',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'day',
    time: '13:00',
    artist: '마술 공연 · 스트리트 매직 트릭쇼',
    artistBadge: 'MAGIC',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '마술 공연',
    summary: '온 가족과 청춘이 함께 웃고 즐기는 코믹 마술 무대',
    image: perfMagicBandImg,
  },
  {
    id: 'd3-2',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'day',
    time: '14:00',
    artist: '선데이 밴드 & 인디 싱어송라이터',
    artistBadge: 'INDIE BAND',
    stage: 'busking',
    stageName: '버스킹 스퀘어 (2F)',
    genre: '밴드 · 인디',
    summary: '일요일 오후 미로 골목을 채우는 감성 밴드 & 인디 라이브',
    highlightTrack: 'Peach Ice Tea',
    image: perfMagicBandImg,
  },
  {
    id: 'd3-3',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'day',
    time: '16:00',
    artist: '핑크·피치 컬러 드레스코드 이벤트',
    artistBadge: 'DRESS CODE',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '드레스코드 이벤트',
    summary: '핑크·피치 포인트 코디 인증 참여자 전원 웰컴 선물 & 시상',
    hasGiveaway: true,
    image: perfDresscodePrizeImg,
  },
  {
    id: 'd3-4',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'day',
    time: '17:00',
    artist: '선데이 스페셜 경품이벤트',
    artistBadge: 'LUCKY DRAW',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '경품 이벤트',
    summary: '사전예매자 및 현장 참여자 대상 파이널 럭키드로우',
    hasGiveaway: true,
    image: perfDresscodePrizeImg,
  },

  // DAY 3 (07.11 일) - 저녁 무대: 연예인(이영지, 딘딘), 디제잉, 불꽃놀이
  {
    id: 'd3-5',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'night',
    time: '19:00',
    artist: '딘딘 (DinDin)',
    artistBadge: 'DinDin',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '스페셜 게스트',
    summary: '유쾌한 입담과 신나는 떼창으로 달구는 일요 저녁 공연',
    highlightTrack: '해야 될 일',
    isHeadline: true,
    image: perfKpopStageImg,
  },
  {
    id: 'd3-6',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'night',
    time: '20:00',
    artist: '이영지 (Lee Young Ji)',
    artistBadge: 'YOUNG JI',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '스페셜 게스트',
    summary: '강렬한 에너지로 축제의 정점을 찍는 헤드라이너 스테이지',
    highlightTrack: 'Small girl',
    isHeadline: true,
    image: perfKpopStageImg,
  },
  {
    id: 'd3-7',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'night',
    time: '21:00',
    artist: '피날레 디제잉 애프터파티',
    artistBadge: 'DJ PARTY',
    stage: 'main',
    stageName: '메인 스테이지 (2F)',
    genre: '디제잉 (DJ)',
    summary: '불꽃놀이를 앞두고 열기를 이어가는 썸머 피치 DJ 셋',
    highlightTrack: 'Summer Peach Finale',
    image: perfDjPartyImg,
  },
  {
    id: 'd3-8',
    day: 'day3',
    dayLabel: '07.11 (일)',
    session: 'night',
    time: '22:00',
    artist: '피날레 불꽃놀이',
    artistBadge: 'FIREWORKS',
    stage: 'main',
    stageName: '메인 스테이지 상공',
    genre: '불꽃놀이 (FIREWORKS)',
    summary: '3일간의 피치 페스티벌을 화려하게 수놓는 대미의 불꽃 쇼',
    hasGiveaway: true,
    isHeadline: true,
    image: perfFinaleFireworksImg,
  },
];

export const MAP_POIS: MapPOI[] = [
  // ================= 2F POIs =================
  {
    id: 'poi-stage-main',
    name: '피치 메인 스테이지',
    floor: '2F',
    category: 'stage',
    categoryName: '공연 무대',
    zone: '2F 중앙 하늘마당',
    coordinates: { x: 50, y: 46 },
    hours: '금 19:00~22:00 / 토·일 13:00~22:00',
    summary: '낮 마술공연·경품·드레스코드 이벤트부터 저녁 스페셜 게스트, DJ, 불꽃놀이까지 열리는 메인 무대',
    tip: '스탠딩 & 잔디 관람석 완비. 저녁 공연 20분 전 입장 추천',
    icon: 'Music',
    image: poiMainStageImg,
    imageFit: 'cover',
    photoNote: '피치 메인 스테이지 현장 모습 (2F 중앙 하늘마당)',
  },
  {
    id: 'poi-stage-busking',
    name: '미로 버스킹 스퀘어 (가동)',
    floor: '2F',
    category: 'stage',
    categoryName: '공연 무대',
    zone: '2F 가동 골목',
    coordinates: { x: 16, y: 20 },
    hours: '토·일 14:00 - 18:00',
    summary: '가동 청년 골목에서 즐기는 밴드 & 인디 싱어송라이터 어쿠스틱 무대',
    tip: '벤치 좌석 완비, 복숭아 음료와 함께 관람하기 좋습니다',
    icon: 'Mic',
    photoNote: '버스킹 스퀘어 현장 사진 등록 예정',
  },
  {
    id: 'poi-exp-hanji',
    name: '한지로 장식품 꾸미기',
    floor: '2F',
    category: 'experience',
    categoryName: '체험 부스',
    zone: '2F 가동 체험존',
    coordinates: { x: 33, y: 20 },
    hours: '12:00 - 20:00',
    summary: '원주 특산 한지를 활용해 나만의 복숭아 무드등·장식품을 직접 만들어보는 공예 체험 부스',
    tip: '스탬프 투어 미션 부스 포함! 완성 작품은 당일 바로 가져갈 수 있어요',
    icon: 'Scissors',
    image: '/assets/aistudio/___f98cf077.png',
    imageFit: 'contain',
    photoNote: '한지로 장식품 꾸미기(책갈피) 체험 부스',
  },
  {
    id: 'poi-exp-perfume',
    name: '복숭아 향수 체험',
    floor: '2F',
    category: 'experience',
    categoryName: '체험 부스',
    zone: '2F 가동 체험존',
    coordinates: { x: 17, y: 38 },
    hours: '12:00 - 20:30',
    summary: '싱그러운 치악산 생복숭아 향을 베이스로 나만의 시그니처 섬유향수·미니 향수를 조향하는 부스',
    tip: '현장 선착순 체험 진행 · 조향 시향지 무료 제공',
    icon: 'SprayCan',
    image: '/assets/aistudio/___1f0251a8.png',
    imageFit: 'contain',
    photoNote: '복숭아 향수 공방 체험 부스',
  },
  {
    id: 'poi-exp-facepaint',
    name: '페이스 페인팅 부스',
    floor: '2F',
    category: 'experience',
    categoryName: '체험 부스',
    zone: '2F 가동 체험존',
    coordinates: { x: 34, y: 38 },
    hours: '12:00 - 21:00',
    summary: '귀여운 마스코트 도도, 복숭아꽃, 반짝이 글리터 아트를 볼·손등에 그려주는 페인팅 부스',
    tip: '피부 친화적 워셔블 전용 물감 사용 · 포토존 촬영 전 들러보세요',
    icon: 'Palette',
    image: '/assets/aistudio/_________ddd9950f.png',
    imageFit: 'contain',
    photoNote: '페이스 페인팅 체험 부스',
  },
  {
    id: 'poi-photo-life4cut',
    name: '인생네컷',
    floor: '2F',
    category: 'photo',
    categoryName: '포토존',
    zone: '2F 나동 포토라운지',
    coordinates: { x: 66, y: 20 },
    hours: '12:00 - 23:00',
    summary: '원주 피치 페스티벌 2027 한정판 도도 프레임으로 추억을 남기는 즉석 네컷 포토부스',
    tip: '페스티벌 전용 핑크·피치 프레임 및 굿즈 소품 무료 대여 가능',
    icon: 'Camera',
    image: '/assets/aistudio/___9db22630.png',
    secondaryImage: '/assets/aistudio/________4506d09a.png',
    primaryLabel: '인생네컷 포토부스',
    secondaryLabel: '한정판 도도 4컷 프레임',
    imageFit: 'contain',
    photoNote: '인생네컷 포토부스 & 한정판 도도 4컷 프레임',
  },
  {
    id: 'poi-photo-mascot',
    name: '마스코트 포토존',
    floor: '2F',
    category: 'photo',
    categoryName: '포토존',
    zone: '2F 나동 미디어아트 월',
    coordinates: { x: 83, y: 20 },
    hours: '12:00 - 23:00',
    summary: '대형 복숭아 마스코트 도도 조형물 & 3D 핑크빛 미디어아트 벽면 앞에서 찍는 메인 포토 스팟',
    tip: '18:00 이후 3D 미디어아트 파사드 점등과 함께 인생샷 촬영 추천!',
    icon: 'Sparkles',
    image: '/assets/aistudio/____ab66ca15.png',
    imageFit: 'contain',
    photoNote: '마스코트 도도 포토존 부스',
  },
  {
    id: 'poi-event-stamp',
    name: '스탬프 투어 응모 부스',
    floor: '2F',
    category: 'event',
    categoryName: '이벤트 부스',
    zone: '2F 나동 이벤트존',
    coordinates: { x: 66, y: 38 },
    hours: '12:00 - 21:30',
    summary: '축제 내 지정 체험 부스 스탬프를 모두 모아 제출하면 페스티벌 티셔츠 또는 복조리 파우치 선택 증정',
    tip: '티셔츠와 파우치 중 1종 선택 수령 (일일 한정 수량 소진 시 종료)',
    icon: 'Stamp',
    image: '/assets/aistudio/______1a5efb30.png',
    imageFit: 'contain',
    photoNote: '스탬프 투어 응모 부스',
  },
  {
    id: 'poi-event-insta',
    name: '인스타 공유 이벤트 부스',
    floor: '2F',
    category: 'event',
    categoryName: '이벤트 부스',
    zone: '2F 나동 이벤트존',
    coordinates: { x: 83, y: 38 },
    hours: '12:00 - 21:30',
    summary: '현장 인증샷을 필수 해시태그와 함께 인스타그램에 공유하고 행운의 룰렛으로 핀뱃지·키링 획득!',
    tip: '도도 메탈 키링·인형 키링·말랑이 키링·탕후루 키링·핀뱃지 룰렛 경품 증정',
    icon: 'Share2',
    image: '/assets/aistudio/____5d815947.png',
    imageFit: 'contain',
    photoNote: '인스타그램 공유 이벤트 부스',
  },
  {
    id: 'poi-bar-tasting',
    name: '주류 시음 + 판매 부스',
    floor: '2F',
    category: 'drink',
    categoryName: '주류 & 칵테일',
    zone: '2F 다동 복숭아주 존',
    coordinates: { x: 18, y: 74 },
    hours: '15:00 - 22:30',
    summary: '원주 로컬 양조장 100% 생발효 치악산 복숭아주 무료 시음 및 공식 바틀·잔술 판매 부스',
    tip: 'ADULT 성인 인증 팔찌 착용 필수! (로컬 상권 보호를 위해 공식 복숭아주만 판매)',
    icon: 'GlassWater',
    image: '/assets/aistudio/_________e819ec2c.png',
    imageFit: 'contain',
    photoNote: '치악산 복숭아주 시음 · 판매 부스',
  },
  {
    id: 'poi-bar-custom',
    name: '나만의 피치 하이볼 / 칵테일 커스텀 바 부스',
    floor: '2F',
    category: 'drink',
    categoryName: '주류 & 칵테일',
    zone: '2F 다동 커스텀 바',
    coordinates: { x: 35, y: 74 },
    hours: '16:00 - 23:00',
    summary: '복숭아주 베이스 + 탄산 믹서 + 생과육 토핑을 직접 선택해 제조하는 DIY 피치 하이볼·칵테일 바',
    tip: '성인인증 팔찌 필수! 논알콜 에이드/목테일 커스텀도 가능합니다',
    icon: 'Wine',
    image: '/assets/aistudio/________973e4a86.png',
    imageFit: 'contain',
    photoNote: '피치 하이볼 · 칵테일 체험 커스텀 바 부스',
  },
  {
    id: 'poi-goods-shop',
    name: '복숭아 굿즈 & 마스코트 샵 (라동)',
    floor: '2F',
    category: 'goods',
    categoryName: '굿즈 샵',
    zone: '2F 라동',
    coordinates: { x: 70, y: 74 },
    hours: '12:00 - 22:00',
    summary: '도도 키링 4종 컬렉션, 페스티벌 티셔츠, 종이 슬로건, 원형 부채, 접이식 방석 공식 굿즈 안내',
    tip: '스탬프 투어 및 SNS 이벤트 경품 실물도 이곳에서 미리 확인할 수 있어요',
    icon: 'ShoppingBag',
    image: poiGoodsShopImg,
    imageFit: 'contain',
    photoNote: '복숭아 굿즈 & 마스코트 샵 부스',
  },
  {
    id: 'poi-facility-toilet',
    name: '중앙 화장실 (2F 동편)',
    floor: '2F',
    category: 'facility',
    categoryName: '편의시설',
    zone: '2F 라동 동편',
    coordinates: { x: 87, y: 74 },
    hours: '상시 개방',
    summary: '2층 라동 동편 화장실 (장애인 화장실 완비)',
    tip: '1층 북문과 남문 인근에도 추가 화장실이 마련되어 있습니다',
    icon: 'DoorClosed',
    photoNote: '2F 동편 화장실 안내 위치',
  },

  // ================= 1F POIs =================
  {
    id: 'poi-facility-shuttle',
    name: '무료 셔틀버스 정류장 (북문)',
    floor: '1F',
    category: 'facility',
    categoryName: '교통 편의',
    zone: '1F 북문 광장',
    coordinates: { x: 26, y: 17 },
    hours: '11:00 - 23:30',
    summary: '원주역(KTX) ↔ 시외·고속버스터미널 ↔ 중앙시장 정문 (20분 간격 무료 순환)',
    tip: '모바일 사전예매 확인 화면 제시 시 누구나 무료 탑승 · 피치 셔틀 승강장 배너를 확인하세요',
    icon: 'Bus',
    image: '/assets/aistudio/___f6033e41.png',
    imageFit: 'cover',
    photoNote: '원주 피치 페스티벌 전용 셔틀버스 & 승강장 안내 배너',
  },
  {
    id: 'poi-facility-parking',
    name: '전통시장 공영주차타워 (동문)',
    floor: '1F',
    category: 'facility',
    categoryName: '주차 시설',
    zone: '1F 동문 연결통로',
    coordinates: { x: 74, y: 17 },
    hours: '24시간 운영',
    summary: '도보 2분 거리 350대 규모 주차타워 및 자유시장 공영주차장 연결',
    tip: '축제 방문객 대상 공영주차장 할인 혜택 지원',
    icon: 'Car',
    image: poiParkingTowerImg,
    imageFit: 'cover',
    photoNote: '동문 공영주차타워 내부 모습',
  },
  {
    id: 'poi-food-day',
    name: '낮 디저트 & 베이커리 팝업 (1F)',
    floor: '1F',
    category: 'food',
    categoryName: '푸드 존',
    zone: '1F 서편 아케이드',
    coordinates: { x: 31, y: 47 },
    hours: '12:00 - 18:00',
    summary: '치악산 생복숭아 눈꽃빙수, 피치 커스터드 타르트, 복숭아 크루와상 등 디저트 팝업',
    tip: '당일 수확 생복숭아 사용으로 한정 수량 조기 품절될 수 있습니다',
    icon: 'Utensils',
    image: poiBakeryPopupImg,
    imageFit: 'cover',
    photoNote: '낮 디저트 & 베이커리 팝업 매장 내부',
  },
  {
    id: 'poi-food-night',
    name: '밤 중앙시장 야시장 골목 (1F)',
    floor: '1F',
    category: 'food',
    categoryName: '푸드 존',
    zone: '1F 동편 야시장',
    coordinates: { x: 69, y: 47 },
    hours: '18:00 - 23:00',
    summary: '70년 전통 손만두, 가마솥 옛날통닭, 생감자전 등 로컬 상인 협업 야시장 골목',
    tip: '2층 주류 시음+판매 부스 및 하이볼 바 메뉴와 함께 즐기세요',
    icon: 'Flame',
    image: poiNightMarketImg,
    imageFit: 'cover',
    photoNote: '밤 중앙시장 야시장 골목 내부 현장',
  },
  {
    id: 'poi-facility-ticket',
    name: '본인확인부스 (티켓부스)',
    floor: '1F',
    category: 'facility',
    categoryName: '입장·인증',
    zone: '1F 남문 입구',
    coordinates: { x: 18, y: 78 },
    hours: '11:30 - 22:30',
    summary: '온라인 사전예매 내역 및 신분증 확인 후 요일별 입장 종이팔찌(7.11~7.13) 및 성인인증 팔찌(ADULT) 분리 발급',
    tip: '모바일 예매 번호와 실물 신분증을 함께 준비하면 빠르게 수령할 수 있습니다',
    icon: 'BadgeCheck',
    image: '/assets/aistudio/______c740aefa.png',
    imageFit: 'contain',
    photoNote: '본인확인 TICKET BOOTH 현장 모습',
  },
  {
    id: 'poi-facility-info',
    name: '인포메이션',
    floor: '1F',
    category: 'facility',
    categoryName: '안내·편의',
    zone: '1F 중앙 안내소',
    coordinates: { x: 39, y: 78 },
    hours: '11:30 - 23:30',
    summary: '페스티벌 종합 안내, 리플렛 및 스탬프 투어 용지 배부, 웰컴 피치 젤리·우천 시 우비 제공 및 분실물 접수',
    tip: '드레스코드 이벤트 안내와 미아 보호 지원도 인포메이션에서 도와드립니다',
    icon: 'Info',
    image: '/assets/aistudio/______c41d5a6b.png',
    imageFit: 'contain',
    photoNote: '안내 INFORMATION 종합 안내 부스',
  },
  {
    id: 'poi-facility-recycle',
    name: '분리수거',
    floor: '1F',
    category: 'facility',
    categoryName: '친환경·편의',
    zone: '1F 클린 스테이션',
    coordinates: { x: 60, y: 78 },
    hours: '12:00 - 23:30',
    summary: '음료 잔여물 비우기, 다회용기 반납 및 캔·플라스틱·일반쓰레기 분리배출 클린 스테이션',
    tip: '깨끗한 원주중앙시장 거리 조성을 위해 컵과 트레이 분리배출에 동참해주세요',
    icon: 'Recycle',
    image: '/assets/aistudio/_______86076bee.png',
    imageFit: 'contain',
    photoNote: 'RECYCLE 친환경 분리수거 부스',
  },
  {
    id: 'poi-facility-medical',
    name: '의무실',
    floor: '1F',
    category: 'facility',
    categoryName: '안전·의료',
    zone: '1F 남문 동편',
    coordinates: { x: 81, y: 78 },
    hours: '12:00 - 23:30',
    summary: '전문 의료 인력 상주, 상비약·온열·냉찜질 팩 구비 및 응급 상황 대응 센터',
    tip: '어지러움이나 가벼운 찰과상 등 불편함이 있을 경우 즉시 방문해 주세요',
    icon: 'ShieldAlert',
    image: '/assets/aistudio/______d85a895e.png',
    imageFit: 'contain',
    photoNote: '현장 의료 · 응급 지원 의무실 부스',
  },
];

export const FOOD_MENU: FoodItem[] = [
  // DAY POPUPS
  {
    id: 'food-1',
    timeType: 'day',
    name: '치악산 생복숭아 눈꽃빙수',
    vendor: '피치 스노우 랩',
    summary: '당일 수확 생복숭아 슬라이스 눈꽃빙수',
    badge: 'BEST',
  },
  {
    id: 'food-2',
    timeType: 'day',
    name: '바삭 피치 커스터드 타르트',
    vendor: '미로 아틀리에',
    summary: '바닐라 커스터드와 구운 복숭아 타르트',
    badge: '한정수량',
  },
  {
    id: 'food-3',
    timeType: 'day',
    name: '복숭아 우유 크루와상',
    vendor: '원주 청년베이커스',
    summary: '달콤한 복숭아 생크림 크루와상',
  },
  {
    id: 'food-4',
    timeType: 'day',
    name: '스파클링 피치 에이드',
    vendor: '청춘 청과',
    summary: '수제 치악산 복숭아 청 탄산 에이드',
  },

  // NIGHT POPUPS
  {
    id: 'food-5',
    timeType: 'night',
    name: '70년 전통 손만두 & 튀김만두',
    vendor: '중앙시장 원조만두',
    summary: '70년 전통 김치 손만두 & 바삭 튀김만두',
    badge: '야시장 No.1',
  },
  {
    id: 'food-6',
    timeType: 'night',
    name: '가마솥 옛날통닭 & 피치 소스',
    vendor: '시장 낭만통닭',
    summary: '가마솥 옛날통닭과 특제 피치 딥핑소스',
    badge: '안주 추천',
  },
  {
    id: 'food-7',
    timeType: 'night',
    name: '치악산 감자전 & 해물파전',
    vendor: '미로 주막',
    summary: '즉석에서 갈아 부쳐내는 고소한 생감자전',
  },
  {
    id: 'food-8',
    timeType: 'night',
    name: '숯불 닭꼬치 & 피치 글레이즈',
    vendor: '청년 그릴스',
    summary: '숯불 직화 닭다리살 피치 글레이즈 구이',
  },
];

export const GOODS_LIST: GoodsItem[] = [
  // GENERAL MERCHANDISE
  {
    id: 'g-tshirt',
    category: 'general',
    name: '페스티벌 티셔츠',
    subtitle: '스탬프 투어 완료 시 선택 증정되는 공식 페스티벌 한정 티셔츠',
    summary: '화이트 · 블랙 2컬러 자수 크롭/베이직 페스티벌 티셔츠',
    badge: 'WHITE / BLACK',
    images: [
      {
        src: '/assets/aistudio/______0215715b.png',
        label: '화이트',
        dimBox: { top: 4.3, bottom: 6.0, left: 21.9, right: 17.0 },
      },
      {
        src: '/assets/aistudio/______aa022434.png',
        label: '블랙',
        dimBox: { top: 7.0, bottom: 5.4, left: 18.5, right: 16.6 },
      },
    ],
    frontBackNote: '앞면 심플 복숭아 자수 & 뒷면 Peach Festival 포인트 프린트',
    dimensionHeight: '약 70cm (총 기장)',
    dimensionWidth: '약 50cm (가슴 단면)',
    referenceSheetImage: '/assets/aistudio/______________068f8b4b.png',
    guideTitle: '제작 가이드',
    specRows: [
      {
        label: '권장 인쇄 사이즈',
        value: '최대 29 × 40cm',
        sub: '(약 3425 × 4724px, 300dpi 기준)',
      },
      {
        label: '소재 & 컬러 옵션',
        value: '20수 코마사 코튼 100% (화이트 / 블랙)',
      },
      {
        label: '자수 · 프린트 사양',
        value: '앞면 가슴 입체 자수 + 뒷면 네크라인 레터링',
      },
    ],
    sizeBullets: [
      '가슴 단면: 약 50cm',
      '총 기장: 약 70cm',
      '소매 길이: 약 20cm',
    ],
    precautions: [
      '중요한 자수 디테일은 가장자리에서 3cm 이상 안쪽에 배치',
      '선명한 발색과 형태 유지를 위해 찬물 단독 세탁 권장',
      '건조기 사용 시 원단 수축이 발생할 수 있어 자연 건조 권장',
    ],
    howToGetTitle: '굿즈 획득 방법',
    howToGetBadge: '스탬프 투어 선택 기념품',
    howToGetDesc:
      '축제 내 지정된 체험 부스를 방문해 스탬프 투어를 완료하면, 페스티벌 한정 티셔츠와 도도 복조리 파우치 중 원하는 상품 1개를 선택하여 받을 수 있습니다.',
    howToGetNotes: [
      '본 상품은 부스 스탬프 투어 완료자에게 제공되는 선택형 기념품입니다.',
      '티셔츠와 파우치 중 1종만 선택하여 수령할 수 있습니다.',
      '준비된 수량 소진 시 증정이 조기 종료될 수 있습니다.',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '복숭아 과육과 반짝이는 별을 정교한 입체 자수로 구현했습니다.',
    backDetailTitle: '뒷면 디테일',
    backDetailText: 'Peach Festival',
    backDetailSub: '목 뒤 중앙 반짝이는 별 아이콘과 함께 시그니처 레터링이 들어갑니다.',
    designStory:
      '원주의 여름을 더욱 특별하게 만들어줄 피치 페스티벌의 감성을 담은 디자인입니다.\n복숭아와 반짝이는 별을 심플한 자수로 표현하여, 축제의 설렘과 즐거움을 더했습니다.',
  },
  {
    id: 'g-pinbadge',
    category: 'general',
    name: '핀뱃지',
    subtitle: '원주의 달콤한 추억을 작고 반짝이는 뱃지에 담다!',
    summary: '마스코트 도도 & WONJU PEACH FESTIVAL 공식 로고 한정판 금속 뱃지 2종',
    badge: '2종 디자인',
    images: [
      {
        src: '/assets/aistudio/_______124e7c84.PNG',
        label: '① 복숭아 마스코트 뱃지',
        dimensionHeight: '약 35mm',
        dimensionWidth: '약 30mm',
        dimBox: { top: 2.5, bottom: 3.0, left: 7.0, right: 7.5 },
      },
      {
        src: '/assets/aistudio/_______d3976145.PNG',
        label: '② 피치 페스티벌 로고 뱃지',
        dimensionHeight: '약 15mm',
        dimensionWidth: '약 40mm',
        dimBox: { top: 32.7, bottom: 32.8, left: 1.5, right: 1.0 },
      },
    ],
    dimensionHeight: '약 35mm',
    dimensionWidth: '약 30 ~ 40mm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '상품명',
        value: '원주 피치 페스티벌 한정판 뱃지 2종',
        sub: '① 원주 피치 마스코트 도도 뱃지 · ② 원주 피치 페스티벌 로고 뱃지',
      },
      {
        label: '재질',
        value: '금속 합금, 컬러 에나멜 코팅',
      },
      {
        label: '구성',
        value: '뱃지 1개 + 뒷면 고정 핀',
      },
    ],
    sizeBullets: [
      '① 복숭아 마스코트 뱃지: 약 30 × 35mm (마스코트 도도 얼굴 디자인)',
      '② 피치 페스티벌 로고 뱃지: 약 40 × 15mm (WONJU PEACH FESTIVAL 공식 로고 디자인)',
    ],
    precautions: [
      '에폭시 표면에 날카로운 물체와의 마찰을 피해 주세요',
      '어린이 착용 시 핀 끝부분에 주의하여 고정 핀을 끝까지 체결하세요',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다',
    ],
    variantDetails: [
      {
        label: '① 복숭아 마스코트 뱃지',
        desc: '상품명: 원주 피치 마스코트 도도 뱃지 · 약 30 × 35mm · 마스코트 도도 얼굴 디자인',
      },
      {
        label: '② 피치 페스티벌 로고 뱃지',
        desc: '상품명: 원주 피치 페스티벌 로고 뱃지 · 약 40 × 15mm · WONJU PEACH FESTIVAL 공식 로고 디자인',
      },
    ],
    howToGetTitle: '굿즈 획득 방법',
    howToGetBadge: 'SNS 이벤트 룰렛 경품',
    howToGetDesc:
      '원주 피치 페스티벌 SNS 이벤트에 참여하고 행운의 룰렛을 돌려보세요! 룰렛 당첨 시 원주 피치 페스티벌 한정판 뱃지를 받을 수 있습니다.',
    howToGetNotes: [
      '본 상품은 SNS 이벤트 룰렛 경품 중 하나로, 당첨자에 한해 제공됩니다.',
      '뱃지 종류는 이벤트 운영 방식에 따라 랜덤으로 지급될 수 있습니다.',
      '준비된 수량 소진 시 이벤트가 조기 종료될 수 있습니다.',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '반짝이는 실버 테두리와 선명한 컬러 에나멜 코팅이 돋보이는 금속 뱃지입니다.',
    backDetailTitle: '스타일링 포인트',
    backDetailText: '가방 · 모자 · 의류 포인트',
    backDetailSub: '가방이나 모자, 옷 등에 부착해 나만의 페스티벌 개성을 표현해 보세요.',
    designStory:
      '원주 피치 페스티벌의 귀여운 마스코트 도도와 공식 로고를 활용한 한정판 금속 뱃지입니다.\n사랑스러운 핑크빛 마스코트 도도와 축제의 활기찬 분위기를 담은 로고 디자인으로, 원주 피치 페스티벌의 즐거운 순간을 오래도록 간직해 보세요!',
  },
  {
    id: 'g-slogan',
    category: 'general',
    name: '종이 슬로건',
    subtitle: '공연의 열기를 더하는 양면 일러스트 응원 슬로건',
    summary: '도도 & 생복숭아 양면 일러스트 응원 종이 슬로건',
    images: [
      {
        src: '/assets/aistudio/_______201e589d.jpg',
        label: '양면 슬로건',
        dimBox: { top: 19.7, bottom: 56.1, left: 1.0, right: 1.1, guideBottom: 19.7 },
      },
    ],
    dimensionHeight: '약 15cm',
    dimensionWidth: '약 60cm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '권장 인쇄 사양',
        value: '스노우지 300g · 양면 무광 코팅',
        sub: '(300dpi 고해상도 파스텔 핑크 인쇄)',
      },
      {
        label: '구성 디자인',
        value: '앞면 도도 캐릭터 Ver. / 뒷면 복숭아 일러스트 Ver.',
      },
      {
        label: '컬러 모드',
        value: 'CMYK 파스텔 피치 톤',
      },
    ],
    sizeBullets: [
      '가로 길이: 약 60cm',
      '세로 높이: 약 15cm',
      '휴대 시 3단 접이 보관 가능',
    ],
    precautions: [
      '공연 관람 시 뒷사람 시야를 가리지 않도록 가슴 높이로 들어주세요',
      '구김 방지를 위해 사용하지 않을 때는 평평하게 보관하는 것을 권장합니다',
      '무광 코팅 처리로 조명 아래에서도 눈부심 없이 선명하게 촬영됩니다',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '윙크하는 도도와 두 겹 복숭아 일러스트가 핑크빛 구름 배경과 어우러집니다.',
    backDetailTitle: '양면 디테일',
    backDetailText: 'PEACH FESTIVAL',
    backDetailSub: '기분에 따라 도도 버전과 복숭아 일러스트 버전을 번갈아 들어보세요.',
    designStory:
      '낮 무대 밴드 라이브부터 저녁 헤드라이너 공연까지 모두와 하나 되어 흔들 수 있는 응원 슬로건입니다.\n인증샷 소품으로도 손색없는 사랑스러운 색감으로 디자인되었습니다.',
  },
  {
    id: 'g-fan',
    category: 'general',
    name: '원형 부채',
    subtitle: '한여름 페스티벌을 시원하게 즐기는 양면 원형 손부채',
    summary: '도도 & PEACH FESTIVAL 양면 핑크 원형 손부채',
    images: [
      {
        src: '/assets/aistudio/______251df31b.jpg',
        label: '앞·뒷면 세트',
        dimBox: { top: 11.3, bottom: 14.7, left: 0.2, right: 50.1 },
      },
    ],
    dimensionHeight: '지름 약 20cm',
    dimensionWidth: '지름 약 20cm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '소재 & 마감',
        value: '친환경 PP 고탄성 원형 시트 (양면 풀컬러)',
      },
      {
        label: '인쇄 해상도',
        value: '고선명 UV 오프셋 인쇄 (300dpi)',
      },
      {
        label: '휴대 타입',
        value: '원형 손가락 그립 홀 적용',
      },
    ],
    sizeBullets: [
      '지름: 약 20cm (표준 원형)',
      '손가락 홀 지름: 약 2.4cm',
      '무게: 약 22g 초경량',
    ],
    precautions: [
      '강한 열기(화기, 직사광선 차량 내부)에 장시간 노출 시 변형될 수 있습니다',
      '손가락 홀을 이용해 가방에 고리로 걸거나 가볍게 쥐고 사용하세요',
      '생활 방수 소재로 가벼운 물기는 부드러운 천으로 닦아낼 수 있습니다',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '초록 리본을 맨 도도 캐릭터와 톡톡 튀는 PEACH FESTIVAL 타이포그래피입니다.',
    backDetailTitle: '양면 디테일',
    backDetailText: '도도 페이스 ↔ 레터링',
    backDetailSub: '앞면은 귀여운 도도 얼굴, 뒷면은 시원한 복숭아 로고로 양면 활용이 가능합니다.',
    designStory:
      '한여름 7월의 원주 야외·골목 축제를 시원하고 귀엽게 즐길 수 있는 필수 아이템입니다.\n사진 촬영 시 얼굴 옆에 들고 찍으면 사랑스러운 포인트가 되어줍니다.',
  },
  {
    id: 'g-cushion',
    category: 'general',
    name: '접이식 방석',
    subtitle: '공연 관람을 더욱 편안하게 해주는 3단 폴딩 피크닉 방석',
    summary: '3단 접이식 퀼팅 파스텔 핑크 피크닉 방석',
    images: [
      {
        src: '/assets/aistudio/______587e8317.png',
        label: '펼친 모습',
        dimBox: { top: 10.6, bottom: 7.4, left: 12.4, right: 11.2 },
      },
    ],
    dimensionHeight: '약 38cm (펼침)',
    dimensionWidth: '약 30cm (펼침)',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '겉감 / 충전재',
        value: '생활방수 엠보 폴리 원단 + 고밀도 쿠션 폼',
      },
      {
        label: '컬러 & 패턴',
        value: '파스텔 베이비 핑크 & 올오버 복숭아 심볼 패턴',
      },
      {
        label: '휴대 방식',
        value: '3단 폴딩 라인 적용 · 가방 수납 최적화',
      },
    ],
    sizeBullets: [
      '펼친 크기: 약 30 × 38cm',
      '접은 크기: 약 30 × 12.5cm',
      '두께: 약 1.2cm 고탄력 폼',
    ],
    precautions: [
      '오염 시 젖은 물티슈나 부드러운 천으로 가볍게 닦아 건조하세요',
      '세탁기 탈수 및 다림질은 내부 폼 손상을 유발할 수 있어 금지합니다',
      '날카로운 돌이나 바닥면의 이물질을 확인한 뒤 펼쳐 사용해 주세요',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '중앙에 배치된 Wonju Peach Festival 로고와 은은한 복숭아·별 패턴입니다.',
    backDetailTitle: '폴딩 디테일',
    backDetailText: '3단 콤팩트 폴딩',
    backDetailSub: '버스킹 스퀘어 벤치와 야외 계단에서도 푹신하고 청결하게 앉을 수 있습니다.',
    designStory:
      '버스킹 공연과 야간 피날레 무대를 오랜 시간 편안하게 관람할 수 있도록 제작한 3단 방석입니다.\n가벼운 무게와 파스텔 핑크 컬러감으로 페스티벌 룩과도 자연스럽게 어우러집니다.',
  },
  {
    id: 'g-pouch',
    category: 'general',
    name: '도도 복조리 파우치',
    subtitle: '달콤한 복숭아의 귀여움을 가득 담은 보들보들 파우치!',
    summary: '부드러운 핑크빛 털 원단에 도도 얼굴을 자수로 표현한 복조리형 파우치',
    images: [
      {
        src: '/assets/aistudio/___________df654085.PNG',
        label: '정면 모습',
        dimBox: { top: 3.9, bottom: 3.6, left: 0.5, right: 0.7 },
      },
    ],
    dimensionHeight: '약 17cm',
    dimensionWidth: '약 15cm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '상품명',
        value: '원주 피치 페스티벌 도도 복조리 파우치',
      },
      {
        label: '재질',
        value: '소프트 플러시 원단, 폴리에스터 안감, 폴리에스터 스트링',
      },
      {
        label: '구성 & 특징',
        value: '복숭아 복조리 파우치 1개 · 스트링 여밈 & 태슬 장식',
      },
    ],
    sizeBullets: [
      '크기: 약 15 × 17cm (가로 × 세로)',
      '특징: 부드러운 촉감, 캐릭터 자수 디테일, 스트링 여밈 방식, 태슬 장식',
    ],
    precautions: [
      '퍼 원단 특성상 중성세제를 이용한 가벼운 미온수 손세탁을 권장합니다',
      '세탁 후 물기를 꼭 짜지 말고 수건으로 두드린 뒤 그늘에서 건조하세요',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다',
    ],
    howToGetTitle: '굿즈 획득 방법',
    howToGetBadge: '스탬프 투어 선택 기념품',
    howToGetDesc:
      '원주 피치 페스티벌의 다양한 체험 부스를 즐기고 스탬프를 모아보세요! 축제 내 지정된 체험 부스를 방문해 미션에 참여하고, 스탬프 투어를 모두 완료하면 페스티벌 한정 티셔츠와 복숭아 복조리 파우치 중 원하는 상품 1개를 선택하여 받을 수 있습니다.',
    howToGetNotes: [
      '본 상품은 부스 스탬프 투어 완료자에게 제공되는 선택형 기념품입니다.',
      '티셔츠와 파우치 중 1종만 선택하여 수령할 수 있습니다.',
      '준비된 수량 소진 시 증정이 조기 종료될 수 있습니다.',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다.',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '귀여운 도도 얼굴 자수와 머리 위 초록 잎사귀, 양옆 핑크 태슬 장식 디테일입니다.',
    backDetailTitle: '수납 & 활용',
    backDetailText: '데일리 소지품 파우치',
    backDetailSub: '립밤, 이어폰, 작은 소지품을 간편하게 여닫아 보관하기 좋습니다.',
    designStory:
      '원주 피치 페스티벌의 사랑스러운 복숭아 마스코트 도도를 일상 속에서도 만나보세요!\n부드러운 핑크빛 털 원단에 귀여운 도도 얼굴을 자수로 표현하고, 머리 위의 초록색 잎사귀와 양옆 핑크 태슬 장식으로 사랑스러움을 더한 실용적인 복조리 파우치입니다.',
  },

  // KEYRING COLLECTION (한 줄에 모아보기)
  {
    id: 'g-metal-keyring',
    category: 'keyring',
    name: '도도 메탈 키링',
    subtitle: '네 가지 매력, 네 가지 즐거움! 나만의 도도를 만나보세요!',
    summary: '마스코트 도도에 꽃·나뭇잎·축제 소품을 더한 한정판 메탈 키링 4종',
    badge: '4종 컬렉션',
    images: [
      {
        src: '/assets/aistudio/________1_f9773d15.PNG',
        label: '① 피치 블라썸 🌸',
        dimBox: { top: 1.2, bottom: 5.6, left: 15.8, right: 17.6 },
      },
      {
        src: '/assets/aistudio/________2_c68d1b6b.PNG',
        label: '② 피치 러브 🍑',
        dimBox: { top: 2.1, bottom: 6.4, left: 22.1, right: 22.7 },
      },
      {
        src: '/assets/aistudio/________3_9e8801b3.PNG',
        label: '③ 피치 페스티벌 🎪',
        dimBox: { top: 1.8, bottom: 5.0, left: 17.9, right: 19.2 },
      },
      {
        src: '/assets/aistudio/________4_30ffe4a0.PNG',
        label: '④ 피치 스마일 🌼',
        dimBox: { top: 1.2, bottom: 5.0, left: 21.0, right: 23.6 },
      },
    ],
    dimensionHeight: '약 5~7cm (고리 포함)',
    dimensionWidth: '약 4.5cm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '상품명',
        value: '원주 피치 페스티벌 마스코트 메탈 키링',
      },
      {
        label: '재질',
        value: '금속 합금, 컬러 에나멜 코팅',
      },
      {
        label: '종류',
        value: '총 4종 (피치 블라썸 / 피치 러브 / 피치 페스티벌 / 피치 스마일)',
      },
    ],
    sizeBullets: [
      '크기: 약 5~7cm (고리 포함 총높이)',
      '특징: 반짝이는 골드 테두리와 화사한 핑크빛 컬러 에나멜',
    ],
    precautions: [
      '습기나 땀, 향수에 장시간 노출 시 마른 천으로 가볍게 닦아 보관하세요',
      '4종 각각 다른 서브 참(간판·음표, 나뭇잎, 깃발·부스, 꽃·복숭아)이 달려 있습니다',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다',
    ],
    variantDetails: [
      {
        label: '① 피치 블라썸 🌸',
        desc: '꽃을 쓰고 복숭아를 품에 안은 도도와 페스티벌 간판, 음표 참으로 축제의 즐거움을 표현한 디자인',
      },
      {
        label: '② 피치 러브 🍑',
        desc: '눈을 감고 복숭아를 꼭 안고 있는 도도와 싱그러운 나뭇잎 참이 어우러진 사랑스러운 디자인',
      },
      {
        label: '③ 피치 페스티벌 🎪',
        desc: '축제 모자를 쓰고 윙크하는 도도와 페스티벌 깃발, 축제 부스 참으로 현장의 설렘을 담은 디자인',
      },
      {
        label: '④ 피치 스마일 🌼',
        desc: '환하게 웃는 도도와 복숭아꽃, 복숭아 참이 어우러진 발랄하고 귀여운 디자인',
      },
    ],
    howToGetTitle: '굿즈 획득 방법',
    howToGetBadge: 'SNS 이벤트 룰렛 경품',
    howToGetDesc:
      '원주 피치 페스티벌 SNS 이벤트에 참여하고 행운의 룰렛을 돌려보세요! 룰렛 당첨 시 원주 피치 페스티벌 한정판 마스코트 메탈 키링을 받을 수 있습니다.',
    howToGetNotes: [
      '본 상품은 SNS 이벤트 룰렛 경품 중 하나로, 당첨자에 한해 제공됩니다.',
      '총 4종의 디자인 중 1종이 랜덤으로 지급될 수 있으며, 실제 지급 방식은 이벤트 운영 기준에 따릅니다.',
      '준비된 수량 소진 시 이벤트가 조기 종료될 수 있습니다.',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '반짝이는 골드 테두리와 4가지 테마별 축제 소품 서브 참 디테일입니다.',
    backDetailTitle: '활용 포인트',
    backDetailText: '가방 · 파우치 · 열쇠 장식',
    backDetailSub: '가방이나 파우치, 열쇠 등에 달아 일상에서도 축제의 달콤한 추억을 간직해 보세요.',
    designStory:
      '원주 피치 페스티벌의 사랑스러운 마스코트 도도를 활용한 한정판 메탈 키링입니다.\n귀여운 도도에 꽃, 나뭇잎, 축제 소품 등을 더해 각기 다른 매력을 담아냈으며, 반짝이는 골드 테두리와 화사한 핑크빛 컬러가 어우러져 소장 가치를 높였습니다.',
  },
  {
    id: 'g-tanghulu-keyring',
    category: 'keyring',
    name: '복숭아 탕후루 키링',
    subtitle: '달콤한 복숭아가 주렁주렁!',
    summary: '핑크빛 복숭아 4구와 초록 잎사귀, 크리스탈 비즈가 어우러진 탕후루 키링',
    badge: 'BEST',
    images: [
      {
        src: '/assets/aistudio/___________561c16a9.PNG',
        label: '복숭아 탕후루 키링 (4구)',
        dimBox: { top: 26.7, bottom: 2.6, left: 40.0, right: 40.4 },
      },
    ],
    dimensionHeight: '7cm (고리 제외)',
    dimensionWidth: '약 2.4cm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '상품명',
        value: '복숭아 탕후루 키링 (4구)',
      },
      {
        label: '재질',
        value: '레진 장식, 금속 고리, 크리스탈 비즈',
      },
      {
        label: '구성',
        value: '복숭아 장식 4개, 크리스탈 비즈 1개, 연결 고리',
      },
    ],
    sizeBullets: [
      '크기: 7cm (고리 제외)',
      '특징: 투명하고 반짝이는 복숭아 장식 + 초록 잎사귀 + 끝부분 크리스탈 비즈',
    ],
    precautions: [
      '강한 충격 시 레진 및 크리스탈 비즈에 스크래치가 생길 수 있으니 주의하세요',
      '연결핀이 느슨해지지 않도록 가벼운 생활 충격을 피해 보관해 주세요',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다',
    ],
    howToGetTitle: '굿즈 획득 방법',
    howToGetBadge: 'SNS 이벤트 룰렛 경품',
    howToGetDesc:
      '원주 피치 페스티벌 SNS 이벤트에 참여하고 행운의 룰렛을 돌려보세요! 이벤트 참여 후 주어지는 룰렛 기회를 통해 당첨 시 복숭아 탕후루 키링을 받을 수 있습니다.',
    howToGetNotes: [
      '본 상품은 SNS 이벤트 룰렛 경품 중 하나로, 당첨자에 한해 제공됩니다.',
      '경품은 준비된 수량 소진 시 조기 종료될 수 있습니다.',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '투명하고 영롱한 복숭아 4알과 하단 커팅 크리스탈 비즈가 어우러진 디테일입니다.',
    backDetailTitle: '연출 포인트',
    backDetailText: '파우치 · 백팩 · 열쇠 참',
    backDetailSub: '가방이나 파우치, 열쇠 등에 달아 원주 피치 페스티벌의 달콤한 추억을 간직해 보세요.',
    designStory:
      '핑크빛 복숭아 4개가 연결된 사랑스러운 탕후루 모양의 키링입니다.\n투명하고 반짝이는 복숭아 장식과 싱그러운 초록 잎사귀, 끝부분의 크리스탈 장식이 어우러져 귀여운 매력을 더합니다.',
  },
  {
    id: 'g-doll-keyring',
    category: 'keyring',
    name: '도도 인형 키링',
    subtitle: '언제 어디서나 함께하는 나만의 복숭아 친구 도도!',
    summary: '파스텔 핑크 컬러에 초록 잎사귀와 리본 장식이 달린 폭신한 인형 키링',
    badge: '인기 1위',
    images: [
      {
        src: '/assets/aistudio/_________88d7bfae.PNG',
        label: '도도 인형 키링',
        dimBox: { top: 27.8, bottom: 1.8, left: 23.3, right: 23.6 },
      },
    ],
    dimensionHeight: '약 8~10cm (본체 기준)',
    dimensionWidth: '약 8cm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '상품명',
        value: '원주 피치 페스티벌 복숭아 인형 키링',
      },
      {
        label: '재질',
        value: '소프트 플러시 원단, 폴리에스터 충전재, 금속 고리',
      },
      {
        label: '구성',
        value: '마스코트 도도 인형 1개 + 키링 고리 1개',
      },
    ],
    sizeBullets: [
      '크기: 약 8~10cm (인형 본체 기준)',
      '특징: 부드러운 촉감의 봉제 인형과 휴대하기 편리한 고리형 디자인',
    ],
    precautions: [
      '표면 오염 시 젖은 부드러운 천에 중성세제를 소량 묻혀 가볍게 닦아주세요',
      '화기 근처에 두지 마시고 세탁기 사용은 형태 변형이 올 수 있어 피해주세요',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다',
    ],
    howToGetTitle: '굿즈 획득 방법',
    howToGetBadge: 'SNS 이벤트 룰렛 경품',
    howToGetDesc:
      '원주 피치 페스티벌 SNS 이벤트에 참여하고 행운의 룰렛을 돌려보세요! SNS 이벤트 참여 후 제공되는 룰렛 기회를 통해 당첨 시 한정판 복숭아 인형 키링을 받을 수 있습니다.',
    howToGetNotes: [
      '본 상품은 SNS 이벤트 룰렛 경품 중 하나로, 당첨자에 한해 제공됩니다.',
      '준비된 수량 소진 시 이벤트가 조기 종료될 수 있습니다.',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다.',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '동그란 얼굴과 귀여운 미소, 머리 위 초록 잎사귀와 목의 리본 장식 디테일입니다.',
    backDetailTitle: '휴대 포인트',
    backDetailText: '가방 · 백팩 · 파우치 메이트',
    backDetailSub: '가방이나 백팩, 파우치 등에 달아 일상 속에서도 달콤한 추억을 간직해 보세요.',
    designStory:
      '원주 피치 페스티벌의 사랑스러운 복숭아 마스코트 도도를 폭신폭신한 인형 키링으로 만나보세요!\n부드러운 파스텔 핑크 컬러와 동그란 얼굴, 귀여운 미소가 매력적이며 머리 위의 초록색 잎사귀와 목에 달린 리본 장식이 복숭아 특유의 싱그러움을 더해줍니다.',
  },
  {
    id: 'g-malangi-keyring',
    category: 'keyring',
    name: '도도 말랑이 키링',
    subtitle: '말랑말랑, 손안에 쏙 들어오는 귀여운 도도!',
    summary: '원주 복숭아 투명 미니 포장지와 복숭아꽃 참이 더해진 도도 말랑이 키링',
    badge: 'NEW',
    images: [
      {
        src: '/assets/aistudio/__________8de44db9.PNG',
        label: '도도 말랑이 키링',
        dimBox: { top: 40.2, bottom: 3.8, left: 22.9, right: 23.4 },
      },
    ],
    dimensionHeight: '12cm (고리 제외)',
    dimensionWidth: '약 6.8cm',
    guideTitle: '상품 정보',
    specRows: [
      {
        label: '상품명',
        value: '도도 말랑이 키링',
      },
      {
        label: '재질',
        value: '말랑이 소재(PU 폼 등), 투명 PVC 포장지, 아크릴 플라워 참, 금속 고리',
      },
      {
        label: '구성',
        value: '도도 말랑이 1개, 투명 패키지, 플라워 참 1개, 연결 고리',
      },
    ],
    sizeBullets: [
      '크기: 12cm (고리 제외)',
      '특징: 꾹 누르면 말랑하게 변하는 촉감 + 투명 미니 포장지 + 복숭아꽃 참',
    ],
    precautions: [
      '말랑이 소재 특성상 날카로운 손톱이나 물체로 세게 찌르지 않도록 주의하세요',
      '표면에 먼지가 묻었을 경우 미지근한 물로 가볍게 헹군 뒤 자연 건조해 주세요',
      '실제 상품의 크기 및 색상은 제작 과정에서 일부 변경될 수 있습니다',
    ],
    howToGetTitle: '굿즈 획득 방법',
    howToGetBadge: 'SNS 이벤트 룰렛 경품',
    howToGetDesc:
      '원주 피치 페스티벌 SNS 이벤트에 참여하고 행운의 룰렛을 돌려보세요! 이벤트 참여 후 주어지는 룰렛 기회를 통해 당첨 시 도도 말랑이 키링을 받을 수 있습니다.',
    howToGetNotes: [
      '본 상품은 SNS 이벤트 룰렛 경품 중 하나로, 당첨자에 한해 제공됩니다.',
      '경품은 준비된 수량 소진 시 조기 종료될 수 있습니다.',
    ],
    zoomTitle: '디자인 확대 이미지',
    zoomNote: '‘원주 복숭아’ 투명 미니 포장지 속 말랑말랑한 도도와 복숭아꽃 참 디테일입니다.',
    backDetailTitle: '소장 포인트',
    backDetailText: '말랑한 촉감 & 미니 패키지',
    backDetailSub: '손으로 꾹 누르면 말랑하게 변하는 재미와 귀여운 디자인을 동시에 느껴보세요.',
    designStory:
      '원주 복숭아를 모티브로 한 사랑스러운 도도 말랑이 키링입니다.\n부드러운 핑크빛 복숭아에 귀여운 표정을 더하고, 투명한 미니 포장지와 화사한 복숭아꽃 참으로 특별함을 더해 재미와 소장 가치를 동시에 느낄 수 있습니다.',
  },
];

export const FAQS: FAQItem[] = [
  {
    category: 'ticket',
    question: '동반인도 함께 예매할 수 있나요?',
    answer: '안전한 현장 인원 관리와 개별 입장 팔찌·웰컴 드링크 쿠폰 발급을 위해 1인 1매 개별 예매로 운영됩니다. 동반인도 각자 본인 번호로 예매해 주세요.',
  },
  {
    category: 'ticket',
    question: '사전예매 없이 현장 당일 방문도 가능한가요?',
    answer: '가능합니다. 다만 사전예매 전용 웰컴 드링크 쿠폰 증정 및 빠른 입장 팔찌 수령 혜택을 위해 온라인 사전예매를 권장합니다.',
  },
  {
    category: 'alcohol',
    question: '성인인증(ADULT 팔찌) 시 인정되는 신분증은 무엇인가요?',
    answer: '주민등록증, 운전면허증, 여권, 모바일 신분증(정부24·PASS) 등 실물/공식 모바일 신분증만 인정되며, 사진 캡처본은 불가합니다.',
  },
  {
    category: 'venue',
    question: '반려동물 동반 및 유모차 출입이 가능한가요?',
    answer: '1층 아케이드와 2층 광장 모두 유모차 이동이 가능하며, 반려동물은 이동장 또는 목줄·배변봉투 지참 시 야외·복도 동반 입장이 가능합니다. (공연장 밀집 구역은 안전을 위해 안고 이동 권장)',
  },
  {
    category: 'shuttle',
    question: '주차장 할인 및 요금 정산은 어떻게 하나요?',
    answer: '원주전통시장 공영주차타워(350대) 또는 자유시장 공영주차장 이용 후 1F 인포메이션에서 사전예매 화면을 제시하면 주차 지원 혜택을 안내받으실 수 있습니다.',
  },
];

export const TICKET_PACKAGES = [
  {
    id: 'ticket-1day',
    name: '1일 사전예매권',
    badge: '1일권',
    summary: '해당 일자 전체 관람 + 웰컴 드링크 쿠폰 증정',
  },
  {
    id: 'ticket-3day',
    name: '3일 전일정 패스',
    badge: '전일정',
    summary: '3일간 자유 입장 + 웰컴 드링크 쿠폰 + 경품 추첨 응모',
  },
];
