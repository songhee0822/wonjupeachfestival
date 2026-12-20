import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS } from '../data/festivalData';
import { Translations } from '../data/translations';

interface FaqPageProps {
  t: Translations;
  jumpFaq?: { index: number; ts: number } | null;
}

export const FaqPage: React.FC<FaqPageProps> = ({ t, jumpFaq }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    if (jumpFaq) {
      setActiveCategory('all');
      setOpenFaqIndex(jumpFaq.index);
    }
  }, [jumpFaq]);

  const filteredFaqs = FAQS.filter((faq) => {
    if (activeCategory === 'all') return true;
    return faq.category === activeCategory;
  });

  return (
    <section
      id="faq"
      className="w-full bg-[#F7F6F5] border-t border-slate-200/80 py-14 md:py-28 scroll-mt-32"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-20">
          <span className="text-xs font-bold tracking-widest text-[#FF6565] uppercase">
            09 · {t.faq.subtitle}
          </span>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            {t.faq.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t.faq.desc}
          </p>

          {/* Category Filters */}
          <div className="mt-6 sm:mt-9 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto text-xs font-medium no-scrollbar px-1 pb-1">
            {[
              { id: 'all', label: t.faq.catAll },
              { id: 'ticket', label: '예매' },
              { id: 'alcohol', label: '주류 · 성인인증' },
              { id: 'venue', label: '장소 · 우천' },
              { id: 'shuttle', label: '셔틀 · 교통' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-white text-[#FF6565] font-bold border border-slate-200 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-3 sm:space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2.5 sm:gap-3 leading-snug">
                    <span className="w-6 h-6 rounded-full bg-slate-100 text-[#FF6565] text-xs font-black flex items-center justify-center shrink-0">
                      Q
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                    <div className="flex items-start gap-2.5 sm:gap-3 pt-2">
                      <span className="w-6 h-6 rounded-full bg-[#FF6565] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                        A
                      </span>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
