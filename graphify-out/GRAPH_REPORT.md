# Graph Report - ecommerce-inertia-ruby  (2026-12-05)

## Corpus Check
- 917 files · ~255,301 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3885 nodes · 8460 edges · 384 communities (180 shown, 204 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 206 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4afbe358`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shortcuts.ts
- Reformulação do painel admin: plano de implementação
- DesignSystemGallery.tsx
- with
- adminNavigation.ts
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
- QuickActions.tsx
- DESIGN.md
- devDependencies
- admin_routes_spec
- react
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- ADR 0054 - Releases versionadas e tags git
- Funcionalidades pendentes da reformulação do painel admin
- CustomCursor.tsx
- AuditEventFilters.tsx
- Registro de bugs (README)
- .call
- SegmentedControl.tsx
- Topbar.tsx
- compilerOptions
- records.ts
- Admin
- eslint.config.mjs
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Popover.tsx
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- KeyboardShortcuts.tsx
- Current
- AdminPanel::Authentication
- ADR 0053 - PanelLayout como layout persistente do Inertia
- workers
- ADR 0021 RBAC role and permission model
- create
- v0.2.0-preview: Autenticação do admin
- useDataTable.ts
- usePanelLayout.ts
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Label
- PanelLayout.test.tsx
- Avatar.tsx
- package.json
- zod
- production
- useCommandPaletteBody.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- CommandPalette.tsx
- Card
- FileDropzone.tsx
- quickActions.ts
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- useStoreSettingsEditForm.ts
- useTheme.ts
- compilerOptions
- .mcp.json
- useKeyboardShortcuts.test.tsx
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
- CONTRIBUTING.md
- Card.test.tsx
- Dashboard/Show.tsx
- AdminPanel::DashboardsController
- Timeline.tsx
- Tabs.tsx
- Paleta de comandos própria sobre Dialog radix
- updates
- v0.14.0-preview: Fundo do painel e vidro
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Banner.tsx
- admin_shortcut_preferences_spec.rb
- CommandPaletteBody.tsx
- useShortcutSequence.ts
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Separator.tsx
- Skeleton
- clear_solid_queue_finished_jobs
- SkipLink.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- admins
- CommandPalette::Search
- Grafo de conhecimento (graphify) - guia
- BrowserHelpers
- 0001 - Registrar decisões de arquitetura em ADRs
- 0004 - Clean Code, Clean Architecture e SOLID como baseline
- ApplicationJob
- CreateAdmins
- CreateAdminSessions
- CreateAuditEvents
- AddFailedLoginAttemptsAndLockedAtToAdmins
- AddTwoFactorFieldsToAdmins
- CreateAdminRecoveryCodes
- CreateVersions
- AddObjectChangesToVersions
- AddChangeReasonToVersions
- CreateRoles
- CreatePermissions
- CreateRolePermissions
- AddPerformedByAdminToAuditEvents
- CreateStoreSettings
- AddQuickActionKeysToAdmins
- AddCreatedAtIndexToAuditEvents
- ChangeAuditEventsAdminIdForeignKeyToNullify
- DateRangePicker.tsx
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- prism.test.tsx
- vitest
- v0.22.0-preview: Telas de acesso
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- FormSection e SaveBar sticky, nunca fixed
- two_factors
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- call
- call
- admin_credentials.rb
- Sidebar.test.tsx
- tokens.test.ts
- v0.19.0-preview: Atalhos de teclado
- ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página
- Dialog.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- AdminPanel::SearchesController
- Switch.tsx
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- Dashboard/Show.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- FilterChip.tsx
- usePasswordEditForm.ts
- PasswordEditForm.tsx
- graph
- react-i18next
- AdminPanel::RolesController
- 0027 - Ícones agrupados em `components/shared/icons/`
- ActivityFeed.test.tsx
- usePasswordNewForm.ts
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- barAction.test.tsx
- ADR 0015 Bug tracking and changelog organization
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- tailwind-variants
- audit_event
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- layout_spec
- auditEventTypes.test
- profiles_spec
- pr-self-review skill
- roles
- admin_custom_cursor_spec.rb
- i18n
- SaveBar.test.tsx
- Roles/Edit.test.tsx
- ResetTwoFactorButton.tsx
- usePasswordGenerator.ts
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- admin_scene_background_spec.rb
- Backend Conventions
- destroy
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- Movimento por primitivos, respeita prefers-reduced-motion
- AdminPanel::DesignSystemsController
- skill close-step
- admin_tabs_and_segmented_spec.rb
- success
- .call
- customCursorEntry.test.tsx
- GradientBlob.test.tsx
- lucide-react
- FilterPopover.test.tsx
- SkipLink em layout com navegação
- Agentes do projeto (README)
- passwords
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- app_frontend_routes
- Toast.tsx
- ApplicationController
- Contraste sobre vidro no pior caso, com fallback sólido
- persistentLayout.test.tsx
- Permission
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- auditEventColumns.tsx
- application.html
- v0.4.0-preview: Painel de administração v1
- setup.ts
- ResetTwoFactorButton.tsx
- Dashboard/Show.test.tsx
- Bugs: estrutura de código
- Routes.append em spec causava 404 flaky só no CI (PR #45)
- .call
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- docs/bugs/testing-and-tooling.md
- PageHeader.types.ts
- .call
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- react
- AdminSession
- rake.rb
- searches_spec.rb
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- audit-logging
- v0.20.0-preview: Paleta de comandos
- roles
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- on
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste

## God Nodes (most connected - your core abstractions)
1. `vitest` - 149 edges
2. `react` - 143 edges
3. `Convenções de frontend (React/TypeScript)` - 138 edges
4. `react-i18next` - 126 edges
5. `@testing-library/react` - 110 edges
6. `Button()` - 96 edges
7. `DESIGN.md` - 85 edges
8. `lucide-react` - 76 edges
9. `Funcionalidades pendentes da reformulação do painel admin` - 73 edges
10. `testing` - 69 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Decisão` --references--> `useSidebarState()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useSidebarState.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts

## Import Cycles
- None detected.

## Communities (384 total, 204 thin omitted)

### Community 0 - "shortcuts.ts"
Cohesion: 0.21
Nodes (15): useKeyboardShortcuts(), ShortcutBindings, EDITABLE_SELECTOR, findTarget(), isEditableTarget(), isModalOpen(), isPrefix(), SEQUENCE_TIMEOUT_MS (+7 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.18
Nodes (16): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design renderiza componentes reais, Galeria acompanha o front no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050), Código da galeria carregado sob demanda (lazy) em chunk à parte (+8 more)

### Community 2 - "DesignSystemGallery.tsx"
Cohesion: 0.26
Nodes (10): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemEntry (+2 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "adminNavigation.ts"
Cohesion: 0.10
Nodes (8): adminNavigation, RolesNewFormValues, rolesNewSchema, { visitMock, pageProps }, { routerReloadMock, routerPostMock, usePageMock }, permissions, { routerPostMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 5 - "admin"
Cohesion: 0.22
Nodes (9): authorization, quick_actions, sessions, forbidden, invalid_credentials, admin, update, create (+1 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.05
Nodes (58): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0024 - AuditEvent distingue quem agiu de quem é o evento, ADR 0025 - Page logic extraction, ADR 0026 - FormField component (+50 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.09
Nodes (27): DESIGN.md, Admin (model), ADR 0030 - Store settings logo, ADR 0035, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito (+19 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.16
Nodes (18): QuickActions(), changeLetter(), save(), QuickActionsProps, buildSequence(), conflictingKeys(), effectiveBindings(), formatSequence() (+10 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.06
Nodes (49): PageHeader, Acessibilidade é baseline obrigatório, ADR 0003: Fully custom admin, no page builder, ADR 0017, ADR 0020, ADR 0021 - permissoes no backend, ADR 0028, ADR 0031 (+41 more)

### Community 11 - "devDependencies"
Cohesion: 0.07
Nodes (38): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+30 more)

### Community 13 - "react"
Cohesion: 0.05
Nodes (56): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, GlowSurface(), follow(), GlowSurfaceProps (+48 more)

### Community 14 - "radix-ui"
Cohesion: 0.15
Nodes (23): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuLabelProps (+15 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.12
Nodes (6): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, BigDecimal, paper_trail, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.15
Nodes (14): Trocar o papel de um admin não gerava nenhum registro de auditoria, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+6 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.11
Nodes (19): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+11 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.08
Nodes (38): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, rails_helper, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+30 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.14
Nodes (21): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro) (+13 more)

### Community 23 - "Funcionalidades pendentes da reformulação do painel admin"
Cohesion: 0.06
Nodes (51): ActivityFeed, AdminsController, ADR 0039 - Admin session expiration, ADR 0041 - Auditoria de evento sem admin, ADR 0042 - owner imutavel, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, AuditEventFilters, Button (+43 more)

### Community 24 - "CustomCursor.tsx"
Cohesion: 0.13
Nodes (14): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep() (+6 more)

### Community 25 - "AuditEventFilters.tsx"
Cohesion: 0.20
Nodes (9): BadgeProps, badge, MultiSelect(), MultiSelectOption, MultiSelectProps, Popover(), AuditEventFilters(), MultiSelectEntry() (+1 more)

### Community 26 - "Registro de bugs (README)"
Cohesion: 0.11
Nodes (29): Teste da galeria estourava 5s só na suíte completa, markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], rack-attack é no-op em teste por :null_store, Throttle do Rack::Attack acumulava entre system specs (PR #111), react/prop-types falso positivo com usePage().props, Array vazio via router.reload não chega nos params (PR #72), *.test.tsx em app/frontend/pages vazava pro build (+21 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "SegmentedControl.tsx"
Cohesion: 0.42
Nodes (6): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb

### Community 29 - "Topbar.tsx"
Cohesion: 0.24
Nodes (8): Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "records.ts"
Cohesion: 0.15
Nodes (15): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+7 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.06
Nodes (37): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, MultiSelect, ScaleFade, SlideFade (+29 more)

### Community 35 - "Popover.tsx"
Cohesion: 0.13
Nodes (14): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, PopoverProps, popoverContent, popoverScrollArea (+6 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.27
Nodes (7): readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "KeyboardShortcuts.tsx"
Cohesion: 0.28
Nodes (11): KeyboardShortcuts(), openDialog(), ShortcutHint(), quickActions, keyOfSequence(), activeShortcuts(), optionsFor(), ALL_PERMISSIONS (+3 more)

### Community 40 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.13
Nodes (13): BarActionContext, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Teste de fonte impede página de renderizar PanelLayout direto, Layout recebe titleKey (chave de I18n tipada) em vez de title, entries, sources (+5 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.10
Nodes (11): ADR 0021 RBAC role and permission model, ADR 0022 Test environment credentials committed, ADR 0023 Require two-factor enforcement, ADR 0036 - Nome, sobrenome e celular na conta de admin, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController (+3 more)

### Community 45 - "create"
Cohesion: 0.06
Nodes (31): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+23 more)

### Community 46 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.11
Nodes (19): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+11 more)

### Community 47 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 48 - "usePanelLayout.ts"
Cohesion: 0.08
Nodes (29): MobileNav(), MobileNavProps, mobileNav, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount (+21 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "Label"
Cohesion: 0.08
Nodes (43): FilterPopover(), FilterOption, FilterPopoverProps, Button(), Checkbox(), CheckboxProps, checkbox, FieldError() (+35 more)

### Community 53 - "PanelLayout.test.tsx"
Cohesion: 0.18
Nodes (6): LoginFormValues, loginSchema, defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }

### Community 54 - "Avatar.tsx"
Cohesion: 0.35
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 55 - "package.json"
Cohesion: 0.18
Nodes (10): import .css/?raw exige test.css.include, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version, @inertiajs/vite, @tailwindcss/vite (+2 more)

### Community 56 - "zod"
Cohesion: 0.09
Nodes (16): AdminsNewFormValues, adminsNewSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema, TwoFactorNewFormValues, twoFactorNewSchema (+8 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.11
Nodes (23): Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), ACTION_ORDER (+15 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "CommandPalette.tsx"
Cohesion: 0.12
Nodes (21): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), ScaleFade() (+13 more)

### Community 62 - "Card"
Cohesion: 0.14
Nodes (25): Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), PageHeader(), pageHeader, useBarAction(), PanelLayout(), withPanelLayout(), directionOffset, Reveal() (+17 more)

### Community 63 - "FileDropzone.tsx"
Cohesion: 0.26
Nodes (7): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry()

### Community 64 - "quickActions.ts"
Cohesion: 0.27
Nodes (6): filterQuickActions(), QuickAction, actions, QuickActions, Catálogo completo no payload pagina no cliente, Card Atalhos e teclas por conta

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.32
Nodes (8): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "useStoreSettingsEditForm.ts"
Cohesion: 0.24
Nodes (6): ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, { routerPatchMock }

### Community 69 - "useTheme.ts"
Cohesion: 0.18
Nodes (18): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+10 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 72 - "useKeyboardShortcuts.test.tsx"
Cohesion: 0.24
Nodes (7): ShortcutHintProps, ShortcutTarget, onNavigate, press(), Probe(), targets, type()

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.25
Nodes (6): AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (36): Adapting to a new niche, docs/roadmap/admin-redesign-pending-features.md, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent (+28 more)

### Community 77 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 78 - "Dashboard/Show.tsx"
Cohesion: 0.15
Nodes (20): Pagination(), PaginationProps, ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, ShortcutKey(), useShortcutSequence() (+12 more)

### Community 80 - "Timeline.tsx"
Cohesion: 0.05
Nodes (40): Separator decorativo e Skeleton aria-hidden, NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress() (+32 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.25
Nodes (15): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+7 more)

### Community 82 - "Paleta de comandos própria sobre Dialog radix"
Cohesion: 0.22
Nodes (9): command-palette, CommandPalette, commandPalette.ts, ShortcutKey, useCommandPaletteBody, useCommandPaletteRecords, useCommandPaletteState, Teclado: foco visivel, atalhos em sequencia G/N, WCAG 2.1.4 (+1 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "v0.14.0-preview: Fundo do painel e vidro"
Cohesion: 0.20
Nodes (10): PageHeader, Cabeçalho do Painel: saudação, data, logins com falha, Novo admin, v0.11.0-preview: Cabeçalho de página, v0.12.0-preview: Fundo animado no cabeçalho, v0.14.0-preview: Fundo do painel e vidro, Correção: sombra de cartões/popovers no tema escuro, Fundo animado do cabeçalho (aurora, grão, fitas) e ação condensada na barra, Fitas de luz e aurora de três cores nos cabeçalhos (+2 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Banner.tsx"
Cohesion: 0.39
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

### Community 92 - "useShortcutSequence.ts"
Cohesion: 0.13
Nodes (11): formatPhone(), getAdminColumns(), useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }, @inertiajs/core (+3 more)

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.14
Nodes (14): passwords_mailer, loading, messages, boot, password_too_long, reset, pt-BR, admin_panel (+6 more)

### Community 97 - "testing"
Cohesion: 0.06
Nodes (30): Trocar de página leva foco ao main, BaseController#user_for_paper_trail, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing (+22 more)

### Community 98 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 100 - "Skeleton"
Cohesion: 0.42
Nodes (5): Skeleton(), SkeletonProps, skeleton, SkeletonLayoutEntry(), STATS

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 105 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.17
Nodes (33): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói (+25 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "DateRangePicker.tsx"
Cohesion: 0.14
Nodes (14): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+6 more)

### Community 132 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.12
Nodes (17): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, v0.18.0-preview: Atalhos por conta, Mais páginas fixáveis no card: Painel, Admins, Papéis, Auditoria, Meu perfil, Novo admin, Novo papel, Configurações da loja, Atalhos personalizados por conta no diálogo Configurar atalhos (G/N mais tecla), Interruptor Atalhos de teclado (teclas ainda não disparam navegação), Card Atalhos segue o visual do protótipo, AppVersion (selo), PanelLayout (+9 more)

### Community 134 - "prism.test.tsx"
Cohesion: 0.29
Nodes (4): canvas(), FakeGl, host(), originalGetContext

### Community 135 - "vitest"
Cohesion: 0.06
Nodes (19): designSystemEntries, MockPage, usePageMock, mockUseReducedMotion, defaultProps, fakeRegister, options, mockMobileViewport() (+11 more)

### Community 136 - "v0.22.0-preview: Telas de acesso"
Cohesion: 0.14
Nodes (15): FormField, v0.19.0-preview: atalhos de teclado, v0.20.0-preview: paleta de comandos com ⌘K, v0.21.0-preview: busca de registros na paleta, Telas de acesso com visual novo (cartão de vidro, fundo 3D, marca da loja), FormField com hint e --beam-duration configurável, Aviso dinâmico do Lembrar de mim no login, Campo do código 2FA grande e centralizado com dica (+7 more)

### Community 143 - "FormSection e SaveBar sticky, nunca fixed"
Cohesion: 0.25
Nodes (6): form-section, FormSection, save-bar, SaveBar, Formulário: FormSection e SaveBar sticky, FormSection e SaveBar sticky, nunca fixed

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 148 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 159 - "Sidebar.test.tsx"
Cohesion: 0.12
Nodes (19): Tooltip só complementa nome acessível, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount (+11 more)

### Community 168 - "tokens.test.ts"
Cohesion: 0.08
Nodes (32): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+24 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página"
Cohesion: 0.09
Nodes (32): ADR 0013, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, Nenhuma tela de acesso exibe o e-mail da conta, auth-layout (+24 more)

### Community 180 - "Dialog.tsx"
Cohesion: 0.52
Nodes (4): Dialog(), DialogProps, dialogContent, dialogOverlay

### Community 194 - "Switch.tsx"
Cohesion: 0.52
Nodes (4): Switch(), SwitchProps, switchRoot, switchThumb

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "Dashboard/Show.tsx"
Cohesion: 0.10
Nodes (22): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+14 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterChip.tsx"
Cohesion: 0.52
Nodes (4): FilterChip(), FilterChipProps, filterChip, filterChipCount

### Community 238 - "usePasswordEditForm.ts"
Cohesion: 0.38
Nodes (3): PasswordResetFormValues, passwordResetSchema, { routerPatchMock }

### Community 239 - "PasswordEditForm.tsx"
Cohesion: 0.57
Nodes (4): PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm()

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react-i18next"
Cohesion: 0.07
Nodes (48): Badge(), Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes (+40 more)

### Community 242 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "ActivityFeed.test.tsx"
Cohesion: 0.14
Nodes (17): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+9 more)

### Community 245 - "usePasswordNewForm.ts"
Cohesion: 0.38
Nodes (3): PasswordRequestFormValues, passwordRequestSchema, { routerPostMock }

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 252 - "barAction.test.tsx"
Cohesion: 0.29
Nodes (3): Callback, FakeIntersectionObserver, observers

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "tailwind-variants"
Cohesion: 0.36
Nodes (5): DropdownMenuItemProps, dropdownMenuItem, SpinnerProps, spinner, tailwind-variants

### Community 269 - "pr-self-review skill"
Cohesion: 0.13
Nodes (19): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, security, Mensagem de erro genérica contra enumeração de contas, Busca entre tipos checa permissão no servidor e devolve vazio, dangerouslySetInnerHTML só com conteúdo do servidor, Validação sempre no servidor (+11 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.18
Nodes (9): driven_by re-registra Cuprite, opções ignoradas, timeout do Ferrum (PR #132), Specs do cursor: flags do Chromium só valem na 1ª sessão (PR #155), System specs com marcação fine_pointer: true (Chromium headless sem apontador), Opção do Cuprite vai em driven_by, não register_driver, Chromium headless sem mouse; fine_pointer: true, center_of(), current_center_of(), mouse() (+1 more)

### Community 274 - "i18n"
Cohesion: 0.11
Nodes (15): ADR 0014 - Locale padrão e separação de conteúdo, ADR 0014 pt-BR default locale and I18n content separation, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, auditEventTypes, cli.pt-BR (+7 more)

### Community 275 - "SaveBar.test.tsx"
Cohesion: 0.67
Nodes (3): SaveBar(), SaveBarProps, renderBar()

### Community 276 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 278 - "ResetTwoFactorButton.tsx"
Cohesion: 0.20
Nodes (10): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, ResetTwoFactorButton(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps (+2 more)

### Community 279 - "usePasswordGenerator.ts"
Cohesion: 0.14
Nodes (12): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+4 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 283 - "Backend Conventions"
Cohesion: 0.10
Nodes (18): Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum (+10 more)

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "Movimento por primitivos, respeita prefers-reduced-motion"
Cohesion: 0.07
Nodes (31): AuthBrand, data-table, DataTable, drawer, filter-chip, filter-popover, GlowSurface, LightRibbons (+23 more)

### Community 322 - "skill close-step"
Cohesion: 0.22
Nodes (9): skill close-step, close-step: esperar checks aparecerem e terminarem (gh pr checks --watch responde cedo demais), close-step: merge squash e limpeza de branches (gh api DELETE evita pre-push), close-step: corpo do PR com Resumo, Arquivos, Bug, Changelog, Verificações, close-step: passo 1 antes do commit (graphify pending vazio, próximo número de PR, confirmar mensagem), Gotcha: pre-push barrado se investiga, nunca pular o hook; estado compartilhado entre testes, close-step: seção Versão e release, docs/bugs/testing-and-tooling.md (+1 more)

### Community 323 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.50
Nodes (3): System spec espera transição sem sleep fixo, box(), wait_until_aligned()

### Community 324 - "success"
Cohesion: 0.22
Nodes (9): profiles, store_settings, update, update, update, blank_password, failure, invalid_current_password (+1 more)

### Community 327 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 328 - "lucide-react"
Cohesion: 0.07
Nodes (33): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, SceneBackground(), StaggerElement (+25 more)

### Community 332 - "Agentes do projeto (README)"
Cohesion: 0.50
Nodes (4): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README)

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 339 - "attributes"
Cohesion: 0.08
Nodes (25): attributes, errors, attributes, change_reason, email_address, first_name, last_name, password (+17 more)

### Community 340 - "app_frontend_routes"
Cohesion: 0.13
Nodes (11): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, { routerDeleteMock }, admin, defaultPageProps (+3 more)

### Community 341 - "Toast.tsx"
Cohesion: 0.21
Nodes (11): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+3 more)

### Community 345 - "Permission"
Cohesion: 0.16
Nodes (5): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with()

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 350 - "auditEventColumns.tsx"
Cohesion: 0.07
Nodes (39): AuditEventRecord, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon() (+31 more)

### Community 353 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.09
Nodes (21): ADR 0015 - Organização de registro de bugs e changelog, bin/rails admin:disable_two_factor, bin/rails db:seed, v0.3.0-preview: Auditoria de alterações, telas de acesso e RBAC, Auditoria de mudança de registro com motivo e reversão, Estrutura docs/bugs e docs/changelog, Componentes Input, Button, Label, FieldError, Motion, js-routes e tema claro/escuro (+13 more)

### Community 354 - "setup.ts"
Cohesion: 0.18
Nodes (8): ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, Testing Library sem afterEach(cleanup) (PR #39), Popover, useMediaQuery, cleanup global em test/setup.ts, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 355 - "ResetTwoFactorButton.tsx"
Cohesion: 0.17
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 357 - "Bugs: estrutura de código"
Cohesion: 0.07
Nodes (34): AdminsController, AuthLayout, Avatar, current_admin_json, DESIGN.md, MobileNav, New.test.tsx, PanelLayout (+26 more)

### Community 361 - "Routes.append em spec causava 404 flaky só no CI (PR #45)"
Cohesion: 0.67
Nodes (3): Routes.append em spec causava 404 flaky só no CI (PR #45), authorization_spec.rb, authorization_test_controller.rb

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 366 - "PageHeader.types.ts"
Cohesion: 0.50
Nodes (3): PageHeaderMetric, PageHeaderProps, PageHeaderVariant

### Community 367 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.31
Nodes (7): jsdom sem scrollIntoView; não zerar body com portal Radix, keyboard(), open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

### Community 371 - "react"
Cohesion: 0.19
Nodes (9): FormSection(), FormSectionProps, card, Input(), InputProps, input, FormSectionEntry(), FIELDS (+1 more)

### Community 373 - "rake.rb"
Cohesion: 0.40
Nodes (3): Rake task com exit/abort derrubava o RSpec (PR #24), Rake task com exit derruba o RSpec; stub RakeTaskExited, RakeTaskExited

### Community 376 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.40
Nodes (5): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo

### Community 377 - "audit-logging"
Cohesion: 0.12
Nodes (20): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession (+12 more)

### Community 378 - "v0.20.0-preview: Paleta de comandos"
Cohesion: 0.29
Nodes (7): docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design, Busca da paleta sem acento/maiúscula, navegação só por teclado, aviso a leitor de tela, Botão de busca da barra lateral passa a abrir a paleta, v0.20.0-preview: Paleta de comandos

### Community 380 - "roles"
Cohesion: 0.40
Nodes (5): roles, create, success, create, update

### Community 381 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 386 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

## Knowledge Gaps
- **387 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+382 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1373 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **204 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `shortcuts.ts`, `Reformulação do painel admin: plano de implementação`, `adminNavigation.ts`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `QuickActions.tsx`, `DESIGN.md`, `FormSection e SaveBar sticky, nunca fixed`, `docs/environment-setup.md`, `ADR 0054 - Releases versionadas e tags git`, `Funcionalidades pendentes da reformulação do painel admin`, `CustomCursor.tsx`, `ResetTwoFactorButton.tsx`, `Topbar.tsx`, `Sidebar.test.tsx`, `eslint.config.mjs`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `Popover.tsx`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0021 RBAC role and permission model`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `Label`, `Card`, `Movimento por primitivos, respeita prefers-reduced-motion`, `quickActions.ts`, `CONTRIBUTING.md`, `Dashboard/Show.tsx`, `Timeline.tsx`, `Paleta de comandos própria sobre Dialog radix`, `auditEventColumns.tsx`, `v0.4.0-preview: Painel de administração v1`, `testing`, `Bugs: estrutura de código`, `Dashboard/Show.tsx`, `ActivityFeed.test.tsx`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _387 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `.update` to `usePanelLayout.ts`, `useTheme.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `adminNavigation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09782608695652174 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `shortcuts.ts`, `tailwind-variants`, `DesignSystemGallery.tsx`, `DateRangePicker.tsx`, `vitest`, `QuickActions.tsx`, `devDependencies`, `radix-ui`, `dependencies`, `ResetTwoFactorButton.tsx`, `usePasswordGenerator.ts`, `CustomCursor.tsx`, `AuditEventFilters.tsx`, `SegmentedControl.tsx`, `Topbar.tsx`, `Sidebar.test.tsx`, `records.ts`, `Popover.tsx`, `prism.test.tsx`, `KeyboardShortcuts.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `useDataTable.ts`, `usePanelLayout.ts`, `Label`, `Dialog.tsx`, `useCommandPaletteBody.ts`, `CommandPalette.tsx`, `Card`, `FileDropzone.tsx`, `Switch.tsx`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `lucide-react`, `FilterPopover.test.tsx`, `Card.test.tsx`, `Dashboard/Show.tsx`, `Timeline.tsx`, `Tabs.tsx`, `Toast.tsx`, `Banner.tsx`, `persistentLayout.test.tsx`, `auditEventColumns.tsx`, `Separator.tsx`, `Skeleton`, `SkipLink.tsx`, `Dashboard/Show.tsx`, `FilterChip.tsx`, `PageHeader.types.ts`, `react-i18next`, `react`, `ActivityFeed.test.tsx`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._