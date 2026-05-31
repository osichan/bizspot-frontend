import React from 'react';
import { AlertTriangle, AlertCircle } from 'lucide-react';

interface Props {
  title?: string;
  message: string;
  detail?: string;
  variant?: 'error' | 'warning';
}

export default function ErrorMessage({
  title,
  message,
  detail,
  variant = 'error',
}: Props) {
  const isWarning = variant === 'warning';
  const Icon = isWarning ? AlertCircle : AlertTriangle;
  const styles = isWarning
    ? { wrap: 'bg-amber-50 border-amber-200', icon: 'text-amber-500', title: 'text-amber-800', text: 'text-amber-700' }
    : { wrap: 'bg-red-50 border-red-200', icon: 'text-red-500', title: 'text-red-800', text: 'text-red-700' };

  return (
    <div className={`border rounded-xl px-4 py-3 ${styles.wrap}`}>
      <div className="flex gap-2.5 items-start">
        <Icon size={15} className={`flex-shrink-0 mt-0.5 ${styles.icon}`} strokeWidth={2} />
        <div className="flex flex-col gap-0.5 min-w-0">
          {title && (
            <p className={`text-sm font-semibold leading-snug ${styles.title}`}>{title}</p>
          )}
          <p className={`text-sm leading-relaxed ${styles.text}`}>{message}</p>
          {detail && (
            <p className="text-xs text-slate-400 mt-1 leading-snug">{detail}</p>
          )}
        </div>
      </div>
    </div>
  );
}
