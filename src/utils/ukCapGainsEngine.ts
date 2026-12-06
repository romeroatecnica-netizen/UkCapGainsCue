export type AssetCategory = 'residential_property' | 'buy_to_let' | 'shares_etf';
export type TaxYear = '2025/26' | '2026/27';
export type TimingStrategy = 'split' | 'defer';
export type PresetId = 'former_home_btl' | 'pure_btl' | 'shares_etf' | 'two_year_split';

export interface CalculatorInput {
  assetCategory: AssetCategory;
  taxYear: TaxYear;
  annualTaxableIncome: number;
  incomeExcludesPersonalAllowance: boolean;
  saleProceeds: number;
  purchasePrice: number;
  initialPropertyTax: number;
  legalFees: number;
  capitalImprovements: number;
  sellingFees: number;
  annualExemptAmount: number;
  otherGainsInYear: number;
  totalOwnershipMonths: number;
  actualOccupationMonths: number;
  permittedAbsenceMonths: number;
  finalPeriodMonths: number;
  timingStrategy: TimingStrategy;
  splitCurrentYearPct: number;
  useCustomNextYearIncome: boolean;
  nextYearTaxableIncome: number;
  nextYearAnnualExemptAmount: number;
  nextYearOtherGains: number;
  notes: string;
}

export interface SingleYearTaxBreakdown {
  grossGainPortion: number;
  aeaAvailable: number;
  aeaUsed: number;
  taxableGain: number;
  basicRateHeadroomRemaining: number;
  basicRatePortion: number;
  higherRatePortion: number;
  basicRateTax: number;
  higherRateTax: number;
  totalTax: number;
}

export interface UkCgtCalculationResult {
  grossGain: number;
  totalAllowableCosts: number;
  netGainBeforeRelief: number;
  isLoss: boolean;
  isProperty: boolean;
  hasPrrEligibility: boolean;
  prrTotalMonths: number;
  prrEffectiveOccupationMonths: number;
  prrEffectiveAbsenceMonths: number;
  prrEffectiveFinalPeriodMonths: number;
  prrExemptMonths: number;
  prrNonExemptMonths: number;
  prrFraction: number;
  prrExemptAmount: number;
  chargeableGainBeforeAEA: number;
  basicRateRate: number;
  higherRateRate: number;
  basicRateThreshold: number;
  initialBasicRateHeadroom: number;
  currentYear: SingleYearTaxBreakdown;
  effectiveRateOnChargeablePct: number;
  effectiveRateOnGrossPct: number;
  splitCurrentYearPctEffective: number;
  splitYear1: SingleYearTaxBreakdown;
  splitYear2: SingleYearTaxBreakdown;
  splitTotalTax: number;
  timingSavings: number;
}

export interface TaxYearConfig {
  label: string;
  nextYearLabel: string;
  defaultAEA: number;
  personalAllowance: number;
  basicRateBandWidth: number;
  basicRateTotalLimit: number;
  rates: Record<AssetCategory, { basic: number; higher: number }>;
}

export const TAX_YEAR_CONFIG: Record<TaxYear, TaxYearConfig> = {
  '2025/26': {
    label: '2025/26 (6 Apr 2025 – 5 Apr 2026)',
    nextYearLabel: '2026/27 (6 Apr 2026 – 5 Apr 2027)',
    defaultAEA: 3000,
    personalAllowance: 12570,
    basicRateBandWidth: 37700,
    basicRateTotalLimit: 50270,
    rates: {
      residential_property: { basic: 0.18, higher: 0.24 },
      buy_to_let: { basic: 0.18, higher: 0.24 },
      shares_etf: { basic: 0.18, higher: 0.24 },
    },
  },
  '2026/27': {
    label: '2026/27 (6 Apr 2026 – 5 Apr 2027)',
    nextYearLabel: '2027/28 (6 Apr 2027 – 5 Apr 2028)',
    defaultAEA: 3000,
    personalAllowance: 12570,
    basicRateBandWidth: 37700,
    basicRateTotalLimit: 50270,
    rates: {
      residential_property: { basic: 0.18, higher: 0.24 },
      buy_to_let: { basic: 0.18, higher: 0.24 },
      shares_etf: { basic: 0.18, higher: 0.24 },
    },
  },
};

