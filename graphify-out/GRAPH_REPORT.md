# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 754 files · ~199,544 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 2980 nodes · 6335 edges · 328 communities (137 shown, 191 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 162 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae8097d4`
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
- DataTable.types.ts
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
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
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
- DataTable.tsx
- eslint.config.mjs
- Admins/Index.tsx
- CLAUDE.md
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- setup.ts
- PanelLayout.tsx
- dataEffects.test.tsx
- Registro de bugs (README)
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- vite.config.ts
- AuthLayout.tsx
- zod
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- LightRibbons.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- Popover.tsx
- tokens.test.ts
- scripts
- AuditEvents/Index.tsx
- pr-self-review skill
- StoreSettingsEditForm.tsx
- DESIGN.md
- disable_two_factor
- useAdminsEditForm.ts
- fonts.test.ts
- Avatar.tsx
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Input
- i18next
- Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)
- verification_admin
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
- FileDropzone.tsx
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
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- .update
- TiltSurface.tsx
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
- useDataTable
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- usePasswordEditForm.ts
- reset
- FieldError
- graph
- registry.ts
- .rubocop.yml
- 0027 - Ícones agrupados em `components/shared/icons/`
- attributes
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
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- roles
- useAdminsNewForm.ts
- useDisableTwoFactorForm.ts
- 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- useProfileShowForm.ts
- useTwoFactorAuthenticationNewForm.ts
- useRolesNewForm.ts
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Nunca usar tag ERB de saída dentro de comentário ERB
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- DateRangePicker.tsx
- AdminPanel::DesignSystemsController
- .call
- useSessionNewForm.ts
- AuditEventFilters.tsx
- ApplicationController
- Bug: dois campos 'Senha atual' com o mesmo label

