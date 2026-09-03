import type { AccountType, Goal, PlayStyle, Vocation } from './character';

export type RiskLevel = 'baixo' | 'medio' | 'alto';
export type RouteCategory = 'Hunt' | 'Task' | 'Exploracao';

export interface AdventureRoute {
  id: string;
  name: string;
  category: RouteCategory;
  focus: string;
  minLevel: number;
  maxRecommendedLevel?: number;
  compatibleVocations: readonly Vocation[];
  compatibleAccountTypes: readonly AccountType[];
  compatiblePlayStyles: readonly PlayStyle[];
  preferredPlayStyles: readonly PlayStyle[];
  goals: readonly Goal[];
  risk: RiskLevel;
  requirements: readonly string[];
  nextMilestone: string;
  baseExplanation: string;
}
