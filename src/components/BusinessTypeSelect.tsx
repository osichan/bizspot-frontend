import React from 'react';
import { BusinessType } from '../types/businessType';
import LoadingState from './LoadingState';

interface Props {
  types: BusinessType[];
  loading: boolean;
  selectedId: string;
  onChange: (id: string) => void;
}

export default function BusinessTypeSelect({ types, loading, selectedId, onChange }: Props) {
  const selected = types.find((t) => t.id === selectedId);

  if (loading) {
    return <LoadingState message="Завантажуємо типи бізнесу…" />;
  }

  return (
    <div className="flex flex-col gap-1.5">
      <select
        id="businessType"
        value={selectedId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700
          bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
          transition-shadow appearance-none cursor-pointer"
      >
        {types.map((t) => (
          <option key={t.id} value={t.id}>
            {t.label}
          </option>
        ))}
      </select>

      {selected?.description && (
        <p className="text-xs text-slate-400 leading-snug px-1">{selected.description}</p>
      )}

      {selected?.minBudget != null && (
        <p className="text-xs text-slate-400 px-1">
          Мінімальний бюджет:{' '}
          <span className="font-medium text-slate-500">
            ${selected.minBudget.toLocaleString()}
          </span>
        </p>
      )}
    </div>
  );
}
