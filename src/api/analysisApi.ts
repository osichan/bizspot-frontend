import axios from 'axios';
import { AnalysisRequest, AnalysisResponse } from '../types/analysis';

const BASE = process.env.REACT_APP_API_BASE_URL || '';

const client = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60_000,
});

export async function analyzeLocation(req: AnalysisRequest): Promise<AnalysisResponse> {
  const { data } = await client.post<AnalysisResponse>('/analysis/analyze', req);
  return data;
}
