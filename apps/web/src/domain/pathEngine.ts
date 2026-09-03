import type { CharacterProfile } from './character';
import type { Recommendation, RouteScore } from './recommendation';
import type { AdventureRoute } from './route';

const SCORE_WEIGHTS = {
  objectiveMatch: 50,
  levelRangeBase: 20,
  levelRangeCenterBonus: 10,
  openEndedLevel: 20,
  preferredPlayStyle: 20,
  compatiblePlayStyle: 10,
} as const;

function scoreLevelFit(profile: CharacterProfile, route: AdventureRoute): number {
  if (profile.level < route.minLevel) return 0;
  if (route.maxRecommendedLevel === undefined) return SCORE_WEIGHTS.openEndedLevel;
  if (profile.level > route.maxRecommendedLevel) return 0;

  const halfRange = (route.maxRecommendedLevel - route.minLevel) / 2;
  if (halfRange === 0) return SCORE_WEIGHTS.levelRangeBase + SCORE_WEIGHTS.levelRangeCenterBonus;

  const distanceFromEdge = Math.min(
    profile.level - route.minLevel,
    route.maxRecommendedLevel - profile.level,
  );
  const centerFit = Math.min(1, distanceFromEdge / halfRange);

  return SCORE_WEIGHTS.levelRangeBase + Math.round(SCORE_WEIGHTS.levelRangeCenterBonus * centerFit);
}

export function isRouteEligible(profile: CharacterProfile, route: AdventureRoute): boolean {
  const isWithinLevelRange = profile.level >= route.minLevel
    && (route.maxRecommendedLevel === undefined || profile.level <= route.maxRecommendedLevel);

  return isWithinLevelRange
    && route.compatibleVocations.includes(profile.vocation)
    && route.compatibleAccountTypes.includes(profile.accountType)
    && route.compatiblePlayStyles.includes(profile.playStyle);
}

export function scoreRoute(profile: CharacterProfile, route: AdventureRoute): RouteScore {
  const objective = route.goals.includes(profile.goal) ? SCORE_WEIGHTS.objectiveMatch : 0;
  const level = scoreLevelFit(profile, route);
  const playStyle = route.preferredPlayStyles.includes(profile.playStyle)
    ? SCORE_WEIGHTS.preferredPlayStyle
    : SCORE_WEIGHTS.compatiblePlayStyle;

  return {
    total: objective + level + playStyle,
    objective,
    level,
    playStyle,
  };
}

function buildReasons(profile: CharacterProfile, score: RouteScore): string[] {
  const reasons = [
    `Level ${profile.level} dentro da faixa recomendada da rota.`,
    `${profile.vocation} e compativel com este conteudo.`,
    `Disponivel para ${profile.accountType}.`,
  ];

  if (score.objective > 0) {
    reasons.push(`Atende diretamente ao objetivo ${profile.goal}.`);
  }

  reasons.push(
    score.playStyle === SCORE_WEIGHTS.preferredPlayStyle
      ? `Especialmente adequada para jogar em ${profile.playStyle}.`
      : `Compativel com o estilo ${profile.playStyle}.`,
  );

  return reasons;
}

export function recommendRoutes(
  profile: CharacterProfile,
  candidateRoutes: readonly AdventureRoute[],
  limit = 3,
): Recommendation[] {
  return candidateRoutes
    .filter((route) => isRouteEligible(profile, route))
    .map((route) => {
      const score = scoreRoute(profile, route);
      return { route, score, reasons: buildReasons(profile, score) };
    })
    .sort((first, second) => second.score.total - first.score.total || first.route.name.localeCompare(second.route.name))
    .slice(0, Math.max(0, limit))
    .map((recommendation, index) => ({
      ...recommendation,
      rank: index + 1,
      isBestChoice: index === 0,
    }));
}
