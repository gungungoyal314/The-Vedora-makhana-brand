import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { VEDORA_FAQS } from '../data/catalog';
import { RoyalDivider } from './RoyalDivider';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20"
    >
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs font-semibold tracking-wider text-[#5C0A14]">
          Customer Clarity
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1412] mt-1">
          Frequently Asked Questions
        </h2>
        <RoyalDivider tone="light" />
        <p className="text-sm text-[#5E4E48] mt-3">
          Everything you need to know about our 80g jars, roasting method, combos, and pan-India delivery.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {VEDORA_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="bg-[#FFFCF7] border border-[#C59B43]/30 rounded-xl overflow-hidden transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F3EAD8]/45 transition-colors cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold text-[#1F1412]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#5C0A14] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 pt-1 text-sm text-[#5E4E48] leading-relaxed border-t border-[#C59B43]/15">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
