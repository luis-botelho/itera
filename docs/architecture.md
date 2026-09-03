# Arquitetura do Itera

## Objetivo

A arquitetura atual entrega uma vertical web completa com o menor número de camadas necessário. Ela mantém limites claros para que API, persistência e regras compartilhadas sejam adicionadas depois, sem fingir que esses serviços já existem.

## Web atual

`apps/web` concentra a única aplicação executável:

- React para composição da interface;
- TypeScript em modo estrito;
- Vite como servidor de desenvolvimento e bundler;
- Sass com estilos co-localizados por página e componente;
- React Router DOM para a rota `/` e evolução de navegação;
- React Hook Form + Zod para estado e validação do formulário.

Os componentes recebem dados tipados e não conhecem a origem do catálogo. `src/data` contém as rotas candidatas e uma implementação local de `RouteRepository`; `src/domain` contém tipos, elegibilidade, score, recomendação e testes puros.

## Monorepo

O repositório usa `pnpm workspaces` para organizar `apps/*` e `packages/*`. Turborepo não foi incluído porque há apenas uma aplicação executável; pipelines e cache remoto ainda não compensariam a complexidade operacional.

Responsabilidades reservadas:

- `apps/api`: API Fastify futura;
- `packages/domain`: regras compartilhadas e independentes de framework;
- `packages/contracts`: contratos versionados entre web e API;
- `packages/ui`: componentes realmente compartilhados quando surgir reutilização.

## Fluxo atual

```text
Formulário React
    ↓
React Hook Form + Zod
    ↓
CharacterProfile
    ↓
Route Repository local
    ↓
Path Engine
    ├── Eligibility Rules
    └── Deterministic Score
    ↓
Recommendation[]
    ↓
PathPage → Recommendation Cards
```

Elegibilidade considera level, vocação, tipo de conta e estilo. O ranking atribui pesos explícitos à correspondência de objetivo, adequação de level e preferência de estilo. Cada resultado inclui score, posição e razões legíveis. Não há chamadas de rede, persistência ou IA no MVP atual.

## Arquitetura futura

```text
Web React
    ↓ HTTPS / JSON
API Fastify + Zod
    ↓
Recommendation Service
    ├── Domain Rules Engine em TypeScript
    └── Prisma → PostgreSQL
```

Fastify + Zod formarão o limite HTTP. PostgreSQL + Prisma serão introduzidos quando entidades, consultas e ciclo de vida dos dados estiverem definidos pela validação do produto.

A autenticação será avaliada entre Supabase Auth e Clerk. A decisão permanece pendente porque ainda não existem requisitos validados de identidade, comunidade ou organizações.

## Recomendação e IA

O primeiro motor real será composto por regras TypeScript determinísticas, auditáveis e testáveis. Ele deverá retornar tanto a compatibilidade quanto os motivos usados na decisão.

Essa primeira implementação já estabelece o contrato do motor e uma implementação local de `RouteRepository`. Uma futura implementação sobre API/PostgreSQL poderá substituir o catálogo sem levar regras para os componentes React.

Uma camada posterior poderá usar RAG sobre conteúdo curado para contextualizar e explicar rotas. Não haverá fine-tuning no início, e a IA não substituirá as regras de segurança, acesso e compatibilidade.

## Segurança do produto

> O Itera observa, organiza, recomenda, explica e conecta. Nunca joga pelo usuário.

Leitura de memória, DLL injection, interceptação ou decriptação de tráfego, automação de teclado ou mouse, macros, bots, bypass de anti-cheat e ações automáticas dentro do Tibia não pertencem à arquitetura.

TibiaData, normalização de personagem, fontes externas de conhecimento e um companion desktop com Tauri são possibilidades futuras, não integrações presentes.

## Docker

O `compose.yaml` padroniza a execução local do frontend em modo de desenvolvimento. O build usa `apps/web` como contexto e `apps/web/Dockerfile`, publica a porta 5173, monta o código da web e isola `node_modules` em um volume nomeado.

Somente `web` existe no Compose atual. `api` e `db` serão adicionados quando essas camadas forem implementadas.

## Desktop

Uma aplicação desktop só será avaliada depois da validação da experiência web. Não há dependências de Electron ou tecnologia equivalente no escopo atual.
