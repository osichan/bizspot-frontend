export interface BusinessType {
  id: string;
  label: string;
  description: string;
  minBudget: number;
  baseCompetitorRadius: number;
  osmTags: string[];
}
