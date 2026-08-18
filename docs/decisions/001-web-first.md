# 001 - Web first

**Status:** aceita

## Contexto

O principal risco do produto e de utilidade: saber se jogadores entendem, confiam e agem a partir de uma recomendacao explicada. Backend, banco e IA aumentariam custo antes de responder essa pergunta.

## Decisao

Comecar por uma aplicacao web responsiva e uma vertical completa do Itera Path. Usar dados mockados e validacao no cliente para experimentar a jornada de perfil, objetivo, rota e proximo marco.

A web usa React + Vite, TypeScript estrito e Sass co-localizado. O repositorio usa pnpm workspaces sem Turborepo. Docker Compose fornece uma execucao local padronizada sem introduzir servicos que ainda nao existem.

## Consequencias

A equipe consegue validar rapidamente o fluxo e a linguagem. Os mocks nao representam inteligencia real nem persistem dados. API, PostgreSQL, autenticacao e RAG ficam adiados ate existir evidencia de que a primeira jornada entrega valor.

Quando essas camadas entrarem, a direcao prevista e Fastify + Zod, PostgreSQL + Prisma e um motor de regras TypeScript antes de IA. Uma eventual IA explicativa usara RAG sobre conteudo curado, sem fine-tuning no inicio.
