import React from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { BusinessType } from '../types/businessType';
import { LocationAvailabilityResponse, LocationAvailabilityState } from '../types/locationAvailability';
import { ParsedApiError } from '../utils/apiError';
import { LatLng } from './LocationMap';
import BusinessTypeSelect from './BusinessTypeSelect';
import ErrorMessage from './ErrorMessage';

function getUnavailableText(data: LocationAvailabilityResponse): { title: string; message: string } {
  if (data.reason === 'restricted_safety_area') {
    return {
      title: 'Аналіз недоступний для вибраної локації',
      message:
        'Стандартна оцінка бізнес-ідеї для цієї території недоступна через обмежену надійність ринкових даних та безпекові ризики.',
    };
  }
  if (data.reason === 'outside_ukraine') {
    return {
      title: 'Локація поза межами України',
      message: 'Система підтримує аналіз лише для локацій в Україні.',
    };
  }
  return {
    title: 'Аналіз недоступний',
    message: data.message || 'Для вибраної локації аналіз тимчасово недоступний.',
  };
}

interface Props {
  businessTypes: BusinessType[];
  businessTypesLoading: boolean;
  selectedTypeId: string;
  onTypeChange: (id: string) => void;
  budget: number;
  onBudgetChange: (val: number) => void;
  location: LatLng | null;
  locationAvailability: LocationAvailabilityState;
  loading: boolean;
  analysisError: ParsedApiError | null;
  onAnalyze: () => void;
}

export default function AnalysisForm({
  businessTypes,
  businessTypesLoading,
  selectedTypeId,
  onTypeChange,
  budget,
  onBudgetChange,
  location,
  locationAvailability,
  loading,
  analysisError,
  onAnalyze,
}: Props) {
  const canAnalyze =
    !!location &&
    locationAvailability.status === 'available' &&
    !!selectedTypeId &&
    budget > 0 &&
    !businessTypesLoading &&
    !loading;

  return (
    <div className="bg-white border border-slate-200 rounded-lg h-full flex flex-col">
      <div className="px-5 py-4 border-b border-slate-200">
        <h2 className="font-semibold text-slate-700">Параметри аналізу</h2>
        <p className="text-sm text-slate-400 mt-0.5">
          Вкажіть основні вхідні дані для розрахунку.
        </p>
      </div>

      <div className="px-5 py-4 flex flex-col gap-5 flex-1">
        {/* Location */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
            Вибрана локація
          </label>
          {!location ? (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-md px-4 py-3">
              <span className="text-sm text-slate-400">Локацію не вибрано</span>
              <p className="text-xs text-slate-400 mt-1">
                Натисніть на карту або скористайтесь швидким переходом
              </p>
            </div>
          ) : (
            <div className="rounded-md border border-slate-200 overflow-hidden">
              {/* Coordinates */}
              <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5">
                <span className="text-xs font-mono text-slate-600">
                  {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                </span>
              </div>

              {/* Availability status */}
              {locationAvailability.status === 'checking' && (
                <div className="px-4 py-2.5 flex items-center gap-2 text-slate-500 bg-white">
                  <Loader2 size={13} className="animate-spin flex-shrink-0" />
                  <span className="text-xs">Перевіряємо доступність…</span>
                </div>
              )}

              {locationAvailability.status === 'available' && (
                <div className="px-4 py-2.5 flex items-center gap-2 bg-emerald-50">
                  <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" strokeWidth={2} />
                  <span className="text-xs font-medium text-emerald-700">
                    Доступно для аналізу
                    {locationAvailability.data.settlement
                      ? ` · ${locationAvailability.data.settlement}`
                      : locationAvailability.data.region
                        ? ` · ${locationAvailability.data.region}`
                        : ''}
                  </span>
                </div>
              )}

              {locationAvailability.status === 'unavailable' && (() => {
                const { title, message } = getUnavailableText(locationAvailability.data);
                return (
                  <div className="px-4 py-3 bg-amber-50 border-t border-amber-200 flex flex-col gap-0.5">
                    <p className="text-xs font-semibold text-amber-800 leading-snug">{title}</p>
                    <p className="text-xs text-amber-700 leading-snug">{message}</p>
                  </div>
                );
              })()}

              {locationAvailability.status === 'error' && (
                <div className="px-4 py-2.5 bg-red-50 border-t border-red-100">
                  <p className="text-xs text-red-700">{locationAvailability.message}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Business type */}
        <div>
          <label
            htmlFor="businessType"
            className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2"
          >
            Тип бізнесу
          </label>
          <BusinessTypeSelect
            types={businessTypes}
            loading={businessTypesLoading}
            selectedId={selectedTypeId}
            onChange={onTypeChange}
          />
        </div>

        {/* Budget */}
        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2"
          >
            Бюджет, USD
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm select-none">
              $
            </span>
            <input
              id="budget"
              type="number"
              min={1000}
              step={1000}
              value={budget}
              onChange={(e) => onBudgetChange(Number(e.target.value))}
              className="w-full border border-slate-200 rounded-md pl-8 pr-4 py-2.5 text-sm text-slate-700
                focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
                transition-shadow"
              placeholder="50000"
            />
          </div>
          {budget > 0 && (
            <p className="text-xs text-slate-400 mt-1.5">
              Бюджет:{' '}
              <span className="font-medium text-slate-600">${budget.toLocaleString()}</span>
            </p>
          )}
        </div>

        {/* Analysis error */}
        {analysisError && (
          <ErrorMessage
            title={analysisError.title}
            message={analysisError.message}
            detail={analysisError.detail}
            variant={
              analysisError.type === 'location_unavailable' ||
              analysisError.type === 'service_unavailable'
                ? 'warning'
                : 'error'
            }
          />
        )}

        <div className="flex-1" />

        {/* Submit button */}
        <button
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className={`w-full py-2.5 rounded-md font-semibold text-sm transition-colors duration-150 flex items-center justify-center gap-2
            ${
              canAnalyze
                ? 'bg-slate-800 hover:bg-slate-700 text-white'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
        >
          {loading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Формуємо звіт…
            </>
          ) : (
            'Сформувати звіт'
          )}
        </button>

        {!location && !loading && (
          <p className="text-center text-xs text-slate-400 -mt-2">
            Спочатку виберіть локацію на карті
          </p>
        )}
        {location && locationAvailability.status === 'unavailable' && !loading && (
          <p className="text-center text-xs text-amber-600 -mt-2">
            Аналіз для цієї локації недоступний
          </p>
        )}
      </div>
    </div>
  );
}
