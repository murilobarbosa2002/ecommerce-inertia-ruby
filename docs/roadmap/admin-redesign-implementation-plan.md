# Reformulação do painel admin: plano de implementação

Plano para levar o painel admin do visual atual ao sistema descrito em [`DESIGN.md`](../../DESIGN.md), decidido nos ADRs [0046](../adr/0046-admin-design-system-and-design-md.md), [0047](../adr/0047-webgl-scene-background-with-custom-shader.md) e [0048](../adr/0048-admin-access-and-error-screens-scoped-to-admin-panel.md). O que ainda não tem backend ou decisão está em [`admin-redesign-pending-features.md`](admin-redesign-pending-features.md).

O desenho foi validado num protótipo navegável, mantido fora do repositório. Ele é referência visual e de interação, não código a copiar: tudo é reescrito dentro das convenções do projeto (Radix, `tv()`, Zod, React Hook Form, I18n, hierarquia de arquivos, Motion).

## 1. Como executar

- **Uma etapa por PR, na ordem do plano.** A cada PR concluído, para e confirma antes de abrir o próximo.
- **Fluxo de cada PR:** branch `<tipo>/<descricao-em-ingles>` a partir de `main` → plano e alinhamento → implementação → lint e testes → revisão do diff → entrada em `docs/changelog/unreleased.md` → docs de `docs/contributing/` e do grafo → PR (skills `pr-self-review` e `close-step`).
- **Nunca deixar o painel pela metade.** Cada PR termina com o painel coerente nos dois temas: o visual novo entra por camadas compatíveis (tokens primeiro, depois componentes, depois telas).
- **Dado real ou nada.** Nenhuma tela mostra o que ainda não tem backend; esses itens esperam o plano próprio de cada um (fase 6).

### Critérios de pronto (valem para todo PR)

1. Todo comportamento novo ou alterado tem teste automatizado; bug achado no caminho tem teste de regressão confirmado vermelho e depois verde, e entrada em `docs/bugs/`.
2. `pnpm lint`, `pnpm check`, `pnpm test` e o conjunto de `rspec` relevante passam; o `tokens.test.ts` continua verde.
3. Verificação no navegador real (skill `browser-verification`): capturas nos temas claro e escuro, em 320px, 768px e 1440px, ordem de foco por teclado e `prefers-reduced-motion`.
4. Contraste calculado, nunca estimado, também sobre o vidro quando houver (`DESIGN.md`, seção 3).
5. Texto pelo I18n, sem string solta; nome acessível em todo controle.
6. Efeito de movimento como primitivo de `components/motion/`, nunca escrito direto numa página.
7. Todo componente, efeito ou estado novo ou alterado tem entrada na galeria de design (a partir do PR-01B), com todas as variantes e estados.
8. Docs atualizados no mesmo PR: `docs/contributing/` (convenção nova ou gotcha), `DESIGN.md` se o sistema mudar, changelog, e o grafo (`graphify-docs-update`).

## 2. Ponto de partida

| Área | O que já existe |
| --- | --- |
| Tokens | `app/frontend/styles/tokens.css` com paleta, `surface-strong`, `field`, raios e sombras do `DESIGN.md` e teste de contraste (fase 0). Controles de formulário já usam `border-field`. |
| Componentes | `components/shared/*` (botão, campo, select, checkbox, tabs, drawer, diálogo, popover, skeleton, `DataTable` responsiva, `Pagination`, etc.). |
| Movimento | `components/motion/*` (`Reveal`, `ScaleFade`, `SlideFade`, `StaggerGroup`, `GradientBackdrop`, `MotionProvider`) sobre a biblioteca Motion (`docs/adr/0017`). |
| Shell | `components/admin/*`: sidebar recolhível, topbar, menu do usuário, breadcrumbs, `PageHeader`, `StatCard`, `ActivityFeed`, `QuickActions`; navegação como dado (`docs/adr/0034`). |
| Tema | `useTheme` e `ThemeToggle` por classe `.dark`, com script inline anti-flash (`docs/adr/0020`). |
| Fonte | Geist e Geist Mono hospedadas via `@fontsource-variable` (PR-01). |
| Rolagem | Utilitário `themed-scrollbar` com regras mortas no Chromium moderno e página sem barra temática. |

## 3. Visão geral das fases

