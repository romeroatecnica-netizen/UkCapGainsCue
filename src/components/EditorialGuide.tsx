import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationSchema } from '../i18n/types';

interface EditorialGuideProps {
  t: TranslationSchema;
}

export const EditorialGuide: React.FC<EditorialGuideProps> = ({ t }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-10">
      {/* Editorial SEO Guide */}
      <section
        id="tax-guide"
        className="no-print rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 text-balance">
            {t.guide.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.guide.subtitle}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {t.guide.sections.map((section) => (
            <article key={section.heading} className="space-y-4 border-t border-slate-100 pt-5">
              <h2 className="font-display text-lg font-semibold text-slate-900 text-balance">
                {section.heading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">{section.intro}</p>
              <div className="space-y-4">
                {section.subsections.map((sub) => (
                  <div key={sub.subheading}>
                    <h3 className="font-display text-sm font-semibold text-[#1E40AF]">
                      {sub.subheading}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{sub.body}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        id="faq"
        className="no-print rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900">
          {t.guide.faqTitle}
        </h2>
        <div className="mt-5 divide-y divide-slate-200">
          {t.guide.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-3.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-start text-sm font-semibold text-slate-900 hover:text-[#1E40AF]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparent Educational Disclaimer */}
      <section
        aria-label="Educational disclaimer"
        className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600 print-flat-card"
      >
        <p>{t.disclaimer}</p>
      </section>
    </div>
  );
};
