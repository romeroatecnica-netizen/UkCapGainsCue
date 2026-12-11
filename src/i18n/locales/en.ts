import { TranslationSchema } from '../types';

export const en: TranslationSchema = {
  seoTitle: 'UkCapGainsCue — UK Capital Gains Tax & PRR Calculator',
  seoDescription:
    'Calculate UK Capital Gains Tax, Private Residence Relief (PRR), allowable purchase & improvement costs, and tax-year split timing 100% locally in your browser.',
  appName: 'UkCapGainsCue',
  nav: {
    calculator: 'Calculator',
    prrCosts: 'PRR & Costs',
    timingSplit: 'Timing Split',
    taxGuide: 'Tax Guide',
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
    ledgerTitle: 'Calculation Ledger & Band Allocation',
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
    schematicTitle: 'How UkCapGainsCue Computes Your UK CGT',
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
    title: 'UK Capital Gains Tax, PRR & Allowable Costs Guide',
    subtitle:
      'Essential rules governing UK residential property, buy-to-let disposals, investment portfolios, and tax-year planning.',
    sections: [
      {
        heading: '1. How Annual Taxable Income and Asset Type Determine Your UK CGT Rate',
        intro:
          'Unlike income tax, Capital Gains Tax (CGT) sits on top of your taxable income for the UK tax year (6 April to 5 April). Any unused portion of your Basic Rate Band determines how much of your chargeable gain stays at the basic CGT rate before spilling into the higher rate.',
        subsections: [
          {
            subheading: 'Basic Rate Headroom vs. Higher / Additional Rate',
            body: 'For standard UK taxpayers (England, Wales, and Northern Ireland), the Personal Allowance is £12,570 and the Basic Rate Band width is £37,700, creating a £50,270 threshold. If your annual taxable income is £35,000, you have £15,270 of remaining Basic Rate headroom. Any net taxable gain up to £15,270 is taxed at the basic CGT rate (18%), and the excess above £50,270 is taxed at the higher CGT rate (24%).',
          },
          {
            subheading: 'Residential Property / Buy-to-Let vs. Shares & ETFs',
            body: 'While standard UK CGT rates converged at 18% (basic) and 24% (higher) for both residential property and shares/other assets from late 2024 onward, compliance and reliefs differ sharply. UK residential property disposals require reporting and payment within 60 days of completion via HMRC’s online CGT property service and may qualify for Private Residence Relief (PRR). Shares and ETFs do not qualify for PRR, are reported through Self Assessment, and are subject to share-matching and 30-day "bed and breakfasting" rules.',
          },
        ],
      },
      {
        heading: '2. Private Residence Relief (PRR) on Former Homes Turned Buy-to-Let',
        intro:
          'If you sell a property that was your only or main residence for part of your ownership period and later rented it out or left it vacant, Private Residence Relief exempts the proportion of the gain attributable to qualifying residence periods.',
        subsections: [
          {
            subheading: 'Total Ownership, Actual Occupation & Final 9-Month Rule',
            body: 'PRR is calculated on a time-apportioned basis in months: (Actual Occupation Months + Permitted Absence Months + Final Period Exemption) ÷ Total Ownership Months. Provided the property was genuinely your main home at some point, HMRC grants an automatic exemption for the final 9 months of ownership (36 months in specific disabled or care-home cases), even if the property was rented out during those final 9 months.',
          },
          {
            subheading: 'Why Letting Relief Is Narrow in Practice',
            body: 'Historically, landlords could claim up to £40,000 of Letting Relief on former homes. Since April 2020, HMRC restricted Letting Relief strictly to situations where the owner shared physical occupancy with a tenant as a lodger at the same time. Standard buy-to-let periods where the owner moved out do not qualify for Letting Relief.',
          },
        ],
      },
      {
        heading: '3. Deducting Allowable Costs Before Applying the Annual Exempt Amount',
        intro:
          'Before calculating PRR or applying your Annual Exempt Amount (£3,000 for individuals in 2025/26 and 2026/27), you deduct genuine acquisition, capital improvement, and disposal expenses.',
        subsections: [
          {
            subheading: 'Acquisition Taxes & Legal Conveyancing',
            body: 'You can deduct Stamp Duty Land Tax (SDLT in England/NI), Land and Buildings Transaction Tax (LBTT in Scotland), or Land Transaction Tax (LTT in Wales), plus solicitor conveyancing fees, valuation fees, and broker commissions incurred on buying and selling the asset.',
          },
          {
            subheading: 'Capital Improvements vs. Routine Maintenance',
            body: 'Only capital expenditure that adds lasting value or alters the structure—such as a loft conversion, extension, conservatory, or permanent structural upgrade—is deductible for CGT. Routine repairs, redecorating, boiler servicing, or replacing worn carpets are revenue maintenance expenses (offset against rental income, not CGT). Keep dated invoices and receipts.',
          },
        ],
      },
      {
        heading: '4. Selling in the Current Tax Year vs. Splitting or Deferring Across Tax Years',
        intro:
          'Because UK tax years run from 6 April to 5 April, the timing of a disposal—specifically the exchange of contracts for property or trade date for shares—can substantially change your total CGT bill.',
        subsections: [
          {
            subheading: 'Using Two Annual Exempt Amounts and Basic Rate Bands',
            body: 'If you hold divisible assets such as listed shares, ETFs, or multiple properties, realizing part of the gain before 5 April and the remainder on or after 6 April lets you utilize two Annual Exempt Amounts (£3,000 + £3,000 = £6,000) and potentially two Basic Rate Band windows. For a single indivisible property, deferring exchange past 5 April into a year when your salary or pension income is lower can shift thousands of pounds of gain from 24% down to 18%.',
          },
          {
            subheading: 'Practical Constraints & HMRC Anti-Avoidance Rules',
            body: 'For shares and ETFs, selling and repurchasing the exact same security within 30 days triggers HMRC’s 30-day matching rule, neutralizing the crystallized gain. For property, CGT is locked to the unconditional exchange date rather than completion date. Always weigh market price risk, mortgage costs, and professional advice alongside tax savings.',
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
  disclaimer:
    '100% client-side UK Capital Gains Tax (CGT), Private Residence Relief (PRR), allowable purchase/improvement/sale cost & tax-year timing calculator for residential property, buy-to-let, and investments. Educational and planning utility only — not chartered tax adviser, CPA, legal, or HMRC advice; statutory rates, annual exempt amounts, PRR eligibility, and tax-year rules depend on individual circumstances, ownership history, and HMRC guidance. Never enter UTRs, NINOs, personal addresses, bank accounts, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  footer: {
    copyright: 'UkCapGainsCue · Canonical utility at bastelar.com/uk/capital-gains-tax/',
    localMode: '100% Client-Side Deterministic Engine · Zero Server Storage',
  },
};
