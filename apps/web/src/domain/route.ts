export type RiskLevel = 'baixo' | 'medio';

export interface AdventureRoute {
  id: string;
  name: string;
  focus: string;
  risk: RiskLevel;
  requirements: string;
  nextMilestone: string;
  explanation: string;
}

