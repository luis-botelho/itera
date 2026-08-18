# Arquitetura

## Estado atual

A aplicacao web usa React, TypeScript em modo estrito, Vite e Sass. O monorepo e gerenciado por pnpm workspaces, sem uma camada adicional de orquestracao enquanto o projeto possui poucos pacotes. A primeira vertical usa dados locais tipados e React Hook Form com Zod para validacao.

## Camadas futuras

- `apps/api`: API Fastify com validacao Zod. Permanece vazia nesta fase.
- Banco: PostgreSQL acessado por Prisma, apenas depois da validacao do modelo de dados.
- Autenticacao: Supabase Auth ou Clerk. A escolha permanece pendente ate os requisitos de identidade e comunidade estarem claros.
- `packages/domain`: tipos e regras de negocio compartilhadas, independentes de framework.
- `packages/contracts`: contratos versionados entre web e API.
- `packages/ui`: componentes reutilizaveis quando existir repeticao real entre superficies.

## Recomendacao e IA

O motor inicial sera formado por regras TypeScript deterministicas, auditaveis e testaveis. IA nao sera apresentada como origem das recomendacoes. Uma camada futura podera usar RAG sobre conteudo curado para explicar e contextualizar resultados; nao havera fine-tuning no inicio.

## Desktop

Um aplicativo desktop so sera avaliado depois que a experiencia web estiver validada. Nao ha dependencia de Electron ou outra tecnologia desktop no escopo atual.

