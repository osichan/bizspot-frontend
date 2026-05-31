import React, { useState, useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

import LocationMap, { LatLng } from './components/LocationMap';
import AnalysisForm from './components/AnalysisForm';
import ReportCard from './components/ReportCard';
import ErrorMessage from './components/ErrorMessage';

import { BusinessType } from './types/businessType';
import { AnalysisResponse } from './types/analysis';
import { LocationAvailabilityState } from './types/locationAvailability';
import { fetchBusinessTypes } from './api/businessTypesApi';
import { analyzeLocation } from './api/analysisApi';
import { checkLocationAvailability } from './api/locationAvailabilityApi';
import { ParsedApiError, getApiErrorMessage } from './utils/apiError';

type AnalysisState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: AnalysisResponse; location: LatLng; typeLabel: string }
  | { status: 'error'; error: ParsedApiError };

export default function App() {
  const [businessTypes, setBusinessTypes] = useState<BusinessType[]>([]);
  const [typesLoading, setTypesLoading] = useState(true);
  const [typesError, setTypesError] = useState<string | null>(null);

  const [location, setLocation] = useState<LatLng | null>(null);
  const [selectedTypeId, setSelectedTypeId] = useState<string>('');
  const [budget, setBudget] = useState<number>(50_000);

  const [locationAvailability, setLocationAvailability] = useState<LocationAvailabilityState>({
    status: 'idle',
  });
  const [analysisState, setAnalysisState] = useState<AnalysisState>({ status: 'idle' });
  const availabilityRequestId = useRef(0);

  useEffect(() => {
    fetchBusinessTypes()
      .then((types) => {
        setBusinessTypes(types);
        if (types.length > 0) setSelectedTypeId(types[0].id);
      })
      .catch(() =>
        setTypesError('Не вдалося завантажити типи бізнесу. Перевірте підключення до сервера.'),
      )
      .finally(() => setTypesLoading(false));
  }, []);

  const handleLocationSelect = async (loc: LatLng) => {
    setLocation(loc);
    setAnalysisState({ status: 'idle' });
    setLocationAvailability({ status: 'checking' });

    const requestId = ++availabilityRequestId.current;
    try {
      const result = await checkLocationAvailability(loc.lat, loc.lng);
      if (availabilityRequestId.current !== requestId) return;
      setLocationAvailability(
        result.available
          ? { status: 'available', data: result }
          : { status: 'unavailable', data: result },
      );
    } catch {
      if (availabilityRequestId.current !== requestId) return;
      setLocationAvailability({ status: 'error', message: 'Не вдалося перевірити доступність локації.' });
    }
  };

  const handleClearPin = () => {
    setLocation(null);
    setLocationAvailability({ status: 'idle' });
    setAnalysisState({ status: 'idle' });
    availabilityRequestId.current++;
  };

  const handleAnalyze = async () => {
    if (!location || locationAvailability.status !== 'available') return;
    if (!budget || budget <= 0) return;
    if (!selectedTypeId) return;

    const selectedType = businessTypes.find((t) => t.id === selectedTypeId);
    setAnalysisState({ status: 'loading' });

    try {
      const result = await analyzeLocation({
        lat: location.lat,
        lng: location.lng,
        businessType: selectedTypeId,
        budget,
      });
      setAnalysisState({
        status: 'success',
        data: result,
        location,
        typeLabel: selectedType?.label ?? selectedTypeId,
      });
      setTimeout(() => {
        document
          .getElementById('report-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setAnalysisState({ status: 'error', error: getApiErrorMessage(err) });
    }
  };

  const isAnalyzing = analysisState.status === 'loading';

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header — academic style */}
      <header className="bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">BizSpot</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Інформаційна система попереднього аналізу бізнес-ідей
            </p>
          </div>
          <span className="text-xs text-slate-400 hidden sm:block">Дипломний прототип</span>
        </div>
      </header>

      {/* Tagline */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <p className="text-sm text-slate-500 text-center">
            Оберіть локацію, тип бізнесу та бюджет для формування попередньої аналітичної оцінки.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {typesError && (
          <div className="max-w-lg mx-auto">
            <ErrorMessage message={typesError} />
          </div>
        )}

        {/* Map + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map — 2/3 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-slate-700 text-sm">Вибір локації</h2>
                  <p className="text-xs text-slate-400">
                    Оберіть точку на карті України або скористайтеся швидким переходом.
                  </p>
                </div>
                {location && (
                  <button
                    onClick={handleClearPin}
                    className="text-xs text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-2"
                  >
                    Очистити вибір
                  </button>
                )}
              </div>
              <LocationMap location={location} onLocationSelect={handleLocationSelect} />
            </div>
          </div>

          {/* Form — 1/3 */}
          <div className="lg:col-span-1">
            <AnalysisForm
              businessTypes={businessTypes}
              businessTypesLoading={typesLoading}
              selectedTypeId={selectedTypeId}
              onTypeChange={setSelectedTypeId}
              budget={budget}
              onBudgetChange={setBudget}
              location={location}
              locationAvailability={locationAvailability}
              loading={isAnalyzing}
              analysisError={analysisState.status === 'error' ? analysisState.error : null}
              onAnalyze={handleAnalyze}
            />
          </div>
        </div>

        {/* Loading state */}
        {isAnalyzing && (
          <div className="bg-white rounded-lg border border-slate-200 px-8 py-10 flex flex-col items-center gap-3">
            <Loader2 size={24} className="animate-spin text-slate-500" strokeWidth={1.5} />
            <div className="text-center">
              <p className="text-sm font-medium text-slate-700">Формуємо аналітичний звіт…</p>
              <p className="text-xs text-slate-400 mt-1">Процес може тривати до 30 секунд.</p>
            </div>
          </div>
        )}

        {/* Report */}
        {analysisState.status === 'success' && (
          <div id="report-section">
            <ReportCard
              report={analysisState.data}
              businessTypeLabel={analysisState.typeLabel}
              location={analysisState.location}
            />
          </div>
        )}
      </main>

      <footer className="mt-12 py-5 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} BizSpot — Дипломний прототип інформаційної системи
          </p>
          <p className="text-xs text-slate-400 text-center sm:text-right max-w-sm">
            Результати є попередньою оцінкою на основі відкритих даних. Не є офіційним бізнес-висновком.
          </p>
        </div>
      </footer>
    </div>
  );
}
