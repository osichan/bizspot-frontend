export type Verdict = 'GREEN' | 'YELLOW' | 'RED';

export interface AnalysisRequest {
  lat: number;
  lng: number;
  businessType: string;
  budget: number;
}

export interface Metrics {
  demand?: number;
  marketCapacity?: number;
  rent?: number;
  budget?: number;
  runway?: number;
  monthlyBurn?: number;
  [key: string]: number | string | boolean | null | undefined;
}

export interface LatentFactors {
  marketAttractiveness?: number;
  financialFeasibility?: number;
  riskLevel?: number;
  [key: string]: number | string | boolean | null | undefined;
}

export interface Report {
  paybackMonths?: string | number;
  risks: string[];
  summary: string;
}

export interface AnalysisResponse {
  score: number;
  verdict: Verdict;
  verdictSource: string;
  metrics: Metrics;
  latentFactors: LatentFactors;
  report: Report;
}
