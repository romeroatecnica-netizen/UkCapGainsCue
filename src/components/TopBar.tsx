import React from 'react';
import { ArrowLeft, Globe, Printer } from 'lucide-react';
import { HUB_ORIGIN, LANGUAGE_LABELS, LanguageCode, SUPPORTED_LANGUAGES } from '../config/seo';
import { TranslationSchema } from '../i18n/types';

interface TopBarProps {
  t: TranslationSchema;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  onPrint: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ t, lang, onChangeLang, onPrint }) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark + direct hub link visible on desktop & mobile */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <a
            href={HUB_ORIGIN}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#1E40AF]/40 hover:text-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{t.nav.backToHub}</span>
          </a>
          <a
            href="#top"
            className="hidden sm:inline font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            {t.appName}
          </a>
        </div>

        {/* Zone 2: Concise single-line internal section links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-600"
        >
          <a
            href="#simulator"
            className="whitespace-nowrap shrink-0 hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.simulator}
          </a>
          <a
            href="#prr-costs"
            className="whitespace-nowrap shrink-0 hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.prrCosts}
          </a>
          <a
            href="#timing-split"
            className="whitespace-nowrap shrink-0 hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.timingSplit}
          </a>
          <a
            href="#tax-guide"
            className="whitespace-nowrap shrink-0 hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.taxGuide}
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.faq}
          </a>
        </nav>

        {/* Zone 3: Language switcher & Print action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <label className="relative flex items-center text-slate-600">
            <Globe className="pointer-events-none absolute start-2.5 h-4 w-4 text-slate-500" aria-hidden="true" />
            <select
              aria-label={t.actions.languageLabel}
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LanguageCode)}
              className="h-9 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50 ps-8 pe-6 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 focus:border-[#1E40AF] focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((code) => (
                <option key={code} value={code}>
                  {LANGUAGE_LABELS[code].nativeName} ({code.toUpperCase()})
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.printBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
