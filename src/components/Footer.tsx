import React from 'react';
import { Ticket, ArrowRight } from 'lucide-react';
import { CATEGORIES } from './Navbar';
import { Translations } from '../data/translations';

interface FooterProps {
  t: Translations;
  onScrollToSection: (sectionId: string) => void;
  onOpenTicketModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onScrollToSection, onOpenTicketModal }) => {
  return (
    <footer className="bg-white text-slate-600 py-12 md:py-20 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Branding & Ticket */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6 pb-7 sm:pb-8 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FF6565]" />
              <span className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {t.festivalName}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          <button
            onClick={onOpenTicketModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#FF6565] hover:bg-[#fa5050] rounded-full shadow-sm transition-all cursor-pointer"
          >
            <Ticket className="w-4 h-4" />
            <span>{t.actions.ticketBooking}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Category Quick Links Grid in the Footer */}
        <div className="py-6 sm:py-8 border-b border-slate-100">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 sm:mb-4">
            NAVIGATION
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-slate-600">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onScrollToSection(cat.id)}
                className="text-left hover:text-[#FF6565] transition-colors cursor-pointer py-1.5"
              >
                {t.nav[cat.key]}
              </button>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-3 text-[11px] sm:text-xs text-slate-400 leading-relaxed">
          <div>
            {t.footer.host}
          </div>
          <div>
            {t.footer.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
};
