import type { Recommendation } from '../../domain/recommendation';
import './RecommendationCard.scss';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const { route } = recommendation;

  return (
    <article className={`recommendation-card${recommendation.isBestChoice ? ' recommendation-card--best' : ''}`}>
      <div className="recommendation-card__topline">
        <span>ROTA {String(recommendation.rank).padStart(2, '0')} · {route.category}</span>
        {recommendation.isBestChoice && <strong>Melhor escolha agora</strong>}
      </div>
      <h3>{route.name}</h3>
      <p className="recommendation-card__reason">{route.baseExplanation}</p>
      <ul className="recommendation-card__reasons" aria-label="Razoes da recomendacao">
        {recommendation.reasons.map((reason) => <li key={reason}>{reason}</li>)}
      </ul>
      <dl>
        <div><dt>Foco</dt><dd>{route.focus}</dd></div>
        <div><dt>Risco</dt><dd className={`risk risk--${route.risk}`}>{route.risk}</dd></div>
        <div><dt>Requisitos</dt><dd>{route.requirements.join(' · ')}</dd></div>
        <div><dt>Proximo marco</dt><dd>{route.nextMilestone}</dd></div>
      </dl>
    </article>
  );
}
