import type { AdventureRoute } from '../domain/route';
import { routes } from './routes';

export interface RouteRepository {
  getAll(): readonly AdventureRoute[];
}

export const localRouteRepository: RouteRepository = {
  getAll: () => routes,
};

