import type { Recommendation } from '../../domain/recommendation';
import './RecommendationCard.scss';

interface RecommendationCardProps {
  recommendation: Recommendation;
  position: number;
}

export function RecommendationCard({ recommendation, position }: RecommendationCardProps) {
  return (
    <article className={`recommendation-card${recommendation.isBestChoice ? ' recommendation-card--best' : ''}`}>
      <div className="recommendation-card__topline">
        <span>ROTA {String(position).padStart(2, '0')}</span>
        {recommendation.isBestChoice && <strong>Melhor escolha agora</strong>}
      </div>
      <h3>{recommendation.name}</h3>
      <p className="recommendation-card__reason">{recommendation.explanation}</p>
      <dl>
        <div><dt>Foco</dt><dd>{recommendation.focus}</dd></div>
        <div><dt>Risco</dt><dd className={`risk risk--${recommendation.risk}`}>{recommendation.risk}</dd></div>
        <div><dt>Requisitos</dt><dd>{recommendation.requirements}</dd></div>
        <div><dt>Proximo marco</dt><dd>{recommendation.nextMilestone}</dd></div>
      </dl>
    </article>
  );
}

