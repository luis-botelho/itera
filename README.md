# Itera

Itera e um companion web de progressao para MMORPGs. A primeira experiencia, Itera Path, transforma o perfil e o objetivo de um personagem em proximos passos claros, explicados e possiveis de seguir.

O produto nao automatiza acoes, nao le memoria, nao controla o cliente do jogo e nao joga pelo usuario.

## Estrutura

```text
apps/
  web/          React, TypeScript, Vite e Sass
  api/          reservado para a API futura
packages/
  domain/       regras de negocio compartilhadas futuras
  contracts/    contratos entre web e API futuros
  ui/           componentes compartilhados futuros
docs/           produto, arquitetura e decisoes
```

## Pre-requisitos

- Node.js 20 ou superior
- pnpm 10 ou superior

## Comandos

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
```

## Escopo atual

A rota `/` contem a vertical inicial do Itera Path: formulario validado, resumo do perfil e tres recomendacoes mockadas. Nao ha backend, persistencia, autenticacao ou IA nesta entrega.

## Proximos passos

Validar a jornada com jogadores, transformar as regras mockadas em regras de dominio auditaveis e somente entao introduzir API, banco, autenticacao e recuperacao de conteudo curado.

