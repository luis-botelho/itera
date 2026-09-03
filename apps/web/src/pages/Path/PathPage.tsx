import { useRef, useState } from 'react';
import { AppHeader } from '../../components/AppHeader/AppHeader';
import { CharacterForm } from '../../components/CharacterForm/CharacterForm';
import { EmptyRecommendation } from '../../components/EmptyRecommendation/EmptyRecommendation';
import { ProgressSteps } from '../../components/ProgressSteps/ProgressSteps';
import { RecommendationCard } from '../../components/RecommendationCard/RecommendationCard';
import { localRouteRepository } from '../../data/routeRepository';
import type { CharacterProfile } from '../../domain/character';
import { recommendRoutes } from '../../domain/pathEngine';
import type { Recommendation } from '../../domain/recommendation';
import './PathPage.scss';

interface PathResult {
  profile: CharacterProfile;
  recommendations: Recommendation[];
}

export function PathPage() {
  const [result, setResult] = useState<PathResult | null>(null);
  const resultsRef = useRef<HTMLElement>(null);

  const handleSubmit = (nextProfile: CharacterProfile) => {
    const recommendations = recommendRoutes(nextProfile, localRouteRepository.getAll());
    setResult({ profile: nextProfile, recommendations });
    window.setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  };

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="path-page">
        <section className="path-page__hero">
          <p>ITERA PATH</p>
          <h1>Descubra seu proximo passo.</h1>
          <span>Transforme seu personagem em uma jornada clara, explicada e possivel de seguir.</span>
        </section>

        <section className="path-page__planner" aria-label="Planejador de jornada">
          <CharacterForm onSubmit={handleSubmit} />
          <EmptyRecommendation />
        </section>

        {result && (
          <section className="path-page__results" ref={resultsRef} tabIndex={-1}>
            <div className="path-page__results-header">
              <div>
                <p>CAMINHO CALCULADO</p>
                <h2>Seu caminho recomendado</h2>
              </div>
              <p className="path-page__profile">
                <strong>{result.profile.name}</strong> · {result.profile.world} · {result.profile.vocation} · Level {result.profile.level}<br />
                {result.profile.accountType} · {result.profile.playStyle} · Objetivo: <strong>{result.profile.goal}</strong>
              </p>
            </div>
            <ProgressSteps />
            <p className="path-page__method">Recomendacao baseada no seu perfil e em regras de compatibilidade.</p>
            {result.recommendations.length > 0 ? (
              <div className="path-page__cards">
                {result.recommendations.map((recommendation) => (
                  <RecommendationCard
                    key={recommendation.route.id}
                    recommendation={recommendation}
                  />
                ))}
              </div>
            ) : (
              <p className="path-page__no-results" role="status">
                Nenhuma rota do catalogo atual e compativel com este perfil. Ajuste os dados para comparar outras opcoes.
              </p>
            )}
          </section>
        )}
      </main>
      <footer className="path-page__footer">ITERA · Caminhos melhores com decisoes explicadas.</footer>
    </div>
  );
}
