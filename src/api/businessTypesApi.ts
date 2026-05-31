import axios from 'axios';
import { BusinessType } from '../types/businessType';

const BASE = process.env.REACT_APP_API_BASE_URL || '';

export async function fetchBusinessTypes(): Promise<BusinessType[]> {
  const { data } = await axios.get<BusinessType[]>(`${BASE}/business-types`);
  return data;
}
