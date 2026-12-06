import React from 'react';
import { TranslationSchema } from '../i18n/types';
import { formatGBP, formatPct, UkCgtCalculationResult } from '../utils/ukCapGainsEngine';

interface VisualChartsProps {
  t: TranslationSchema;
  result: UkCgtCalculationResult;
}

export const UkCapGainsCueSvg: React.FC<{ t: TranslationSchema; result: UkCgtCalculationResult }> = ({
  t,
  result,
}) => {
  const nodes = [
    { x: 14, label: t.charts.stepProceeds, val: formatGBP(result.grossGain), color: '#1E40AF', bg: '#EFF6FF' },
    { x: 140, label: t.charts.stepCosts, val: `−${formatGBP(result.totalAllowableCosts)}`, color: '#475569', bg: '#F1F5F9' },
    { x: 266, label: t.charts.stepPrr, val: `−${formatGBP(result.prrExemptAmount)}`, color: '#059669', bg: '#ECFDF5' },
    { x: 392, label: t.charts.stepAea, val: `−${formatGBP(result.currentYear.aeaUsed)}`, color: '#059669', bg: '#ECFDF5' },
    { x: 518, label: t.charts.stepBands, val: formatGBP(result.currentYear.totalTax), color: '#D97706', bg: '#FFFBEB' },
    { x: 644, label: t.charts.stepTiming, val: formatGBP(result.splitTotalTax), color: '#1E40AF', bg: '#EFF6FF' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-flat-card print-break-inside-avoid">
      <div className="mb-3">
        <h3 className="font-display text-sm font-semibold text-slate-900">{t.charts.schematicTitle}</h3>
        <p className="text-xs text-slate-500">{t.charts.schematicSubtitle}</p>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 772 108"
          className="h-auto w-full min-w-[600px]"
          role="img"
          aria-label={t.charts.schematicTitle}
        >
          <defs>
            <marker
              id="ukcgt-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
            </marker>
          </defs>

          {nodes.map((node, i) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y={14}
                width={112}
                height={78}
                rx={10}
                fill={node.bg}
                stroke={node.color}
                strokeOpacity={0.35}
                strokeWidth={1.2}
              />
              <text
                x={node.x + 56}
                y={38}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={600}
                fill="#334155"
              >
                {node.label.length > 18 ? `${node.label.slice(0, 17)}…` : node.label}
              </text>
              <text
                x={node.x + 56}
                y={66}
                textAnchor="middle"
                fontSize={13}
                fontWeight={700}
                fill={node.color}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {node.val}
              </text>
              {i < nodes.length - 1 && (
                <line
                  x1={node.x + 114}
                  y1={53}
                  x2={node.x + 124}
                  y2={53}
                  stroke="#94A3B8"
                  strokeWidth={1.5}
                  markerEnd="url(#ukcgt-arrow)"
                />
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export const VisualCharts: React.FC<VisualChartsProps> = ({ t, result }) => {
  const grossPositive = Math.max(0, result.grossGain);
  const netKeptAfterTax = Math.max(
    0,
    grossPositive -
      result.totalAllowableCosts -
      result.prrExemptAmount -
      result.currentYear.aeaUsed -
      result.currentYear.totalTax
  );

  const segments = [
    { key: 'costs', label: t.charts.legendCosts, value: Math.min(grossPositive, result.totalAllowableCosts), color: '#64748B' },
    { key: 'prr', label: t.charts.legendPrr, value: result.prrExemptAmount, color: '#059669' },
    { key: 'aea', label: t.charts.legendAea, value: result.currentYear.aeaUsed, color: '#34D399' },
    { key: 'basic', label: t.charts.legendBasicTax, value: result.currentYear.basicRateTax, color: '#1E40AF' },
    { key: 'higher', label: t.charts.legendHigherTax, value: result.currentYear.higherRateTax, color: '#D97706' },
    { key: 'kept', label: t.charts.legendNetKept, value: netKeptAfterTax, color: '#CBD5E1' },
  ];

  const totalSegmentSum = segments.reduce((acc, s) => acc + Math.max(0, s.value), 0) || 1;
  const barWidth = 520;
  let runningX = 0;

  const maxTimingTax = Math.max(result.currentYear.totalTax, result.splitTotalTax, 1);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 print-flat-card print-break-inside-avoid">
        <h3 className="font-display text-base font-semibold text-slate-900">{t.charts.visualTitle}</h3>

        {/* Stacked Allocation Bar */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-600">
            <span>{t.charts.waterfallTitle}</span>
            <span className="font-mono-tabular font-semibold text-slate-900">
              {formatGBP(Math.max(0, result.grossGain))}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${barWidth} 36`}
            className="h-9 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
            role="img"
            aria-label={t.charts.waterfallTitle}
          >
            {segments.map((seg) => {
              const w = grossPositive > 0 ? (Math.max(0, seg.value) / totalSegmentSum) * barWidth : 0;
              const x = runningX;
              runningX += w;
              if (w <= 0.5) return null;
              return (
                <rect key={seg.key} x={x} y={0} width={w} height={36} fill={seg.color}>
                  <title>{`${seg.label}: ${formatGBP(seg.value)}`}</title>
                </rect>
              );
            })}
          </svg>

          {/* Clean unboxed legend grid */}
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
            {segments.map((seg) => {
              const pct = grossPositive > 0 ? (seg.value / grossPositive) * 100 : 0;
              return (
                <div key={seg.key} className="flex items-center justify-between border-b border-slate-100 py-1 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-600 truncate">
                    <span
                      className="inline-block h-2.5 w-2.5 shrink-0 rounded-xs"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{seg.label}</span>
                  </span>
                  <span className="font-mono-tabular font-medium text-slate-900 ms-2 shrink-0">
                    {formatGBP(seg.value)} ({formatPct(pct, 0)})
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timing Comparison Bar Chart */}
        <div className="mt-6 border-t border-slate-200 pt-5">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-600">
            <span className="font-medium text-slate-800">{t.charts.timingChartTitle}</span>
            <span
              className={`font-mono-tabular font-semibold ${
                result.timingSavings > 0 ? 'text-[#059669]' : 'text-slate-700'
              }`}
            >
              {result.timingSavings > 0
                ? `−${formatGBP(result.timingSavings)}`
                : formatGBP(result.timingSavings)}
            </span>
          </div>

          <svg viewBox="0 0 520 96" className="h-auto w-full" role="img" aria-label={t.charts.timingChartTitle}>
            {/* Row 1: Single Year */}
            <text x={0} y={18} fontSize={11} fontWeight={600} fill="#334155">
              {t.breakdown.scenarioSingleYear}
            </text>
            <rect x={0} y={24} width={400} height={18} rx={4} fill="#F1F5F9" />
            <rect
              x={0}
              y={24}
              width={Math.max(2, (result.currentYear.totalTax / maxTimingTax) * 400)}
              height={18}
              rx={4}
              fill="#D97706"
            />
            <text
              x={412}
              y={37}
              fontSize={12}
              fontWeight={700}
              fill="#0F172A"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {formatGBP(result.currentYear.totalTax)}
            </text>

            {/* Row 2: Split / Defer */}
            <text x={0} y={64} fontSize={11} fontWeight={600} fill="#334155">
              {t.breakdown.scenarioSplitDefer}
            </text>
            <rect x={0} y={70} width={400} height={18} rx={4} fill="#F1F5F9" />
            <rect
              x={0}
              y={70}
              width={Math.max(2, (result.splitYear1.totalTax / maxTimingTax) * 400)}
              height={18}
              rx={4}
              fill="#1E40AF"
            />
            <rect
              x={(result.splitYear1.totalTax / maxTimingTax) * 400}
              y={70}
              width={Math.max(0, (result.splitYear2.totalTax / maxTimingTax) * 400)}
              height={18}
              rx={4}
              fill="#059669"
            />
            <text
              x={412}
              y={83}
              fontSize={12}
              fontWeight={700}
              fill={result.timingSavings > 0 ? '#059669' : '#0F172A'}
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {formatGBP(result.splitTotalTax)}
            </text>
          </svg>
        </div>
      </div>

      <UkCapGainsCueSvg t={t} result={result} />
    </div>
  );
};
