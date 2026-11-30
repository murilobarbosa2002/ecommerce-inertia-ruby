# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 759 files · ~200,955 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3088 nodes · 6593 edges · 352 communities (163 shown, 189 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 144 edges (avg confidence: 0.74)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `704afc71`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActivityFeed.test.tsx
- Reformulação do painel admin: plano de implementação
- Roles/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- auditEventTypes.ts
- react
- vitest
- package.json
- admin_routes_spec
- admin-redesign-pending-features.md
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- docs/adr/README.md - Índice de ADRs
- DataTable.tsx
- Bugs: estrutura de código
- lucide-react
- docs/bugs/testing-and-tooling.md
- .call
- Profile/Show.tsx
- adminNavigation.ts
- compilerOptions
- CardBody.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- rack-attack é no-op em teste por :null_store
- useAuditEventFilters.ts
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- Popover.tsx
- Current
- AdminPanel::Authentication
- Sparkline.tsx
- workers
- ADR 0021 RBAC role and permission model
- usePanelLayout.ts
- eslint.config.mjs
- inertia.tsx
- CLAUDE.md
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- setup.ts
- PanelLayout.tsx
- LightRibbons.tsx
- Registro de bugs (README)
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- vite.config.ts
- AuthLayout.tsx
- .mcp.json
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Magnetic.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- Drawer.tsx
- Bug: borda de campo abaixo do contraste 3:1 (token field)
- scripts
- .update
- pr-self-review skill
- react-hook-form
- DESIGN.md
- create
- Animação só por primitivos de components/motion
- fonts.test.ts
- Controles do painel com visual novo + interruptor (PR-06A)
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Sidebar.tsx
- auditEventColumns.tsx
- NavigationProgress.tsx
- react-i18next
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- DesignSystemGallery.tsx
- CardFooter.tsx
- clear_solid_queue_finished_jobs
- Itens que já existem e só são religados à interface nova
- EcommerceInertiaRuby
- CreateActiveStorageTables
- FileDropzone.tsx
- app_frontend_routes
- graphify-sync-docs
- Dialog.tsx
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
- ConfirmDialog.tsx
- CardHeader.tsx
- @hookform/resolvers
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- PanelLayout
- Button.tsx
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- Badge
- ADR 0010
- accessibility
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Changelog: Não lançado
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- Toast.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- admins
- motion
- FieldError
- graph
- registry.ts
- .rubocop.yml
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- on
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- usePasswordNewForm.ts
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
- usePasswordGenerator.ts
- roles
- two_factors
- useDisableTwoFactorForm.ts
- 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Tooltip.tsx
- useProfileShowForm.ts
- useTwoFactorAuthenticationNewForm.ts
- Banner.tsx
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- BrowserHelpers
- MobileNav.tsx
- Nunca usar tag ERB de saída dentro de comentário ERB
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- useSidebarState.ts
- DateRangePicker.tsx
- AdminPanel::DesignSystemsController
- .call
- useSessionNewForm.ts
- routes.rb
- AuditEventFilters.tsx
- tailwind-variants
- i18n.ts
- .call
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- destroy
- ActivityFeed
- ApplicationController
- SidebarBrand.tsx
- useFocusOnPageChange.test.tsx
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Rake task com exit/abort derrubava o RSpec
- passwords
- Agentes do projeto (README)
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- store_setting
- Bug: dois campos 'Senha atual' com o mesmo label
- on
- *.test.tsx em app/frontend/pages vazava pro build
- vi.mock com variável externa no factory quebrava (ReferenceError)
- application.html.erb
- docs/bugs

## God Nodes (most connected - your core abstractions)
1. `vitest` - 115 edges
2. `react` - 110 edges
3. `react-i18next` - 106 edges
4. `Convenções de frontend (React/TypeScript)` - 94 edges
5. `@testing-library/react` - 91 edges
6. `Button()` - 88 edges
7. `DESIGN.md` - 65 edges
8. `docs/environment-setup.md` - 59 edges
9. `lucide-react` - 54 edges
10. `@testing-library/user-event` - 52 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Decisão` --references--> `useSidebarState()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useSidebarState.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts

## Import Cycles
- None detected.

