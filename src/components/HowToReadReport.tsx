import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function HowToReadReport() {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-md overflow-hidden text-sm">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
      >
        <span className="font-medium text-slate-600 text-xs uppercase tracking-wide">
          Як читати результат?
        </span>
        <ChevronDown
          size={14}
          className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-4 py-4 bg-white space-y-4 border-t border-slate-100">
          <p className="text-xs text-slate-500 leading-relaxed">
            Оцінка є попередньою і базується на відкритих картографічних даних та правилах
            скорингової моделі. Результати орієнтовні та не замінюють повноцінного бізнес-аналізу.
          </p>

          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-emerald-700 font-semibold text-xs w-40 flex-shrink-0">Рекомендовано</span>
              <span className="text-xs text-slate-500 leading-snug">
                Локація має хороший потенціал. Ключові показники в прийнятних межах.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-700 font-semibold text-xs w-40 flex-shrink-0">Потрібна обережність</span>
              <span className="text-xs text-slate-500 leading-snug">
                Є переваги та ризики. Рекомендується детальніше вивчити умови.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-red-700 font-semibold text-xs w-40 flex-shrink-0">Не рекомендовано</span>
              <span className="text-xs text-slate-500 leading-snug">
                Запуск не рекомендується без зміни бюджету, формату або локації.
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-100 pt-3">
            <strong className="text-slate-500">Показники локації</strong> — кількісні характеристики
            зони. <strong className="text-slate-500">Фактори оцінювання</strong> — синтетичні
            індикатори, що поєднують кілька показників.{' '}
            <strong className="text-slate-500">Виявлені ризики</strong> — конкретні аспекти, які
            варто врахувати перед прийняттям рішення.
          </p>
        </div>
      )}
    </div>
  );
}
