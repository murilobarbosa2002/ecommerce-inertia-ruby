# 0053 - PanelLayout como layout persistente do Inertia

## Status

Aceito.

## Contexto

Cada página do painel renderizava o próprio `<PanelLayout>`. Trocar de página fazia o React desmontar e montar o layout de novo: o menu lateral, a barra superior e o estado deles (pílula do item ativo, ação condensada, aviso de 2FA dispensado) voltavam ao inicial a cada navegação, e a pílula nunca conseguia deslizar de um item para o outro (`docs/contributing/frontend-conventions.md`, `docs/adr/0046`).

O Inertia 3 tem layout persistente: a página declara `Page.layout` e o Inertia mantém o layout montado enquanto o componente do layout for o mesmo.

## Decisão

- As telas do painel não renderizam mais o `<PanelLayout>`. Cada uma declara `Page.layout = withPanelLayout("<chave do título>")`, que devolve a tupla `[PanelLayout, { titleKey }]`.
- O layout recebe `titleKey` (chave de I18n tipada) em vez de `title`, e traduz por conta própria.
- **Precisa ser o mesmo componente em todas as páginas.** Uma função de layout criada por página (um componente novo a cada chamada) tem tipo diferente e faz o React remontar; por isso o helper devolve sempre o mesmo `PanelLayout`, com o título passado como prop estática (tupla de layout do Inertia 3).
- `useFocusOnPageChange` passa a guardar o último componente num `useRef`, já que o layout não remonta mais.
- As telas de acesso (`AuthLayout`: login, 2FA, senha) continuam renderizando o próprio layout: não há navegação interna entre elas que peça persistência.
- Um teste de fonte garante que nenhuma página volta a renderizar `<PanelLayout>` direto e que toda página com `PageHeader` declara o layout; um system spec confere num Chromium real que o menu, a barra e o conteúdo-raiz continuam no mesmo nó do DOM ao navegar.

## Consequências

- A pílula do menu desliza de um item para o outro, o menu recolhido continua recolhido e o aviso de 2FA dispensado não volta a cada tela.
- Estado de layout que antes era reiniciado de propósito a cada página agora persiste e precisa de reset explícito quando fizer sentido (ex. `BarActionContext` limpa a ação quando o `PageHeader` desmonta).
- Página nova do painel declara o layout; esquecer faz o teste de fonte falhar.
- No Inertia 3, uma função em `Page.layout` é chamada como componente com as props da página, não com o elemento da página; só tupla, componente ou array de componentes são formatos seguros.