## Communities (352 total, 189 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.19
Nodes (11): FILTERABLE_EVENT_TYPES, ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event() (+3 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.11
Nodes (23): ADR 0041 - Exclusão de conta de admin, DataTable, StatCard, Reformulação do painel admin: plano de implementação, PR-19 a PR-26 Telas do painel, Fase 6 Funcionalidades pendentes, PR-01 Fontes Geist, PR-01B Galeria de design (+15 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.14
Nodes (19): Pagination(), PaginationProps, button, DataTableSearchInput(), DataTableSearchInputProps, useDataTable(), cancelPendingSearch(), changePage() (+11 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.06
Nodes (18): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+10 more)

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, forbidden, invalid_credentials, update (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.05
Nodes (39): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, ADR 0025 - Page logic extraction, ADR 0027 - Icons, ADR 0029 - Component hooks, ADR 0032 - lucide-react icons, ADR 0033 - Composite component parts (+31 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "auditEventTypes.ts"
Cohesion: 0.36
Nodes (8): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType()

### Community 9 - "react"
Cohesion: 0.12
Nodes (17): Odometer(), OdometerProps, ShineSweep(), ShineSweepProps, TiltSurface(), TiltSurfaceProps, useMotionDisabled(), ODOMETER_DIGITS (+9 more)

### Community 10 - "vitest"
Cohesion: 0.06
Nodes (22): defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPatchMock }, mockUseReducedMotion, options, mockMobileViewport(), { routerReloadMock } (+14 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (39): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+31 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.08
Nodes (34): Skeleton, ADR 0017, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Tipografia Geist/Geist Mono, application.css, SceneBackground (+26 more)

### Community 14 - "radix-ui"
Cohesion: 0.06
Nodes (41): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar(), AvatarProps (+33 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (9): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me, code-style-and-architecture, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha (+1 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.20
Nodes (12): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, RecordFailedLoginAttempt (+4 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.18
Nodes (13): Bug: trocar senha com password em branco não trocava nada, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired, CONTRIBUTING.md (+5 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.08
Nodes (37): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql) (+29 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.12
Nodes (28): AdminSession, Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis (+20 more)

### Community 23 - "DataTable.tsx"
Cohesion: 0.08
Nodes (26): aria-sort=none em coluna ordenável, StaggerElement, StaggerGroup(), StaggerItem(), DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable() (+18 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.12
Nodes (18): Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51), E-mail longo no feed estourava largura do Painel no celular (#115), Linha divisória do drawer mobile parava antes do botão de fechar (#69) (+10 more)

### Community 25 - "lucide-react"
Cohesion: 0.13
Nodes (12): QuickActions(), QuickActionsProps, StatCardProps, EmptyState(), EmptyStateProps, emptyState, quickActions, filterQuickActions() (+4 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.12
Nodes (17): Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], Todo Tree sem o binário ripgrep, Todo Tree com chave de configuração errada, userEvent.setup() substitui navigator.clipboard, .markdownlint.json (+9 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, TabsEntry() (+1 more)

### Community 29 - "adminNavigation.ts"
Cohesion: 0.22
Nodes (3): adminNavigation, permissions, { routerPostMock }

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.18
Nodes (30): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Passo 3: extração em paralelo com agents por lote, Instalação do graphify (graphifyy[mcp], pip --user), graphify MCP server via stdio (python3 -m graphify.serve), Ids canônicos evitam nós duplicados (+22 more)

### Community 34 - "rack-attack é no-op em teste por :null_store"
Cohesion: 0.28
Nodes (5): rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, System spec usa helpers de spec/support/browser_helpers.rb, cache_store :null_store torna rack-attack no-op em teste, Cache do Rack::Attack zerado por exemplo em request e system spec

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 36 - "audit-logging"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Popover.tsx"
Cohesion: 0.13
Nodes (14): Popover(), PopoverProps, popoverContent, popoverScrollArea, HOURS, MINUTES, parseValue(), TimeInput() (+6 more)

### Community 40 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "Sparkline.tsx"
Cohesion: 0.15
Nodes (11): Sparkline(), SparklineProps, SparklineTone, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions (+3 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "usePanelLayout.ts"
Cohesion: 0.16
Nodes (15): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarProps, useFocusOnPageChange(), filterNavigation() (+7 more)

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "inertia.tsx"
Cohesion: 0.16
Nodes (15): withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp, Estados de carregamento do painel, _boot_screen.html.erb, boot.css (+7 more)

### Community 48 - "CLAUDE.md"
Cohesion: 0.06
Nodes (46): ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, docs-writer agent, Skill close-step (fechar uma etapa), Skill create-adr, Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar (+38 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.09
Nodes (26): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, channel(), readColorTokens(), relativeLuminance(), TokenMap, blendedThumb(), sources (+18 more)

### Community 53 - "setup.ts"
Cohesion: 0.20
Nodes (8): ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, @testing-library/react não limpava o DOM entre exemplos, Popover, useMediaQuery, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants, cleanup global em app/frontend/test/setup.ts

### Community 54 - "PanelLayout.tsx"
Cohesion: 0.12
Nodes (32): PageHeader(), PageHeaderProps, PanelLayout(), StatCard(), directionOffset, Reveal(), RevealDirection, RevealElement (+24 more)

### Community 55 - "LightRibbons.tsx"
Cohesion: 0.23
Nodes (6): LightRibbons(), LightRibbonsProps, RIBBONS, LightRibbonsEntry(), FakeIntersectionObserver, renderInHost()

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useTheme.ts"
Cohesion: 0.13
Nodes (23): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+15 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "vite.config.ts"
Cohesion: 0.20
Nodes (10): Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), RSpec + Capybara/Cuprite e Vitest + RTL, Gotcha: Chromium snap, downloads fora do confinamento e clipboard-read trava, Vitest devolve string vazia pra import de .css (test.css.include), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, @inertiajs/vite (+2 more)

### Community 62 - "AuthLayout.tsx"
Cohesion: 0.08
Nodes (22): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption (+14 more)

### Community 63 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "Magnetic.tsx"
Cohesion: 0.15
Nodes (15): GlowSurface(), follow(), GlowSurfaceProps, RibbonLayer(), Magnetic(), pull(), MagneticProps, tilt() (+7 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.16
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Drawer.tsx"
Cohesion: 0.24
Nodes (9): directionOffset, SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+1 more)

### Community 73 - "Bug: borda de campo abaixo do contraste 3:1 (token field)"
Cohesion: 0.12
Nodes (13): FileDropzone, ScaleFade, Select, TimeInput, FIELD_CONTROLS, sources, Bug: Dialog sem aria-describedby, Bug: borda de campo abaixo do contraste 3:1 (token field) (+5 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 76 - "pr-self-review skill"
Cohesion: 0.22
Nodes (9): pr-self-review skill, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade, Checklist: verificações reais rodadas, Checklist: HTML semântico (+1 more)

### Community 77 - "react-hook-form"
Cohesion: 0.10
Nodes (22): DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues, passwordResetSchema (+14 more)

### Community 78 - "DESIGN.md"
Cohesion: 0.08
Nodes (39): ADR 0020, ADR 0031, sources, REQUIRED_PAIRS, themes, Paleta do painel renovada, Barra de rolagem unificada, Troca de tema com revelação circular (+31 more)

### Community 79 - "create"
Cohesion: 0.06
Nodes (31): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+23 more)

### Community 80 - "Animação só por primitivos de components/motion"
Cohesion: 0.23
Nodes (18): Efeitos de movimento de dados (odômetro, mini-gráfico, fitas), Efeitos de movimento (brilho, inclinação, magnético), GlowSurface, LightRibbons, Magnetic, motion.css, MotionProvider, Odometer (+10 more)

### Community 81 - "fonts.test.ts"
Cohesion: 0.14
Nodes (5): sources, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 82 - "Controles do painel com visual novo + interruptor (PR-06A)"
Cohesion: 0.28
Nodes (16): ADR 0026 - FormField, Controles do painel com visual novo + interruptor (PR-06A), Borda de campos com contraste 3:1, Campos de formulário usam tokens de cor, Badge, Checkbox, FieldError, FormField (+8 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.13
Nodes (20): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelectOption, MultiSelectProps (+12 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Sidebar.tsx"
Cohesion: 0.28
Nodes (9): SidebarBrand(), SidebarItem(), SidebarItemProps, sidebarItem, SidebarNav(), Sidebar(), sidebar, Tooltip() (+1 more)

### Community 90 - "auditEventColumns.tsx"
Cohesion: 0.24
Nodes (10): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, t (+2 more)

### Community 91 - "NavigationProgress.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 92 - "react-i18next"
Cohesion: 0.22
Nodes (8): LinkEntry(), MultiSelectEntry(), BootScreenEntry(), PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm(), react-i18next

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
Cohesion: 0.14
Nodes (10): Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, FileDropzone, rack_attack, test, tokens.test, testing, all(minimum: 1) pega lista animada pela metade; use count: N (+2 more)

### Community 98 - "DesignSystemGallery.tsx"
Cohesion: 0.23
Nodes (11): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries, designSystemGroups (+3 more)

### Community 100 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "Itens que já existem e só são religados à interface nova"
Cohesion: 0.15
Nodes (12): AuditEventFilters, DeleteAdminDialog, StoreSetting, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0042 - Papel owner sempre tem toda permissão existente, Bug: opções do gerador de senha sem agrupamento, downloadRecoveryCodesImage (+4 more)

### Community 105 - "FileDropzone.tsx"
Cohesion: 0.24
Nodes (7): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), defaultProps

### Community 106 - "app_frontend_routes"
Cohesion: 0.13
Nodes (11): AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }, admin, defaultPageProps (+3 more)

### Community 107 - "graphify-sync-docs"
Cohesion: 0.14
Nodes (9): Job knowledge_graph (CI), Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, Passo 5: conferir e commitar grafo junto, name, CI bloqueia PR com doc sem extração; versão do graphify fixada (+1 more)

### Community 108 - "Dialog.tsx"
Cohesion: 0.25
Nodes (9): Dialog(), DialogProps, dialogContent, dialogOverlay, DeleteAdminDialog(), useDeleteAdminForm(), DialogEntry(), renderDialog() (+1 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "ConfirmDialog.tsx"
Cohesion: 0.28
Nodes (7): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, mockUseReducedMotion, renderConfirmDialog()

### Community 134 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 135 - "@hookform/resolvers"
Cohesion: 0.48
Nodes (4): TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, useTwoFactorNewForm()

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 143 - "PanelLayout"
Cohesion: 0.20
Nodes (11): Trocar de página leva foco ao main, react/prop-types falso positivo com usePage().props, PanelLayout, AdminsController, useFocusOnPageChange, useSidebarState, Layout renderiza Banner/Toast a partir do flash desde a criação, PanelLayout/AuthLayout remontam a cada página (+3 more)

### Community 145 - "Button.tsx"
Cohesion: 0.29
Nodes (4): ButtonProps, Spinner(), SpinnerProps, spinner

### Community 168 - "Badge"
Cohesion: 0.23
Nodes (9): Badge(), BadgeProps, badge, contrastRatio(), DataTableEntry(), DemoRow, ColorTokensEntry(), formatRatio() (+1 more)

### Community 172 - "ADR 0010"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "accessibility"
Cohesion: 0.11
Nodes (20): Carregamento por aria-busy, role=status e texto, Avatar: contêiner é a imagem acessível, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, FileDropzone role=presentation, forced-colors desliga efeito decorativo, Contraste sobre vidro no pior caso, com fallback sólido (+12 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.21
Nodes (11): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+3 more)

### Community 193 - "Changelog: Não lançado"
Cohesion: 0.13
Nodes (15): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Não lançado: PRs #24–#117, painel admin completo, Link Pular para o conteúdo e foco ao trocar de página, Botões com novo visual e variantes, Correção: rolagem horizontal por e-mail longo, Correção: barra horizontal na sidebar, Correção: animações respeitam movimento reduzido, Busca das listas com debounce (+7 more)

### Community 194 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "Toast.tsx"
Cohesion: 0.33
Nodes (7): Toast(), ToastProvider(), ToastProps, toast, renderToast(), entry(), renderEntry()

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 238 - "motion"
Cohesion: 0.27
Nodes (5): MotionProvider(), StaggerItemEffect, StaggerItemElement, mockUseReducedMotion, motion

### Community 239 - "FieldError"
Cohesion: 0.14
Nodes (16): FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, Input(), InputProps, input (+8 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.11
Nodes (36): Button(), Skeleton(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes (+28 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.33
Nodes (3): desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 253 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "usePasswordNewForm.ts"
Cohesion: 0.39
Nodes (4): PasswordNewForm(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 269 - "usePasswordGenerator.ts"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 271 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 273 - "useDisableTwoFactorForm.ts"
Cohesion: 0.48
Nodes (4): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm()

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 275 - "Tooltip.tsx"
Cohesion: 0.31
Nodes (6): Tooltip só complementa nome acessível, TooltipProps, tooltipContent, Correção: tooltip da sidebar preso, SidebarItem, Nunca alternar wrapper Radix por ternário (Tooltip preso)

### Community 276 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 278 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.39
Nodes (4): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, useTwoFactorAuthenticationNewForm()

### Community 279 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 284 - "MobileNav.tsx"
Cohesion: 0.48
Nodes (4): MobileNav(), mobileNav, renderMobileNav(), sections

### Community 287 - "Nunca usar tag ERB de saída dentro de comentário ERB"
Cohesion: 0.50
Nodes (3): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, docs/bugs/code-structure.md

### Community 319 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 320 - "DateRangePicker.tsx"
Cohesion: 0.38
Nodes (5): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry()

### Community 324 - "useSessionNewForm.ts"
Cohesion: 0.48
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 326 - "routes.rb"
Cohesion: 0.33
Nodes (6): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39), Rails.application.routes.append num spec causava 404 só em CI, AdminPanel::AuthorizationTestController, spec/controllers/concerns/admin_panel/authorization_spec.rb

### Community 327 - "AuditEventFilters.tsx"
Cohesion: 0.25
Nodes (6): MultiSelect(), AuditEventFilters(), AuditEventFiltersProps, AuditActor, AuditEventsIndexProps, actors

### Community 328 - "tailwind-variants"
Cohesion: 0.67
Nodes (3): SkeletonProps, skeleton, tailwind-variants

### Community 330 - "i18n.ts"
Cohesion: 0.47
Nodes (3): ptBR, i18next, CustomTypeOptions

### Community 332 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.53
Nodes (5): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, Opção do Cuprite vai em driven_by options, nunca em Capybara.register_driver

### Community 333 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 334 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 338 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 339 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 340 - "Rake task com exit/abort derrubava o RSpec"
Cohesion: 0.50
Nodes (3): Rake task com exit/abort derrubava o RSpec, Rake task com exit/abort derruba o RSpec, RakeTaskExited

### Community 341 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 342 - "Agentes do projeto (README)"
Cohesion: 0.50
Nodes (4): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README)

### Community 343 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 344 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 345 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 346 - "on"
Cohesion: 0.50
Nodes (4): on, pull_request, push, branches

### Community 348 - "*.test.tsx em app/frontend/pages vazava pro build"
Cohesion: 1.00
Nodes (3): *.test.tsx em app/frontend/pages vazava pro build, @inertiajs/vite, Nunca *.test.tsx em app/frontend/pages

### Community 349 - "vi.mock com variável externa no factory quebrava (ReferenceError)"
Cohesion: 1.00
Nodes (3): vi.mock com variável externa no factory quebrava (ReferenceError), vi.hoisted, vi.mock com variável externa exige vi.hoisted

## Knowledge Gaps
- **235 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+230 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1071 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **189 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Reformulação do painel admin: plano de implementação`, `admin-redesign-pending-features.md`, `radix-ui`, `PanelLayout`, `Tooltip.tsx`, `docs/environment-setup.md`, `docs/adr/README.md - Índice de ADRs`, `Bugs: estrutura de código`, `adminNavigation.ts`, `Popover.tsx`, `ADR 0021 RBAC role and permission model`, `accessibility`, `inertia.tsx`, `CLAUDE.md`, `eslint.config.mjs`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `PanelLayout.tsx`, `AuthLayout.tsx`, `Changelog: Não lançado`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `DESIGN.md`, `Animação só por primitivos de components/motion`, `Controles do painel com visual novo + interruptor (PR-06A)`, `Label`, `testing`, `Itens que já existem e só são religados à interface nova`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `accessibility`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _235 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.1067193675889328 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `.update` to `useTheme.ts`, `usePanelLayout.ts`, `useSidebarState.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `Roles/Index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13911290322580644 - nodes in this community are weakly interconnected._
- **Why does `Backend Conventions` connect `Backend Conventions` to `routes.rb`, `CLAUDE.md`, `.rubocop.yml`, `docs/environment-setup.md`, `desc de rake task nunca usa I18n.t`, `AdminPanel::AuditEventsController`, `docs/adr/README.md - Índice de ADRs`, `Nunca usar tag ERB de saída dentro de comentário ERB`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._