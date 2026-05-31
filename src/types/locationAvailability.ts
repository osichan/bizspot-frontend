export interface LocationAvailabilityResponse {
  available: boolean;
  reason: string | null;
  message: string | null;
  country: string | null;
  countryCode: string | null;
  region: string | null;
  district: string | null;
  settlement: string | null;
}

export type LocationAvailabilityState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'available'; data: LocationAvailabilityResponse }
  | { status: 'unavailable'; data: LocationAvailabilityResponse }
  | { status: 'error'; message: string };
