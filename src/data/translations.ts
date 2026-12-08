import marketAlleyNightImg from '../assets/images/market_alley_night_1794209098465.jpg';
import peachDessertCocktailImg from '../assets/images/peach_dessert_cocktail_1794209099249.jpg';
import heroWonjuOpenImg from '../assets/images/hero_wonju_pink_tone_1796760174338.jpg';

export type Language = 'ko' | 'en' | 'cn' | 'jp';

export interface Translations {
  festivalName: string;
  festivalSub: string;
  nav: {
    about: string;
    timetable: string;
    food: string;
    goods: string;
    stampTour: string;
    mapShuttle: string;
    guide: string;
    streetStory: string;
    faq: string;
  };
  actions: {
    ticketBooking: string;
    viewTimetable: string;
    viewMap: string;
    bookNow: string;
    close: string;
    prev: string;
    next: string;
  };
  hero: {
    dates: string;
    location: string;
    hours: string;
    tickerText: string;
    slides: {
      tag: string;
      title: string;
      desc: string;
      btnText: string;
      targetId: string;
      image: string;
    }[];
  };
  about: {
    subtitle: string;
    title: string;
    desc1: string;
    desc2: string;
    specs: {
      scheduleTitle: string;
      scheduleVal: string;
      scheduleSub: string;
      placeTitle: string;
      placeVal: string;
      placeSub: string;
      timeTitle: string;
      timeVal: string;
      timeSub: string;
    };
    posterNotice: string;
    welcomeCouponBadge: string;
    welcomeCouponTitle: string;
    welcomeCouponDesc: string;
  };
  timetable: {
    subtitle: string;
    title: string;
    desc: string;
    day1: string;
    day1Sub: string;
    day2: string;
    day2Sub: string;
    day3: string;
    day3Sub: string;
    dayStageLabel: string;
    nightStageLabel: string;
    noDayStageNotice: string;
    locBtn: string;
  };
  food: {
    subtitle: string;
    title: string;
    desc: string;
    dayTab: string;
    nightTab: string;
    diyTitle: string;
    diyDesc: string;
    step1: string;
    step2: string;
    step3: string;
    diyNote: string;
    ruleNotice: string;
  };
  goods: {
    subtitle: string;
    title: string;
    desc: string;
    banner: string;
    generalTitle: string;
    keyringTitle: string;
    clickGuide: string;
    freeJelly: string;
    limited: string;
    expTitle: string;
    expStatus: string;
    expDesc: string;
    photoTitle: string;
    photoDesc: string;
    dressTitle: string;
    dressDesc: string;
  };
  stampTour: {
    subtitle: string;
    title: string;
    desc: string;
  };
  mapShuttle: {
    subtitle: string;
    title: string;
    desc: string;
    mapTab: string;
    shuttleTab: string;
    floor1: string;
    floor2: string;
    categoryAll: string;
    hoursLabel: string;
    tipLabel: string;
    shuttleTitle: string;
    shuttleInterval: string;
    shuttleRoute: string;
    transitTitle: string;
    parkingTitle: string;
  };
  guide: {
    subtitle: string;
    title: string;
    desc: string;
    prohibitedTitle: string;
    prohibited1Title: string;
    prohibited1Desc: string;
    prohibited2Title: string;
    prohibited2Desc: string;
    prohibited3Title: string;
    prohibited3Desc: string;
    prohibited4Title: string;
    prohibited4Desc: string;
    rainTitle: string;
    rainDesc: string;
    rainBadge: string;
    stepTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  streetStory: {
    subtitle: string;
    title: string;
    desc: string;
    sliderTab: string;
    videoTab: string;
    beforeLabel: string;
    afterLabel: string;
    dragGuide: string;
    point1Title: string;
    point1Desc: string;
    point2Title: string;
    point2Desc: string;
    point3Title: string;
    point3Desc: string;
  };
  faq: {
    subtitle: string;
    title: string;
    desc: string;
    catAll: string;
  };
  ticketModal: {
    title: string;
    subtitle: string;
    step1: string;
    step2Date: string;
    step2Time: string;
    timeDay: string;
    timeNight: string;
    step2Qty: string;
    userInfoTitle: string;
    ageLabel: string;
    age10: string;
    age20: string;
    age30: string;
    age40: string;
    genderLabel: string;
    genderF: string;
    genderM: string;
    genderNone: string;
    phoneLabel: string;
    phonePlaceholder: string;
    supportNote: string;
    btnSubmit: string;
    redirecting: string;
    phoneError: string;
    confirmedTitle: string;
    confirmedDesc: string;
    reservationCodeLabel: string;
    newBookingBtn: string;
    doneBtn: string;
  };
  footer: {
    description: string;
    copyright: string;
    host: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ko: {
    festivalName: '원주 피치 페스티벌',
    festivalSub: 'WONJU PEACH FEST 2027',
    nav: {
      about: '축제 소개',
      timetable: '타임 테이블',
      food: '먹거리',
      goods: '굿즈 & 이벤트',
      stampTour: '스탬프 투어',
      mapShuttle: '맵 & 셔틀',
      guide: '관람 안내',
      streetStory: '스트릿 스토리',
      faq: '자주 묻는 질문',
    },
    actions: {
      ticketBooking: '온라인 사전예매',
      viewTimetable: '타임테이블 보기',
      viewMap: '무대 위치 보기',
      bookNow: '사전예매 하기',
      close: '닫기',
      prev: '이전',
      next: '다음',
    },
    hero: {
      dates: '2027. 07. 09 (금) — 07. 11 (일)',
      location: '미로예술 원주중앙시장 거리',
      hours: '12:00 — 23:00 (금 16:00~)',
      tickerText: '🍑 원주 피치 페스티벌 2027 · 치악산 생복숭아 디저트 & 70년 전통 미로시장 야시장 · 인디 밴드 라이브 & 골목 미디어아트 파사드 · 20분 간격 무료 셔틀버스 운행 · 공식 웹사이트 사전예매 진행 중 🍑',
      slides: [
        {
          tag: 'WONJU PEACH FESTIVAL · MEDIA ART',
          title: '원주 피치 페스티벌\n& 골목 미디어아트',
          desc: '달콤한 치악산 복숭아와 70년 전통 미로예술시장의 3D 핑크빛 골목 미디어아트 청춘 축제',
          btnText: '사전예매 바로가기',
          targetId: 'about',
          image: marketAlleyNightImg,
        },
        {
          tag: 'FOOD & CUSTOM BAR',
          title: '낮 복숭아 디저트\n& 밤 하이볼 바',
          desc: '생복숭아 눈꽃빙수·타르트부터 밤 야시장과 나만의 피치 하이볼까지',
          btnText: '먹거리 팝업 보기',
          targetId: 'food',
          image: peachDessertCocktailImg,
        },
        {
          tag: 'LIVE STAGE & DAY BOOTHS',
          title: '스페셜 라이브\n& 낮 부스',
          desc: '향수 공방, 한지 책갈피, 페이스 페인팅 낮 체험 부스부터 낮 마술·인디 무대와 저녁 아티스트 라이브·DJ 파티까지',
          btnText: '타임테이블 보기',
          targetId: 'timetable',
          image: '/assets/aistudio/_______7024feb7.png',
        },
        {
          tag: 'WONJU LOCAL MARKET · OPEN',
          title: '우리 원주\n정상 영업합니다',
          desc: '축제 기간에도 70년 전통 원주중앙시장 모든 로컬 상점은 활짝 열려 있습니다 · 골목 상생 페스티벌',
          btnText: '스트릿 · 상권 보기',
          targetId: 'street-story',
          image: heroWonjuOpenImg,
        },
      ],
    },
    about: {
      subtitle: 'WONJU SUMMER FESTIVAL 2027',
      title: '원주 피치 페스티벌',
      desc1: '달콤한 치악산 복숭아와 70년 전통 골목의 만남.',
      desc2: '낮에는 디저트 팝업, 밤에는 야시장과 밴드 라이브.',
      specs: {
        scheduleTitle: '일정',
        scheduleVal: '07.09(금) — 07.11(일)',
        scheduleSub: '매년 7월 둘째 주 (3일간)',
        placeTitle: '장소',
        placeVal: '미로예술 원주중앙시장',
        placeSub: '실내 아케이드 (우천 정상진행)',
        timeTitle: '운영시간',
        timeVal: '12:00 — 23:00',
        timeSub: '금 16시 오픈 / 야시장 밤 18시~',
      },
      posterNotice: '2027 공식 포스터',
      welcomeCouponBadge: '사전예약 전용 혜택',
      welcomeCouponTitle: '온라인 사전예약 시 웰컴 드링크 쿠폰 증정!',
      welcomeCouponDesc: '공식 웹사이트에서 지금 사전예매하시면 입장 팔찌와 함께 웰컴 드링크 쿠폰을 즉시 발급해 드립니다.',
    },
    timetable: {
      subtitle: 'PERFORMANCE & LINEUP',
      title: '타임테이블',
      desc: '낮 무대 마술·밴드·드레스코드 이벤트부터 저녁 아티스트 라이브, 디제잉 & 피날레 불꽃놀이까지',
      day1: '07.09 (금)',
      day1Sub: '예나 · 빌리 · DJ',
      day2: '07.10 (토)',
      day2Sub: '하이키 · 보넥도 · 낮 무대',
      day3: '07.11 (일)',
      day3Sub: '이영지 · 딘딘 · 불꽃놀이',
      dayStageLabel: '낮 무대 (DAY STAGE)',
      nightStageLabel: '저녁 무대 (NIGHT STAGE)',
      noDayStageNotice: '금요일 낮 무대는 운영하지 않습니다. 18:00 야시장 & 19:00 저녁 메인 무대부터 함께하세요!',
      locBtn: '무대 위치 보기',
    },
    food: {
      subtitle: 'FOOD & DRINKS',
      title: '먹거리 팝업',
      desc: '낮 복숭아 디저트 팝업 & 밤 70년 전통 야시장과 피치 하이볼 바',
      dayTab: '낮 디저트 (12:00~18:00)',
      nightTab: '밤 야시장 (18:00~23:00)',
      diyTitle: '나만의 피치 하이볼 커스텀 바',
      diyDesc: '베이스 주류, 탄산, 토핑을 직접 고르는 DIY 칵테일',
      step1: '1. 베이스 선택 (성인 전용)',
      step2: '2. 탄산 믹서 선택',
      step3: '3. 과육 토핑 가니시',
      diyNote: '2F 커스텀 바 부스 즉석 제조',
      ruleNotice: '* 원주 로컬 상권 보호를 위해 공식 치악산 복숭아주만 판매하며, 외부 주류 반입은 제한됩니다.',
    },
    goods: {
      subtitle: 'OFFICIAL MERCHANDISE',
      title: '복숭아 굿즈 & 이벤트',
      desc: '페스티벌 티셔츠, 핀뱃지, 응원 슬로건부터 4가지 도도 키링 컬렉션까지 클릭해 상세 가이드를 확인하세요',
      banner: '상품 클릭 시 제작 가이드 & 디자인 상세 설명 팝업 확인',
      generalTitle: '페스티벌 굿즈',
      keyringTitle: '도도 & 복숭아 키링 컬렉션',
      clickGuide: '자세히 보기',
      freeJelly: '+ 웰컴 젤리',
      limited: '한정 수량 현장 판매',
      expTitle: '한지 장식품 · 복숭아 향수 · 페이스 페인팅',
      expStatus: '현장 체험 운영',
      expDesc: '2F 가동 체험 부스에서 한지 장식품 꾸미기, 복숭아 향수 체험, 페이스 페인팅을 즐기실 수 있습니다.',
      photoTitle: '골목 미디어아트 & 네온 파사드',
      photoDesc: '미로시장 2층 벽면 핑크빛 3D 미디어아트 (매일 18:00~23:00)',
      dressTitle: '핑크·피치 드레스코드 & 경품이벤트',
      dressDesc: '토·일 낮 무대 핑크·피치 컬러 드레스코드 이벤트 & 경품 추첨 참여',
    },
    stampTour: {
      subtitle: 'FESTIVAL MISSION EVENT',
      title: '스탬프 투어',
      desc: '행사장 내 체험·포토·이벤트 부스를 돌며 6개의 복숭아 스탬프를 모아 공식 굿즈 기념품을 받아가세요',
    },
    mapShuttle: {
      subtitle: 'VENUE MAP & TRANSPORTATION',
      title: '행사장 맵 & 셔틀버스',
      desc: '미로예술 원주중앙시장 1·2층 공간 안내 및 20분 간격 무료 순환 셔틀',
      mapTab: '1F · 2F 공간 맵',
      shuttleTab: '무료 셔틀버스 & 주차',
      floor1: '1F 거리 & 야시장',
      floor2: '2F 미로예술 & 공연장',
      categoryAll: '전체 보기',
      hoursLabel: '운영시간',
      tipLabel: '방문 팁',
      shuttleTitle: '무료 셔틀버스 순환 운행 시간표',
      shuttleInterval: '20분 간격 순환 운행',
      shuttleRoute: '순환 노선: KTX 원주역(1번 출구) ↔ 원주고속버스터미널 ↔ 중앙시장 정문',
      transitTitle: '대중교통 안내',
      parkingTitle: '주차장 안내',
    },
    guide: {
      subtitle: 'VISITOR GUIDELINES',
      title: '관람 안내',
      desc: '쾌적한 축제 관람을 위한 반입 금지 물품 및 운영 안내',
      prohibitedTitle: '반입 금지 물품',
      prohibited1Title: '외부 주류',
      prohibited1Desc: '치악산 복숭아주만 허용 (소주·맥주 반입 불가)',
      prohibited2Title: '휴대용 화기',
      prohibited2Desc: '버너, 토치, 폭죽 등 인화 물질 전면 금지',
      prohibited3Title: '유리병류',
      prohibited3Desc: '파손 위험 식기류 제한 (개인 텀블러 권장)',
      prohibited4Title: '대형 텐트 & 드론',
      prohibited4Desc: '골목 통행 방해 텐트 및 비인가 드론 금지',
      rainTitle: '우천 시 100% 정상 운영',
      rainDesc: '전 구역 실내 돔형 아케이드로 비가 와도 정상 진행됩니다. (우천 시 1F에서 우비 배부)',
      rainBadge: '실내 아케이드',
      stepTitle: '입장 및 손목밴드 수령 절차',
      step1Title: '온라인 사전예매 확인',
      step1Desc: '웹사이트에서 발급받은 예매 번호(모바일 티켓)를 준비해 1F 본인확인부스(티켓부스)로 방문합니다.',
      step2Title: '입장 · 성인인증 팔찌 수령',
      step2Desc: '입장 팔찌를 수령하고, 주류 부스 이용 성인은 신분증 확인 후 ADULT 팔찌를 별도 착용합니다.',
      step3Title: '미로시장 자유 출입',
      step3Desc: '손목밴드 착용 시 축제 기간 자유롭게 재입장 가능합니다.',
    },
    streetStory: {
      subtitle: 'STREET STORY',
      title: '스트릿 스토리',
      desc: '70년 전통 원주중앙시장의 핑크빛 청춘 거리 변신 비포 · 애프터',
      sliderTab: '비포 · 애프터 슬라이더',
      videoTab: '골목 재생 영상',
      beforeLabel: 'BEFORE : 옛 중앙시장 골목',
      afterLabel: 'AFTER : 피치 페스티벌 거리',
      dragGuide: '중앙 핸들을 좌우로 드래그해보세요',
      point1Title: '70년 손맛 골목 상생',
      point1Desc: '원조 손만두, 가마솥 통닭 로컬 상인 협업 부스 운영',
      point2Title: '벽면 3D 미디어아트',
      point2Desc: '붉은 벽돌 벽면 감성 미디어 파사드와 핑크빛 조명',
      point3Title: '치악산 복숭아주 전문',
      point3Desc: '원주 로컬 양조장 복숭아 발효주와 커스텀 하이볼 판매',
    },
    faq: {
      subtitle: 'FAQ & HELP',
      title: '자주 묻는 질문',
      desc: '동반인 개별 예매, 신분증 기준, 반려동물 동반 및 주차 할인 안내',
      catAll: '전체',
    },
    ticketModal: {
      title: '원주 피치 페스티벌 사전예매',
      subtitle: '1인 1매 본인 직접 예매',
      step1: '1. 예매 권종',
      step2Date: '방문 일자',
      step2Time: '방문 시간대',
      timeDay: '낮 (12:00~18:00)',
      timeNight: '밤 (18:00~23:00)',
      step2Qty: '예매 구분',
      userInfoTitle: '예매자 본인 정보 입력',
      ageLabel: '연령대',
      age10: '10대',
      age20: '20대',
      age30: '30대',
      age40: '40대 이상',
      genderLabel: '성별',
      genderF: '여성',
      genderM: '남성',
      genderNone: '선택안함',
      phoneLabel: '휴대전화 번호',
      phonePlaceholder: '010-0000-0000',
      supportNote: '외부 이동 없이 웹사이트에서 본인 1인 1매 모바일 입장권을 즉시 발급합니다',
      btnSubmit: '본인 사전예매 확정하기',
      redirecting: '예매 확정 중...',
      phoneError: '올바른 휴대전화 번호를 입력해주세요.',
      confirmedTitle: '사전예매가 완료되었습니다!',
      confirmedDesc: '현장 1F 본인확인부스(티켓부스)에서 아래 예매 번호를 제시하시면 입장 팔찌 수령 및 웰컴 드링크 쿠폰 혜택을 사용하실 수 있습니다.',
      reservationCodeLabel: '예매 번호',
      newBookingBtn: '다른 일정 예매하기',
      doneBtn: '확인 완료',
    },
    footer: {
      description: '미로예술 원주중앙시장 골목 상권 활성화 & 치악산 명품 복숭아 청춘 페스티벌',
      copyright: '© 2027 Wonju Peach Festival. All rights reserved.',
      host: '주최 : 원주시 · 미로예술 원주중앙시장 번영회 | 장소 : 강원특별자치도 원주시 중앙시장길 6',
    },
  },
  en: {
    festivalName: 'Wonju Peach Festival',
    festivalSub: 'WONJU PEACH FEST 2027',
    nav: {
      about: 'About',
      timetable: 'Timetable',
      food: 'Food & Drinks',
      goods: 'Goods & Events',
      stampTour: 'Stamp Tour',
      mapShuttle: 'Map & Shuttle',
      guide: 'Visitor Guide',
      streetStory: 'Street Story',
      faq: 'FAQ',
    },
    actions: {
      ticketBooking: 'Advance Booking',
      viewTimetable: 'View Timetable',
      viewMap: 'View Stage Location',
      bookNow: 'Advance Booking',
      close: 'Close',
      prev: 'Prev',
      next: 'Next',
    },
    hero: {
      dates: 'July 9 (Fri) — July 11 (Sun), 2027',
      location: 'Miro Arts Wonju Jungang Market Street',
      hours: '12:00 — 23:00 (Fri from 16:00)',
      tickerText: '🍑 WONJU PEACH FESTIVAL 2027 · Chiaksan Peach Desserts & 70-Year Traditional Night Market · Live Bands & Alley Media Art Facade · Free 20-min Circular Shuttle Bus · Direct Online Advance Booking Open 🍑',
      slides: [
        {
          tag: 'WONJU PEACH FESTIVAL · MEDIA ART',
          title: 'Wonju Peach Festival\n& Alley Media Art',
          desc: 'Sweet Chiaksan peaches meet 3D pink alley media art at the 70-year-old Miro Arts Market',
          btnText: 'Advance Booking',
          targetId: 'about',
          image: marketAlleyNightImg,
        },
        {
          tag: 'FOOD & CUSTOM BAR',
          title: 'Day Peach Desserts\n& Night Highball Bar',
          desc: 'From fresh peach bingsu & tarts by day to traditional market bites and custom peach highballs at night',
          btnText: 'View Food Pop-ups',
          targetId: 'food',
          image: peachDessertCocktailImg,
        },
        {
          tag: 'LIVE STAGE & DAY BOOTHS',
          title: 'Special Live\n& Daytime Booths',
          desc: 'Daytime perfume, craft & face-painting booths, live magic & indie sets, plus nightly celebrity performances and DJ parties',
          btnText: 'View Timetable',
          targetId: 'timetable',
          image: '/assets/aistudio/_______7024feb7.png',
        },
        {
          tag: 'WONJU LOCAL MARKET · OPEN',
          title: 'Wonju Market\nOpen As Usual',
          desc: 'All traditional merchants in Wonju Jungang Market stay open and welcome visitors throughout the festival',
          btnText: 'View Street Story',
          targetId: 'street-story',
          image: heroWonjuOpenImg,
        },
      ],
    },
    about: {
      subtitle: 'WONJU SUMMER FESTIVAL 2027',
      title: 'Wonju Peach Festival',
      desc1: 'Where famous Chiaksan peaches meet the historic 70-year market.',
      desc2: 'Dessert pop-ups by day, bustling night markets and live indie concerts by night.',
      specs: {
        scheduleTitle: 'Dates',
        scheduleVal: 'July 9 (Fri) — July 11 (Sun)',
        scheduleSub: 'Annual 2nd weekend of July (3 days)',
        placeTitle: 'Location',
        placeVal: 'Miro Arts Wonju Jungang Market',
        placeSub: 'Indoor Arcade (All-weather operation)',
        timeTitle: 'Opening Hours',
        timeVal: '12:00 — 23:00',
        timeSub: 'Fri opens 16:00 / Night market from 18:00',
      },
      posterNotice: '2027 Official Poster',
      welcomeCouponBadge: 'ADVANCE BOOKING PERK',
      welcomeCouponTitle: 'Book online to receive a Welcome Drink Coupon!',
      welcomeCouponDesc: 'Reserve directly on our official website and unlock your Welcome Drink Coupon right away with your mobile pass.',
    },
    timetable: {
      subtitle: 'PERFORMANCE & LINEUP',
      title: 'Timetable & Lineup',
      desc: 'Daytime magic shows, indie bands & dress code events, plus nightly celebrity live performances, DJing & finale fireworks',
      day1: '07.09 (Fri)',
      day1Sub: 'YENA · Billlie · DJ',
      day2: '07.10 (Sat)',
      day2Sub: 'H1-KEY · BOYNEXTDOOR',
      day3: '07.11 (Sun)',
      day3Sub: 'Lee Young Ji · DinDin · Fireworks',
      dayStageLabel: 'DAY STAGE',
      nightStageLabel: 'NIGHT STAGE',
      noDayStageNotice: 'No daytime stage on Friday. Join us starting 18:00 for the Night Market and 19:00 Night Stage!',
      locBtn: 'View Stage Location',
    },
    food: {
      subtitle: 'FOOD & DRINKS',
      title: 'Food & Drinks Pop-up',
      desc: 'Peach desserts by day, 70-year historic market bites and DIY cocktail bar by night',
      dayTab: 'Day Desserts (12:00~18:00)',
      nightTab: 'Night Market (18:00~23:00)',
      diyTitle: 'Custom Peach Highball DIY Bar',
      diyDesc: 'Create your personalized cocktail with custom spirits, mixers, and fruit toppings',
      step1: '1. Select Base Spirit (20+ only)',
      step2: '2. Select Sparkling Mixer',
      step3: '3. Select Peach Garnish',
      diyNote: 'Prepared fresh at 2F Custom Bar booth',
      ruleNotice: '* To support local merchants and maintain safety, only authentic Chiaksan Peach Wine is officially served. Outside alcohol is prohibited.',
    },
    goods: {
      subtitle: 'OFFICIAL MERCHANDISE',
      title: 'Peach Goods & Events',
      desc: 'Click any item to inspect official spec sheets, size guides, and design stories',
      banner: 'Click any item to view detailed specs & design story',
      generalTitle: 'Festival Goods',
      keyringTitle: 'Keyring Collection',
      clickGuide: 'View Details',
      freeJelly: '+ Welcome Jelly',
      limited: 'Limited Stock On-Site',
      expTitle: 'Hanji Craft · Peach Perfume · Face Painting',
      expStatus: 'Open On-Site',
      expDesc: 'Visit the 2F Ga-dong Experience Zone for Hanji ornament making, peach perfume crafting, and face painting.',
      photoTitle: 'Alley Media Art & Neon Facade',
      photoDesc: 'Pink 3D media art mapping on 2nd-floor brick walls every evening (18:00–23:00).',
      dressTitle: 'Pink & Peach Dress Code & Lucky Draw',
      dressDesc: 'Join daytime weekend dress code contests and grand prize giveaways.',
    },
    stampTour: {
      subtitle: 'FESTIVAL MISSION EVENT',
      title: 'Stamp Tour',
      desc: 'Visit 6 festival mission booths to collect peach stamps and redeem a Festival T-Shirt or Dodo Pouch at 2F',
    },
    mapShuttle: {
      subtitle: 'VENUE MAP & TRANSPORTATION',
      title: 'Venue Map & Shuttle Bus',
      desc: '1F & 2F interactive floor directory and free 20-minute circular shuttle service',
      mapTab: '1F · 2F Floor Map',
      shuttleTab: 'Free Shuttle & Parking',
      floor1: '1F Street & Night Market',
      floor2: '2F Miro Arts & Stages',
      categoryAll: 'View All',
      hoursLabel: 'Hours',
      tipLabel: 'Visitor Tip',
      shuttleTitle: 'Free Circular Shuttle Timetable',
      shuttleInterval: '20-Minute Circular Service',
      shuttleRoute: 'Route: KTX Wonju Station (Exit 1) ↔ Bus Terminal ↔ Miro Arts Market Main Gate',
      transitTitle: 'Public Transit Guide',
      parkingTitle: 'Parking Information',
    },
    guide: {
      subtitle: 'VISITOR GUIDELINES',
      title: 'Visitor Guide',
      desc: 'Essential visitor rules, prohibited items, and all-weather operational policy',
      prohibitedTitle: 'Prohibited Items',
      prohibited1Title: 'Outside Alcohol',
      prohibited1Desc: 'Soju and beer not permitted (Chiaksan Peach Wine only)',
      prohibited2Title: 'Open Flames',
      prohibited2Desc: 'Stoves, gas burners, fireworks strictly prohibited',
      prohibited3Title: 'Glass Bottles',
      prohibited3Desc: 'Fragile glassware restricted (tumblers recommended)',
      prohibited4Title: 'Large Tents & Drones',
      prohibited4Desc: 'Pathway blocking tents and unpermitted drones restricted',
      rainTitle: '100% Operational in Rain',
      rainDesc: 'Entire market is sheltered by modern dome arcade roofs. Free peach rain ponchos provided at Info Booth (1F) if it rains.',
      rainBadge: 'Indoor Arcade',
      stepTitle: 'Admission & Wristband Procedure',
      step1Title: 'Check Online Reservation',
      step1Desc: 'Present your mobile reservation pass issued on this website at the 1F Identity Check Booth (Ticket Booth).',
      step2Title: 'Receive Wristband & Jelly',
      step2Desc: 'Verify age for adult tasting wristband and receive sweet welcome jelly.',
      step3Title: 'Free Market Re-entry',
      step3Desc: 'Wearing the wristband allows unlimited re-entry throughout festival hours.',
    },
    streetStory: {
      subtitle: 'STREET STORY',
      title: 'Street Story',
      desc: 'How Wonju’s 70-year historic market alley transformed into a vibrant youth media art avenue',
      sliderTab: 'Before & After Slider',
      videoTab: 'Revitalization Clip',
      beforeLabel: 'BEFORE : Historic Market Alley',
      afterLabel: 'AFTER : Peach Festival Avenue',
      dragGuide: 'Drag the center handle horizontally',
      point1Title: '70-Year Heritage Collaboration',
      point1Desc: 'Operating hand-in-hand with authentic dumpling and fried chicken market pioneers.',
      point2Title: '3D Brick Media Art',
      point2Desc: 'Enchanting media facades and soft pink ambient illuminations across heritage brickwork.',
      point3Title: 'Exclusive Chiaksan Peach Wine',
      point3Desc: 'Showcasing Wonju local artisanal peach fermented sparkling wine and custom craft highballs.',
    },
    faq: {
      subtitle: 'FAQ & HELP',
      title: 'Frequently Asked Questions',
      desc: 'Key answers about online booking, adult verification, weather, and free shuttle',
      catAll: 'All Categories',
    },
    ticketModal: {
      title: 'Wonju Peach Festival Advance Booking',
      subtitle: 'Individual 1-Person Direct Booking',
      step1: '1. Select Pass Type',
      step2Date: 'Visit Date',
      step2Time: 'Time Slot',
      timeDay: 'Day (12:00~18:00)',
      timeNight: 'Night (18:00~23:00)',
      step2Qty: 'Booking Policy',
      userInfoTitle: 'Visitor Information',
      ageLabel: 'Age Group',
      age10: 'Teens',
      age20: '20s',
      age30: '30s',
      age40: '40+',
      genderLabel: 'Gender',
      genderF: 'Female',
      genderM: 'Male',
      genderNone: 'Prefer not to say',
      phoneLabel: 'Mobile Phone',
      phonePlaceholder: '010-0000-0000',
      supportNote: 'Instant mobile pass issued directly on this website with no external redirect',
      btnSubmit: 'Confirm Advance Booking',
      redirecting: 'Confirming reservation...',
      phoneError: 'Please enter a valid mobile phone number.',
      confirmedTitle: 'Reservation Confirmed!',
      confirmedDesc: 'Show this reservation code at the 1F Identity Check Booth (Ticket Booth) to receive your wristband and redeem your Welcome Drink Coupon.',
      reservationCodeLabel: 'Reservation Code',
      newBookingBtn: 'Book Another Pass',
      doneBtn: 'Done',
    },
    footer: {
      description: 'Revitalizing Miro Arts Wonju Jungang Market with Famous Chiaksan Peaches',
      copyright: '© 2027 Wonju Peach Festival. All rights reserved.',
      host: 'Organized by Wonju City & Miro Arts Central Market Committee | Wonju, Gangwon-do',
    },
  },
  cn: {
    festivalName: '原州桃子节',
    festivalSub: 'WONJU PEACH FEST 2027',
    nav: {
      about: '节日介绍',
      timetable: '演出时间表',
      food: '特色美食',
      goods: '周边与活动',
      stampTour: '集章打卡',
      mapShuttle: '地图与班车',
      guide: '游览指南',
      streetStory: '街区故事',
      faq: '常见问题',
    },
    actions: {
      ticketBooking: '在线预约',
      viewTimetable: '查看时间表',
      viewMap: '查看舞台位置',
      bookNow: '立即预约',
      close: '关闭',
      prev: '上一页',
      next: '下一页',
    },
    hero: {
      dates: '2027年 7月 9日 (五) — 7月 11日 (日)',
      location: '迷路艺术 原州中央市场街区',
      hours: '12:00 — 23:00 (周五16:00起)',
      tickerText: '🍑 原州桃子节 2027 · 雉岳山鲜桃甜点 & 70年传统夜市 · 独立乐队现场演出 & 巷弄3D光影秀 · 20分钟一班免费循环接驳车 · 官方网站在线预约开放中 🍑',
      slides: [
        {
          tag: 'WONJU PEACH FESTIVAL · MEDIA ART',
          title: '原州桃子节 2027\n与巷弄3D光影秀',
          desc: '香甜雉岳山水蜜桃与70年迷路艺术市场粉色3D光影外墙的浪漫青春盛宴',
          btnText: '立即预约入场',
          targetId: 'about',
          image: marketAlleyNightImg,
        },
        {
          tag: 'FOOD & CUSTOM BAR',
          title: '白天 鲜桃甜点\n与夜晚 特调酒吧',
          desc: '从鲜桃雪花冰、桃子蛋挞到传统夜市小吃与DIY桃子嗨棒',
          btnText: '浏览特色美食',
          targetId: 'food',
          image: peachDessertCocktailImg,
        },
        {
          tag: 'LIVE STAGE & DAY BOOTHS',
          title: '现场演出\n与日间摊位',
          desc: '白天桃子香水调香、韩纸手工与彩绘体验摊位，加上魔术独立演出、夜晚明星舞台与DJ派对',
          btnText: '查看演出安排',
          targetId: 'timetable',
          image: '/assets/aistudio/_______7024feb7.png',
        },
        {
          tag: 'WONJU LOCAL MARKET · OPEN',
          title: '原州中央市场\n正常营业中',
          desc: '节日期间70年传统的原州中央市场所有老字号店铺均照常迎客，诚邀体验地道商圈魅力',
          btnText: '了解街区故事',
          targetId: 'street-story',
          image: heroWonjuOpenImg,
        },
      ],
    },
    about: {
      subtitle: 'WONJU SUMMER FESTIVAL 2027',
      title: '原州桃子节',
      desc1: '香甜雉岳山水蜜桃与70年历史胡同街区的浪漫相遇。',
      desc2: '白天享受精致桃子甜点，夜晚沉浸在夜市美食与乐队摇滚中。',
      specs: {
        scheduleTitle: '活动日期',
        scheduleVal: '07.09(五) — 07.11(日)',
        scheduleSub: '每年7月第二周周末（为期3天）',
        placeTitle: '活动地点',
        placeVal: '迷路艺术 原州中央市场',
        placeSub: '全天候室内拱顶街区（风雨无阻）',
        timeTitle: '运营时间',
        timeVal: '12:00 — 23:00',
        timeSub: '周五16:00开幕 / 夜市18:00启动',
      },
      posterNotice: '2027 官方海报',
      welcomeCouponBadge: '线上预约专属礼遇',
      welcomeCouponTitle: '提前预约即可获赠迎宾饮品优惠券！',
      welcomeCouponDesc: '在官方网站直接完成在线预约，即可随电子门票同步获取迎宾饮品优惠券。',
    },
    timetable: {
      subtitle: 'PERFORMANCE & LINEUP',
      title: '演出时间表',
      desc: '白天魔术秀、独立乐队与粉色着装派对，夜晚特邀明星演出、DJ派对与闭幕烟花秀',
      day1: '07.09 (五)',
      day1Sub: 'YENA · Billlie · DJ',
      day2: '07.10 (六)',
      day2Sub: 'H1-KEY · BOYNEXTDOOR',
      day3: '07.11 (日)',
      day3Sub: '李泳知 · DinDin · 烟花秀',
      dayStageLabel: '白天舞台 (DAY STAGE)',
      nightStageLabel: '夜晚舞台 (NIGHT STAGE)',
      noDayStageNotice: '周五无白天舞台演出，欢迎于18:00起逛夜市，19:00起欣赏夜晚舞台精彩表演！',
      locBtn: '查看舞台位置',
    },
    food: {
      subtitle: 'FOOD & DRINKS',
      title: '美食市集快闪',
      desc: '白天品尝鲜桃烘焙，夜晚畅享70年传统夜市风味与DIY特调酒吧',
      dayTab: '白天甜点 (12:00~18:00)',
      nightTab: '夜晚夜市 (18:00~23:00)',
      diyTitle: '专属桃子嗨棒 (Highball) DIY调酒吧',
      diyDesc: '自选基酒、气泡水与新鲜桃子果肉的独家特调体验',
      step1: '1. 选择基酒（仅限成人）',
      step2: '2. 选择气泡搭配饮',
      step3: '3. 挑选果肉配料',
      diyNote: '2楼特调酒吧现场即刻调制',
      ruleNotice: '* 为保护原州当地商圈并维护秩序，场内仅提供雉岳山特色桃子酒，严禁携带外来酒类入场。',
    },
    goods: {
      subtitle: 'OFFICIAL MERCHANDISE',
      title: '桃子周边与现场活动',
      desc: '点击任意周边商品即可弹出详细设计说明、尺寸规格与制作指南',
      banner: '点击商品卡片查看详细设计说明与制作规格',
      generalTitle: '官方节日周边',
      keyringTitle: '钥匙扣系列合集',
      clickGuide: '查看详情',
      freeJelly: '+ 迎宾果冻',
      limited: '现场限量发售',
      expTitle: '韩纸饰品制作 · 桃子香水 · 面部彩绘',
      expStatus: '现场开放中',
      expDesc: '欢迎前往2F体验区参与韩纸装饰品DIY、桃子香水调香与节日面部彩绘。',
      photoTitle: '街区3D光影秀 & 霓虹打卡点',
      photoDesc: '投射在迷路市场2楼红砖墙上的粉色3D视觉光影，每日 18:00–23:00 点亮。',
      dressTitle: '粉红桃色着装 & 幸运抽奖',
      dressDesc: '参与周六日白天舞台粉色着装活动及现场惊喜抽奖。',
    },
    stampTour: {
      subtitle: 'FESTIVAL MISSION EVENT',
      title: '集章打卡活动',
      desc: '逛遍会场体验·拍照·活动展位集齐6枚水蜜桃印章，即可在2F兑换限定T恤或小桃束口袋',
    },
    mapShuttle: {
      subtitle: 'VENUE MAP & TRANSPORTATION',
      title: '活动地图与接驳车',
      desc: '迷路艺术市场1层与2层空间指南及20分钟一班的免费循环接驳班车',
      mapTab: '1F · 2F 场馆地图',
      shuttleTab: '免费班车与交通',
      floor1: '1F 街区与夜市',
      floor2: '2F 迷路艺术与舞台',
      categoryAll: '全部显示',
      hoursLabel: '开放时间',
      tipLabel: '游览建议',
      shuttleTitle: '免费循环接驳车时刻表',
      shuttleInterval: '20分钟一班循环运转',
      shuttleRoute: '路线：KTX原州站 (1号出口) ↔ 原州客运站 ↔ 迷路艺术中央市场正门',
      transitTitle: '公共交通指南',
      parkingTitle: '停车场与停车优惠',
    },
    guide: {
      subtitle: 'VISITOR GUIDELINES',
      title: '游览指南',
      desc: '安全游览规定、违禁物品须知及全天候室内防雨运营政策',
      prohibitedTitle: '违禁物品须知',
      prohibited1Title: '外带酒类',
      prohibited1Desc: '禁止携带烧酒、啤酒等外来酒类（仅限雉岳山桃子酒）',
      prohibited2Title: '明火炉具',
      prohibited2Desc: '严禁携带卡式炉、喷枪、烟花等易燃物品',
      prohibited3Title: '易碎玻璃器皿',
      prohibited3Desc: '限制携带玻璃瓶器具（建议自备随行水杯）',
      prohibited4Title: '大型帐篷与无人机',
      prohibited4Desc: '禁止搭建阻碍通道的帐篷与未经申报的无人机拍摄',
      rainTitle: '雨天100%正常运营',
      rainDesc: '街区上方覆盖现代全封闭拱形穹顶，即使下雨也能舒适游玩。雨天在1楼问讯处免费领取粉色雨衣。',
      rainBadge: '室内拱顶',
      stepTitle: '入场与手环领取步骤',
      step1Title: '出示在线预约凭证',
      step1Desc: '请准备好在本网站获取的电子预约号，前往1F实名核验处(售票亭)。',
      step2Title: '核验并领取手环与果冻',
      step2Desc: '核对有效身份证件后佩戴手环并获赠欢迎果冻。',
      step3Title: '自由出入节日街区',
      step3Desc: '活动时间内凭手环可全天不限次数重新入场。',
    },
    streetStory: {
      subtitle: 'STREET STORY',
      title: '街区重生故事',
      desc: '70年历史的原州中央市场胡同如何焕新蜕变为粉色青春艺术街区',
      sliderTab: '前后对比滑动器',
      videoTab: '街区复兴纪实短片',
      beforeLabel: 'BEFORE : 传统中央市场胡同',
      afterLabel: 'AFTER : 桃子节艺术街区',
      dragGuide: '左右拖动中间滑块查看惊艳转变',
      point1Title: '70年老字号共生',
      point1Desc: '与市场元祖手工饺子、铁锅炸鸡老商户携手共同运营摊位。',
      point2Title: '砖墙3D光影艺术',
      point2Desc: '在经典红砖墙上投射浪漫沉浸式光影与粉色氛围霓虹。',
      point3Title: '雉岳山特色桃子酒',
      point3Desc: '全场仅精选提供原州当地酿造的桃子起泡酒与特调Highball。',
    },
    faq: {
      subtitle: 'FAQ & HELP',
      title: '常见问题解答',
      desc: '关于在线预约、年龄核验、天气应对及免费班车的答疑',
      catAll: '全部分类',
    },
    ticketModal: {
      title: '原州桃子节 个人预约',
      subtitle: '一人一票实名预约通道',
      step1: '1. 选择门票类型',
      step2Date: '参观日期',
      step2Time: '参观时间段',
      timeDay: '白天 (12:00~18:00)',
      timeNight: '夜晚 (18:00~23:00)',
      step2Qty: '预约规则',
      userInfoTitle: '预约人信息',
      ageLabel: '年龄段',
      age10: '10多岁',
      age20: '20多岁',
      age30: '30多岁',
      age40: '40岁及以上',
      genderLabel: '性别',
      genderF: '女性',
      genderM: '男性',
      genderNone: '不透露',
      phoneLabel: '手机号码',
      phonePlaceholder: '010-0000-0000',
      supportNote: '无需跳转外部平台，站内直接完成预约并生成电子入场凭证',
      btnSubmit: '确认提交预约',
      redirecting: '正在确认预约...',
      phoneError: '请输入正确的手机号码。',
      confirmedTitle: '预约成功！',
      confirmedDesc: '请在现场1F实名核验处(售票亭)出示下方预约号，即可领取入场手环并使用迎宾饮品优惠券。',
      reservationCodeLabel: '预约编号',
      newBookingBtn: '继续预约',
      doneBtn: '完成',
    },
    footer: {
      description: '激活迷路艺术中央市场老街区 & 原州雉岳山水蜜桃青春节日',
      copyright: '© 2027 Wonju Peach Festival. All rights reserved.',
      host: '主办：原州市 · 迷路艺术原州中央市场繁荣会 | 江原特别自治道原州市中央市场路6号',
    },
  },
  jp: {
    festivalName: '原州ピーチフェスティバル',
    festivalSub: 'WONJU PEACH FEST 2027',
    nav: {
      about: 'フェス紹介',
      timetable: 'タイムテーブル',
      food: 'グルメ＆夜市',
      goods: 'グッズ＆イベント',
      stampTour: 'スタンプラリー',
      mapShuttle: 'マップ＆シャトル',
      guide: '観覧案内',
      streetStory: '横丁ストーリー',
      faq: 'よくある質問',
    },
    actions: {
      ticketBooking: 'オンライン事前予約',
      viewTimetable: 'タイムテーブルを見る',
      viewMap: 'ステージ位置を見る',
      bookNow: '事前予約する',
      close: '閉じる',
      prev: '前へ',
      next: '次へ',
    },
    hero: {
      dates: '2027年 7月 9日 (金) — 7月 11日 (日)',
      location: '迷路芸術 原州中央市場通り',
      hours: '12:00 — 23:00 (金曜は16:00~)',
      tickerText: '🍑 原州ピーチフェスティバル 2027 · 雉岳山桃デザート＆70年の伝統夜市 · インディーズバンドライブ＆路地3Dメディアアート · 20分間隔の無料巡回シャトルバス運行 · 公式サイトにて事前予約受付中 🍑',
      slides: [
        {
          tag: 'WONJU PEACH FESTIVAL · MEDIA ART',
          title: '原州ピーチフェスティバル\n＆路地メディアアート',
          desc: '甘い雉岳山の桃と70年続く迷路芸術市場のピンク色3Dメディアアートの青春祭り',
          btnText: '事前予約へ進む',
          targetId: 'about',
          image: marketAlleyNightImg,
        },
        {
          tag: 'FOOD & CUSTOM BAR',
          title: '昼の桃デザート\n＆夜ハイボールバー',
          desc: '生桃かき氷・ピーチタルトから夜市グルメ、カスタムピーチハイボールまで',
          btnText: 'グルメを見る',
          targetId: 'food',
          image: peachDessertCocktailImg,
        },
        {
          tag: 'LIVE STAGE & DAY BOOTHS',
          title: 'ライブステージ\n＆昼ブース',
          desc: '香水工房や韓紙しおり、フェイスペイントの昼ブース体験から、ライブステージ・夜のDJパーティーまで',
          btnText: 'タイムテーブルを見る',
          targetId: 'timetable',
          image: '/assets/aistudio/_______7024feb7.png',
        },
        {
          tag: 'WONJU LOCAL MARKET · OPEN',
          title: '原州中央市場\n通常営業中',
          desc: 'フェスティバル期間中も70年の伝統を誇る原州中央市場の全店舗が元気に営業中です',
          btnText: '横丁ストーリーを見る',
          targetId: 'street-story',
          image: heroWonjuOpenImg,
        },
      ],
    },
    about: {
      subtitle: 'WONJU SUMMER FESTIVAL 2027',
      title: '原州ピーチフェスティバル',
      desc1: '原州名産の雉岳山桃と70年の歴史が宿る横丁の出逢い。',
      desc2: '昼は甘いスイーツ、夜は活気溢れる夜市とバンド演奏をお楽しみください。',
      specs: {
        scheduleTitle: '日程',
        scheduleVal: '07.09(金) — 07.11(日)',
        scheduleSub: '毎年7月第2週（金土日の3日間）',
        placeTitle: '場所',
        placeVal: '迷路芸術 原州中央市場',
        placeSub: '全天候型ドームアーケード（雨天決行）',
        timeTitle: '運営時間',
        timeVal: '12:00 — 23:00',
        timeSub: '金曜16時オープン / 夜市は18時から',
      },
      posterNotice: '2027 公式ポスター',
      welcomeCouponBadge: '事前予約限定特典',
      welcomeCouponTitle: '事前予約でウェルカムドリンククーポンをプレゼント！',
      welcomeCouponDesc: '公式サイトから事前予約を完了すると、入場パスと一緒にウェルカムドリンククーポンをお受け取りいただけます。',
    },
    timetable: {
      subtitle: 'PERFORMANCE & LINEUP',
      title: 'タイムテーブル',
      desc: '昼のマジック・バンド・ドレスコードイベントから、夜のスペシャルアーティストライブ、DJ＆フィナーレ花火まで',
      day1: '07.09 (金)',
      day1Sub: 'YENA · Billlie · DJ',
      day2: '07.10 (土)',
      day2Sub: 'H1-KEY · BOYNEXTDOOR',
      day3: '07.11 (日)',
      day3Sub: 'イ・ヨンジ · DinDin · 花火',
      dayStageLabel: '昼ステージ (DAY STAGE)',
      nightStageLabel: '夜ステージ (NIGHT STAGE)',
      noDayStageNotice: '金曜日の昼ステージはありません。18:00からの夜市＆19:00からの夜ステージをお楽しみください！',
      locBtn: 'ステージ位置を見る',
    },
    food: {
      subtitle: 'FOOD & DRINKS',
      title: 'グルメポップアップ',
      desc: '昼は桃スイーツ、夜は70年の伝統夜市とオリジナルピーチカクテルバー',
      dayTab: '昼スイーツ (12:00~18:00)',
      nightTab: '夜市 (18:00~23:00)',
      diyTitle: 'オリジナルピーチハイボール DIYバー',
      diyDesc: 'ベース酒、炭酸、果肉トッピングを自由に組み合わせるカスタムバー',
      step1: '1. ベースを選択（成人限定）',
      step2: '2. 炭酸水・トニックを選択',
      step3: '3. 果肉トッピングを選択',
      diyNote: '2Fカスタムバーブースでその場でお作りします',
      ruleNotice: '* 地域振興と安全管理のため、会場内では「雉岳山桃酒」のみ販売します。外部酒類の持ち込みは固くお断りします。',
    },
    goods: {
      subtitle: 'OFFICIAL MERCHANDISE',
      title: '桃グッズ＆体験イベント',
      desc: '各グッズをクリックするとデザイン詳細・サイズスペック・制作ガイドをご確認いただけます',
      banner: 'アイテムをクリックしてデザイン詳細・スペックを確認',
      generalTitle: 'フェスティバルグッズ',
      keyringTitle: 'キーリングコレクション',
      clickGuide: '詳細を見る',
      freeJelly: '+ ウェルカムゼリー',
      limited: '現地数量限定販売',
      expTitle: '韓紙オーナメント・桃香水体験・フェイスペインティング',
      expStatus: '会場にて実施',
      expDesc: '2F体験ブースにて韓紙デコレーション、桃の香水体験、フェイスペインティングをお楽しみいただけます。',
      photoTitle: '路地メディアアート＆ネオンフォトスポット',
      photoDesc: '市場2階のレンガ壁面に映し出されるピンクの3Dプロジェクションマッピング（連日 18:00~23:00）。',
      dressTitle: 'ピンク＆ピーチドレスコード・抽選会',
      dressDesc: '土日の昼ステージで行われるドレスコードイベント＆豪華景品抽選会。',
    },
    stampTour: {
      subtitle: 'FESTIVAL MISSION EVENT',
      title: 'スタンプラリー',
      desc: '会場内の体験・フォト・イベントブースを巡って6つの桃スタンプを集め、限定グッズをGETしよう',
    },
    mapShuttle: {
      subtitle: 'VENUE MAP & TRANSPORTATION',
      title: '会場マップ＆シャトルバス',
      desc: '迷路芸術市場1階・2階フロアガイド＆20分間隔の無料巡回シャトルバス',
      mapTab: '1F · 2F フロアマップ',
      shuttleTab: '無料シャトル＆駐車場',
      floor1: '1F 通り＆夜市横丁',
      floor2: '2F 迷路芸術＆ステージ',
      categoryAll: 'すべて表示',
      hoursLabel: '営業時間',
      tipLabel: 'おすすめTip',
      shuttleTitle: '無料シャトルバス運行時刻表',
      shuttleInterval: '20分間隔で巡回運行',
      shuttleRoute: '巡回ルート：KTX原州駅 (1番出口) ↔ 高速バスターミナル ↔ 迷路芸術中央市場 正門',
      transitTitle: '公共交通機関のご案内',
      parkingTitle: '駐車場のご案内',
    },
    guide: {
      subtitle: 'VISITOR GUIDELINES',
      title: '観覧案内',
      desc: '安全で快適なフェスティバルのための持ち込み禁止物および運営規則',
      prohibitedTitle: '持ち込み禁止品',
      prohibited1Title: '外部酒類',
      prohibited1Desc: '焼酎やビール等の持ち込み不可（公式雉岳山桃酒のみ可）',
      prohibited2Title: '火気類',
      prohibited2Desc: 'カセットコンロ、ガスバーナー、花火等の火気厳禁',
      prohibited3Title: 'ガラス瓶類',
      prohibited3Desc: '破損の恐れがあるガラス製品の制限（マイタンブラー推奨）',
      prohibited4Title: '大型テント・ドローン',
      prohibited4Desc: '通路を塞ぐ大型テントおよび無許可ドローン撮影の禁止',
      rainTitle: '雨天時も100%通常営業',
      rainDesc: '全エリアにドーム型アーケード屋根が完備されているため雨天でも快適です。雨の日は総合案内所(1F)でピンクのポンチョを無料配布します。',
      rainBadge: '全天候アーケード',
      stepTitle: '入場＆リストバンド受け取り手順',
      step1Title: 'オンライン予約確認',
      step1Desc: '本サイトで発行された予約番号（モバイルチケット）をご用意のうえ、1F本人確認ブース(チケットブース)へお越しください。',
      step2Title: 'リストバンド＆ゼリー受取',
      step2Desc: '身分証確認後、成人専用バンドと特製桃ゼリーをお渡しします。',
      step3Title: '市場内の自由出入り',
      step3Desc: 'リストバンド着用中はフェスティバル期間中いつでも再入場可能です。',
    },
    streetStory: {
      subtitle: 'STREET STORY',
      title: '横丁ストーリー',
      desc: '70年の歴史を刻む中央市場の路地が、ピンク色の青春メディアアート通りへと再生した物語',
      sliderTab: 'ビフォー・アフター スライダー',
      videoTab: '市場再生ドキュメンタリー',
      beforeLabel: 'BEFORE : 懐かしき中央市場の路地',
      afterLabel: 'AFTER : ピーチフェスティバル通り',
      dragGuide: '中央のハンドルを左右にドラッグしてみてください',
      point1Title: '70年の味を守る商店街との共生',
      point1Desc: '元祖手作り餃子や昔ながらの釜揚げチキンなど、老舗市場とタッグを組んで出店します。',
      point2Title: '赤レンガ壁面の3Dメディアアート',
      point2Desc: '歴史あるレンガ壁面に幻想的なプロジェクションマッピングとネオンが輝きます。',
      point3Title: '雉岳山桃酒のこだわり',
      point3Desc: '地元原州の酒蔵が仕込んだ本物の桃発酵酒とクラフトハイボールのみを公式提供します。',
    },
    faq: {
      subtitle: 'FAQ & HELP',
      title: 'よくある質問',
      desc: 'オンライン予約、成人確認、雨天時の対応、無料シャトルバスなどのご案内',
      catAll: 'すべて',
    },
    ticketModal: {
      title: '原州ピーチフェスティバル 個人事前予約',
      subtitle: 'お一人様1枚・個別予約',
      step1: '1. チケット券種',
      step2Date: '来場日',
      step2Time: '来場時間帯',
      timeDay: '昼 (12:00~18:00)',
      timeNight: '夜 (18:00~23:00)',
      step2Qty: '予約区分',
      userInfoTitle: '予約者情報の入力',
      ageLabel: '年齢層',
      age10: '10代',
      age20: '20代',
      age30: '30代',
      age40: '40代以上',
      genderLabel: '性別',
      genderF: '女性',
      genderM: '男性',
      genderNone: '選択しない',
      phoneLabel: '携帯電話番号',
      phonePlaceholder: '010-0000-0000',
      supportNote: '外部サイトへの移動なしで、本サイト内でそのまま予約・チケット発行が完了します',
      btnSubmit: '事前予約を確定する',
      redirecting: '予約を確定中...',
      phoneError: '正しい携帯電話番号を入力してください。',
      confirmedTitle: '事前予約が完了しました！',
      confirmedDesc: '会場1Fの本人確認ブース(チケットブース)にて以下の予約番号をご提示いただくと、リストバンドとウェルカムドリンククーポンをご利用いただけます。',
      reservationCodeLabel: '予約番号',
      newBookingBtn: '追加で予約する',
      doneBtn: '完了',
    },
    footer: {
      description: '迷路芸術 原州中央市場の活性化＆雉岳山名品桃の青春フェスティバル',
      copyright: '© 2027 Wonju Peach Festival. All rights reserved.',
      host: '主催 : 原州市 · 迷路芸術 原州中央市場繁栄会 | 江原特別自治道 原州市 中央市場キル6',
    },
  },
};
