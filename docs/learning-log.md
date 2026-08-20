# Learning log

## Etapa 1 — Componentes, composição e modelo de renderização

### Conceitos estudados

- JSX descreve elementos React; ele não cria nós DOM diretamente.
- Componentes são funções chamadas pelo React para calcular uma árvore de UI.
- Props e `children` são entradas de composição, não estado pertencente ao componente.
- Renderização deve ser pura e reiniciável.
- Render phase, reconciliation e commit phase são momentos distintos.
- React core calcula a árvore; React DOM é o renderer que altera o DOM do browser.
- `StrictMode` habilita verificações adicionais apenas no desenvolvimento.

### Decisões tomadas

- A aplicação começa como uma SPA client-side criada com Vite.
- `AppShell` demonstra composição por `children`; `MetricCard` demonstra props explícitas.
- Os dados permanecem estáticos nesta etapa para isolar o modelo de componentes.
- A estrutura de pastas é deliberadamente rasa; ainda não há pressão para módulos por feature.
- O primeiro teste consulta headings, regiões e navegação pelo contrato acessível.

### Trade-offs

- Os três cards são escritos explicitamente. Um array com `map` reduziria repetição, mas anteciparia listas e `key`, tema reservado para uma etapa própria.
- Um único arquivo CSS mantém a fundação visível. Um design system agora seria abstração prematura.
- `AppShell` conhece a navegação atual. Torná-la configurável ainda não resolveria um requisito existente.

### Bugs e riscos encontrados

- Nenhum bug de aplicação foi encontrado.
- Node não estava disponível no `PATH`; a etapa foi executada com uma distribuição LTS portátil e verificada por checksum.
- `typescript@latest` não foi usado porque a linha atual do `typescript-eslint` ainda limita a versão suportada do TypeScript.
- `eslint` e `@eslint/js` não compartilham necessariamente o mesmo número de versão; consultar o pacote publicado evitou manter uma faixa inexistente.
- O pool padrão de processos do Vitest não iniciou no ambiente Windows restrito; usar o pool de threads tornou a execução determinística sem alterar o teste.

### Perguntas importantes

- O que JSX produz antes de existir qualquer nó DOM?
- Por que um componente deve permanecer puro mesmo quando a UI parece correta?
- Extrair um componente reduz re-renderizações automaticamente?
- Que garantias `StrictMode` oferece e quais comportamentos são apenas ferramentas de desenvolvimento?

### Assuntos para revisar

- Elemento React vs componente vs nó DOM.
- O limite de responsabilidade entre `react` e `react-dom`.
- Render phase vs commit phase.
