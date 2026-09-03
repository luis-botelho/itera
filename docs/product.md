# Produto Itera

## Visão

Itera é um companion de progressão para MMORPGs. Ele ajuda jogadores a transformar contexto de personagem, objetivo e tolerância a risco em uma sequência clara de decisões.

## Problema

Jogadores encontram guias, vídeos, planilhas e opiniões isoladas, mas precisam combinar manualmente level, vocação, conta, acesso, supplies, risco e objetivo. A consequência é indecisão ou escolha de rotas incompatíveis com o momento atual.

O Itera organiza essas variáveis e apresenta alternativas explicadas. Ele orienta decisões, mas não executa ações pelo jogador.

## Princípios

- Recomendações devem explicar seus critérios.
- Requisitos e riscos devem aparecer antes da escolha.
- A progressão deve ser organizada em próximos marcos alcançáveis.
- Dados curados e regras auditáveis vêm antes de IA generativa.
- O produto não lê memória, controla clientes ou automatiza gameplay.

> O Itera observa, organiza, recomenda, explica e conecta. Nunca joga pelo usuário.

Ficam permanentemente fora da arquitetura leitura de memória, DLL injection, interceptação ou decriptação de tráfego, automação de teclado ou mouse, macros, bots, bypass de anti-cheat e qualquer ação automática dentro do Tibia.

## Módulos planejados

- **Itera Path:** jornada personalizada e próximos objetivos.
- **Itera Routes:** comparação de hunts, tasks e rotas.
- **Itera Chronicle:** histórico de sessões, resultados e evolução.
- **Itera Guild:** comunidade, avaliações e formação de party.
- **Itera Lore:** contexto de quests, cidades e histórias.
- **Itera Companion:** conversa apoiada por dados curados e decisões explicáveis.

## MVP atual

O MVP valida o núcleo do Itera Path:

1. informar o perfil do personagem;
2. escolher um objetivo;
3. gerar um caminho;
4. comparar três rotas e entender as justificativas.

O Path Engine atual consulta um catálogo local pequeno, elimina rotas incompatíveis e ranqueia as elegíveis com regras determinísticas. Essa escolha permite validar hierarquia da informação, linguagem e confiança antes de investir em infraestrutura.

## Fora do MVP

- escolha e acompanhamento persistente de uma rota;
- registro de sessões e atualização automática de marcos;
- catálogo abrangente de conteúdo;
- API, banco e autenticação;
- integração do motor com fontes externas e persistência;
- IA explicativa;
- recursos sociais e formação de party;
- integrações com clientes de jogos;
- automação, leitura de memória ou controle do personagem.

## Critério de evolução

A próxima fase deve começar quando testes com jogadores mostrarem que o fluxo de comparação é compreensível e útil. A partir daí, o catálogo e as regras podem ganhar cobertura de conteúdo de forma incremental, sem mudar o contrato do motor.
