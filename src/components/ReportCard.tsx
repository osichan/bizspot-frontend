import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { AnalysisResponse, Verdict } from '../types/analysis';
import { LatLng } from './LocationMap';
import VerdictBadge from './VerdictBadge';
import MetricsGrid from './MetricsGrid';
import HowToReadReport from './HowToReadReport';

const SCORE_TEXT: Record<Verdict, string> = {
  GREEN: 'text-emerald-700',
  YELLOW: 'text-amber-700',
  RED: 'text-red-700',
};

const SCORE_BORDER: Record<Verdict, string> = {
  GREEN: 'border-emerald-500',
  YELLOW: 'border-amber-500',
  RED: 'border-red-500',
};

const VERDICT_SOURCE_LABELS: Record<string, string> = {
  score: 'за загальною оцінкою',
  budget_gate: 'обмеження за бюджетом',
  saturation_override: 'перевищення конкуренції',
  ff_hard_block: 'фінансове обмеження',
};

function formatVerdictSource(raw: string): string {
  return VERDICT_SOURCE_LABELS[raw] ?? raw;
}

interface Props {
  report: AnalysisResponse;
  businessTypeLabel: string;
  location: LatLng;
}

export default function ReportCard({ report, businessTypeLabel, location }: Props) {
  const { score, verdict, verdictSource, metrics, latentFactors, report: inner } = report;
  const { summary, risks } = inner;

  return (
    <div className="bg-white border border-slate-200 rounded-lg">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-bold text-slate-800 text-lg">Звіт попереднього аналізу</h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-500">
            <span>{businessTypeLabel}</span>
            <span className="text-slate-300">·</span>
            <span className="font-mono">{location.lat.toFixed(5)}, {location.lng.toFixed(5)}</span>
            <span className="text-slate-300">·</span>
            <span>Джерело рішення: {formatVerdictSource(verdictSource)}</span>
          </div>
        </div>
        <VerdictBadge verdict={verdict} size="lg" />
      </div>

      {/* Score + Summary */}
      <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 items-start">
        {/* Score: left-border accent, no circle */}
        <div className={`border-l-4 pl-5 ${SCORE_BORDER[verdict]}`}>
          <div className={`text-5xl font-bold leading-none ${SCORE_TEXT[verdict]}`}>
            {Math.round(score)}
          </div>
          <div className="text-sm text-slate-400 mt-1">/100</div>
          <div className="text-xs text-slate-400 mt-2 uppercase tracking-widest">
            Загальна оцінка
          </div>
        </div>

        {/* Summary */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
            Загальний висновок
          </h3>
          <p className="text-slate-700 leading-relaxed text-sm">{summary}</p>
        </div>
      </div>

      <div className="mx-6 border-t border-slate-100" />

      {/* How to read — collapsible */}
      <div className="px-6 pt-5 pb-1">
        <HowToReadReport />
      </div>

      {/* Metrics + Factors */}
      <div className="px-6 py-6">
        <MetricsGrid metrics={metrics} latentFactors={latentFactors} />
      </div>

      {/* Risks */}
      {risks && risks.length > 0 && (
        <>
          <div className="mx-6 border-t border-slate-100" />
          <div className="px-6 py-6">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
              Виявлені ризики
            </h3>
            <ul className="space-y-2.5">
              {risks.map((risk, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                  <AlertTriangle
                    size={14}
                    className="text-amber-500 flex-shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <span className="leading-relaxed">{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {/* Footer */}
      <div className="px-6 py-3 bg-slate-50 rounded-b-lg border-t border-slate-100">
        <p className="text-xs text-slate-400 text-center">
          Результат є попередньою оцінкою, сформованою на основі відкритих даних та правил
          скорингової моделі. Він не є остаточним бізнес-планом.
        </p>
      </div>
    </div>
  );
}
