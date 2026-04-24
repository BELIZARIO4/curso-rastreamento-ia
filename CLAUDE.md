# Operator Template

Este projeto é um template replicável para lançamentos de infoprodutos.

## Objetivo

Criar rapidamente a operação técnica de um lançamento:
landing, captura de leads, UTMs, banco de dados, eventos, dashboard e futuras integrações com Hotmart, Meta Ads e Google Ads.

## Regra principal

Nunca espalhar informações do cliente pelo código.

Tudo que muda por cliente deve ficar em:

- /config
- /content
- /public/client
- .env.local

## Núcleo fixo

Evitar alterar sem necessidade:

- /app
- /components
- /lib
- /supabase

## Fluxo atual

1. Usuário acessa a landing
2. Sistema salva UTMs
3. Usuário preenche formulário
4. Lead é salvo no Supabase
5. Evento lead é salvo em events
6. Usuário vai para /obrigado
7. Admin mostra os leads

## Stack

- Next.js
- TypeScript
- Tailwind
- Supabase
- Vercel

## Regras para o Claude Code

1. Nunca alterar a estrutura do banco sem instrução explícita.
2. Nunca remover tracking (UTMs, events, leads).
3. Nunca alterar a lógica de captura de leads.
4. Nunca hardcodar dados de cliente dentro de componentes.
5. Sempre usar arquivos de /content para textos.
6. Sempre usar /config para dados do cliente.
7. Evitar adicionar complexidade desnecessária.

## Como trabalhar neste projeto

Antes de fazer qualquer alteração:

- Identificar se a mudança é estrutural ou apenas conteúdo
- Preferir mudanças em /content ao invés de componentes
- Manter o sistema replicável para outros clientes

## O que pode ser alterado

- Textos
- Layout visual
- Estilo (cores, espaçamento)
- Estrutura das páginas (sem quebrar lógica)

## O que não deve ser alterado sem aviso

- Supabase (schema)
- Tracking (events, UTMs)
- Fluxo de lead
- Estrutura base do projeto