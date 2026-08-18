import { ProgressSteps } from '../ProgressSteps/ProgressSteps';
import './EmptyRecommendation.scss';

export function EmptyRecommendation() {
  return (
    <aside className="empty-recommendation">
      <div className="empty-recommendation__marker" aria-hidden="true">⌖</div>
      <p className="empty-recommendation__eyebrow">SEU PROXIMO DESTINO</p>
      <h2>Uma rota feita para o seu momento.</h2>
      <p>Preencha seu perfil para comparar caminhos compativeis com seu level, estilo e objetivo.</p>
      <ProgressSteps />
      <small>Recomendacao baseada no seu perfil e em regras de compatibilidade.</small>
    </aside>
  );
}

