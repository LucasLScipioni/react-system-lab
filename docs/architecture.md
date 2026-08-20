# Arquitetura

Este documento registra decisões que já existem. Ele não tenta prever a arquitetura final.

## Estado após a Etapa 1

```text
index.html
  → src/main.tsx
    → App
      → AppShell
        → MetricCard
```

## Decisões atuais

### Aplicação client-side

O projeto usa Vite para desenvolvimento e build de uma SPA. React DOM monta a árvore dentro de `#root`; não há SSR, hydration ou framework nesta fase.

### Limites de componentes

- `App` compõe o conteúdo específico da visão operacional.
- `AppShell` contém apenas a moldura compartilhável da aplicação e recebe `children`.
- `MetricCard` apresenta uma métrica por meio de props simples e somente leitura.

Esses limites existem porque já deixam responsabilidades legíveis. Não há camadas de serviço, barrels, aliases, diretórios por feature ou componentes genéricos adicionais.

### Sem estado ou efeitos

Todo conteúdo é estático. `useState`, `useEffect`, Context, fetching, router e stores estão ausentes intencionalmente; serão introduzidos somente quando um requisito criar o problema correspondente.

### Testes

Vitest executa em jsdom e React Testing Library observa a UI pelo contrato acessível. O teste inicial não consulta classes CSS, estrutura interna de componentes ou snapshots.

## Pressões futuras conhecidas, ainda não resolvidas

- A fila precisará reagir a eventos do usuário.
- Múltiplos itens criarão questões de identidade e `key`.
- Dados remotos exigirão modelagem explícita de estado assíncrono.

Esses pontos são registrados como pressões, não como justificativa para implementar soluções antecipadamente.