export const PRESET_SCENARIOS: Record<PresetId, CalculatorInput> = {
  former_home_btl: {
    assetCategory: 'buy_to_let',
    taxYear: '2025/26',
    annualTaxableIncome: 42000,
    incomeExcludesPersonalAllowance: false,
    saleProceeds: 420000,
    purchasePrice: 240000,
    initialPropertyTax: 2300,
    legalFees: 3200,
    capitalImprovements: 18500,
    sellingFees: 6300,
    annualExemptAmount: 3000,
    otherGainsInYear: 0,
    totalOwnershipMonths: 120,
    actualOccupationMonths: 60,
    permittedAbsenceMonths: 0,
    finalPeriodMonths: 9,
    timingStrategy: 'defer',
    splitCurrentYearPct: 0,
    useCustomNextYearIncome: true,
    nextYearTaxableIncome: 25000,
    nextYearAnnualExemptAmount: 3000,
    nextYearOtherGains: 0,
    notes: '',
  },
  pure_btl: {
    assetCategory: 'buy_to_let',
    taxYear: '2025/26',
    annualTaxableIncome: 68000,
    incomeExcludesPersonalAllowance: false,
    saleProceeds: 360000,
    purchasePrice: 210000,
    initialPropertyTax: 8000,
    legalFees: 3400,
    capitalImprovements: 25000,
    sellingFees: 5400,
    annualExemptAmount: 3000,
    otherGainsInYear: 0,
    totalOwnershipMonths: 96,
    actualOccupationMonths: 0,
    permittedAbsenceMonths: 0,
    finalPeriodMonths: 0,
    timingStrategy: 'defer',
    splitCurrentYearPct: 0,
    useCustomNextYearIncome: true,
    nextYearTaxableIncome: 28000,
    nextYearAnnualExemptAmount: 3000,
    nextYearOtherGains: 0,
    notes: '',
  },
  shares_etf: {
    assetCategory: 'shares_etf',
    taxYear: '2025/26',
    annualTaxableIncome: 34000,
    incomeExcludesPersonalAllowance: false,
    saleProceeds: 195000,
    purchasePrice: 100000,
    initialPropertyTax: 500,
    legalFees: 120,
    capitalImprovements: 0,
    sellingFees: 150,
    annualExemptAmount: 3000,
    otherGainsInYear: 0,
    totalOwnershipMonths: 0,
    actualOccupationMonths: 0,
    permittedAbsenceMonths: 0,
    finalPeriodMonths: 0,
    timingStrategy: 'split',
    splitCurrentYearPct: 50,
    useCustomNextYearIncome: false,
    nextYearTaxableIncome: 34000,
    nextYearAnnualExemptAmount: 3000,
    nextYearOtherGains: 0,
    notes: '',
  },
  two_year_split: {
    assetCategory: 'shares_etf',
    taxYear: '2025/26',
    annualTaxableIncome: 32000,
    incomeExcludesPersonalAllowance: false,
    saleProceeds: 140000,
    purchasePrice: 92000,
    initialPropertyTax: 460,
    legalFees: 80,
    capitalImprovements: 0,
    sellingFees: 120,
    annualExemptAmount: 3000,
    otherGainsInYear: 0,
    totalOwnershipMonths: 0,
    actualOccupationMonths: 0,
    permittedAbsenceMonths: 0,
    finalPeriodMonths: 0,
    timingStrategy: 'split',
    splitCurrentYearPct: 50,
    useCustomNextYearIncome: false,
    nextYearTaxableIncome: 32000,
    nextYearAnnualExemptAmount: 3000,
    nextYearOtherGains: 0,
    notes: '',
  },
};

