import React from 'react';

interface Props {
  label: string;
  value: string;
  short: string;
}

export default function MetricCard({ label, value, short }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-4">
      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
        {label}
      </div>
      <div className="text-xl font-bold text-slate-800">{value}</div>
      <p className="text-xs text-slate-400 mt-1.5 leading-snug">{short}</p>
    </div>
  );
}
