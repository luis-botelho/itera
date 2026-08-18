import type { Recommendation } from '../domain/recommendation';

export const mockRecommendations: Recommendation[] = [
  {
    id: 'mutated-humans-yalahar',
    name: 'Mutated Humans - Yalahar',
    focus: 'XP consistente',
    risk: 'baixo',
    requirements: 'Acesso a Yalahar',
    nextMilestone: 'Level 55',
    explanation: 'Seguranca, XP estavel e lucro moderado para Knight solo.',
    isBestChoice: true,
  },
  {
    id: 'gnomebase-upper-spike',
    name: 'Gnomebase - Upper Spike',
    focus: 'XP e bestiario',
    risk: 'medio',
    requirements: 'Acesso a Gnomebase e supplies adequadas',
    nextMilestone: 'Avancar no bestiario alvo',
    explanation: 'Uma rota para variar a rotina e evoluir o bestiario.',
    isBestChoice: false,
  },
  {
    id: 'crocodiles-port-hope',
    name: 'Crocodiles - Port Hope',
    focus: 'Task e lucro',
    risk: 'baixo',
    requirements: 'Task disponivel',
    nextMilestone: 'Concluir task',
    explanation: 'Uma alternativa para task, loot e progresso paralelo.',
    isBestChoice: false,
  },
];

