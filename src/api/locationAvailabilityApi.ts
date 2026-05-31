import axios from 'axios';
import { LocationAvailabilityResponse } from '../types/locationAvailability';

const BASE = process.env.REACT_APP_API_BASE_URL || '';

export async function checkLocationAvailability(
  lat: number,
  lng: number,
): Promise<LocationAvailabilityResponse> {
  const { data } = await axios.get<LocationAvailabilityResponse>(
    `${BASE}/location-availability`,
    { params: { lat, lng }, timeout: 15_000 },
  );
  return data;
}
