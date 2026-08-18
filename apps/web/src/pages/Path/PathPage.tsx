import { useRef, useState } from 'react';
import { AppHeader } from '../../components/AppHeader/AppHeader';
import { CharacterForm } from '../../components/CharacterForm/CharacterForm';
import { EmptyRecommendation } from '../../components/EmptyRecommendation/EmptyRecommendation';
import { ProgressSteps } from '../../components/ProgressSteps/ProgressSteps';
import { RecommendationCard } from '../../components/RecommendationCard/RecommendationCard';
import { mockRecommendations } from '../../data/mockRoutes';
import type { CharacterProfile } from '../../domain/character';
import './PathPage.scss';

export function PathPage() {
  const [profile, setProfile] = useState<CharacterProfile | null>(null);
  const resultsRef = useRef<HTMLElement>(null);

  const handleSubmit = (nextProfile: CharacterProfile) => {
    setProfile(nextProfile);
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

        {profile && (
          <section className="path-page__results" ref={resultsRef} tabIndex={-1}>
            <div className="path-page__results-header">
              <div>
                <p>CAMINHO CALCULADO</p>
                <h2>Seu caminho recomendado</h2>
              </div>
              <p className="path-page__profile">
                <strong>{profile.name}</strong> · {profile.world} · {profile.vocation} · Level {profile.level}<br />
                {profile.accountType} · {profile.playStyle} · Objetivo: <strong>{profile.goal}</strong>
              </p>
            </div>
            <ProgressSteps />
            <p className="path-page__method">Recomendacao baseada no seu perfil e em regras de compatibilidade.</p>
            <div className="path-page__cards">
              {mockRecommendations.map((recommendation, index) => (
                <RecommendationCard key={recommendation.id} recommendation={recommendation} position={index + 1} />
              ))}
            </div>
          </section>
        )}
      </main>
      <footer className="path-page__footer">ITERA · Caminhos melhores com decisoes explicadas.</footer>
    </div>
  );
}

