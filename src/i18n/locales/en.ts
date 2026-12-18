import { TranslationSchema } from '../types';

export const en: TranslationSchema = {
  seoTitle: 'UkCapGainsCue — UK Capital Gains Tax, PRR & Timing Simulator',
  seoDescription:
    'Practical UK Capital Gains Tax (CGT) simulator and guide: model Private Residence Relief (PRR), allowable purchase and improvement costs, and tax-year split timing locally in your browser.',
  appName: 'UkCapGainsCue',
  nav: {
    backToHub: 'All tools · bastelar.com',
    simulator: 'Simulator',
    prrCosts: 'PRR & Costs',
    timingSplit: 'Timing Split',
    taxGuide: 'Practical Guide',
    faq: 'FAQ',
    printBtn: 'Print Summary',
  },
  hero: {
    kicker: 'UK Capital Gains Tax · Private Residence Relief · Allowable Costs · Tax-Year Timing',
    h1: 'UK Capital Gains Tax, PRR & Timing Comparator',
    subtitle:
      'Model Basic vs Higher Rate band headroom, Private Residence Relief (PRR) ownership fractions, SDLT & capital improvement deductions, and selling now versus splitting or deferring across UK tax years.',
    privacyBanner:
      'Zero-upload browser engine: never enter UTRs, NINOs, personal addresses, bank accounts, or login credentials.',
  },
  presets: {
    label: 'Quick Scenarios',
    items: {
      former_home_btl: {
        title: 'Former Home Turned Buy-to-Let',
        meta: '120m Total · 60m Lived · £420k',
      },
      pure_btl: {
        title: 'Pure Buy-to-Let Sale',
        meta: '£360k · £25k Improvements · Higher Rate',
      },
      shares_etf: {
        title: 'Shares & ETFs Portfolio Gain',
        meta: '£95k Gain · Basic Rate Headroom',
      },
      two_year_split: {
        title: 'Two-Year Split / Deferral',
        meta: '50% Now / 50% Next Tax Year',
      },
    },
  },
  kpis: {
    netCapitalGain: 'Net Gain Before PRR & AEA',
    beforePrrAndAea: 'Proceeds minus cost & allowable expenses',
    prrExempt: 'PRR Exempt Gain',
    ofNetGain: 'of net gain relieved',
    estimatedCgt: 'Estimated CGT Payable',
    basicPortion: 'Basic Rate',
    higherPortion: 'Higher Rate',
    timingDifference: 'Timing Difference',
    savesBySplitting: 'Estimated saving vs single-year sale',
    sameOrHigher: 'Difference vs single-year sale',
    capitalLossLabel: 'Allowable Capital Loss (no CGT due)',
  },
  inputs: {
    assetAndIncomeTitle: '1. Asset Type, Tax Year & Taxable Income',
    assetCategory: 'Asset Category',
    assetCategories: {
      residential_property: 'Residential Property',
      buy_to_let: 'Buy-to-Let Property',
      shares_etf: 'Shares / ETFs / Funds',
    },
    taxYear: 'UK Tax Year',
    annualTaxableIncome: 'Annual Taxable Income (£)',
    incomeExcludesPA: 'Income figure excludes £12,570 Personal Allowance',
    basicThresholdHint: 'Basic rate limit',
    remainingHeadroomHint: 'Basic rate headroom',
    proceedsAndCostsTitle: '2. Sale Proceeds & Allowable Costs',
    saleProceeds: 'Sale Proceeds / Disposal Value (£)',
    purchasePrice: 'Original Purchase Price / Base Cost (£)',
    initialPropertyTax: 'Initial Purchase Tax: SDLT / LBTT / LTT (£)',
    initialPropertyTaxShares: 'Stamp Duty / SDRT on Purchase (£)',
    legalFees: 'Legal & Conveyancing / Broker Fees (Buy + Sell) (£)',
    capitalImprovements: 'Capital Improvement Works (£)',
    capitalImprovementsHint: 'Extensions, loft conversions, structural upgrades only (not routine repairs).',
    sellingFees: 'Estate Agent / Auction / Selling Fees (£)',
    annualExemptAmount: 'Annual Exempt Amount (AEA) (£)',
    otherGainsInYear: 'Other Net Gains in Same Tax Year (£)',
    prrModuleTitle: '3. Private Residence Relief (PRR) Timeline',
    prrNotApplicableShares:
      'Private Residence Relief (PRR) applies only to qualifying residential properties lived in as a main home, not to shares, ETFs, or funds.',
    prrNoOccupationNote:
      'Because Actual Occupation is 0 months, HMRC Private Residence Relief (including the final 9-month exemption) does not apply to this disposal.',
    totalOwnershipMonths: 'Total Ownership Months',
    actualOccupationMonths: 'Actual Occupation Months',
    permittedAbsenceMonths: 'Permitted Absence Months',
    finalPeriodMonths: 'Final Period Exemption (Months, std 9)',
    prrExemptMonthsLabel: 'PRR Exempt Months',
    prrTaxableMonthsLabel: 'Non-Exempt / Let Months',
    prrFractionLabel: 'Exempt Fraction',
    timingTitle: '4. Tax-Year Split or Deferral Simulator',
    timingStrategy: 'Comparison Strategy',
    splitMode: 'Split Across 2 Tax Years',
    deferMode: 'Defer 100% to Next Year',
    splitCurrentYearPct: 'Sold in Current Tax Year (%)',
    splitNextYearPct: 'Deferred to Next Tax Year (%)',
    useCustomNextYearIncome: 'Model different income in next tax year',
    nextYearTaxableIncome: 'Next Year Taxable Income (£)',
    nextYearAea: 'Next Year Annual Exempt Amount (£)',
    nextYearOtherGains: 'Next Year Other Capital Gains (£)',
    propertySplitHint:
      'Note: A single whole property exchange usually falls in one tax year (deferral shifts 100% to the next year), whereas listed shares and ETFs can be split across 5 April and 6 April.',
    notesTitle: 'Scenario Notes (Local Only)',
    notesPlaceholder: 'Optional planning assumptions, improvement receipts summary, or tax-year dates...',
    notesPrivacyHint: 'Stored only in your browser localStorage. Never enter personal IDs, addresses, or account numbers.',
  },
  breakdown: {
    ledgerTitle: 'Summary Ledger & Band Allocation',
    grossGain: 'Gross Gain (Proceeds − Purchase Price)',
    lessAllowableCosts: 'Less: Allowable Purchase, Improvement & Sale Costs',
    netGainBeforePrr: 'Net Gain Before Reliefs',
    lessPrrRelief: 'Less: Private Residence Relief (PRR)',
    chargeableBeforeAea: 'Chargeable Gain Before Annual Exemption',
    lessAeaApplied: 'Less: Annual Exempt Amount (AEA) Remaining',
    netTaxableGain: 'Net Taxable Gain',
    basicRateBand: 'Taxed at Basic Rate',
    higherRateBand: 'Taxed at Higher / Additional Rate',
    totalCgtPayable: 'Total Estimated CGT Payable',
    effectiveRate: 'Effective CGT Rate on Chargeable Gain',
    comparisonTitle: 'Single Tax Year vs. Split / Deferred Timing',
    scenarioSingleYear: '100% in Current Tax Year',
    scenarioSplitDefer: 'Split / Deferred Strategy',
    year1Tax: 'Current Tax Year CGT',
    year2Tax: 'Next Tax Year CGT',
    combinedTax: 'Combined Two-Year CGT',
    netSavings: 'Estimated Tax Difference',
  },
  charts: {
    visualTitle: 'Gain Allocation, PRR & Timing Comparison',
    waterfallTitle: 'Where the Gross Gain Goes',
    timingChartTitle: 'Current Tax Year vs. Split / Deferred CGT',
    schematicTitle: 'How UkCapGainsCue Models Your UK CGT',
    schematicSubtitle: 'Deterministic six-stage pipeline executed locally in your browser',
    stepProceeds: '1. Proceeds − Base Cost',
    stepCosts: '2. Allowable Costs',
    stepPrr: '3. PRR Month Fraction',
    stepAea: '4. Annual Exempt Amount',
    stepBands: '5. Basic vs Higher Band',
    stepTiming: '6. Tax-Year Timing',
    legendCosts: 'Allowable Costs',
    legendPrr: 'PRR Exempt',
    legendAea: 'Annual Exemption',
    legendBasicTax: 'Basic Rate CGT',
    legendHigherTax: 'Higher Rate CGT',
    legendNetKept: 'Net Gain After CGT',
  },
  actions: {
    copyLink: 'Copy Share Link',
    copiedLink: 'Link Copied',
    shareWhatsapp: 'WhatsApp',
    whatsappMessage: 'UkCapGainsCue UK CGT scenario estimate:',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    importError: 'Invalid JSON scenario file. Please export a scenario from UkCapGainsCue first.',
    exportCsv: 'Export CSV',
    printSummary: 'Print',
    resetDefaults: 'Reset',
    languageLabel: 'Language',
  },
  guide: {
    title: 'UK Capital Gains Tax, PRR & Tax-Year Timing: Practical Guide',
    subtitle:
      'What this simulator solves, step-by-step usage, worked examples, and HMRC rules for residential property, buy-to-let, and investment portfolios.',
    sections: [
      {
        heading: '1. What This Simulator Solves & How UK CGT Rates Work',
        intro:
          'UkCapGainsCue helps UK homeowners, landlords, and retail investors estimate their Capital Gains Tax exposure before exchanging contracts or selling shares. Unlike income tax, CGT stacks on top of your annual taxable income for the UK tax year (6 April to 5 April).',
        subsections: [
          {
            subheading: 'Basic Rate Headroom vs. Higher / Additional Rate',
            body: 'For standard UK taxpayers in England, Wales, and Northern Ireland, the Personal Allowance (£12,570) plus the Basic Rate Band (£37,700) gives a £50,270 threshold. If your annual taxable income is £35,000, you retain £15,270 of Basic Rate headroom: chargeable gains up to £15,270 are taxed at 18%, while any excess above £50,270 is taxed at 24%.',
          },
          {
            subheading: 'Residential Property / Buy-to-Let vs. Shares & ETFs',
            body: 'Although headline CGT rates sit at 18% (basic) and 24% (higher) for both residential property and shares/funds, reporting deadlines and reliefs differ substantially. UK residential property gains must be reported and paid within 60 days of completion via HMRC’s online property service and may qualify for Private Residence Relief (PRR). Listed shares and ETFs do not qualify for PRR, are reported via Self Assessment, and must respect the 30-day "bed and breakfasting" matching rule.',
          },
        ],
      },
      {
        heading: '2. Step-by-Step Walkthrough: How to Model a Disposal',
        intro:
          'Follow four quick stages in the interactive panel above to build a clean, printable tax-planning summary without sharing any personal data.',
        subsections: [
          {
            subheading: 'Step 1 & 2: Income, Proceeds & Allowable Cost Deductions',
            body: 'Select your asset category and UK tax year, then enter your annual taxable income so the simulator determines remaining Basic Rate headroom. Next, enter sale proceeds, original base cost, and genuine allowable costs—Stamp Duty (SDLT, LBTT, or LTT), legal conveyancing or broker fees, selling commissions, and permanent capital improvement works (such as extensions or loft conversions, excluding routine maintenance).',
          },
          {
            subheading: 'Step 3 & 4: PRR Months & Two-Year Timing Comparison',
            body: 'For residential properties that were once your main home, enter total ownership months, actual occupation months, permitted absences, and the final 9-month exemption. Finally, test the timing comparator to see how splitting divisible assets across 5 April / 6 April or deferring an exchange to a lower-income year affects total CGT.',
          },
        ],
      },
      {
        heading: '3. Practical Worked Examples',
        intro:
          'Real-world disposals often hinge on combining PRR fractions, allowable costs, and tax-year thresholds rather than looking at the headline sale price alone.',
        subsections: [
          {
            subheading: 'Example A: Former Main Home Turned Buy-to-Let (120 Months Owned)',
            body: 'Suppose you bought a flat for £240,000, lived in it for 60 months, then rented it out for 60 months before selling for £420,000 with £30,300 in SDLT, legal, improvement, and agent costs. Net gain before reliefs is £149,700. With 60 months actual occupation plus the automatic final 9 months (69 ÷ 120 = 57.5%), PRR relieves £86,078, leaving £63,623 chargeable before your £3,000 Annual Exempt Amount. Note that Letting Relief only applies if you physically shared occupancy with a lodger.',
          },
          {
            subheading: 'Example B: Splitting a Listed ETF Disposal Across Two Tax Years',
            body: 'Consider an investor earning £32,000 with a £47,340 net gain in an ETF portfolio. Selling 100% in one year uses one £3,000 AEA and pushes £26,070 into the 24% higher rate band. Splitting the sale 50% before 5 April and 50% on or after 6 April utilizes two £3,000 exemptions (£6,000 total) and keeps far more of the gain inside the 18% Basic Rate band—producing a meaningful, verifiable reduction in total CGT.',
          },
        ],
      },
      {
        heading: '4. Private Residence Relief (PRR) & Allowable Costs Checklist',
        intro:
          'Accurate record-keeping is essential whenever you claim acquisition taxes, capital improvements, or occupation reliefs on a UK disposal.',
        subsections: [
          {
            subheading: 'Capital Improvements vs. Revenue Maintenance',
            body: 'Only capital works that add lasting structural value (extensions, new bathrooms added where none existed, structural reconfigurations) reduce CGT. Routine repairs, redecorating, boiler servicing, or like-for-like replacements belong against rental income, not capital gains. Retain dated contractor invoices and completion statements.',
          },
          {
            subheading: 'Exchange Date vs. Completion Date & Anti-Avoidance Rules',
            body: 'For UK property, the unconditional contract exchange date determines the tax year of disposal, while the 60-day reporting and payment clock starts at completion. For shares and ETFs, repurchasing the exact same holding within 30 days triggers HMRC’s matching rule and unwinds the realized gain. Always weigh market risk and chartered advice alongside tax timing.',
          },
        ],
      },
    ],
    faqTitle: 'Frequently Asked Questions on UK CGT & PRR',
    faqs: [
      {
        q: 'What is the UK Capital Gains Tax Annual Exempt Amount for 2025/26 and 2026/27?',
        a: 'For individuals, the UK Capital Gains Tax Annual Exempt Amount (tax-free allowance) is £3,000 per tax year. Unused allowance cannot be carried forward to future tax years.',
      },
      {
        q: 'How do I qualify for the final 9 months of Private Residence Relief?',
        a: 'You qualify for the final 9 months exemption automatically only if the property was genuinely your only or main residence at some point during ownership. Pure Buy-to-Let properties never lived in by the owner receive 0 months of PRR.',
      },
      {
        q: 'Can I deduct mortgage interest or estate agent fees from Capital Gains Tax?',
        a: 'Estate agent fees, legal conveyancing fees, SDLT/LBTT/LTT, and qualifying capital improvements are deductible for CGT. Mortgage interest and routine maintenance repairs are not CGT-deductible.',
      },
      {
        q: 'What is the difference between exchange date and completion date for UK property CGT?',
        a: 'For CGT purposes, the disposal date is the date contracts are exchanged unconditionally—not the completion date—though the 60-day HMRC reporting and payment clock starts from the completion date.',
      },
      {
        q: 'Can I split a property sale across two tax years to double my £3,000 allowance?',
        a: 'A single whole property sale occurs on one contract exchange date and cannot usually be split across tax years unless separate legal interests are sold separately or transferred between spouses/civil partners beforehand under no-gain/no-loss rules.',
      },
    ],
    howToSteps: [
      {
        name: 'Select asset category and taxable income',
        text: 'Choose Residential Property, Buy-to-Let, or Shares/ETFs, select the UK tax year, and enter your annual taxable income to determine Basic Rate Band headroom.',
      },
      {
        name: 'Enter sale proceeds and allowable costs',
        text: 'Input sale proceeds, original purchase price, SDLT/LBTT/LTT, legal fees, capital improvements, and selling commissions.',
      },
      {
        name: 'Configure Private Residence Relief (PRR) months',
        text: 'For properties lived in as a main home, enter total ownership months, actual occupation months, permitted absences, and final 9-month exemption.',
      },
      {
        name: 'Compare current tax year vs split or deferred timing',
        text: 'Use the timing simulator to compare selling 100% now against splitting across 5 April or deferring to a lower-income tax year.',
      },
    ],
  },
  related: {
    title: 'Related UK Tools on bastelar.com',
    subtitle: 'Independent, browser-local planning guides and simulators for UK property, dividends, and estate rules.',
    openTool: 'Open guide',
  },
  trust: {
    aboutTitle: 'About bastelar.com & Methodology',
    aboutParagraphs: [
      'bastelar.com is an independent digital software and editorial catalogue focused on clear, practical simulators and decision guides for personal finance, property, and tax-planning concepts across multiple jurisdictions.',
      'Each guide is reviewed against published statutory thresholds and official HMRC documentation so users can inspect every step—from gross gain and allowable deductions to Private Residence Relief fractions and Basic vs. Higher Rate bands—with full transparency.',
      'All utilities in the catalogue are built with a privacy-first architecture: calculations run deterministically inside your own browser without creating accounts, uploading documents, or calling external servers.',
    ],
    methodologyTitle: 'Methodological Note',
    methodologyNote:
      'Figures are strictly indicative and intended for educational planning and scenario comparison. Statutory rates, allowances, Scottish/Welsh income-tax interactions, and individual PRR facts vary by taxpayer and do not constitute regulated tax, legal, or HMRC advice.',
    privacyTitle: 'Privacy Policy (Clean Local Execution)',
    privacySummary:
      'This tool runs 100% locally in your browser. There are no active advertising networks, no third-party ad cookies, and no server-side storage of your financial inputs. Never enter UTRs, NINOs, addresses, or bank details.',
    privacyLinkLabel: 'Read full Privacy Policy',
    cookiesTitle: 'Cookies & Local Storage',
    cookiesSummary:
      'No tracking or advertising cookies are set. Only strictly technical browser localStorage keys are used to remember your chosen interface language and your current scenario on this device.',
    legalTitle: 'Legal Notice',
    legalSummary:
      'Published by Bastelar Digital (bastelar.com). Independent informational and planning utility; not affiliated with HM Revenue & Customs (HMRC). Responsible contact: contacto@bastelar.com.',
    contactTitle: 'Contact & Privacy Rights',
    contactSummary:
      'For technical support, content corrections, suggestions, or privacy inquiries, write directly to:',
    hubLinkLabel: 'Main Catalogue (bastelar.com)',
  },
  privacyBanner: {
    title: 'Privacy & Technical Storage Notice',
    description:
      'We only request consent when optional analytics or non-essential storage are active. You can choose essential-only storage at any time.',
    acceptAll: 'Accept optional analytics',
    essentialOnly: 'Essential storage only',
  },
  disclaimer:
    '100% client-side UK Capital Gains Tax (CGT), Private Residence Relief (PRR), allowable purchase/improvement/sale cost & tax-year timing simulator for residential property, buy-to-let, and investments. Educational and planning guide only — not chartered tax adviser, CPA, legal, or HMRC advice; statutory rates, annual exempt amounts, PRR eligibility, and tax-year rules depend on individual circumstances, ownership history, and HMRC guidance. Never enter UTRs, NINOs, personal addresses, bank accounts, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or remote data transmission.',
  footer: {
    copyright: 'UkCapGainsCue · Canonical guide at bastelar.com/uk/ukcapgainscue/',
    localMode: '100% Client-Side Deterministic Engine · Zero Server Storage',
  },
};
