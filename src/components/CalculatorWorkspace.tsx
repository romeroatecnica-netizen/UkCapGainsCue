import React, { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Printer,
  RotateCcw,
  Share2,
  Upload,
} from 'lucide-react';
import { TranslationSchema } from '../i18n/types';
import {
  AssetCategory,
  CalculatorInput,
  formatGBP,
  formatPct,
  PresetId,
  TAX_YEAR_CONFIG,
  TaxYear,
  UkCgtCalculationResult,
} from '../utils/ukCapGainsEngine';
import { VisualCharts } from './VisualCharts';

interface CalculatorWorkspaceProps {
  t: TranslationSchema;
  input: CalculatorInput;
  result: UkCgtCalculationResult;
  activePreset: PresetId | null;
  onSelectPreset: (id: PresetId) => void;
  onChangeField: <K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) => void;
  onCopyShareLink: () => Promise<boolean>;
  whatsappHref: string;
  onExportJson: () => void;
  onImportJsonFile: (file: File) => void;
  importError: string | null;
  onExportCsv: () => void;
  onPrint: () => void;
  onReset: () => void;
}

interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  hint?: string;
  step?: number;
  min?: number;
  max?: number;
  prefix?: string;
  suffix?: string;
}

const NumberField: React.FC<NumberFieldProps> = ({
  id,
  label,
  value,
  onChange,
  hint,
  step = 100,
  min = 0,
  max,
  prefix,
  suffix,
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-slate-700">
        {label}
      </label>
      <div className="relative mt-1.5 flex items-center">
        {prefix && (
          <span className="pointer-events-none absolute start-3 text-xs font-medium text-slate-500">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            onChange(Number.isFinite(parsed) ? Math.max(min, max !== undefined ? Math.min(max, parsed) : parsed) : 0);
          }}
          className={`h-10 w-full rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-900 tabular-nums transition-colors hover:border-slate-300 focus:border-[#1E40AF] focus:outline-none ${
            prefix ? 'ps-7' : 'ps-3'
          } ${suffix ? 'pe-12' : 'pe-3'}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute end-3 text-xs text-slate-500">{suffix}</span>
        )}
      </div>
      {hint && <p className="mt-1 text-[11px] leading-snug text-slate-500">{hint}</p>}
    </div>
  );
};

export const CalculatorWorkspace: React.FC<CalculatorWorkspaceProps> = ({
  t,
  input,
  result,
  activePreset,
  onSelectPreset,
  onChangeField,
  onCopyShareLink,
  whatsappHref,
  onExportJson,
  onImportJsonFile,
  importError,
  onExportCsv,
  onPrint,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCopy = async () => {
    const ok = await onCopyShareLink();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const presetOrder: PresetId[] = ['former_home_btl', 'pure_btl', 'shares_etf', 'two_year_split'];
  const assetOptions: AssetCategory[] = ['residential_property', 'buy_to_let', 'shares_etf'];
  const taxYearOptions: TaxYear[] = ['2025/26', '2026/27'];

  const totalPrrMonths = Math.max(1, result.prrTotalMonths);
  const occPct = (result.prrEffectiveOccupationMonths / totalPrrMonths) * 100;
  const absPct = (result.prrEffectiveAbsenceMonths / totalPrrMonths) * 100;
  const finalPct = (result.prrEffectiveFinalPeriodMonths / totalPrrMonths) * 100;
  const letPct = (result.prrNonExemptMonths / totalPrrMonths) * 100;

  return (
    <section id="calculator" className="space-y-6">
      {/* Quick Presets Row */}
      <div className="no-print">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-600">{t.presets.label}</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {presetOrder.map((pid) => {
            const p = t.presets.items[pid];
            const isSelected = activePreset === pid;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onSelectPreset(pid)}
                className={`cursor-pointer rounded-xl border p-3.5 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                  isSelected
                    ? 'border-[#1E40AF] bg-[#1E40AF]/5'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="text-sm font-semibold text-slate-900">{p.title}</div>
                <div className="mt-1 text-xs text-slate-500 tabular-nums">{p.meta}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width 4-Column KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 print-break-inside-avoid">
        <div className="rounded-xl border border-slate-200 bg-white p-5 print-flat-card">
          <div className="text-xs font-medium text-slate-500">{t.kpis.netCapitalGain}</div>
          <div className="mt-2 font-mono-tabular text-2xl font-bold tracking-tight text-slate-900">
            {formatGBP(result.netGainBeforeRelief)}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {result.isLoss ? t.kpis.capitalLossLabel : t.kpis.beforePrrAndAea}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 print-flat-card">
          <div className="text-xs font-medium text-slate-500">{t.kpis.prrExempt}</div>
          <div className="mt-2 font-mono-tabular text-2xl font-bold tracking-tight text-[#059669]">
            {formatGBP(result.prrExemptAmount)}
          </div>
          <div className="mt-1.5 text-xs text-slate-500 tabular-nums">
            {formatPct(result.prrFraction * 100, 1)} {t.kpis.ofNetGain}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 print-flat-card">
          <div className="text-xs font-medium text-slate-500">{t.kpis.estimatedCgt}</div>
          <div className="mt-2 font-mono-tabular text-2xl font-bold tracking-tight text-[#1E40AF]">
            {formatGBP(result.currentYear.totalTax)}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 text-xs tabular-nums">
            <span className="text-[#1E40AF] font-medium">
              {t.kpis.basicPortion}: {formatGBP(result.currentYear.basicRateTax)}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-[#D97706] font-medium">
              {t.kpis.higherPortion}: {formatGBP(result.currentYear.higherRateTax)}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 print-flat-card">
          <div className="text-xs font-medium text-slate-500">{t.kpis.timingDifference}</div>
          <div
            className={`mt-2 font-mono-tabular text-2xl font-bold tracking-tight ${
              result.timingSavings > 0 ? 'text-[#059669]' : 'text-slate-900'
            }`}
          >
            {result.timingSavings > 0 ? `−${formatGBP(result.timingSavings)}` : formatGBP(result.timingSavings)}
          </div>
          <div className="mt-1.5 text-xs text-slate-500">
            {result.timingSavings > 0 ? t.kpis.savesBySplitting : t.kpis.sameOrHigher}
          </div>
        </div>
      </div>

      {/* Main 2-Column Interactive Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Inputs */}
        <div className="space-y-6 lg:col-span-6">
          {/* Card 1: Asset Category, Tax Year & Income */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-flat-card print-break-inside-avoid">
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.inputs.assetAndIncomeTitle}
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <span className="block text-xs font-medium text-slate-700">{t.inputs.assetCategory}</span>
                <div className="mt-1.5 grid grid-cols-1 gap-1.5 rounded-lg bg-slate-100 p-1 sm:grid-cols-3">
                  {assetOptions.map((cat) => {
                    const active = input.assetCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => onChangeField('assetCategory', cat)}
                        className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                          active
                            ? 'bg-white text-[#1E40AF] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {t.inputs.assetCategories[cat]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-slate-700">{t.inputs.taxYear}</span>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1">
                  {taxYearOptions.map((yr) => {
                    const active = input.taxYear === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => onChangeField('taxYear', yr)}
                        className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                          active
                            ? 'bg-white text-[#1E40AF] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {TAX_YEAR_CONFIG[yr].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <NumberField
                id="annualTaxableIncome"
                label={t.inputs.annualTaxableIncome}
                value={input.annualTaxableIncome}
                onChange={(v) => onChangeField('annualTaxableIncome', v)}
                step={500}
                prefix="£"
              />

              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={input.incomeExcludesPersonalAllowance}
                  onChange={(e) => onChangeField('incomeExcludesPersonalAllowance', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                />
                <span>{t.inputs.incomeExcludesPA}</span>
              </label>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600 tabular-nums">
                <span>
                  {t.inputs.basicThresholdHint}:{' '}
                  <strong className="text-slate-900">{formatGBP(result.basicRateThreshold)}</strong>
                </span>
                <span>
                  {t.inputs.remainingHeadroomHint}:{' '}
                  <strong
                    className={
                      result.currentYear.basicRateHeadroomRemaining > 0
                        ? 'text-[#059669]'
                        : 'text-[#D97706]'
                    }
                  >
                    {formatGBP(result.currentYear.basicRateHeadroomRemaining)}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Proceeds & Allowable Costs */}
          <div
            id="prr-costs"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-flat-card print-break-inside-avoid"
          >
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.inputs.proceedsAndCostsTitle}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <NumberField
                id="saleProceeds"
                label={t.inputs.saleProceeds}
                value={input.saleProceeds}
                onChange={(v) => onChangeField('saleProceeds', v)}
                step={1000}
                prefix="£"
              />
              <NumberField
                id="purchasePrice"
                label={t.inputs.purchasePrice}
                value={input.purchasePrice}
                onChange={(v) => onChangeField('purchasePrice', v)}
                step={1000}
                prefix="£"
              />
              <NumberField
                id="initialPropertyTax"
                label={
                  input.assetCategory === 'shares_etf'
                    ? t.inputs.initialPropertyTaxShares
                    : t.inputs.initialPropertyTax
                }
                value={input.initialPropertyTax}
                onChange={(v) => onChangeField('initialPropertyTax', v)}
                step={100}
                prefix="£"
              />
              <NumberField
                id="legalFees"
                label={t.inputs.legalFees}
                value={input.legalFees}
                onChange={(v) => onChangeField('legalFees', v)}
                step={100}
                prefix="£"
              />
              {input.assetCategory !== 'shares_etf' && (
                <NumberField
                  id="capitalImprovements"
                  label={t.inputs.capitalImprovements}
                  value={input.capitalImprovements}
                  onChange={(v) => onChangeField('capitalImprovements', v)}
                  hint={t.inputs.capitalImprovementsHint}
                  step={500}
                  prefix="£"
                />
              )}
              <NumberField
                id="sellingFees"
                label={t.inputs.sellingFees}
                value={input.sellingFees}
                onChange={(v) => onChangeField('sellingFees', v)}
                step={100}
                prefix="£"
              />
              <NumberField
                id="annualExemptAmount"
                label={t.inputs.annualExemptAmount}
                value={input.annualExemptAmount}
                onChange={(v) => onChangeField('annualExemptAmount', v)}
                step={100}
                prefix="£"
              />
              <NumberField
                id="otherGainsInYear"
                label={t.inputs.otherGainsInYear}
                value={input.otherGainsInYear}
                onChange={(v) => onChangeField('otherGainsInYear', v)}
                step={500}
                prefix="£"
              />
            </div>
          </div>

          {/* Card 3: Private Residence Relief (PRR) Module */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-flat-card print-break-inside-avoid">
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.inputs.prrModuleTitle}
            </h2>

            {input.assetCategory === 'shares_etf' ? (
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {t.inputs.prrNotApplicableShares}
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <NumberField
                    id="totalOwnershipMonths"
                    label={t.inputs.totalOwnershipMonths}
                    value={input.totalOwnershipMonths}
                    onChange={(v) => onChangeField('totalOwnershipMonths', v)}
                    step={1}
                    min={1}
                  />
                  <NumberField
                    id="actualOccupationMonths"
                    label={t.inputs.actualOccupationMonths}
                    value={input.actualOccupationMonths}
                    onChange={(v) => onChangeField('actualOccupationMonths', v)}
                    step={1}
                    min={0}
                  />
                  <NumberField
                    id="permittedAbsenceMonths"
                    label={t.inputs.permittedAbsenceMonths}
                    value={input.permittedAbsenceMonths}
                    onChange={(v) => onChangeField('permittedAbsenceMonths', v)}
                    step={1}
                    min={0}
                  />
                  <NumberField
                    id="finalPeriodMonths"
                    label={t.inputs.finalPeriodMonths}
                    value={input.finalPeriodMonths}
                    onChange={(v) => onChangeField('finalPeriodMonths', v)}
                    step={1}
                    min={0}
                    max={36}
                  />
                </div>

                {input.actualOccupationMonths <= 0 && (
                  <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                    {t.inputs.prrNoOccupationNote}
                  </p>
                )}

                {/* PRR Visual Timeline Bar */}
                <div className="border-t border-slate-100 pt-4">
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{ width: `${occPct}%` }}
                      className="bg-[#059669]"
                      title={`${t.inputs.actualOccupationMonths}: ${result.prrEffectiveOccupationMonths}`}
                    />
                    <div
                      style={{ width: `${absPct}%` }}
                      className="bg-emerald-400"
                      title={`${t.inputs.permittedAbsenceMonths}: ${result.prrEffectiveAbsenceMonths}`}
                    />
                    <div
                      style={{ width: `${finalPct}%` }}
                      className="bg-teal-400"
                      title={`${t.inputs.finalPeriodMonths}: ${result.prrEffectiveFinalPeriodMonths}`}
                    />
                    <div
                      style={{ width: `${letPct}%` }}
                      className="bg-[#D97706]"
                      title={`${t.inputs.prrTaxableMonthsLabel}: ${result.prrNonExemptMonths}`}
                    />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                    <span className="text-[#059669] font-medium">
                      {t.inputs.prrExemptMonthsLabel}: {result.prrExemptMonths}m
                    </span>
                    <span className="text-[#D97706] font-medium">
                      {t.inputs.prrTaxableMonthsLabel}: {result.prrNonExemptMonths}m
                    </span>
                    <span className="text-slate-700 font-semibold">
                      {t.inputs.prrFractionLabel}: {formatPct(result.prrFraction * 100, 1)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Card 4: Tax-Year Split or Deferral Simulator */}
          <div
            id="timing-split"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-flat-card print-break-inside-avoid"
          >
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.inputs.timingTitle}
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <span className="block text-xs font-medium text-slate-700">{t.inputs.timingStrategy}</span>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      onChangeField('timingStrategy', 'split');
                      if (input.splitCurrentYearPct === 0 || input.splitCurrentYearPct === 100) {
                        onChangeField('splitCurrentYearPct', 50);
                      }
                    }}
                    className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                      input.timingStrategy === 'split'
                        ? 'bg-white text-[#1E40AF] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.inputs.splitMode}
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeField('timingStrategy', 'defer')}
                    className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                      input.timingStrategy === 'defer'
                        ? 'bg-white text-[#1E40AF] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.inputs.deferMode}
                  </button>
                </div>
              </div>

              {input.timingStrategy === 'split' && (
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <span>
                      {t.inputs.splitCurrentYearPct}:{' '}
                      <strong className="text-[#1E40AF]">{result.splitCurrentYearPctEffective}%</strong>
                    </span>
                    <span>
                      {t.inputs.splitNextYearPct}:{' '}
                      <strong className="text-[#059669]">
                        {100 - result.splitCurrentYearPctEffective}%
                      </strong>
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={input.splitCurrentYearPct}
                    onChange={(e) => onChangeField('splitCurrentYearPct', Number(e.target.value))}
                    aria-label={t.inputs.splitCurrentYearPct}
                    className="mt-2 w-full accent-[#1E40AF]"
                  />
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={input.useCustomNextYearIncome}
                  onChange={(e) => onChangeField('useCustomNextYearIncome', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                />
                <span>{t.inputs.useCustomNextYearIncome}</span>
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {input.useCustomNextYearIncome && (
                  <NumberField
                    id="nextYearTaxableIncome"
                    label={t.inputs.nextYearTaxableIncome}
                    value={input.nextYearTaxableIncome}
                    onChange={(v) => onChangeField('nextYearTaxableIncome', v)}
                    step={500}
                    prefix="£"
                  />
                )}
                <NumberField
                  id="nextYearAnnualExemptAmount"
                  label={t.inputs.nextYearAea}
                  value={input.nextYearAnnualExemptAmount}
                  onChange={(v) => onChangeField('nextYearAnnualExemptAmount', v)}
                  step={100}
                  prefix="£"
                />
                <NumberField
                  id="nextYearOtherGains"
                  label={t.inputs.nextYearOtherGains}
                  value={input.nextYearOtherGains}
                  onChange={(v) => onChangeField('nextYearOtherGains', v)}
                  step={500}
                  prefix="£"
                />
              </div>

              <p className="text-[11px] leading-relaxed text-slate-500">{t.inputs.propertySplitHint}</p>

              <div className="no-print border-t border-slate-100 pt-4">
                <label htmlFor="scenarioNotes" className="block text-xs font-medium text-slate-700">
                  {t.inputs.notesTitle}
                </label>
                <textarea
                  id="scenarioNotes"
                  rows={2}
                  value={input.notes}
                  onChange={(e) => onChangeField('notes', e.target.value)}
                  placeholder={t.inputs.notesPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-slate-500">{t.inputs.notesPrivacyHint}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Action Toolbar, Calculation Ledger, Comparison & SVG Charts */}
        <div className="space-y-6 lg:col-span-6">
          {/* Action Toolbar */}
          <div className="no-print rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  copied
                    ? 'border-[#059669] bg-[#059669] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? t.actions.copiedLink : t.actions.copyLink}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-[#D97706] transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.shareWhatsapp}</span>
              </a>

              <button
                type="button"
                onClick={onExportCsv}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.exportCsv}</span>
              </button>

              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.exportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onImportJsonFile(file);
                    e.target.value = '';
                  }
                }}
              />

              <button
                type="button"
                onClick={onPrint}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.printSummary}</span>
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.resetDefaults}</span>
              </button>
            </div>

            {importError && (
              <p className="mt-2.5 text-xs font-medium text-red-600" role="alert">
                {importError}
              </p>
            )}
          </div>

          {/* Calculation Ledger */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-flat-card print-break-inside-avoid">
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.breakdown.ledgerTitle}
            </h2>

            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">{t.breakdown.grossGain}</dt>
                <dd className="font-mono-tabular font-medium text-slate-900">
                  {formatGBP(result.grossGain)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">{t.breakdown.lessAllowableCosts}</dt>
                <dd className="font-mono-tabular font-medium text-slate-700">
                  −{formatGBP(result.totalAllowableCosts)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="font-semibold text-slate-900">{t.breakdown.netGainBeforePrr}</dt>
                <dd className="font-mono-tabular font-semibold text-slate-900">
                  {formatGBP(result.netGainBeforeRelief)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#059669]">{t.breakdown.lessPrrRelief}</dt>
                <dd className="font-mono-tabular font-medium text-[#059669]">
                  −{formatGBP(result.prrExemptAmount)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-700">{t.breakdown.chargeableBeforeAea}</dt>
                <dd className="font-mono-tabular font-semibold text-slate-900">
                  {formatGBP(result.chargeableGainBeforeAEA)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#059669]">{t.breakdown.lessAeaApplied}</dt>
                <dd className="font-mono-tabular font-medium text-[#059669]">
                  −{formatGBP(result.currentYear.aeaUsed)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="font-semibold text-slate-900">{t.breakdown.netTaxableGain}</dt>
                <dd className="font-mono-tabular font-semibold text-slate-900">
                  {formatGBP(result.currentYear.taxableGain)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">
                  {t.breakdown.basicRateBand} ({formatPct(result.basicRateRate * 100, 0)} on{' '}
                  <span className="tabular-nums">{formatGBP(result.currentYear.basicRatePortion)}</span>)
                </dt>
                <dd className="font-mono-tabular font-semibold text-[#1E40AF]">
                  {formatGBP(result.currentYear.basicRateTax)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">
                  {t.breakdown.higherRateBand} ({formatPct(result.higherRateRate * 100, 0)} on{' '}
                  <span className="tabular-nums">{formatGBP(result.currentYear.higherRatePortion)}</span>)
                </dt>
                <dd className="font-mono-tabular font-semibold text-[#D97706]">
                  {formatGBP(result.currentYear.higherRateTax)}
                </dd>
              </div>
              <div className="flex items-center justify-between pt-3 pb-1">
                <dt className="font-display text-base font-bold text-slate-900">
                  {t.breakdown.totalCgtPayable}
                </dt>
                <dd className="font-mono-tabular text-lg font-bold text-[#1E40AF]">
                  {formatGBP(result.currentYear.totalTax)}
                </dd>
              </div>
              <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                <dt>{t.breakdown.effectiveRate}</dt>
                <dd className="font-mono-tabular font-semibold text-slate-700">
                  {formatPct(result.effectiveRateOnChargeablePct, 1)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Timing Comparison Table */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-flat-card print-break-inside-avoid">
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.breakdown.comparisonTitle}
            </h2>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-2 text-start font-medium" />
                    <th className="py-2 text-end">{t.breakdown.scenarioSingleYear}</th>
                    <th className="py-2 text-end text-[#1E40AF]">{t.breakdown.scenarioSplitDefer}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2.5 text-slate-600">{t.breakdown.year1Tax}</td>
                    <td className="py-2.5 text-end font-mono-tabular font-medium text-slate-900">
                      {formatGBP(result.currentYear.totalTax)}
                    </td>
                    <td className="py-2.5 text-end font-mono-tabular font-medium text-slate-900">
                      {formatGBP(result.splitYear1.totalTax)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-600">{t.breakdown.year2Tax}</td>
                    <td className="py-2.5 text-end font-mono-tabular text-slate-400">£0</td>
                    <td className="py-2.5 text-end font-mono-tabular font-medium text-slate-900">
                      {formatGBP(result.splitYear2.totalTax)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-semibold text-slate-900">{t.breakdown.combinedTax}</td>
                    <td className="py-2.5 text-end font-mono-tabular font-bold text-slate-900">
                      {formatGBP(result.currentYear.totalTax)}
                    </td>
                    <td className="py-2.5 text-end font-mono-tabular font-bold text-[#1E40AF]">
                      {formatGBP(result.splitTotalTax)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-semibold text-slate-900">{t.breakdown.netSavings}</td>
                    <td colSpan={2} className="py-2.5 text-end font-mono-tabular text-base font-bold">
                      <span className={result.timingSavings > 0 ? 'text-[#059669]' : 'text-slate-700'}>
                        {result.timingSavings > 0
                          ? `−${formatGBP(result.timingSavings)}`
                          : formatGBP(result.timingSavings)}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Visual Charts & Static Schematic */}
          <VisualCharts t={t} result={result} />
        </div>
      </div>
    </section>
  );
};