```text
Fase 0  Especificação e tokens      ── concluída neste PR (PR-00)
Fase 1  Fundação                    ── PR-01 a PR-05 e PR-01B  (fonte, galeria de design, rolagem, movimento, carregamento, tema)
Fase 2  Componentes compartilhados  ── PR-06 a PR-11
Fase 3  Shell                       ── PR-12 a PR-14
Fase 4  Fundo e interação global    ── PR-15 a PR-18
Fase 5  Telas                       ── PR-19 a PR-26
Fase 6  Funcionalidades pendentes   ── backlog, um plano por item
Fase 7  Verificação e encerramento  ── PR-27
```

Dependências principais: a fase 1 não depende de nada; a fase 2 usa os primitivos da fase 1; a fase 3 usa a fase 2; as telas (fase 5) usam as fases 2 e 3; o fundo (fase 4) pode andar em paralelo a partir do fim da fase 1, mas só entra no `PanelLayout` depois da fase 3. Os PRs 15 a 18 não bloqueiam as telas.

### Progresso

| PR | Estado |
| --- | --- |
| PR-00 | Concluído (#120) |
| PR-01 | Concluído (#126) |
| PR-01B | Concluído (#127) |
| PR-01C | Concluído (#129) |
| PR-03A | Concluído (#130) |
| PR-03B | Concluído (#131) |
| PR-04 | Concluído (#132) |
| PR-05 | Concluído (#133) |
| PR-06A | Concluído (#134) |
| PR-06B | Concluído (#135) |
| PR-07 | Concluído (#136) |
| PR-08 | Concluído (#137) |
| PR-09 | Concluído (#138) |
| PR-10 | Concluído (#139) |
| PR-11 | Concluído (#140) |
| PR-12 | Concluído (#141) |
| PR-13A | Concluído (#142) |
| PR-13B | Concluído (#143) |
| PR-13C | Concluído (#144) |
| PR-14A | Concluído (#145) |
| PR-14B | Concluído (#146) |
| PR-15 | Concluído (#147) |
| PR-16 | Concluído (#152) |
| PR-17A | Concluído (#153) |
| PR-17B | Concluído (#154) |
| PR-18A | Concluído (#155) |
| PR-18B | Concluído (#156) |
| PR-19 | Concluído (#157) |
| PR-20A | Concluído (#158) |
| PR-20B | Concluído (#159) |
| PR-21A | Concluído (#149) |
| PR-21B | Concluído (#160) |
| PR-21D | Em revisão |
| PR-21E | Concluído (#162) |
| PR-02 | Concluído (#128) |

## 4. Fases e PRs

Versão: cada PR deste plano que for mergeado sobe o `version` do `package.json` em um menor, em pré-lançamento (PR-13A = `0.10.0-preview`, PR-13B = `0.11.0-preview`, e assim por diante; `docs/adr/0052`). O `-preview` só sai quando a reformulação inteira estiver concluída.

Tamanho: **P** (até meio dia de trabalho), **M** (até um dia e meio), **G** (mais de um dia e meio, ou mexe em backend).

### Fase 0: especificação e tokens

| PR | Branch | Escopo | Estado |
| --- | --- | --- | --- |
| PR-00 | `feat/admin-design-system-spec` | `DESIGN.md`, ADRs 0046 a 0048, `tokens.css` e teste de contraste com a paleta nova, `border-field` nos controles (com teste), documentos de pendências e de plano, ponteiros em README, `CLAUDE.md` e `docs/contributing/`, grafo. | Este PR |

### Fase 1: fundação

| PR | Branch | Escopo e arquivos principais | Testes | Tam. |
| --- | --- | --- | --- | --- |
| PR-01 | `feat/geist-fonts` | Hospedar Geist e Geist Mono, definir `--font-sans` e `--font-mono`, remover a Inter, atualizar a convenção de fonte em `frontend-conventions.md`. Os números tabulares usam o utilitário `tabular-nums` do próprio Tailwind, sem criar utilitário novo. | Teste de CSS (família de fonte e carregamento); verificação no navegador de que as fontes carregam e do fallback. | P |
| PR-01B | `feat/design-system-gallery` | **Galeria de design**: tela viva dentro do painel, em todos os ambientes (`docs/adr/0050`), com tokens (cores dos dois temas com a razão de contraste calculada, tipografia, raios, sombras), componentes e efeitos com todas as variantes e estados, controles de tema e de movimento reduzido e o registro por onde cada PR seguinte adiciona a sua entrada. Rota própria, sem Storybook (`docs/adr/0049`). | Teste de fumaça que renderiza cada entrada do registro sem erro, rota protegida por login e 2FA, acessibilidade básica da própria tela. | M |
| PR-01C | `feat/design-system-gallery-interactive` | **Entradas da galeria para os componentes interativos** que o PR-01B não cobre: tabela de dados, seletor de intervalo de datas, diálogo, diálogo de confirmação, gaveta, menu suspenso, popover, seleção múltipla, gerador de senha, área de arquivo, campo de hora, toast e dica. O PR-01B cobre a infraestrutura, os tokens e os componentes simples. | Teste de fumaça do registro cobre as entradas novas. | M |
| PR-02 | `fix/global-themed-scrollbar` | Barra de rolagem temática global por `@supports` (`DESIGN.md`, seção 11); remover as regras mortas de `themed-scrollbar`; entrada em `docs/bugs/code-structure.md` e na convenção. | Teste de CSS (nenhuma regra mistura `scrollbar-width` com `::-webkit-scrollbar`); captura nos dois temas. | P |
| PR-03A | `feat/motion-surface-primitives` | Primitivos em `components/motion/`: superfície com brilho e borda que seguem o cursor, inclinação 3D, botão magnético e brilho varrendo. | Movimento reduzido (sem transformação), cleanup de listeners, snapshot do DOM. | M |
| PR-03B | `feat/motion-data-primitives` | Primitivos: odômetro, mini-gráfico que se revela, fitas de luz do cabeçalho, entrada escalonada com desfoque. | Valor final acessível ao leitor de tela, movimento reduzido, pausa fora da tela. | M |
| PR-04 | `feat/loading-states` | Spinner, varredura de luz no `Skeleton`, barra de progresso ligada aos eventos do roteador do Inertia (desligando a barra padrão), botão em carregamento (largura fixa, spinner, `aria-busy`), tela de carregamento inicial em HTML e CSS puros. | Atraso mínimo da barra, `aria-busy`, estados do botão, movimento reduzido. | M |
| PR-05 | `feat/theme-transition` | `useTheme.toggleTheme(origem)` com View Transitions e fallback; `ThemeToggle` passa a origem; regras de `::view-transition-*` em um lugar. | Fallback sem a API e em movimento reduzido, ignorar clique durante a transição, estado final e `localStorage`. | P |

### Fase 2: componentes compartilhados

| PR | Branch | Escopo | Testes | Tam. |
| --- | --- | --- | --- | --- |
| PR-06A | `feat/shared-controls-restyle` | Botão (primário sólido, secundário, destrutivo), campo, select, checkbox, interruptor, tag, anel de foco, alturas de 32 e 34px, raios novos. O efeito magnético do botão primário fica como opt-in pelo primitivo `Magnetic` (sem envolver todo botão), a aplicar nas telas. | Testes de variante atualizados, foco visível, estados de erro com `aria-describedby`. | M |
| PR-06B | `feat/tabs-and-segmented-control` | `Tabs` com indicador deslizante e contagem; controle segmentado novo. | Teclado (setas), `aria-selected`, indicador acompanha a aba. | M |
| PR-07 | `feat/glass-surfaces` | Cartão, popover, diálogo, drawer e menu em vidro com cor sólida de fallback (`@supports not (backdrop-filter)`) e tokens `--glass`. | Teste de contraste sobre o pior caso do fundo (superfície translúcida sobre as cores extremas da cena); fallback sólido. | M |
| PR-08 | `feat/filter-chip-and-popover` | `FilterChip` e `FilterPopover` (opções marcáveis, contagem, "Limpar", fecha com Esc e clique fora, devolve o foco). Filtros continuam no servidor. | Seleção, contagem, foco, vazio com "Limpar filtros". | M |
| PR-09 | `feat/form-sections-and-save-bar` | `FormSection` (título e explicação à esquerda) e `SaveBar` fixa que não cobre o último campo; `Dialog`, `ConfirmDialog` e `Toast` no visual novo. | Espaço reservado ao fim da página, estado "alterações não salvas", `role` correto. | M |
| PR-10 | `feat/data-table-restyle-and-detail-drawer` | `DataTable` com cabeçalho mono, hover com barra de acento e entrada escalonada; **drawer de detalhe também no desktop** (estende `docs/adr/0037`; criar ADR se o contrato do componente mudar). | Foco preso, Esc, retorno de foco, responsivo a 320px. | G |
| PR-11 | `feat/stat-card-and-timeline` | `StatCard` com odômetro e mini-gráfico, e `Timeline` (auditoria e atividade). Só com dado real. | Valor acessível, vazio e erro. | M |

### Fase 3: shell

| PR | Branch | Escopo | Testes | Tam. |
| --- | --- | --- | --- | --- |
| PR-12 | `feat/sidebar-redesign` | Marca, busca com `⌘K` (inerte até a paleta existir), contadores reais, pílula deslizante, menu do usuário em popover; navegação continua como dado. | Testes de navegação existentes, permissões, recolhida e expandida. | M |
| PR-13A | `feat/topbar-and-page-header` | Barra superior de 48px com vidro leve, breadcrumb com `/`, versão da aplicação (`docs/adr/0052`) e fallback da marca quando o logo não carrega. | Medidas, separador, versão, fallback de imagem. | M |
| PR-13B | `feat/page-header` | `PageHeader` nas três variantes (hero, lista, formulário), com tile de ícone, eyebrow em mono, título em degradê, faixa de métricas e abas no pé; botão voltar e selo na variante formulário; entrada na galeria. API compatível com as páginas atuais. | Variantes, tile, eyebrow, métricas só com dado, voltar, abas. | M |
| PR-13C | `feat/page-header-effects` | Fundo do cabeçalho com aurora, grão e fitas de luz, feixe giratório na borda do Hero e ação principal condensada na barra superior ao rolar. | Condensação, movimento reduzido, fundo sem cobrir o texto. | M |
| PR-14A | `feat/persistent-panel-layout` | `PanelLayout` como layout persistente do Inertia (`Page.layout`), com o título por chave de I18n; a pílula do menu passa a deslizar entre telas (`docs/adr/0053`). | Teste de fonte das páginas, persistência no Chromium, foco ao trocar de tela, `admin_responsive_layout_spec.rb` verde. | M |
| PR-14B | `feat/panel-layout-glass-shell` | `PanelLayout` com a camada de fundo em CSS (massas de cor, feixes, filete, grão e vinheta, tokens `--scene-*`), vidro na barra superior, espaçamentos do `DESIGN.md`; fitas do cabeçalho em canvas 2D e aurora de três cores como no protótipo. | `spec/system/admin_responsive_layout_spec.rb` continua verde a 320px; cores do cabeçalho medidas contra o protótipo. | M |

### Fase 4: fundo e interação global

| PR | Branch | Escopo | Testes | Tam. |
| --- | --- | --- | --- | --- |
| PR-15 | `feat/scene-background` | `SceneBackground` em WebGL2 com o shader em arquivo próprio, intensidade por token, fallbacks (sem WebGL2, movimento reduzido, **perda de contexto**), pausa com a aba oculta, orçamento de desempenho. | Fallback no jsdom, perda e restauração de contexto com `WEBGL_lose_context`, medição em GPU real. | G |
| PR-16 | `feat/custom-cursor` | Cursor de ponto e anel, só com ponteiro fino, desligado em `forced-colors`, cursor nativo sobre campo de texto. | Estados (normal, clicável, pressionado, texto), movimento reduzido. | P |
| PR-17A | `feat/shortcut-preferences` | Atalhos por conta (`docs/adr/0055`): colunas `shortcut_bindings` e `keyboard_shortcuts_enabled`, endpoint do card, catálogo com qualquer página fixável, diálogo para escolher as páginas e a tecla de cada uma (prefixo fixo `G`/`N` e uma tecla), interruptor geral (WCAG 2.1.4) e o card no visual do protótipo. | Validação e unicidade no modelo, descarte da tecla da página removida, diálogo, conflito, system spec. | G |
| PR-17B | `feat/keyboard-shortcuts` | Motor do teclado: registro das sequências da conta, expiração de 1,6s, dica na tela só com o que a conta pode usar, selos `N A` nos botões, nunca em campo de texto, entrada na galeria. | Não dispara em campo, expiração, permissão, desativado; system spec. | M |
| PR-18A | `feat/command-palette` | Paleta `⌘K` própria sobre o Radix Dialog (`docs/adr/0056`): páginas e ações do catálogo filtradas pela permissão, troca de tema, busca sem acento, combobox acessível, botão de busca da barra lateral e atalho `⌘K`/`Ctrl K`. | Combobox acessível, navegação por teclado, permissão, foco devolvido, system spec. | G |
| PR-18B | `feat/command-palette-records` | Busca de admins e papéis na paleta, com endpoint no servidor e a permissão de cada tipo de registro verificada no backend. | Resultado sem vazar registro sem permissão, limite e formato da busca. | G |

### Fase 5: telas

Cada tela entra completa (cabeçalho, listas, formulários, estados vazios e de erro) e só com dado real.

| PR | Branch | Escopo | Testes | Tam. |
| --- | --- | --- | --- | --- |
| PR-19 | `feat/admin-auth-screens` | `AuthLayout` e as páginas de login, verificação em duas etapas, esqueci minha senha e nova senha, mantendo hooks, schemas, limites de tentativa e mensagens genéricas. | System specs de acesso existentes atualizados; botão de mostrar senha. | M |
| PR-20A | `feat/admin-error-pages` | Páginas 404 e 403 do painel (`docs/adr/0058`): `rescue_from` do registro inexistente, rota que captura qualquer `/admin/*`, `require_permission` que renderiza o 403 com a chave da permissão (e some o redirecionamento com aviso), `ErrorPage` com numeral em gradiente e paralaxe, foco no título. | Request specs de cada erro (status, sem vazamento de detalhe técnico ou de existência de registro), system specs, foco no título, movimento reduzido. | M |
| PR-20B | `feat/admin-error-pages-fullscreen` | Páginas 500 e sessão expirada em tela cheia: `config.exceptions_app`, `request_id` como código do erro copiável e no log, token CSRF vencido (419) levando ao login com o destino. | System spec que provoca cada erro, nenhum detalhe técnico em produção, código copiável, destino preservado só se for do painel. | M |
| PR-21A | `feat/dashboard-hero-header` | Cabeçalho hero do dashboard adiantado do PR-21, só com o que tem dado real: saudação pelo nome e pela hora, data no eyebrow, subtítulo com os logins com falha da última semana (só com `view_audit_log`) e botão "Novo admin" (só com `manage_admins`). Seletor de período, exportar, disponibilidade, "sistema saudável" e "atualizado há" ficam de fora (`admin-redesign-pending-features.md`). | Saudação por faixa de horário, subtítulo nas três situações, permissão do botão e da contagem. | P |
| PR-21B | `feat/dashboard-activity-redesign` | Atividade recente no visual novo: chip de filtros com popover (período Hoje e Ontem, tipo de evento e intervalo personalizado), linha do tempo agrupada por dia e estado vazio com "Limpar filtros". Os tipos de evento continuam os três de hoje. | Filtros no servidor, Hoje e Ontem pelo relógio do navegador, vazio com e sem filtro, contagem de filtros. | P |
| PR-21E | `fix/activity-pagination-and-complete-graph` | Atividade recente com 6 eventos por página e paginação; campo de data do design system (`DateField`, calendário em popover de altura fixa) no período personalizado; grafo de conhecimento completo. | Paginação no servidor, escolher data desmarca o período, calendário sem pular entre meses. | P |
| PR-21C | (cancelado) | Os atalhos já estavam no visual novo (cartão, diálogo e teclas por conta); a única diferença com o protótipo, a permissão em mono em cada linha do diálogo, entra no PR-22A. Escopo original: atalhos no visual novo: card, diálogo de configurar atalhos (caixas de seleção, só o que a conta pode usar, estado vazio) e teclas por conta. | Specs do dashboard; permissão por atalho. | M |
| PR-21D | `feat/dashboard-activity-card-parity` | Card de atividade recente igual ao protótipo: linha com o e-mail em destaque e a data em mono, círculo de 30px ligado por uma linha, 5 eventos sem paginação; filtros com Hoje, Ontem, 1 semana, 1 mês, datas personalizadas e tipo em seleção múltipla. | Filtros no servidor, fuso do navegador, vazio com e sem filtro. | P |
| PR-22A | `feat/admins-list-redesign` | Lista de admins com busca, filtros, abas e drawer de detalhe (inclui a permissão em mono no diálogo de atalhos e o efeito de abrir/fechar de todos os popovers e modais, tooltip, menu e troca de página). | Filtros no servidor, vazio, 320px. | G |
| PR-22B | `feat/admins-forms-redesign` | Novo admin e editar admin no visual novo: seções (Identidade, Acesso, Motivo), barra de salvar com "alterações não salvas" e descartar, e seção Segurança (resetar 2FA e excluir) com a guarda desabilitando o botão e explicando o motivo. | Validação, guardas (própria conta, 2FA pendente, último `owner`), motivo obrigatório, 320px. | M |
| PR-22C | `feat/admin-drafts` | Rascunhos de admin ponta a ponta: tabela `admin_drafts` (sem a senha), autosave, rascunho no editar com "Descartar rascunho", e rascunhos na lista (selo e aba). Exige ADR (`docs/adr/0060`). Inclui o diálogo de atalhos mais largo e o fim do menu de três pontinhos nas tabelas. | Acesso por `manage_admins`, rascunho nunca altera o admin real, descartar volta ao salvo, auditoria. | G |
| PR-23A | `feat/roles-list-redesign` | Lista de papéis em mestre-detalhe, só leitura: lista à esquerda com contagem de permissões e de admins, painel de detalhe ao lado (Drawer no celular) com a matriz de permissões agrupada e os admins do papel (só para quem também tem `manage_admins`), aberto pela URL (`?roles_open=ID`); `owner` imutável e sem Editar. | Detalhe pela URL, permissão para listar os admins, `owner`, 320px. | M |
| PR-23B | `feat/roles-editor-inline` | Edição, criação e exclusão de papel dentro do mestre-detalhe (`docs/adr/0061`): matriz com interruptores, barra de salvar, Descartar, aviso ao sair com alterações não salvas e exclusão com motivo; o servidor recusa editar ou excluir o `owner`; as páginas antigas de Novo e Editar saem. | Validação, motivo obrigatório, `owner` imutável no servidor, exclusão bloqueada com admins, proteção ao sair. | G |
| PR-23C | `feat/role-drafts` | Rascunhos de papel (mesmo molde do `docs/adr/0060`): tabela `role_drafts`, autosave, "Descartar rascunho", selo e aba na lista, eventos de auditoria. Exige ADR. | Acesso por `manage_roles`, rascunho nunca altera o papel real, descartar volta ao salvo, auditoria. | G |
| PR-24 | `feat/audit-redesign` | Auditoria em linha do tempo com filtros e drawer de detalhe. | Filtros, tratamento de evento sem `admin` (`docs/adr/0041`). Une as mudanças de registro do PaperTrail na linha do tempo, com diff e celular oculto (`docs/adr/0063`). | M |
| PR-25 | `feat/store-settings-redesign` | Configurações da loja em seções, com a barra de salvar. | Upload de logo, motivo da alteração. | P |
| PR-26 | `feat/profile-and-two-factor-redesign` | Perfil (abas), configurar 2FA (QR code, chave manual, confirmação) e códigos de recuperação. | Ativar e desativar 2FA, códigos copiar, baixar e salvar como imagem. | M |

### Fase 6: funcionalidades pendentes

Cada item de [`admin-redesign-pending-features.md`](admin-redesign-pending-features.md) marcado como "Manter, pendente" ganha plano próprio e PR próprio, na ordem de menor custo e maior valor (backend simples e dado que já existe primeiro):

1. Dados já no banco: coluna "Último acesso", status de 2FA e de bloqueio na lista, contagem de admins por papel, contadores do menu.
2. Filtros e abas no servidor (admins, auditoria).
3. Card "Logins com falha", variações e mini-gráficos (séries temporais).
4. "Atualizado há X" com recarregar, saudação por horário.
5. Seletor de período do dashboard.
6. Exportar (com permissão, auditoria da exportação e limite).
7. Sessões ativas, disponibilidade e "Sistema saudável" (dependem de definir a fonte do dado).
8. Passos do formulário, selo de rascunho, menu de ações, rótulo de ambiente.

### Fase 7: verificação e encerramento

| PR | Branch | Escopo | Tam. |
| --- | --- | --- | --- |
| PR-27 | `chore/admin-redesign-verification` | Auditoria de acessibilidade (automatizada e manual), Lighthouse, medição do `SceneBackground` em GPU real, tamanho do bundle antes e depois, capturas de todas as telas e, pela galeria, de todos os componentes nos dois temas e em três larguras, consolidação do changelog, revisão do `DESIGN.md` contra o que foi construído. | M |

## 5. Estratégia de testes

| Camada | O que cobre | Ferramenta |
| --- | --- | --- |
| Tokens | Contraste de cada par nos dois temas; borda de campo; nenhum controle com `line-strong` | Vitest (`tokens.test.ts`, `fieldBorder.test.ts`) |
| Componentes | Variantes, estados, teclado, movimento reduzido, fallback sem WebGL2 | Vitest + Testing Library |
| Fluxos | Acesso, 2FA, criar e editar admin, papéis, filtros, páginas de erro | System specs (Capybara + Cuprite, `docs/adr/0045`) |
| Layout | Sem rolagem horizontal a 320px com dado longo | `spec/system/admin_responsive_layout_spec.rb` |
| Galeria de design | Todo componente e efeito renderiza todas as variantes e estados sem erro; rota protegida pelo login e 2FA | Vitest (fumaça do registro) + system spec da rota |
| Visual e interação | Capturas dos dois temas, foco, `prefers-reduced-motion`, perda de contexto WebGL | Playwright MCP (skill `browser-verification`), usando a galeria como base |
| Desempenho | Custo do fundo 3D, tamanho do bundle, Lighthouse | Medição manual em hardware real (PR-15 e PR-27) |

## 6. Decisões em aberto que bloqueiam partes

| Decisão | Bloqueia | Observação |
| --- | --- | --- |
| ~~Biblioteca da paleta de comandos (o Radix não tem primitivo equivalente)~~ | PR-18 | Decidido: paleta própria sobre o Radix Dialog, sem biblioteca nova (`docs/adr/0056`). |
| ~~Marca da loja na tela de login (dado público de `StoreSetting`)~~ | PR-19 | Decidido: nome e logo aparecem nas telas de acesso (`docs/adr/0057`). |
| ~~Fundo 3D nas telas de acesso (primeira carga, página pública)~~ | PR-19 e PR-15 | Decidido: as telas de acesso usam o fundo 3D, com os fallbacks do ADR 0047 (`docs/adr/0057`). |
| ~~Onde guardar a preferência de desativar atalhos (navegador ou conta)~~ | PR-17 | Decidido: por conta, com as teclas e as páginas do card (`docs/adr/0055`). |
| ~~Fixar qualquer tela como atalho do dashboard~~ | PR-17A | Decidido: qualquer página do catálogo pode ser fixada, cada uma com a sua tecla (`docs/adr/0055`). |
| Drawer de detalhe no desktop altera o contrato da `DataTable` | PR-10 | Decidido: toda `DataTable` abre o drawer lateral no desktop, como no protótipo; ADR 0051 substitui a parte do 0037 sobre o desktop. |

## 7. Riscos e mitigação

| Risco | Mitigação |
| --- | --- |
| Custo do fundo 3D em GPU fraca ou bateria | Orçamento no ADR 0047, medição em hardware real, padrão estático configurável, pausa com a aba oculta. |
| Contraste sobre vidro mudar com o fundo animado | Teste sobre o pior caso e cor sólida de fallback (PR-07). |
| `backdrop-filter` pesado em muitos cartões | Vidro só nos contêineres principais, nunca por item de lista. |
| Perda de contexto WebGL congelar o fundo | Tratamento obrigatório de `webglcontextlost` e `webglcontextrestored` (PR-15). |
| Migração visual deixar telas inconsistentes no meio do caminho | Tokens primeiro, depois componentes compartilhados e só então telas; cada PR deixa o painel coerente. |
| Testes existentes acoplados a classes de estilo | Atualizar junto de cada PR e preferir consultas por papel e nome acessível. |
| Peso do bundle (Motion, fontes) | Medir no PR-01 e no PR-27; importar só o que for usado. |
| Atalhos de teclado conflitarem com leitor de tela e violarem a WCAG 2.1.4 | Opção de desativar antes de liberar (PR-17). |
| Escopo crescer com itens de produto sem backend | Fase 6 separada, com a regra de dado real. |

## 8. Ordem sugerida

Caminho crítico: PR-00 → PR-01 → PR-01B → PR-02 → PR-03A e PR-03B → PR-04 → PR-05 → PR-06A e PR-06B → PR-07 → PR-08 e PR-09 → PR-10 → PR-11 → PR-12 → PR-13A → PR-13B → PR-13C → PR-14A → PR-14B → telas (PR-19 a PR-26) → PR-27.

O fundo 3D (PR-15) e o cursor (PR-16) podem entrar em qualquer ponto depois do PR-05, mas só aparecem para o usuário depois do PR-14. A paleta de comandos (PR-18) e os atalhos (PR-17) entram por último entre os itens de interação, porque dependem das decisões da seção 6.
