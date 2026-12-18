import { LanguageCode } from '../config/seo';
import { PresetId } from '../utils/ukCapGainsEngine';

export interface GuideSection {
  heading: string;
  intro: string;
  subsections: Array<{
    subheading: string;
    body: string;
  }>;
}

export interface TranslationSchema {
  seoTitle: string;
  seoDescription: string;
  appName: string;
  nav: {
    backToHub: string;
    simulator: string;
    prrCosts: string;
    timingSplit: string;
    taxGuide: string;
    faq: string;
    printBtn: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    privacyBanner: string;
  };
  presets: {
    label: string;
    items: Record<PresetId, { title: string; meta: string }>;
  };
  kpis: {
    netCapitalGain: string;
    beforePrrAndAea: string;
    prrExempt: string;
    ofNetGain: string;
    estimatedCgt: string;
    basicPortion: string;
    higherPortion: string;
    timingDifference: string;
    savesBySplitting: string;
    sameOrHigher: string;
    capitalLossLabel: string;
  };
  inputs: {
    assetAndIncomeTitle: string;
    assetCategory: string;
    assetCategories: {
      residential_property: string;
      buy_to_let: string;
      shares_etf: string;
    };
    taxYear: string;
    annualTaxableIncome: string;
    incomeExcludesPA: string;
    basicThresholdHint: string;
    remainingHeadroomHint: string;
    proceedsAndCostsTitle: string;
    saleProceeds: string;
    purchasePrice: string;
    initialPropertyTax: string;
    initialPropertyTaxShares: string;
    legalFees: string;
    capitalImprovements: string;
    capitalImprovementsHint: string;
    sellingFees: string;
    annualExemptAmount: string;
    otherGainsInYear: string;
    prrModuleTitle: string;
    prrNotApplicableShares: string;
    prrNoOccupationNote: string;
    totalOwnershipMonths: string;
    actualOccupationMonths: string;
    permittedAbsenceMonths: string;
    finalPeriodMonths: string;
    prrExemptMonthsLabel: string;
    prrTaxableMonthsLabel: string;
    prrFractionLabel: string;
    timingTitle: string;
    timingStrategy: string;
    splitMode: string;
    deferMode: string;
    splitCurrentYearPct: string;
    splitNextYearPct: string;
    useCustomNextYearIncome: string;
    nextYearTaxableIncome: string;
    nextYearAea: string;
    nextYearOtherGains: string;
    propertySplitHint: string;
    notesTitle: string;
    notesPlaceholder: string;
    notesPrivacyHint: string;
  };
  breakdown: {
    ledgerTitle: string;
    grossGain: string;
    lessAllowableCosts: string;
    netGainBeforePrr: string;
    lessPrrRelief: string;
    chargeableBeforeAea: string;
    lessAeaApplied: string;
    netTaxableGain: string;
    basicRateBand: string;
    higherRateBand: string;
    totalCgtPayable: string;
    effectiveRate: string;
    comparisonTitle: string;
    scenarioSingleYear: string;
    scenarioSplitDefer: string;
    year1Tax: string;
    year2Tax: string;
    combinedTax: string;
    netSavings: string;
  };
  charts: {
    visualTitle: string;
    waterfallTitle: string;
    timingChartTitle: string;
    schematicTitle: string;
    schematicSubtitle: string;
    stepProceeds: string;
    stepCosts: string;
    stepPrr: string;
    stepAea: string;
    stepBands: string;
    stepTiming: string;
    legendCosts: string;
    legendPrr: string;
    legendAea: string;
    legendBasicTax: string;
    legendHigherTax: string;
    legendNetKept: string;
  };
  actions: {
    copyLink: string;
    copiedLink: string;
    shareWhatsapp: string;
    whatsappMessage: string;
    exportJson: string;
    importJson: string;
    importError: string;
    exportCsv: string;
    printSummary: string;
    resetDefaults: string;
    languageLabel: string;
  };
  guide: {
    title: string;
    subtitle: string;
    sections: GuideSection[];
    faqTitle: string;
    faqs: Array<{ q: string; a: string }>;
    howToSteps: Array<{ name: string; text: string }>;
  };
  related: {
    title: string;
    subtitle: string;
    openTool: string;
  };
  trust: {
    aboutTitle: string;
    aboutParagraphs: string[];
    methodologyTitle: string;
    methodologyNote: string;
    privacyTitle: string;
    privacySummary: string;
    privacyLinkLabel: string;
    cookiesTitle: string;
    cookiesSummary: string;
    legalTitle: string;
    legalSummary: string;
    contactTitle: string;
    contactSummary: string;
    hubLinkLabel: string;
  };
  privacyBanner: {
    title: string;
    description: string;
    acceptAll: string;
    essentialOnly: string;
  };
  disclaimer: string;
  footer: {
    copyright: string;
    localMode: string;
  };
}

export type TranslationMap = Record<LanguageCode, TranslationSchema>;
