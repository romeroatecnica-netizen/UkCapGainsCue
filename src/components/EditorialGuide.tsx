import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CONTACT_EMAIL,
  HUB_ORIGIN,
  LanguageCode,
  PRIVACY_URL,
  RELATED_TOOLS,
} from '../config/seo';
import { TranslationSchema } from '../i18n/types';

interface EditorialGuideProps {
  t: TranslationSchema;
  lang: LanguageCode;
}

export const EditorialGuide: React.FC<EditorialGuideProps> = ({ t, lang }) => {
  return (
    <div className="space-y-10">
      {/* Editorial Guide (300-600+ words visible in initial DOM) */}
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

      {/* FAQ Section (All questions & answers present directly in initial DOM) */}
      <section
        id="faq"
        className="no-print rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900">
          {t.guide.faqTitle}
        </h2>
        <div className="mt-5 divide-y divide-slate-200">
          {t.guide.faqs.map((item, idx) => (
            <details key={item.q} open={idx === 0} className="group py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start text-sm font-semibold text-slate-900 hover:text-[#1E40AF]">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="text-xs font-medium text-slate-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Tools Block (3-4 canonical sibling links visible in initial DOM) */}
      <section
        id="related-tools"
        aria-labelledby="related-tools-heading"
        className="no-print rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="max-w-3xl">
          <h2
            id="related-tools-heading"
            className="font-display text-xl font-bold tracking-tight text-slate-900"
          >
            {t.related.title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">{t.related.subtitle}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_TOOLS.map((tool) => {
            const desc = tool.descriptions[lang] ?? tool.descriptions.en;
            return (
              <a
                key={tool.id}
                href={tool.url}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#1E40AF]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-slate-900 group-hover:text-[#1E40AF]">
                      {tool.name}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#1E40AF]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{desc}</p>
                </div>
                <span className="mt-3 inline-block text-xs font-semibold text-[#1E40AF]">
                  {t.related.openTool}
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* About Us, Methodology, Privacy, Local Storage, Legal Notice & Contact (Visible in Initial DOM) */}
      <section
        id="about-trust"
        aria-labelledby="about-trust-heading"
        className="no-print rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <h2
              id="about-trust-heading"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              {t.trust.aboutTitle}
            </h2>
            {t.trust.aboutParagraphs.map((para) => (
              <p key={para.slice(0, 24)} className="text-sm leading-relaxed text-slate-600">
                {para}
              </p>
            ))}
            <div className="border-t border-slate-100 pt-3">
              <h3 className="font-display text-xs font-semibold text-slate-800">
                {t.trust.methodologyTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {t.trust.methodologyNote}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <div id="privacy" className="space-y-1.5 border-t border-slate-100 pt-3">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                {t.trust.privacyTitle}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">{t.trust.privacySummary}</p>
              <a
                href={PRIVACY_URL}
                className="inline-block text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
              >
                {t.trust.privacyLinkLabel}
              </a>
            </div>

            <div id="cookies" className="space-y-1.5 border-t border-slate-100 pt-3">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                {t.trust.cookiesTitle}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">{t.trust.cookiesSummary}</p>
            </div>

            <div id="legal" className="space-y-1.5 border-t border-slate-100 pt-3">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                {t.trust.legalTitle}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">{t.trust.legalSummary}</p>
              <a
                href={HUB_ORIGIN}
                className="inline-block text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
              >
                {t.trust.hubLinkLabel}
              </a>
            </div>

            <div id="contact" className="space-y-1.5 border-t border-slate-100 pt-3">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                {t.trust.contactTitle}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">{t.trust.contactSummary}</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-block font-mono text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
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
