import type { AdventureRoute } from './route';

export interface Recommendation extends AdventureRoute {
  isBestChoice: boolean;
}

