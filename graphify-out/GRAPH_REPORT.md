# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3035 nodes · 6493 edges · 344 communities (143 shown, 201 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 152 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b970693c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActivityFeed.test.tsx
- Reformulação do painel admin: plano de implementação
- @inertiajs/react
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- auditEventTypes.ts
- useMotionDisabled
- vitest
- devDependencies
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
- DataTableEntry.tsx
- Bugs: estrutura de código
- lucide-react
- testing
- .call
- Profile/Show.tsx
- usePanelLayout.ts
- compilerOptions
- CardBody.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- Sidebar.tsx
- useAuditEventFilters.ts
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- tailwind-variants
- Current
- AdminPanel::Authentication
- PasswordEditForm.tsx
- workers
- ADR 0021 RBAC role and permission model
- .update
- package.json
- adminNavigation.ts
- CLAUDE.md
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- setup.ts
- PanelLayout.tsx
- Admins/Edit.types.ts
- Registro de bugs (README)
- production
- ThemeToggle.tsx
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- react-i18next
- zod
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- .mcp.json
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- Popover.tsx
- tokens.test.ts
- scripts
- MobileNav.tsx
- pr-self-review skill
- admins
- DESIGN.md
- navigation.types.ts
- useAdminsEditForm.ts
- fonts.test.ts
- two_factors
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- useSidebarState.ts
- i18next
- Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)
- auditEventColumns.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- Card
- DesignSystemGallery.tsx
- CardFooter.tsx
- clear_solid_queue_finished_jobs
- Itens que já existem e só são religados à interface nova
- EcommerceInertiaRuby
- CreateActiveStorageTables
- react-hook-form
- Admins/Edit.test.tsx
- graphify-sync-docs
- react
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
- create
- CardHeader.tsx
- @hookform/resolvers
- PanelLayout.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- NavigationProgress.tsx
- index.ts
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- destroy
- ADR 0010
- accessibility
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- ActivityFeed
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- usePasswordEditForm.ts
- passwords
- FieldError
- graph
- registry.ts
- usePasswordGenerator.ts
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- Tooltip do botão da sidebar preso ou reabrindo num flash (#71)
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
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- roles
- useAdminsNewForm.ts
- useDisableTwoFactorForm.ts
- 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Skeleton.tsx
- useProfileShowForm.ts
- useTwoFactorAuthenticationNewForm.ts
- useRolesNewForm.ts
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Dialog
- Nunca usar tag ERB de saída dentro de comentário ERB
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- routes.rb
- DateRangePicker.tsx
- AdminPanel::DesignSystemsController
- .call
- useSessionNewForm.ts
- Tooltip.tsx
- AuditEventFilters.tsx
- store_setting
- PageHeader.tsx
- @commitlint/cli@^21.2.4
- @commitlint/config-conventional@^21.2.4
- eslint@9.39.5
- eslint-config-prettier
- ApplicationController
- eslint-plugin-react-hooks
- .call
- husky@^9.1.7
- typescript-eslint
- vite-plugin-ruby
- Bug: dois campos 'Senha atual' com o mesmo label

## God Nodes (most connected - your core abstractions)
1. `vitest` - 112 edges
2. `react` - 107 edges
3. `react-i18next` - 105 edges
4. `@testing-library/react` - 90 edges
5. `Button()` - 88 edges
6. `Convenções de frontend (React/TypeScript)` - 75 edges
7. `DESIGN.md` - 74 edges
8. `docs/environment-setup.md` - 59 edges
9. `lucide-react` - 52 edges
10. `@testing-library/user-event` - 51 edges

## Surprising Connections (you probably didn't know these)
- `Decisão` --references--> `AuditEvent`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/audit_event.rb
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Contexto` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Contexto` --references--> `AdminToEdit`  [INFERRED]
  docs/adr/0025-page-prop-types-own-file-and-page-only-composes.md → app/frontend/pages/Admin/Admins/Edit.types.ts
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts

## Import Cycles
- None detected.

## Communities (344 total, 201 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.19
Nodes (11): FILTERABLE_EVENT_TYPES, ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event() (+3 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.09
Nodes (24): DataTable, PageHeader, StatCard, Reformulação do painel admin: plano de implementação, Fase 6 Funcionalidades pendentes, PR-01 Fontes Geist, PR-01B Galeria de design, PR-01C Galeria: componentes interativos (+16 more)

### Community 2 - "@inertiajs/react"
Cohesion: 0.13
Nodes (19): PageHeader(), Pagination(), PaginationProps, PanelLayout(), ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps (+11 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.05
Nodes (19): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+11 more)

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, forbidden, invalid_credentials, update (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.08
Nodes (28): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0018 - js-routes typed path helpers, Convenção dizia que PanelLayout/AuthLayout persistem, mas remontam (#107), Busca da DataTable: requisição e histórico por tecla (#116), Não lançado: PRs #24–#117, painel admin completo, Botões ganham novo visual, variantes e estado de carregamento, Foco vai ao conteúdo ao trocar de página, Animações de entrada/popover/modal respeitam movimento reduzido (+20 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "auditEventTypes.ts"
Cohesion: 0.36
Nodes (8): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType()

### Community 9 - "useMotionDisabled"
Cohesion: 0.05
Nodes (43): GlowSurface(), follow(), GlowSurfaceProps, LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, Magnetic() (+35 more)

### Community 10 - "vitest"
Cohesion: 0.06
Nodes (24): designSystemEntries, DesignSystemGallery, DesignSystemShow(), sections, { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, defaultProps (+16 more)

### Community 11 - "devDependencies"
Cohesion: 0.09
Nodes (22): devDependencies, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, @inertiajs/core@^3.11.0, jsdom@^30.1.3, @testing-library/jest-dom@^7.0.1, @testing-library/react@^16.3.3 (+14 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.08
Nodes (27): AdminSession, Skeleton, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, SceneBackground, docs/roadmap/, admin-redesign-pending-features.md, Colunas 2FA e Bloqueada na lista de admins (+19 more)

### Community 14 - "radix-ui"
Cohesion: 0.06
Nodes (40): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar(), AvatarProps (+32 more)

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
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.08
Nodes (39): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+31 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.17
Nodes (22): ADR 0003: Fully custom admin, no page builder, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0019, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0025, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização (+14 more)

### Community 23 - "DataTableEntry.tsx"
Cohesion: 0.08
Nodes (25): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection (+17 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.09
Nodes (23): Admins::Search, AdminsController, Avatar, Banner, Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62) (+15 more)

### Community 25 - "lucide-react"
Cohesion: 0.17
Nodes (10): QuickActions(), QuickActionsProps, EmptyState(), EmptyStateProps, emptyState, quickActions, filterQuickActions(), QuickAction (+2 more)

### Community 26 - "testing"
Cohesion: 0.04
Nodes (51): sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], rack-attack é no-op em teste por :null_store (+43 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, TabsEntry() (+1 more)

### Community 29 - "usePanelLayout.ts"
Cohesion: 0.17
Nodes (12): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), filterNavigation(), findActiveNavItem(), matches(), pathOf() (+4 more)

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
Cohesion: 0.14
Nodes (38): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, graphify-out/cache/semantic, Agentes do projeto (README) (+30 more)

### Community 34 - "Sidebar.tsx"
Cohesion: 0.30
Nodes (8): SidebarItem(), SidebarItemProps, sidebarItem, SidebarNav(), Sidebar(), sidebar, Tooltip(), sections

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

### Community 39 - "tailwind-variants"
Cohesion: 0.67
Nodes (3): SpinnerProps, spinner, tailwind-variants

### Community 40 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "PasswordEditForm.tsx"
Cohesion: 0.57
Nodes (4): PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm()

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - ".update"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 46 - "package.json"
Cohesion: 0.11
Nodes (17): @eslint/js@9.39.5, globals@^17.14.0, lint-staged@^17.6.0, prettier@^3.9.10, prettier-plugin-tailwindcss@^0.8.1, @types/react-dom@^19.3.0, typescript@6.0.3, packageManager (+9 more)

### Community 48 - "CLAUDE.md"
Cohesion: 0.06
Nodes (46): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0015 - Organização de registro de bugs e changelog, CHANGELOG.md (+38 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.14
Nodes (21): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel (seção Referência), Efeitos de movimento de superfície na galeria (brilho, inclinação, magnético, brilho varrendo), Galeria de design: componentes reais, todos os ambientes, Galeria de design (/admin/design-system), Galeria de design acompanha o front: componente novo/alterado ganha entrada no registro no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura (+13 more)

### Community 53 - "setup.ts"
Cohesion: 0.15
Nodes (10): MockPage, usePageMock, ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, @testing-library/react não limpava o DOM entre exemplos, Popover, useMediaQuery, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup (+2 more)

### Community 54 - "PanelLayout.tsx"
Cohesion: 0.09
Nodes (26): directionOffset, Reveal(), RevealDirection, RevealElement, Link(), LinkProps, link, ResetTwoFactorButton() (+18 more)

### Community 55 - "Admins/Edit.types.ts"
Cohesion: 0.48
Nodes (4): AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.17
Nodes (13): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+5 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.11
Nodes (21): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, *.test.tsx em app/frontend/pages vazava pro build, @inertiajs/vite, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, rails_helper, Navegador Chromium (snap) pro Chrome DevTools MCP (+13 more)

### Community 62 - "react-i18next"
Cohesion: 0.14
Nodes (14): AuthLayout(), Banner(), BannerProps, banner, BannerEntry(), PasswordNewForm(), PasswordNew(), usePasswordNewForm() (+6 more)

### Community 63 - "zod"
Cohesion: 0.47
Nodes (4): DeleteAdminFormValues, deleteAdminSchema, zod@^4.6.7, zod

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.26
Nodes (7): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Popover.tsx"
Cohesion: 0.07
Nodes (28): ScaleFade, ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, Dialog(), DialogProps (+20 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.17
Nodes (14): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, ColorTokensEntry(), formatRatio(), themes (+6 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "MobileNav.tsx"
Cohesion: 0.31
Nodes (6): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, renderMobileNav()

### Community 76 - "pr-self-review skill"
Cohesion: 0.12
Nodes (18): Skill close-step (fechar uma etapa), pr-self-review skill, Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, Checklist: bugs e changelog (+10 more)

### Community 77 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 78 - "DESIGN.md"
Cohesion: 0.09
Nodes (45): ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0034, Efeitos de dados: odômetro, mini-gráfico, fitas de luz, entrada com desfoque, Linhas de listagem com entrada animada em cascata, ThemeToggle (+37 more)

### Community 79 - "navigation.types.ts"
Cohesion: 0.33
Nodes (6): MobileNavProps, SidebarNavProps, SidebarProps, ActiveNavItem, NavItem, NavSection

### Community 80 - "useAdminsEditForm.ts"
Cohesion: 0.24
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminToEdit, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Decisão, Status

### Community 81 - "fonts.test.ts"
Cohesion: 0.18
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 82 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.12
Nodes (23): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelect(), MultiSelectOption (+15 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 90 - "i18next"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, i18next

### Community 91 - "Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)"
Cohesion: 0.11
Nodes (24): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp, boot.css, _boot_screen.html.erb (+16 more)

### Community 92 - "auditEventColumns.tsx"
Cohesion: 0.23
Nodes (10): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+2 more)

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.14
Nodes (14): passwords_mailer, loading, messages, boot, password_too_long, reset, pt-BR, admin_panel (+6 more)

### Community 97 - "Card"
Cohesion: 0.11
Nodes (20): StatCard(), StatCardProps, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, Card() (+12 more)

### Community 98 - "DesignSystemGallery.tsx"
Cohesion: 0.30
Nodes (9): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemEntry (+1 more)

### Community 100 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "Itens que já existem e só são religados à interface nova"
Cohesion: 0.15
Nodes (12): AuditEventFilters, DeleteAdminDialog, StoreSetting, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0042 - Papel owner sempre tem toda permissão existente, Bug: opções do gerador de senha sem agrupamento, downloadRecoveryCodesImage (+4 more)

### Community 105 - "react-hook-form"
Cohesion: 0.15
Nodes (14): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+6 more)

### Community 106 - "Admins/Edit.test.tsx"
Cohesion: 0.14
Nodes (8): renderDialog(), { routerDeleteMock }, admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "react"
Cohesion: 0.14
Nodes (16): Button(), Spinner(), AdminRowActionsButtons(), DeleteAdminDialog(), useDeleteAdminForm(), DialogEntry(), DrawerEntry(), PopoverEntry() (+8 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "create"
Cohesion: 0.07
Nodes (30): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+22 more)

### Community 134 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 135 - "@hookform/resolvers"
Cohesion: 0.47
Nodes (4): TwoFactorNewFormValues, twoFactorNewSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 136 - "PanelLayout.tsx"
Cohesion: 0.11
Nodes (15): directionOffset, SlideFade(), SlideFadeDirection, SkipLink(), SkipLinkProps, skipLink, Toast(), ToastProvider() (+7 more)

### Community 143 - "NavigationProgress.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 145 - "index.ts"
Cohesion: 0.47
Nodes (4): @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 168 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 172 - "ADR 0010"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "accessibility"
Cohesion: 0.10
Nodes (21): Carregamento por aria-busy, role=status e texto, Avatar: contêiner é a imagem acessível, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, FileDropzone role=presentation, Trocar de página leva foco ao main, forced-colors desliga efeito decorativo (+13 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.09
Nodes (24): FileDropzone, Select, TimeInput, FIELD_CONTROLS, sources, Bug: Dialog sem aria-describedby, Bug: borda de campo abaixo do contraste 3:1 (token field), Bug: borda de campo inválido com contraste insuficiente (+16 more)

### Community 194 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 238 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 239 - "FieldError"
Cohesion: 0.17
Nodes (14): FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, Input(), InputProps, input (+6 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.10
Nodes (36): Sparkline(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+28 more)

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.24
Nodes (7): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, Consequências

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.25
Nodes (5): Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, pt-BR

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 251 - "Tooltip do botão da sidebar preso ou reabrindo num flash (#71)"
Cohesion: 0.40
Nodes (5): Nav da sidebar com barra horizontal nativa ao expandir (#71), Tooltip do botão da sidebar preso ou reabrindo num flash (#71), Sidebar, SidebarNav, Tooltip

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

### Community 269 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.40
Nodes (4): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Contexto, Decisão, Status

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 275 - "Skeleton.tsx"
Cohesion: 0.38
Nodes (5): Skeleton(), SkeletonProps, skeleton, SkeletonLayoutEntry(), STATS

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 287 - "Nunca usar tag ERB de saída dentro de comentário ERB"
Cohesion: 0.50
Nodes (3): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, docs/bugs/code-structure.md

### Community 319 - "routes.rb"
Cohesion: 0.24
Nodes (9): AdminPanel::Authentication, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39), Rails.application.routes.append num spec causava 404 só em CI, Scaffold do Inertia nunca removido; root_url dependia dele (#41), Remoção do scaffold não incluiu assets estáticos (#57), AdminPanel::AuthorizationTestController (+1 more)

### Community 320 - "DateRangePicker.tsx"
Cohesion: 0.38
Nodes (5): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry()

### Community 326 - "Tooltip.tsx"
Cohesion: 0.47
Nodes (3): Tooltip só complementa nome acessível, TooltipProps, tooltipContent

### Community 327 - "AuditEventFilters.tsx"
Cohesion: 0.25
Nodes (7): Badge(), BadgeProps, badge, AuditEventFilters(), AuditEventFiltersProps, AuditActor, actors

### Community 328 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 330 - "PageHeader.tsx"
Cohesion: 0.16
Nodes (8): PageHeaderProps, GradientBackdrop(), GradientBlob(), GradientBlobProps, TwoFactorNewProps, mockUseReducedMotion, movement, { routerPostMock }

### Community 345 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

## Knowledge Gaps
- **215 isolated node(s):** `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp` (+210 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1043 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **201 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Reformulação do painel admin: plano de implementação`, `admin-redesign-pending-features.md`, `radix-ui`, `docs/environment-setup.md`, `docs/adr/README.md - Índice de ADRs`, `Bugs: estrutura de código`, `testing`, `ADR 0021 RBAC role and permission model`, `accessibility`, `adminNavigation.ts`, `CLAUDE.md`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `PanelLayout.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Popover.tsx`, `tokens.test.ts`, `DESIGN.md`, `Label`, `Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)`, `Itens que já existem e só são religados à interface nova`, `Tooltip do botão da sidebar preso ou reabrindo num flash (#71)`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **What connects `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker` to the rest of the system?**
  _215 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.08547008547008547 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ActivityFeed.test.tsx`, `@inertiajs/react`, `PanelLayout.tsx`, `useMotionDisabled`, `auditEventTypes.ts`, `devDependencies`, `radix-ui`, `NavigationProgress.tsx`, `Skeleton.tsx`, `DataTableEntry.tsx`, `lucide-react`, `testing`, `Profile/Show.tsx`, `usePanelLayout.ts`, `Sidebar.tsx`, `useAuditEventFilters.ts`, `package.json`, `adminNavigation.ts`, `setup.ts`, `PanelLayout.tsx`, `ThemeToggle.tsx`, `Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum`, `DateRangePicker.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `AuditEventFilters.tsx`, `Popover.tsx`, `tokens.test.ts`, `PageHeader.tsx`, `fonts.test.ts`, `Label`, `useSidebarState.ts`, `Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)`, `auditEventColumns.tsx`, `Card`, `Admins/Edit.test.tsx`, `react`, `FieldError`, `usePasswordGenerator.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `@inertiajs/react` be split into smaller, more focused modules?**
  _Cohesion score 0.13086770981507823 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `.update` to `ThemeToggle.tsx`, `usePanelLayout.ts`, `useSidebarState.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._