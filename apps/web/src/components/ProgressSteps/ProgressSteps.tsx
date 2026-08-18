import './ProgressSteps.scss';

const steps = ['Perfil', 'Objetivo', 'Rota', 'Proximo marco'];

export function ProgressSteps() {
  return (
    <ol className="progress-steps" aria-label="Etapas do caminho">
      {steps.map((step, index) => (
        <li key={step}>
          <span>{index + 1}</span>
          <strong>{step}</strong>
        </li>
      ))}
    </ol>
  );
}