export const DEFAULT_INPUT: CalculatorInput = { ...PRESET_SCENARIOS.former_home_btl };

function clampNonNegative(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function computeSingleYearTax(
  gainPortion: number,
  taxableIncome: number,
  bandThreshold: number,
  aea: number,
  otherGains: number,
  basicRate: number,
  higherRate: number
): SingleYearTaxBreakdown {
  const safeGain = clampNonNegative(gainPortion);
  const safeIncome = clampNonNegative(taxableIncome);
  const safeAEA = clampNonNegative(aea);
  const safeOther = clampNonNegative(otherGains);

  const aeaUsedByOther = Math.min(safeAEA, safeOther);
  const remainingAEA = Math.max(0, safeAEA - aeaUsedByOther);
  const otherTaxableGain = Math.max(0, safeOther - aeaUsedByOther);

  const rawBasicHeadroom = Math.max(0, bandThreshold - safeIncome);
  const remainingBasicHeadroom = Math.max(0, rawBasicHeadroom - otherTaxableGain);

  const aeaUsed = Math.min(safeGain, remainingAEA);
  const taxableGain = Math.max(0, safeGain - aeaUsed);

  const basicRatePortion = Math.min(taxableGain, remainingBasicHeadroom);
  const higherRatePortion = Math.max(0, taxableGain - basicRatePortion);

  const basicRateTax = basicRatePortion * basicRate;
  const higherRateTax = higherRatePortion * higherRate;

  return {
    grossGainPortion: safeGain,
    aeaAvailable: remainingAEA,
    aeaUsed,
    taxableGain,
    basicRateHeadroomRemaining: remainingBasicHeadroom,
    basicRatePortion,
    higherRatePortion,
    basicRateTax,
    higherRateTax,
    totalTax: basicRateTax + higherRateTax,
  };
}

export function calculateUkCgt(input: CalculatorInput): UkCgtCalculationResult {
  const config = TAX_YEAR_CONFIG[input.taxYear] ?? TAX_YEAR_CONFIG['2025/26'];
  const ratePair = config.rates[input.assetCategory] ?? config.rates.residential_property;
  const basicRateThreshold = input.incomeExcludesPersonalAllowance
    ? config.basicRateBandWidth
    : config.basicRateTotalLimit;

  const saleProceeds = clampNonNegative(input.saleProceeds);
  const purchasePrice = clampNonNegative(input.purchasePrice);
  const initialPropertyTax = clampNonNegative(input.initialPropertyTax);
  const legalFees = clampNonNegative(input.legalFees);
  const capitalImprovements =
    input.assetCategory === 'shares_etf' ? 0 : clampNonNegative(input.capitalImprovements);
  const sellingFees = clampNonNegative(input.sellingFees);

  const grossGain = saleProceeds - purchasePrice;
  const totalAllowableCosts = initialPropertyTax + legalFees + capitalImprovements + sellingFees;
  const netGainBeforeRelief = grossGain - totalAllowableCosts;
  const isLoss = netGainBeforeRelief <= 0;

  const isProperty = input.assetCategory !== 'shares_etf';
  const prrTotalMonths = isProperty ? Math.max(0, Math.round(clampNonNegative(input.totalOwnershipMonths))) : 0;
  const rawOccupation = isProperty ? Math.max(0, Math.round(clampNonNegative(input.actualOccupationMonths))) : 0;
  const hasPrrEligibility = isProperty && prrTotalMonths > 0 && rawOccupation > 0;

  let prrEffectiveOccupationMonths = 0;
  let prrEffectiveAbsenceMonths = 0;
  let prrEffectiveFinalPeriodMonths = 0;
  let prrExemptMonths = 0;
  let prrNonExemptMonths = prrTotalMonths;
  let prrFraction = 0;

  if (hasPrrEligibility) {
    prrEffectiveOccupationMonths = Math.min(prrTotalMonths, rawOccupation);
    const remainingAfterOcc = Math.max(0, prrTotalMonths - prrEffectiveOccupationMonths);
    prrEffectiveAbsenceMonths = Math.min(
      remainingAfterOcc,
      Math.max(0, Math.round(clampNonNegative(input.permittedAbsenceMonths)))
    );
    const remainingAfterAbs = Math.max(0, remainingAfterOcc - prrEffectiveAbsenceMonths);
    prrEffectiveFinalPeriodMonths = Math.min(
      remainingAfterAbs,
      Math.max(0, Math.round(clampNonNegative(input.finalPeriodMonths)))
    );
    prrExemptMonths =
      prrEffectiveOccupationMonths + prrEffectiveAbsenceMonths + prrEffectiveFinalPeriodMonths;
    prrNonExemptMonths = Math.max(0, prrTotalMonths - prrExemptMonths);
    prrFraction = prrTotalMonths > 0 ? prrExemptMonths / prrTotalMonths : 0;
  }

  const prrExemptAmount = !isLoss && hasPrrEligibility ? netGainBeforeRelief * prrFraction : 0;
  const chargeableGainBeforeAEA = !isLoss ? Math.max(0, netGainBeforeRelief - prrExemptAmount) : 0;

  const initialBasicRateHeadroom = Math.max(
    0,
    basicRateThreshold - clampNonNegative(input.annualTaxableIncome)
  );

  const currentYear = computeSingleYearTax(
    chargeableGainBeforeAEA,
    input.annualTaxableIncome,
    basicRateThreshold,
    input.annualExemptAmount,
    input.otherGainsInYear,
    ratePair.basic,
    ratePair.higher
  );

  const effectiveRateOnChargeablePct =
    chargeableGainBeforeAEA > 0 ? (currentYear.totalTax / chargeableGainBeforeAEA) * 100 : 0;
  const effectiveRateOnGrossPct =
    netGainBeforeRelief > 0 ? (currentYear.totalTax / netGainBeforeRelief) * 100 : 0;

  const splitCurrentYearPctEffective =
    input.timingStrategy === 'defer'
      ? 0
      : Math.min(100, Math.max(0, Number.isFinite(input.splitCurrentYearPct) ? input.splitCurrentYearPct : 50));

  const year1Fraction = splitCurrentYearPctEffective / 100;
  const year2Fraction = 1 - year1Fraction;

  const splitYear1 = computeSingleYearTax(
    chargeableGainBeforeAEA * year1Fraction,
    input.annualTaxableIncome,
    basicRateThreshold,
    input.annualExemptAmount,
    input.otherGainsInYear,
    ratePair.basic,
    ratePair.higher
  );

  const nextYearIncome = input.useCustomNextYearIncome
    ? input.nextYearTaxableIncome
    : input.annualTaxableIncome;

  const splitYear2 = computeSingleYearTax(
    chargeableGainBeforeAEA * year2Fraction,
    nextYearIncome,
    basicRateThreshold,
    input.nextYearAnnualExemptAmount,
    input.nextYearOtherGains,
    ratePair.basic,
    ratePair.higher
  );

  const splitTotalTax = splitYear1.totalTax + splitYear2.totalTax;
  const timingSavings = currentYear.totalTax - splitTotalTax;

  return {
    grossGain,
    totalAllowableCosts,
    netGainBeforeRelief,
    isLoss,
    isProperty,
    hasPrrEligibility,
    prrTotalMonths,
    prrEffectiveOccupationMonths,
    prrEffectiveAbsenceMonths,
    prrEffectiveFinalPeriodMonths,
    prrExemptMonths,
    prrNonExemptMonths,
    prrFraction,
    prrExemptAmount,
    chargeableGainBeforeAEA,
    basicRateRate: ratePair.basic,
    higherRateRate: ratePair.higher,
    basicRateThreshold,
    initialBasicRateHeadroom,
    currentYear,
    effectiveRateOnChargeablePct,
    effectiveRateOnGrossPct,
    splitCurrentYearPctEffective,
    splitYear1,
    splitYear2,
    splitTotalTax,
    timingSavings,
  };
}

export function formatGBP(amount: number, decimals = 0): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const sign = safe < 0 ? '-' : '';
  const formatted = Math.abs(safe).toLocaleString('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${sign}£${formatted}`;
}

export function formatPct(pct: number, decimals = 1): string {
  const safe = Number.isFinite(pct) ? pct : 0;
  return `${safe.toFixed(decimals)}%`;
}

export function sanitizeCalculatorInput(raw: unknown): CalculatorInput | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const num = (k: keyof CalculatorInput, fallback: number): number => {
    const v = obj[k];
    return typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : fallback;
  };
  const bool = (k: keyof CalculatorInput, fallback: boolean): boolean => {
    const v = obj[k];
    return typeof v === 'boolean' ? v : fallback;
  };
  const assetCategory: AssetCategory =
    obj.assetCategory === 'residential_property' ||
    obj.assetCategory === 'buy_to_let' ||
    obj.assetCategory === 'shares_etf'
      ? obj.assetCategory
      : DEFAULT_INPUT.assetCategory;
  const taxYear: TaxYear =
    obj.taxYear === '2025/26' || obj.taxYear === '2026/27' ? obj.taxYear : DEFAULT_INPUT.taxYear;
  const timingStrategy: TimingStrategy =
    obj.timingStrategy === 'split' || obj.timingStrategy === 'defer'
      ? obj.timingStrategy
      : DEFAULT_INPUT.timingStrategy;

  return {
    assetCategory,
    taxYear,
    annualTaxableIncome: num('annualTaxableIncome', DEFAULT_INPUT.annualTaxableIncome),
    incomeExcludesPersonalAllowance: bool(
      'incomeExcludesPersonalAllowance',
      DEFAULT_INPUT.incomeExcludesPersonalAllowance
    ),
    saleProceeds: num('saleProceeds', DEFAULT_INPUT.saleProceeds),
    purchasePrice: num('purchasePrice', DEFAULT_INPUT.purchasePrice),
    initialPropertyTax: num('initialPropertyTax', DEFAULT_INPUT.initialPropertyTax),
    legalFees: num('legalFees', DEFAULT_INPUT.legalFees),
    capitalImprovements: num('capitalImprovements', DEFAULT_INPUT.capitalImprovements),
    sellingFees: num('sellingFees', DEFAULT_INPUT.sellingFees),
    annualExemptAmount: num('annualExemptAmount', DEFAULT_INPUT.annualExemptAmount),
    otherGainsInYear: num('otherGainsInYear', DEFAULT_INPUT.otherGainsInYear),
    totalOwnershipMonths: num('totalOwnershipMonths', DEFAULT_INPUT.totalOwnershipMonths),
    actualOccupationMonths: num('actualOccupationMonths', DEFAULT_INPUT.actualOccupationMonths),
    permittedAbsenceMonths: num('permittedAbsenceMonths', DEFAULT_INPUT.permittedAbsenceMonths),
    finalPeriodMonths: num('finalPeriodMonths', DEFAULT_INPUT.finalPeriodMonths),
    timingStrategy,
    splitCurrentYearPct: Math.min(100, num('splitCurrentYearPct', DEFAULT_INPUT.splitCurrentYearPct)),
    useCustomNextYearIncome: bool('useCustomNextYearIncome', DEFAULT_INPUT.useCustomNextYearIncome),
    nextYearTaxableIncome: num('nextYearTaxableIncome', DEFAULT_INPUT.nextYearTaxableIncome),
    nextYearAnnualExemptAmount: num(
      'nextYearAnnualExemptAmount',
      DEFAULT_INPUT.nextYearAnnualExemptAmount
    ),
    nextYearOtherGains: num('nextYearOtherGains', DEFAULT_INPUT.nextYearOtherGains),
    notes: typeof obj.notes === 'string' ? obj.notes.slice(0, 800) : '',
  };
}

