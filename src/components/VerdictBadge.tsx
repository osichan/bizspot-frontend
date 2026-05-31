import React from 'react';
import { Verdict } from '../types/analysis';

interface Props {
  verdict: Verdict;
  size?: 'sm' | 'md' | 'lg';
}

const CONFIG: Record<Verdict, { text: string; dot: string; label: string }> = {
  GREEN:  { text: 'text-emerald-700', dot: 'bg-emerald-500', label: 'Рекомендовано' },
  YELLOW: { text: 'text-amber-700',   dot: 'bg-amber-500',   label: 'Потрібна обережність' },
  RED:    { text: 'text-red-700',     dot: 'bg-red-500',     label: 'Не рекомендовано' },
};

const SIZE: Record<'sm' | 'md' | 'lg', { cls: string; dot: string }> = {
  sm: { cls: 'text-xs gap-1.5',  dot: 'w-1.5 h-1.5' },
  md: { cls: 'text-sm gap-1.5',  dot: 'w-2 h-2' },
  lg: { cls: 'text-base gap-2',  dot: 'w-2.5 h-2.5' },
};

export default function VerdictBadge({ verdict, size = 'md' }: Props) {
  const { text, dot, label } = CONFIG[verdict];
  const { cls, dot: dotSize } = SIZE[size];
  return (
    <span className={`inline-flex items-center font-semibold ${cls} ${text}`}>
      <span className={`rounded-full flex-shrink-0 ${dot} ${dotSize}`} />
      {label}
    </span>
  );
}
