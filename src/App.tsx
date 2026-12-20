import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { Footer } from './components/Footer';
import { TicketModal } from './components/TicketModal';
import {
  InlineFestivalSearchBar,
  FestivalSearchModal,
  SearchResultTarget,
} from './components/FestivalSearch';

import { AboutPage } from './pages/AboutPage';
import { TimetablePage } from './pages/TimetablePage';
import { FoodPage } from './pages/FoodPage';
import { GoodsPage } from './pages/GoodsPage';
import { StampTourPage } from './pages/StampTourPage';
import { MapShuttlePage } from './pages/MapShuttlePage';
import { GuidePage } from './pages/GuidePage';
import { StreetStoryPage } from './pages/StreetStoryPage';
import { FaqPage } from './pages/FaqPage';

import { Language, TRANSLATIONS } from './data/translations';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('ko');
  const [activeSection, setActiveSection] = useState<string>('about');
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string>('ticket-1day');
  const [selectedPOIId, setSelectedPOIId] = useState<string>('poi-stage-main');
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const [timetableJump, setTimetableJump] = useState<{
    day: 'day1' | 'day2' | 'day3';
    ts: number;
  } | null>(null);
  const [foodJump, setFoodJump] = useState<{
    timeType: 'day' | 'night';
    ts: number;
  } | null>(null);
  const [goodsJump, setGoodsJump] = useState<{
    id: string;
    ts: number;
  } | null>(null);
  const [mapJump, setMapJump] = useState<{
    tab: 'map' | 'shuttle';
    poiId?: string;
    ts: number;
  } | null>(null);
  const [faqJump, setFaqJump] = useState<{
    index: number;
    ts: number;
  } | null>(null);

  const t = TRANSLATIONS[currentLang];

  // Smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('about');
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  // Scroll spy to highlight active section in navbar as user scrolls down
  useEffect(() => {
    const sectionIds = [
      'about',
      'timetable',
      'food',
      'goods',
      'stamp-tour',
      'map-shuttle',
      'guide',
      'street-story',
      'faq',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Cmd/Ctrl + K search modal shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock background scroll while global modals are open
  useEffect(() => {
    if (!ticketModalOpen && !searchModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [ticketModalOpen, searchModalOpen]);

  const handleOpenTicketModal = (ticketId?: string) => {
    if (ticketId) {
      setSelectedTicketId(ticketId);
    }
    setTicketModalOpen(true);
  };

  const handleNavigateToMap = (poiId?: string) => {
    if (poiId) {
      setSelectedPOIId(poiId);
      setMapJump({ tab: 'map', poiId, ts: Date.now() });
    }
    handleScrollToSection('map-shuttle');
  };

  const handleSearchSelect = (target: SearchResultTarget) => {
    const ts = Date.now();
    switch (target.kind) {
      case 'timetable':
        setTimetableJump({ day: target.day, ts });
        handleScrollToSection('timetable');
        break;
      case 'map':
        setSelectedPOIId(target.poiId);
        setMapJump({ tab: 'map', poiId: target.poiId, ts });
        handleScrollToSection('map-shuttle');
        break;
      case 'shuttle':
        setMapJump({ tab: 'shuttle', ts });
        handleScrollToSection('map-shuttle');
        break;
      case 'food':
        setFoodJump({ timeType: target.timeType, ts });
        handleScrollToSection('food');
        break;
      case 'goods':
        setGoodsJump({ id: target.goodsId, ts });
        handleScrollToSection('goods');
        break;
      case 'stamp-tour':
        handleScrollToSection('stamp-tour');
        break;
      case 'faq':
        setFaqJump({ index: target.index, ts });
        handleScrollToSection('faq');
        break;
      case 'guide':
        handleScrollToSection('guide');
        break;
      case 'about':
        handleScrollToSection('about');
        break;
      case 'ticket':
        handleOpenTicketModal();
        break;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between selection:bg-rose-100 selection:text-rose-900">
      {/* Sticky Top Navbar with Language Switcher (KO / EN / CN / JP) and Smooth Scroll Navigation */}
      <Navbar
        currentLang={currentLang}
        onSelectLang={(lang) => setCurrentLang(lang)}
        activeSection={activeSection}
        onSelectSection={handleScrollToSection}
        onOpenTicketModal={() => handleOpenTicketModal()}
        onOpenSearchModal={() => setSearchModalOpen(true)}
        t={t}
      />

      {/* Top Grand Visual Rotating Hero Banner with Colorful Marquee Ticker */}
      <HeroCarousel
        t={t}
        onOpenTicketModal={() => handleOpenTicketModal()}
        onScrollToSection={handleScrollToSection}
      />

      {/* Quick In-App Keyword Search Bar */}
      <InlineFestivalSearchBar onSelectResult={handleSearchSelect} />

      {/* Main Content: Continuous Scrollable Festival Guide */}
      <main className="flex-1 w-full bg-white">
        {/* 1. Festival Intro & Poster */}
        <AboutPage
          t={t}
          onOpenTicketModal={() => handleOpenTicketModal()}
          onScrollToSection={handleScrollToSection}
        />

        {/* 2. Timetable & Lineup */}
        <TimetablePage
          t={t}
          onNavigateToMap={handleNavigateToMap}
          jumpDay={timetableJump}
        />

        {/* 3. Food Pop-ups & Night Market & Custom Bar */}
        <FoodPage t={t} jumpTimeType={foodJump} />

        {/* 4. Official Merchandise & On-site Events */}
        <GoodsPage t={t} jumpGoodsId={goodsJump} />

        {/* 5. Stamp Tour Mission & Rewards */}
        <StampTourPage
          t={t}
          onNavigateToMap={handleNavigateToMap}
          onSelectGoods={(goodsId) => {
            setGoodsJump({ id: goodsId, ts: Date.now() });
            handleScrollToSection('goods');
          }}
        />

        {/* 6. Combined Venue Floor Map & 20-min Circular Shuttle Bus */}
        <MapShuttlePage
          t={t}
          initialPOIId={selectedPOIId}
          externalJump={mapJump}
        />

        {/* 6. Visitor Guidelines, Prohibited Items & Rain Policy */}
        <GuidePage
          t={t}
          onOpenTicketModal={() => handleOpenTicketModal()}
        />

        {/* 7. Market Alley Street Story & Before/After Slider */}
        <StreetStoryPage t={t} />

        {/* 8. Frequently Asked Questions */}
        <FaqPage t={t} jumpFaq={faqJump} />
      </main>

      {/* Footer */}
      <Footer
        t={t}
        onScrollToSection={handleScrollToSection}
        onOpenTicketModal={() => handleOpenTicketModal()}
      />

      {/* Direct In-Website Booking Modal */}
      <TicketModal
        isOpen={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
        initialPackageId={selectedTicketId}
        t={t}
      />

      {/* Quick Keyword Search Modal */}
      <FestivalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectResult={handleSearchSelect}
      />
    </div>
  );
}
