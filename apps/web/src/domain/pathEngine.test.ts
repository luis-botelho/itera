import { describe, expect, it } from 'vitest';
import { localRouteRepository } from '../data/routeRepository';
import type { CharacterProfile } from './character';
import { isRouteEligible, recommendRoutes } from './pathEngine';

const routes = localRouteRepository.getAll();

const profile: CharacterProfile = {
  name: 'Test Knight',
  world: 'Yonabra',
  vocation: 'Knight',
  level: 50,
  accountType: 'Premium Account',
  playStyle: 'Solo',
  goal: 'XP',
};

function routeById(id: string) {
  const route = routes.find((candidate) => candidate.id === id);
  if (!route) throw new Error(`Rota de teste nao encontrada: ${id}`);
  return route;
}

describe('isRouteEligible', () => {
  it('exclui uma rota exclusiva de Paladin para Knight', () => {
    expect(isRouteEligible(profile, routeById('drillworms-kazordoon'))).toBe(false);
  });

  it('exclui uma rota quando o level esta abaixo do minimo', () => {
    expect(isRouteEligible({ ...profile, level: 49 }, routeById('gnomebase-upper-spike'))).toBe(false);
  });

  it('exclui conteudo Premium para Free Account', () => {
    expect(isRouteEligible({ ...profile, accountType: 'Free Account' }, routeById('mutated-humans-yalahar'))).toBe(false);
  });

  it('exclui uma rota incompativel com o estilo de jogo', () => {
    expect(isRouteEligible({ ...profile, playStyle: 'Party' }, routeById('mutated-humans-yalahar'))).toBe(false);
  });
});

describe('recommendRoutes', () => {
  it('ranqueia a rota alinhada a XP acima de uma rota focada apenas em lucro', () => {
    const recommendations = recommendRoutes(profile, [
      routeById('stonerefiners-venore'),
      routeById('mutated-humans-yalahar'),
    ]);

    expect(recommendations.map(({ route }) => route.id)).toEqual([
      'mutated-humans-yalahar',
      'stonerefiners-venore',
    ]);
    expect(recommendations[0].score.objective).toBeGreaterThan(recommendations[1].score.objective);
    expect(recommendations[0].isBestChoice).toBe(true);
  });

  it('nao retorna todo o catalogo para Knight level 50 Premium Solo com objetivo XP', () => {
    const recommendations = recommendRoutes(profile, routes);
    const ids = recommendations.map(({ route }) => route.id);

    expect(recommendations).toHaveLength(3);
    expect(recommendations.length).toBeLessThan(routes.length);
    expect(ids).not.toContain('crocodiles-port-hope');
    expect(ids).not.toContain('drillworms-kazordoon');
    expect(ids).not.toContain('roaring-lions-darashia');
  });
});
