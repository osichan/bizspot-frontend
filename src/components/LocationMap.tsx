import React, { useEffect, useRef, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  GeoJSON,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { point } from '@turf/helpers';
import booleanPointInPolygon from '@turf/boolean-point-in-polygon';
import { MapPin } from 'lucide-react';
import ukraineBoundary from '../data/ukraine-boundary.geojson';

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export interface LatLng {
  lat: number;
  lng: number;
}

// Turf Feature used for all containment checks (cast once)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const UKRAINE_FEATURE = ukraineBoundary as any;

function isInUkraine(lat: number, lng: number): boolean {
  return booleanPointInPolygon(point([lng, lat]), UKRAINE_FEATURE);
}

// maxBounds is intentionally loose — used only to resist accidental panning far away,
// not as a substitute for polygon validation.
const UKRAINE_MAX_BOUNDS: [[number, number], [number, number]] = [
  [43.5, 21.0],
  [53.0, 41.5],
];

const UKRAINE_CENTER: [number, number] = [49.0, 31.0];
const UKRAINE_ZOOM = 6;
const CITY_ZOOM = 13;

const PRESETS: { label: string; lat: number; lng: number }[] = [
  { label: 'Kyiv', lat: 50.4501, lng: 30.5234 },
  { label: 'Lviv', lat: 49.8397, lng: 24.0297 },
  { label: 'Vynnyky', lat: 49.7803, lng: 24.1167 },
  { label: 'Makariv', lat: 50.4644, lng: 29.8138 },
  { label: 'Odesa', lat: 46.4825, lng: 30.7233 },
];

// Light GeoJSON style for the Ukraine outline
const BOUNDARY_STYLE: L.PathOptions = {
  color: '#3b82f6',
  weight: 1.5,
  opacity: 0.5,
  fillColor: '#3b82f6',
  fillOpacity: 0.04,
};

interface Props {
  location: LatLng | null;
  onLocationSelect: (loc: LatLng) => void;
}

function ClickHandler({
  onSelect,
  onReject,
}: {
  onSelect: (loc: LatLng) => void;
  onReject: () => void;
}) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      if (!isInUkraine(lat, lng)) {
        onReject();
        return;
      }
      onSelect({ lat, lng });
    },
  });
  return null;
}

function MapRefCapture({ mapRef }: { mapRef: React.MutableRefObject<L.Map | null> }) {
  const map = useMap();
  useEffect(() => {
    mapRef.current = map;
  }, [map, mapRef]);
  return null;
}

export default function LocationMap({ location, onLocationSelect }: Props) {
  const mapRef = useRef<L.Map | null>(null);
  const [outsideWarning, setOutsideWarning] = useState(false);

  const handleReject = () => {
    setOutsideWarning(true);
    setTimeout(() => setOutsideWarning(false), 2500);
  };

  const handlePreset = (preset: { lat: number; lng: number }) => {
    onLocationSelect({ lat: preset.lat, lng: preset.lng });
    mapRef.current?.flyTo([preset.lat, preset.lng], CITY_ZOOM, { duration: 1 });
  };

  return (
    <div className="relative">
      <MapContainer
        center={UKRAINE_CENTER}
        zoom={UKRAINE_ZOOM}
        maxBounds={UKRAINE_MAX_BOUNDS}
        maxBoundsViscosity={0.85}
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Ukraine outline — visual guide for the allowed area */}
        <GeoJSON
          key="ukraine-boundary"
          data={UKRAINE_FEATURE}
          style={BOUNDARY_STYLE}
        />

        <ClickHandler onSelect={onLocationSelect} onReject={handleReject} />
        <MapRefCapture mapRef={mapRef} />

        {location && <Marker position={[location.lat, location.lng]} />}
      </MapContainer>

      {/* Outside-Ukraine warning */}
      {outsideWarning && (
        <div
          className="absolute bottom-16 left-1/2 -translate-x-1/2 z-[1000]
            bg-amber-50 border border-amber-300 text-amber-800 text-xs font-medium
            px-4 py-2 rounded-full shadow-lg pointer-events-none animate-fade-in
            whitespace-nowrap"
        >
          BizSpot наразі підтримує аналіз лише для локацій в Україні.
        </div>
      )}

      {/* Coordinates hint */}
      {location && !outsideWarning && (
        <div
          className="absolute bottom-16 left-1/2 -translate-x-1/2 z-[1000]
            bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-medium
            px-4 py-2 rounded-full shadow-lg border border-emerald-200
            pointer-events-none whitespace-nowrap"
        >
          <span className="text-emerald-700 font-semibold font-mono">
            {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
          </span>
          <span className="text-slate-400 ml-1.5">— натисніть, щоб змінити</span>
        </div>
      )}

      {/* Preset city buttons */}
      <div className="px-4 py-3 border-t border-slate-100 flex flex-wrap gap-2 items-center">
        <span className="text-xs text-slate-500 font-medium mr-1">Швидкий перехід:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => handlePreset(p)}
            className="px-3 py-1 text-xs rounded border border-slate-200 text-slate-600 bg-white
              hover:border-slate-400 hover:text-slate-800
              transition-colors duration-150"
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