export function encodeStateToHash(input: CalculatorInput): string {
  try {
    const json = JSON.stringify(input);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `#k=${base64}`;
  } catch {
    return '';
  }
}

export function decodeStateFromHash(hash: string): CalculatorInput | null {
  if (!hash || !hash.startsWith('#k=')) return null;
  try {
    const b64url = hash.slice(3);
    const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
    const binary = atob(b64 + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return sanitizeCalculatorInput(JSON.parse(json));
  } catch {
    return null;
  }
}

export function buildCsvReport(input: CalculatorInput, result: UkCgtCalculationResult): string {
  const rows: Array<[string, string | number]> = [
    ['UkCapGainsCue Report', '100% Client-Side UK CGT & PRR Estimate'],
    ['Asset Category', input.assetCategory],
    ['Tax Year', input.taxYear],
    ['Annual Taxable Income (GBP)', input.annualTaxableIncome],
    ['Basic Rate Threshold Applied (GBP)', result.basicRateThreshold],
    ['Sale Proceeds (GBP)', input.saleProceeds],
    ['Purchase Price (GBP)', input.purchasePrice],
    ['Gross Gain Before Costs (GBP)', result.grossGain.toFixed(2)],
    ['Initial Property Tax SDLT/LBTT/LTT (GBP)', input.initialPropertyTax],
    ['Legal & Conveyancing Fees (GBP)', input.legalFees],
    ['Capital Improvement Works (GBP)', input.capitalImprovements],
    ['Selling & Estate Agent Fees (GBP)', input.sellingFees],
    ['Total Allowable Costs (GBP)', result.totalAllowableCosts.toFixed(2)],
    ['Net Gain Before PRR (GBP)', result.netGainBeforeRelief.toFixed(2)],
    ['PRR Total Ownership Months', result.prrTotalMonths],
    ['PRR Actual Occupation Months', result.prrEffectiveOccupationMonths],
    ['PRR Permitted Absence Months', result.prrEffectiveAbsenceMonths],
    ['PRR Final Period Exemption Months', result.prrEffectiveFinalPeriodMonths],
    ['PRR Exempt Months Total', result.prrExemptMonths],
    ['PRR Non-Exempt Let/Vacant Months', result.prrNonExemptMonths],
    ['PRR Relief Percentage', `${(result.prrFraction * 100).toFixed(2)}%`],
    ['PRR Exempt Gain (GBP)', result.prrExemptAmount.toFixed(2)],
    ['Chargeable Gain Before AEA (GBP)', result.chargeableGainBeforeAEA.toFixed(2)],
    ['Annual Exempt Amount Applied (GBP)', result.currentYear.aeaUsed.toFixed(2)],
    ['Net Taxable Gain (GBP)', result.currentYear.taxableGain.toFixed(2)],
    ['Basic Rate Taxable Slice (GBP)', result.currentYear.basicRatePortion.toFixed(2)],
    ['Basic Rate CGT Payable (GBP)', result.currentYear.basicRateTax.toFixed(2)],
    ['Higher Rate Taxable Slice (GBP)', result.currentYear.higherRatePortion.toFixed(2)],
    ['Higher Rate CGT Payable (GBP)', result.currentYear.higherRateTax.toFixed(2)],
    ['Estimated Total CGT Single Year (GBP)', result.currentYear.totalTax.toFixed(2)],
    ['Timing Strategy', input.timingStrategy],
    ['Current Year Share (%)', result.splitCurrentYearPctEffective],
    ['Split/Deferred Year 1 CGT (GBP)', result.splitYear1.totalTax.toFixed(2)],
    ['Split/Deferred Year 2 CGT (GBP)', result.splitYear2.totalTax.toFixed(2)],
    ['Combined Split/Deferred CGT (GBP)', result.splitTotalTax.toFixed(2)],
    ['Estimated Tax Difference / Savings (GBP)', result.timingSavings.toFixed(2)],
  ];

  return rows
    .map(([label, val]) => `"${String(label).replace(/"/g, '""')}","${String(val).replace(/"/g, '""')}"`)
    .join('\n');
}
