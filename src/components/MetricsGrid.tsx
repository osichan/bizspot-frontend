import React from 'react';
import { Metrics, LatentFactors } from '../types/analysis';
import MetricCard from './MetricCard';

interface MetricDef {
  key: string;
  label: string;
  format: (v: number) => string;
  short: string;
}

function pct(v: number): string {
  return `${Math.round(v * 100)}%`;
}
function usd(v: number): string {
  return `$${Math.round(v).toLocaleString()}`;
}

const METRIC_DEFS: MetricDef[] = [
  {
    key: 'demand',
    label: 'Попит',
    format: pct,
    short: 'Оцінка потенційного локального попиту для вибраного типу бізнесу.',
  },
  {
    key: 'marketCapacity',
    label: 'Конкуренція',
    format: pct,
    short: 'Рівень насиченості подібними бізнесами у вибраній зоні. Нижче — менший тиск.',
  },
  {
    key: 'rent',
    label: 'Оренда',
    format: pct,
    short: 'Наскільки середня оренда прийнятна в межах вказаного бюджету.',
  },
  {
    key: 'budget',
    label: 'Бюджет',
    format: pct,
    short: 'Відповідність бюджету мінімальним вимогам для цього типу бізнесу.',
  },
  {
    key: 'runway',
    label: 'Запас бюджету',
    format: (v) => `${v.toFixed(1)} міс.`,
    short: 'Орієнтовна кількість місяців, які покриває вказаний бюджет.',
  },
  {
    key: 'monthlyBurn',
    label: 'Щомісячні витрати',
    format: usd,
    short: 'Приблизні базові витрати на місяць: оренда та оплата праці.',
  },
];

const FACTOR_DEFS: MetricDef[] = [
  {
    key: 'marketAttractiveness',
    label: 'Привабливість ринку',
    format: pct,
    short: 'Синтетична оцінка попиту та конкурентного середовища у зоні.',
  },
  {
    key: 'financialFeasibility',
    label: 'Фінансова доцільність',
    format: pct,
    short: 'Оцінка реалістичності запуску з урахуванням бюджету та витрат.',
  },
  {
    key: 'riskLevel',
    label: 'Рівень ризику',
    format: pct,
    short: 'Агрегований ризик: фінансовий, конкурентний, ринковий. Нижче — безпечніше.',
  },
];

interface Props {
  metrics: Metrics;
  latentFactors: LatentFactors;
}

export default function MetricsGrid({ metrics, latentFactors }: Props) {
  const metricEntries = METRIC_DEFS.filter(
    (d) => metrics[d.key] !== undefined && metrics[d.key] !== null,
  );
  const factorEntries = FACTOR_DEFS.filter(
    (d) => latentFactors[d.key] !== undefined && latentFactors[d.key] !== null,
  );

  return (
    <div className="space-y-6">
      {metricEntries.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
            Показники локації
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {metricEntries.map(({ key, label, format, short }) => (
              <MetricCard
                key={key}
                label={label}
                value={format(metrics[key] as number)}
                short={short}
              />
            ))}
          </div>
        </div>
      )}

      {factorEntries.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
            Фактори оцінювання
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {factorEntries.map(({ key, label, format, short }) => (
              <MetricCard
                key={key}
                label={label}
                value={format(latentFactors[key] as number)}
                short={short}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
