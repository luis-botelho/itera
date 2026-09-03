import type { AdventureRoute } from './route';

export interface RouteScore {
  total: number;
  objective: number;
  level: number;
  playStyle: number;
}

export interface Recommendation {
  route: AdventureRoute;
  score: RouteScore;
  reasons: string[];
  rank: number;
  isBestChoice: boolean;
}