## God Nodes (most connected - your core abstractions)
1. `vitest` - 114 edges
2. `react` - 108 edges
3. `react-i18next` - 105 edges
4. `@testing-library/react` - 90 edges
5. `Button()` - 88 edges
6. `docs/environment-setup.md` - 59 edges
7. `Convenções de frontend (React/TypeScript)` - 59 edges
8. `lucide-react` - 52 edges
9. `@testing-library/user-event` - 51 edges
10. `@inertiajs/react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `filterNavigation()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/filterNavigation.ts
- `Decisão` --references--> `findActiveNavItem()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/findActiveNavItem.ts

## Import Cycles
- None detected.

## Communities (328 total, 191 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.15
Nodes (16): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+8 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.10
Nodes (25): ADR 0041 - Exclusão de conta de admin, DataTable, PageHeader, StatCard, Reformulação do painel admin: plano de implementação, PR-19 a PR-26 Telas do painel, Fase 6 Funcionalidades pendentes, PR-01 Fontes Geist (+17 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.22
Nodes (7): ButtonProps, button, RoleRowActionsButton(), RoleRow, RolesIndexProps, getRoleColumns(), { routerReloadMock }

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.05
Nodes (19): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+11 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.09
Nodes (19): ADR 0020, sources, Troca de tema com revelação circular e anel de luz, Gatilho ignora cliques enquanto a transição corre, Fallback: troca direta sem startViewTransition ou com movimento reduzido, Origem da revelação: centro do botão de tema, Troca de tema por revelação circular (View Transitions), Anel de luz de acento acompanhando a borda do círculo (+11 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "auditEventTypes.ts"
Cohesion: 0.22
Nodes (14): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+6 more)

### Community 9 - "react"
Cohesion: 0.16
Nodes (13): GlowSurface(), GlowSurfaceProps, Magnetic(), MagneticProps, ShineSweep(), ShineSweepProps, useMotionDisabled(), GlowSurfaceEntry() (+5 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (20): mockUseReducedMotion, defaultProps, fakeRegister, options, mockMobileViewport(), { routerReloadMock }, baseProps, { routerPatchMock } (+12 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.10
Nodes (21): AdminSession, Skeleton, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", docs/roadmap/, admin-redesign-pending-features.md, Colunas 2FA e Bloqueada na lista de admins, Fundo WebGL nas telas de acesso (decidir), Disponibilidade e Sistema saudável (sem fonte de dado) (+13 more)

### Community 14 - "radix-ui"
Cohesion: 0.09
Nodes (31): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps (+23 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (10): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, admin_spec, ChangeReasonRequired, code-style-and-architecture, Detalhe de evento de auditoria; diff não garantido (+2 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.22
Nodes (10): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, two_factors_spec, TwoFactorsController (+2 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.18
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (51): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+43 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.23
Nodes (17): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização (+9 more)

### Community 23 - "DataTable.types.ts"
Cohesion: 0.15
Nodes (12): DataTableHeaderCellProps, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, SEARCH_DEBOUNCE_MS, UseDataTableOptions (+4 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.13
Nodes (19): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51) (+11 more)

### Community 25 - "lucide-react"
Cohesion: 0.05
Nodes (44): Tooltip só complementa nome acessível, MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem() (+36 more)

### Community 26 - "testing"
Cohesion: 0.04
Nodes (49): sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], Rake task com exit/abort derrubava o RSpec (+41 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, TabsEntry() (+1 more)

### Community 29 - "usePanelLayout.ts"
Cohesion: 0.07
Nodes (16): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), adminNavigation, useFocusOnPageChange(), filterNavigation(), defaultPage, MockPage (+8 more)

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
Cohesion: 0.13
Nodes (42): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, graphify-out/cache/semantic, Agentes do projeto (README) (+34 more)

### Community 34 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.11
Nodes (11): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, System spec usa helpers de spec/support/browser_helpers.rb, Opção do Cuprite vai em driven_by options, nunca em Capybara.register_driver (+3 more)

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 36 - "audit-logging"
Cohesion: 0.12
Nodes (20): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, AdminSession, authenticate_with_password_spec (+12 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Popover.tsx"
Cohesion: 0.18
Nodes (9): MultiSelect(), MultiSelectOption, MultiSelectProps, Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery() (+1 more)

### Community 40 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "Sparkline.tsx"
Cohesion: 0.14
Nodes (10): SparklineProps, SparklineTone, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions, disconnect (+2 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.18
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "DataTable.tsx"
Cohesion: 0.16
Nodes (9): aria-sort=none em coluna ordenável, DataTableHeaderCell(), dataTableHeaderCell, dataTable, useRowDrawer(), Row, rows, Cartão mobile da DataTable aninhava div em p (#81) (+1 more)

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "Admins/Index.tsx"
Cohesion: 0.21
Nodes (7): formatPhone(), getAdminColumns(), AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, { routerReloadMock, routerPostMock, usePageMock }

### Community 48 - "CLAUDE.md"
Cohesion: 0.07
Nodes (35): ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, docs-writer agent, Skill create-adr, auditEventTypes, cli.pt-BR, generatePassword, i18n (+27 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.13
Nodes (19): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design (seção 17), registry.ts (galeria de design), docs/adapting-to-a-new-niche.md, Ids da galeria com prefixo gallery- (colisão com #boot-screen), Galeria de design acompanha o front no mesmo PR (+11 more)

### Community 53 - "setup.ts"
Cohesion: 0.20
Nodes (8): ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, @testing-library/react não limpava o DOM entre exemplos, Popover, useMediaQuery, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants, cleanup global em app/frontend/test/setup.ts

### Community 54 - "PanelLayout.tsx"
Cohesion: 0.10
Nodes (34): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, StaggerElement (+26 more)

### Community 55 - "dataEffects.test.tsx"
Cohesion: 0.19
Nodes (8): LightRibbons(), Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), FakeIntersectionObserver, renderInHost()

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useTheme.ts"
Cohesion: 0.06
Nodes (35): AdminPanel, AdminPanel::StoreSettingsController, ThemeToggle(), themeToggle, listeners, readCollapsed(), subscribe(), useSidebarState() (+27 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "vite.config.ts"
Cohesion: 0.15
Nodes (13): *.test.tsx em app/frontend/pages vazava pro build, @inertiajs/vite, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), Vitest devolve string vazia pra import de .css (test.css.include), Nunca *.test.tsx em app/frontend/pages, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1 (+5 more)

### Community 62 - "AuthLayout.tsx"
Cohesion: 0.10
Nodes (18): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), PasswordEdit(), PasswordNew(), SessionNew() (+10 more)

### Community 63 - "zod"
Cohesion: 0.60
Nodes (3): DeleteAdminFormValues, deleteAdminSchema, react-hook-form

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "LightRibbons.tsx"
Cohesion: 0.25
Nodes (11): follow(), LightRibbonsProps, RibbonLayer(), RIBBONS, pull(), tilt(), isHoverPointer(), pointerOffset() (+3 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.26
Nodes (7): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Popover.tsx"
Cohesion: 0.08
Nodes (26): ScaleFade, ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent (+18 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.11
Nodes (20): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, ColorTokensEntry(), formatRatio(), themes (+12 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "AuditEvents/Index.tsx"
Cohesion: 0.29
Nodes (8): Pagination(), PaginationProps, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), AdminsIndex(), AuditEventsIndex(), RolesIndex()

### Community 76 - "pr-self-review skill"
Cohesion: 0.10
Nodes (21): ADR 0010: Security practices as baseline, Skill close-step (fechar uma etapa), pr-self-review skill, Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md (+13 more)

### Community 77 - "StoreSettingsEditForm.tsx"
Cohesion: 0.36
Nodes (7): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm()

### Community 78 - "DESIGN.md"
Cohesion: 0.15
Nodes (24): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0028, ADR 0031, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio (+16 more)

### Community 79 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 80 - "useAdminsEditForm.ts"
Cohesion: 0.17
Nodes (11): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+3 more)

### Community 81 - "fonts.test.ts"
Cohesion: 0.18
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 82 - "Avatar.tsx"
Cohesion: 0.38
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.12
Nodes (21): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, PasswordGenerator(), PasswordGeneratorProps (+13 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Input"
Cohesion: 0.43
Nodes (4): Input(), InputProps, input, FieldEntry()

### Community 90 - "i18next"
Cohesion: 0.22
Nodes (7): emailOrFallback(), getAuditEventDescription(), ptBR, t, i18next, CustomTypeOptions, i18next

### Community 91 - "Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)"
Cohesion: 0.12
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 92 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.22
Nodes (9): passwords_mailer, loading, messages, boot, password_too_long, pt-BR, admin_panel, errors (+1 more)

### Community 97 - "Card"
Cohesion: 0.14
Nodes (11): QuickActions(), QuickActionsProps, StatCard(), StatCardProps, Card(), CardProps, card, DashboardShow() (+3 more)

### Community 98 - "DesignSystemGallery.tsx"
Cohesion: 0.19
Nodes (13): DesignSystemGallery(), GalleryControls(), GalleryControlsProps, GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor() (+5 more)

### Community 100 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "Itens que já existem e só são religados à interface nova"
Cohesion: 0.09
Nodes (20): AuditEventFilters, DeleteAdminDialog, FileDropzone, Select, StoreSetting, TimeInput, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo (+12 more)

### Community 105 - "FileDropzone.tsx"
Cohesion: 0.26
Nodes (7): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry()

### Community 106 - "Admins/Edit.test.tsx"
Cohesion: 0.13
Nodes (12): renderDialog(), { routerDeleteMock }, admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock } (+4 more)

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "react"
Cohesion: 0.14
Nodes (18): Button(), Dialog(), Spinner(), DeleteAdminDialog(), useDeleteAdminForm(), DialogEntry(), DrawerEntry(), PopoverEntry() (+10 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 134 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "TiltSurface.tsx"
Cohesion: 0.47
Nodes (3): TiltSurface(), TiltSurfaceProps, TiltSurfaceEntry()

### Community 168 - "Badge"
Cohesion: 0.67
Nodes (3): Badge(), BadgeProps, badge

### Community 172 - "ADR 0010"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "accessibility"
Cohesion: 0.11
Nodes (19): Carregamento por aria-busy, role=status e texto, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, Trocar de página leva foco ao main, forced-colors desliga efeito decorativo, Contraste sobre vidro no pior caso, com fallback sólido, Campo de usuário oculto em formulário de senha (+11 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.21
Nodes (11): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+3 more)

### Community 193 - "Changelog: Não lançado"
Cohesion: 0.13
Nodes (21): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, _boot_screen.html.erb, Barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (#128), Tipografia trocada para Geist, CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo, Estados de carregamento do painel, Efeitos de movimento na galeria de design (+13 more)

### Community 194 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "useDataTable"
Cohesion: 0.67
Nodes (6): useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort(), reload()

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 238 - "reset"
Cohesion: 0.40
Nodes (5): reset, expires_in, intro, link_text, subject

### Community 239 - "FieldError"
Cohesion: 0.13
Nodes (18): FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, AdminsEditForm(), AdminsNewForm(), useAdminsEditForm() (+10 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.10
Nodes (39): Sparkline(), Skeleton(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes (+31 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "attributes"
Cohesion: 0.14
Nodes (14): attributes, errors, logo, role, store_setting, models, store_setting, activerecord (+6 more)

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.29
Nodes (4): desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, pt-BR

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

### Community 269 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.33
Nodes (5): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências, Contexto, Decisão, Status

### Community 271 - "useAdminsNewForm.ts"
Cohesion: 0.47
Nodes (4): AdminsNewFormValues, adminsNewSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 279 - "useRolesNewForm.ts"
Cohesion: 0.47
Nodes (4): RolesNewFormValues, rolesNewSchema, zod@^4.6.7, zod

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 287 - "Nunca usar tag ERB de saída dentro de comentário ERB"
Cohesion: 0.50
Nodes (3): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, docs/bugs/code-structure.md

### Community 320 - "DateRangePicker.tsx"
Cohesion: 0.17
Nodes (11): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+3 more)

### Community 327 - "AuditEventFilters.tsx"
Cohesion: 0.27
Nodes (6): AuditEventRecord, AuditEventFilters(), AuditEventFiltersProps, AuditActor, AuditEventsIndexProps, actors

### Community 345 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

## Knowledge Gaps
- **207 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+202 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1042 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **191 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Reformulação do painel admin: plano de implementação`, `radix-ui`, `docs/adr/README.md - Índice de ADRs`, `Bugs: estrutura de código`, `testing`, `usePanelLayout.ts`, `Grafo de conhecimento (graphify) - guia`, `Popover.tsx`, `ADR 0021 RBAC role and permission model`, `accessibility`, `eslint.config.mjs`, `CLAUDE.md`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `PanelLayout.tsx`, `AuthLayout.tsx`, `Changelog: Não lançado`, `tokens.test.ts`, `DESIGN.md`, `Label`, `Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)`, `Itens que já existem e só são religados à interface nova`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _207 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.09666666666666666 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `useTheme.ts` to `lucide-react`, `usePanelLayout.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ActivityFeed.test.tsx`, `Roles/Index.tsx`, `CardHeader.tsx`, `SkipLink.tsx`, `vitest`, `package.json`, `radix-ui`, `TiltSurface.tsx`, `dependencies`, `DataTable.types.ts`, `lucide-react`, `Profile/Show.tsx`, `usePanelLayout.ts`, `CardBody.tsx`, `useAuditEventFilters.ts`, `Popover.tsx`, `Badge`, `Sparkline.tsx`, `DataTable.tsx`, `Admins/Index.tsx`, `PanelLayout.tsx`, `dataEffects.test.tsx`, `useTheme.ts`, `AuthLayout.tsx`, `DateRangePicker.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `LightRibbons.tsx`, `Popover.tsx`, `Label`, `Input`, `Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)`, `Card`, `DesignSystemGallery.tsx`, `CardFooter.tsx`, `FileDropzone.tsx`, `Admins/Edit.test.tsx`, `react`, `FieldError`, `registry.ts`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `ApplicationRecord` be split into smaller, more focused modules?**
  _Cohesion score 0.05380852550663871 - nodes in this community are weakly interconnected._