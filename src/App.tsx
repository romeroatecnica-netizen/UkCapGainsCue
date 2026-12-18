import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalculatorWorkspace } from './components/CalculatorWorkspace';
import { ConditionalPrivacyBanner } from './components/ConditionalPrivacyBanner';
import { EditorialGuide } from './components/EditorialGuide';
import { TopBar } from './components/TopBar';
import {
  CANONICAL_ORIGIN,
  CONTACT_EMAIL,
  getCanonicalUrl,
  HUB_ORIGIN,
  LanguageCode,
  PRIVACY_URL,
  syncHeadSeo,
} from './config/seo';
import { detectInitialLanguage, LANG_STORAGE_KEY, TRANSLATIONS } from './i18n';
import {
  buildCsvReport,
  calculateUkCgt,
  CalculatorInput,
  decodeStateFromHash,
  DEFAULT_INPUT,
  encodeStateToHash,
  formatGBP,
  PRESET_SCENARIOS,
  PresetId,
  sanitizeCalculatorInput,
} from './utils/ukCapGainsEngine';

const STATE_STORAGE_KEY = 'ukcapgainscue_state_v1';

function loadInitialState(): { input: CalculatorInput; preset: PresetId | null } {
  if (typeof window === 'undefined') {
    return { input: DEFAULT_INPUT, preset: 'former_home_btl' };
  }

  const fromHash = decodeStateFromHash(window.location.hash);
  if (fromHash) {
    return { input: fromHash, preset: null };
  }

  try {
    const raw = window.localStorage.getItem(STATE_STORAGE_KEY);
    if (raw) {
      const parsed = sanitizeCalculatorInput(JSON.parse(raw));
      if (parsed) {
        return { input: parsed, preset: null };
      }
    }
  } catch {
    // Ignore storage read issues
  }

  return { input: DEFAULT_INPUT, preset: 'former_home_btl' };
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => detectInitialLanguage());
  const initial = useMemo(() => loadInitialState(), []);
  const [input, setInput] = useState<CalculatorInput>(initial.input);
  const [activePreset, setActivePreset] = useState<PresetId | null>(initial.preset);
  const [importError, setImportError] = useState<string | null>(null);

  const t = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
  const result = useMemo(() => calculateUkCgt(input), [input]);

  // Persist scenario in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(input));
    } catch {
      // Ignore storage write issues
    }
  }, [input]);

  // Persist language preference & sync dynamic SEO while keeping canonical URL fixed and clean
  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write issues
    }

    syncHeadSeo({
      lang,
      title: t.seoTitle,
      description: t.seoDescription,
      appName: t.appName,
      howToSteps: t.guide.howToSteps,
      faqs: t.guide.faqs,
    });
  }, [lang, t]);

  const handleChangeLang = useCallback((nextLang: LanguageCode) => {
    setLang(nextLang);
    // Keep URL clean without ?lang= query parameters
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      // Ignore history restrictions
    }
  }, []);

  const handleSelectPreset = useCallback((id: PresetId) => {
    setActivePreset(id);
    setImportError(null);
    setInput({ ...PRESET_SCENARIOS[id] });
  }, []);

  const handleChangeField = useCallback(
    <K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) => {
      setActivePreset(null);
      setImportError(null);
      setInput((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleCopyShareLink = useCallback(async (): Promise<boolean> => {
    const hash = encodeStateToHash(input);
    const shareUrl = `${getCanonicalUrl()}${hash}`;
    try {
      if (window.location.hash !== hash) {
        window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}${hash}`);
      }
      await navigator.clipboard.writeText(shareUrl);
      return true;
    } catch {
      return false;
    }
  }, [input]);

  const whatsappHref = useMemo(() => {
    const hash = encodeStateToHash(input);
    const canonicalShareUrl = `${getCanonicalUrl()}${hash}`;
    const summaryText = `${t.actions.whatsappMessage} ${t.kpis.netCapitalGain}: ${formatGBP(
      result.netGainBeforeRelief
    )} | ${t.kpis.prrExempt}: ${formatGBP(result.prrExemptAmount)} | ${t.kpis.estimatedCgt}: ${formatGBP(
      result.currentYear.totalTax
    )} | ${t.breakdown.scenarioSplitDefer}: ${formatGBP(result.splitTotalTax)} (${canonicalShareUrl})`;
    return `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
  }, [input, result, t]);

  const handleExportJson = useCallback(() => {
    const payload = {
      app: 'UkCapGainsCue',
      canonical: CANONICAL_ORIGIN,
      exportedAt: new Date().toISOString(),
      input,
      summary: {
        grossGain: result.grossGain,
        totalAllowableCosts: result.totalAllowableCosts,
        netGainBeforeRelief: result.netGainBeforeRelief,
        prrExemptAmount: result.prrExemptAmount,
        chargeableGainBeforeAEA: result.chargeableGainBeforeAEA,
        currentYearCgt: result.currentYear.totalTax,
        splitOrDeferredCgt: result.splitTotalTax,
        timingSavings: result.timingSavings,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ukcapgainscue-${input.taxYear.replace('/', '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [input, result]);

  const handleImportJsonFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const candidate = parsed?.input ?? parsed;
          const sanitized = sanitizeCalculatorInput(candidate);
          if (!sanitized) {
            setImportError(t.actions.importError);
            return;
          }
          setImportError(null);
          setActivePreset(null);
          setInput(sanitized);
        } catch {
          setImportError(t.actions.importError);
        }
      };
      reader.readAsText(file);
    },
    [t.actions.importError]
  );

  const handleExportCsv = useCallback(() => {
    const csv = buildCsvReport(input, result);
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ukcapgainscue-${input.taxYear.replace('/', '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [input, result]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleReset = useCallback(() => {
    setActivePreset('former_home_btl');
    setImportError(null);
    setInput({ ...DEFAULT_INPUT });
    try {
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
    } catch {
      // Ignore history restrictions
    }
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <TopBar t={t} lang={lang} onChangeLang={handleChangeLang} onPrint={handlePrint} />

      <main className="print-container mx-auto max-w-[1280px] space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        {/* Print-only Header */}
        <div className="print-only border-b border-slate-300 pb-3">
          <div className="font-display text-lg font-bold text-slate-900">{t.appName}</div>
          <div className="text-xs text-slate-600">
            {t.seoTitle} · {CANONICAL_ORIGIN}
          </div>
        </div>

        {/* Hero Section */}
        <section className="no-print max-w-4xl space-y-3">
          <p className="text-xs font-medium text-slate-500">{t.hero.kicker}</p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl text-balance">
            {t.hero.h1}
          </h1>
          <p className="text-base leading-relaxed text-slate-600">{t.hero.subtitle}</p>
          <p className="text-xs font-medium text-[#059669]">{t.hero.privacyBanner}</p>
        </section>

        {/* Main Interactive Simulator & Visualizations */}
        <CalculatorWorkspace
          t={t}
          input={input}
          result={result}
          activePreset={activePreset}
          onSelectPreset={handleSelectPreset}
          onChangeField={handleChangeField}
          onCopyShareLink={handleCopyShareLink}
          whatsappHref={whatsappHref}
          onExportJson={handleExportJson}
          onImportJsonFile={handleImportJsonFile}
          importError={importError}
          onExportCsv={handleExportCsv}
          onPrint={handlePrint}
          onReset={handleReset}
        />

        {/* Editorial Guide, FAQ, Related Tools & Trust/Legal Block */}
        <EditorialGuide t={t} lang={lang} />
      </main>

      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1280px] space-y-4 px-4 py-6 text-xs text-slate-500 sm:px-6 lg:px-8">
          <nav
            aria-label="Legal and catalogue links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-slate-600"
          >
            <a href={HUB_ORIGIN} className="hover:text-[#1E40AF] hover:underline underline-offset-4">
              {t.trust.hubLinkLabel}
            </a>
            <a href={PRIVACY_URL} className="hover:text-[#1E40AF] hover:underline underline-offset-4">
              {t.trust.privacyTitle}
            </a>
            <a href="#cookies" className="hover:text-[#1E40AF] hover:underline underline-offset-4">
              {t.trust.cookiesTitle}
            </a>
            <a href="#legal" className="hover:text-[#1E40AF] hover:underline underline-offset-4">
              {t.trust.legalTitle}
            </a>
            <a href="#about-trust" className="hover:text-[#1E40AF] hover:underline underline-offset-4">
              {t.trust.aboutTitle}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
          </nav>

          <div className="flex flex-col gap-1.5 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <span>{t.footer.copyright}</span>
            <span>{t.footer.localMode}</span>
          </div>
        </div>
      </footer>

      <ConditionalPrivacyBanner t={t} />
    </div>
  );
}
