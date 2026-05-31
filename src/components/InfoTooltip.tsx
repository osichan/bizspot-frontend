import React, { useState, useRef, useEffect } from 'react';
import { Info } from 'lucide-react';

interface Props {
  content: string;
  size?: number;
}

export default function InfoTooltip({ content, size = 12 }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <div ref={ref} className="relative inline-flex flex-shrink-0">
      <button
        type="button"
        aria-label="Детальніше"
        className={`rounded transition-colors ${open ? 'text-brand-500' : 'text-slate-300 hover:text-slate-400'}`}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
      >
        <Info size={size} strokeWidth={2} />
      </button>

      {open && (
        <div
          className="absolute z-50 bottom-full right-0 mb-2 w-56 rounded-xl bg-slate-800 text-white text-xs p-3 shadow-xl leading-relaxed pointer-events-none"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          style={{ pointerEvents: 'auto' }}
        >
          {content}
          {/* arrow */}
          <span className="absolute bottom-[-4px] right-2.5 w-2 h-2 bg-slate-800 rotate-45 block" />
        </div>
      )}
    </div>
  );
}
