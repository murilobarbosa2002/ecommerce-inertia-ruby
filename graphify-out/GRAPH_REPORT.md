# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 789 files · ~207,952 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3062 nodes · 6560 edges · 347 communities (153 shown, 194 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 154 edges (avg confidence: 0.74)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ca663bc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CLAUDE.md
- Reformulação do painel admin: plano de implementação
- Roles/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- Popover.tsx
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
- CLAUDE.md
- react
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- Profile/Show.tsx
- compilerOptions
- CardBody.tsx
- Admin
- DataTable.tsx
- Admins/Index.tsx
- Tooltip.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- navigation.types.ts
- Current
- AdminPanel::Authentication
- Sparkline.tsx
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- eslint.config.mjs
- Drawer.tsx
- PanelLayout.test.tsx
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- useAuditEventFilters.ts
- useMotionDisabled
- useSessionNewForm.ts
- Registro de bugs (README)
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- tailwind-variants
- @inertiajs/react
- Button
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Magnetic.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- DateRangePicker.tsx
- Bug: borda de campo abaixo do contraste 3:1 (token field)
- scripts
- .update
- CONTRIBUTING.md
- FilterPopoverEntry.tsx
- Itens que já existem e só são religados à interface nova
- create
- useDataTable.ts
- pr-self-review skill
- QuickActions.tsx
- updates
- Sidebar.tsx
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- usePanelLayout.ts
- auditEventTypes.ts
- inertia.tsx
- useSidebarState.ts
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- DesignSystemGallery.tsx
- LightRibbons.tsx
- clear_solid_queue_finished_jobs
- i18n.ts
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Odometer.tsx
- fonts.test.ts
- graphify-sync-docs
- usePasswordNewForm.ts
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
- Convenção: FormSection por seção e SaveBar no fim do <form>
- surfaceEffects.test.tsx
- react-hook-form
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useFocusOnPageChange
- Button.tsx
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- GlassEntry.tsx
- ADR 0010
- accessibility
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- admin_responsive_layout_spec.rb
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- disable_two_factor
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- admins
- lucide-react
- Label
- graph
- registry.ts
- useAdminsEditForm.ts
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- GradientBlob.test.tsx
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- EmptyState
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
- 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- loadingStyles.test.ts
- Topbar.test.tsx
- radix-ui
- MobileNav.tsx
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- .update
- Admins/Edit.tsx
- Nunca usar tag ERB de saída dentro de comentário ERB
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- app_frontend_routes
- CardFooter.tsx
- AdminPanel::DesignSystemsController
- CardHeader.tsx
- @hookform/resolvers
- zod
- AuditEventFilters.tsx
- tailwind-variants
- ActivityFeed
- useDeleteAdminForm.ts
- usePasswordEditForm.ts
- destroy
- useTwoFactorAuthenticationNewForm.ts
- ApplicationController
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- useDisableTwoFactorForm.ts
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- FileDropzone
- passwords
- useRolesNewForm.ts
- store_setting
- useTwoFactorNewForm.ts
- on

## God Nodes (most connected - your core abstractions)
1. `vitest` - 123 edges
2. `react` - 122 edges
3. `react-i18next` - 111 edges
4. `@testing-library/react` - 96 edges
5. `Button()` - 92 edges
6. `Convenções de frontend (React/TypeScript)` - 61 edges
7. `docs/environment-setup.md` - 59 edges
8. `@testing-library/user-event` - 56 edges
9. `lucide-react` - 54 edges
10. `@inertiajs/react` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `filterNavigation()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/filterNavigation.ts

## Import Cycles
- None detected.

## Communities (347 total, 194 thin omitted)

### Community 0 - "CLAUDE.md"
Cohesion: 0.11
Nodes (27): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo, Controles com visual novo (botão, campo, tag, caixa, interruptor), Galeria de design no painel, Paleta renovada com contraste conferido por teste, Skill close-step (fechar uma etapa) (+19 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.08
Nodes (28): ADR 0041 - Exclusão de conta de admin, DataTable, PageHeader, StatCard, ThemeToggle, useTheme, Reformulação do painel admin: plano de implementação, PR-19 a PR-26 Telas do painel (+20 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.19
Nodes (10): ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps (+2 more)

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
Cohesion: 0.09
Nodes (29): ADR 0017, ADR 0019 - Frontend component hierarchy and file organization, ADR 0020, ADR 0025 - Page logic extraction, ADR 0028, ADR 0031, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação (+21 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.11
Nodes (25): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify MCP server via stdio (python3 -m graphify.serve), MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN (+17 more)

### Community 9 - "Popover.tsx"
Cohesion: 0.22
Nodes (7): MultiSelectOption, MultiSelectProps, Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery()

### Community 10 - "vitest"
Cohesion: 0.06
Nodes (20): { routerPatchMock }, mockUseReducedMotion, defaultProps, fakeRegister, options, mockMobileViewport(), options, { routerReloadMock } (+12 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (39): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+31 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.07
Nodes (32): AdminSession, Skeleton, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, ADR 0048, SceneBackground (+24 more)

### Community 14 - "radix-ui"
Cohesion: 0.18
Nodes (17): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuLabelProps, dropdownMenuLabel (+9 more)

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
Cohesion: 0.12
Nodes (17): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+9 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+22 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (45): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ResizeObserverStub, Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, @testing-library/react não limpava o DOM entre exemplos, Capybara.register_driver (+37 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "CLAUDE.md"
Cohesion: 0.14
Nodes (19): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, Regra: ADR antigo só tem a linha de Status editada; todo ADR novo ganha linha na tabela no mesmo commit (+11 more)

### Community 23 - "react"
Cohesion: 0.17
Nodes (13): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, Input(), InputProps, input, FieldEntry() (+5 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (22): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51) (+14 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.17
Nodes (12): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity() (+4 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.06
Nodes (29): Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, window.matchMedia ausente no jsdom quebrava Popover, params chave: [] chega como [""], rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, Rake task com exit/abort derrubava o RSpec (+21 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.13
Nodes (23): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+15 more)

### Community 29 - "Profile/Show.tsx"
Cohesion: 0.18
Nodes (8): Link(), LinkProps, link, LinkEntry(), ProfileShow(), ProfileShowProps, { routerPatchMock, routerDeleteMock }, { routerPostMock }

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "DataTable.tsx"
Cohesion: 0.13
Nodes (12): aria-sort=none em coluna ordenável, DataTableHeaderCell(), dataTableHeaderCell, DataTable(), dataTable, useRowDrawer(), columns, Row (+4 more)

### Community 34 - "Admins/Index.tsx"
Cohesion: 0.21
Nodes (10): formatPhone(), getAdminColumns(), AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog(), useAdminRowActions(), AdminsIndex(), AdminRow (+2 more)

### Community 35 - "Tooltip.tsx"
Cohesion: 0.21
Nodes (8): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, SidebarNavProps, Tooltip(), TooltipProps, tooltipContent

### Community 36 - "audit-logging"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "navigation.types.ts"
Cohesion: 0.24
Nodes (10): MobileNavProps, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf(), ActiveNavItem, NavItem (+2 more)

### Community 40 - "Current"
Cohesion: 0.09
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "Sparkline.tsx"
Cohesion: 0.15
Nodes (11): Sparkline(), SparklineProps, SparklineTone, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions (+3 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "Drawer.tsx"
Cohesion: 0.10
Nodes (22): ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+14 more)

### Community 48 - "PanelLayout.test.tsx"
Cohesion: 0.14
Nodes (6): defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles, { routerPostMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.15
Nodes (17): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, registry.ts (galeria de design), docs/adapting-to-a-new-niche.md, Convenção: galeria de design acompanha o front no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050) (+9 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "useMotionDisabled"
Cohesion: 0.24
Nodes (7): GlowSurface(), GlowSurfaceProps, ShineSweep(), ShineSweepProps, useMotionDisabled(), GlowSurfaceEntry(), { reducedMock }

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

### Community 61 - "tailwind-variants"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 62 - "@inertiajs/react"
Cohesion: 0.10
Nodes (35): PageHeader(), PageHeaderProps, PanelLayout(), StatCard(), StatCardProps, directionOffset, Reveal(), RevealDirection (+27 more)

### Community 63 - "Button"
Cohesion: 0.11
Nodes (28): Button(), FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, AdminsEditForm(), AdminsNewForm() (+20 more)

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
Cohesion: 0.24
Nodes (10): follow(), RibbonLayer(), pull(), MagneticProps, tilt(), isHoverPointer(), pointerOffset(), pointerRatio() (+2 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.26
Nodes (7): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "DateRangePicker.tsx"
Cohesion: 0.20
Nodes (11): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+3 more)

### Community 73 - "Bug: borda de campo abaixo do contraste 3:1 (token field)"
Cohesion: 0.12
Nodes (14): FileDropzone, ScaleFade, Select, TimeInput, FIELD_CONTROLS, sources, Bug: Dialog sem aria-describedby, Bug: borda de campo abaixo do contraste 3:1 (token field) (+6 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (31): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), auditEventTypes, cli.pt-BR, generatePassword, i18n (+23 more)

### Community 77 - "FilterPopoverEntry.tsx"
Cohesion: 0.52
Nodes (4): FilterChip(), FilterChipProps, filterChip, filterChipCount

### Community 78 - "Itens que já existem e só são religados à interface nova"
Cohesion: 0.15
Nodes (12): AuditEventFilters, DeleteAdminDialog, StoreSetting, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0042 - Papel owner sempre tem toda permissão existente, Bug: opções do gerador de senha sem agrupamento, downloadRecoveryCodesImage (+4 more)

### Community 79 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 80 - "useDataTable.ts"
Cohesion: 0.16
Nodes (15): DataTableHeaderCellProps, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable() (+7 more)

### Community 81 - "pr-self-review skill"
Cohesion: 0.18
Nodes (11): ADR 0010: Security practices as baseline, pr-self-review skill, Exportar com permissão e auditoria, Checklist: comentários, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade, Checklist: verificações reais rodadas (+3 more)

### Community 82 - "QuickActions.tsx"
Cohesion: 0.16
Nodes (9): Pagination(), PaginationProps, QuickActions(), QuickActionsProps, Dialog(), DialogProps, dialogContent, dialogOverlay (+1 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Sidebar.tsx"
Cohesion: 0.31
Nodes (7): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), Sidebar(), sidebar, sections

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "usePanelLayout.ts"
Cohesion: 0.15
Nodes (8): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), adminNavigation, useFocusOnPageChange(), Hook, Layout(), { usePageMock }

### Community 90 - "auditEventTypes.ts"
Cohesion: 0.19
Nodes (18): FILTERABLE_EVENT_TYPES, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon() (+10 more)

### Community 91 - "inertia.tsx"
Cohesion: 0.12
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 92 - "useSidebarState.ts"
Cohesion: 0.21
Nodes (10): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed(), 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto (+2 more)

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
Cohesion: 0.07
Nodes (23): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec, PasswordsMailer (+15 more)

### Community 98 - "DesignSystemGallery.tsx"
Cohesion: 0.22
Nodes (12): DesignSystemGallery(), GalleryControls(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries (+4 more)

### Community 100 - "LightRibbons.tsx"
Cohesion: 0.23
Nodes (6): LightRibbons(), LightRibbonsProps, RIBBONS, LightRibbonsEntry(), FakeIntersectionObserver, renderInHost()

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18n.ts"
Cohesion: 0.28
Nodes (4): ptBR, t, i18next, CustomTypeOptions

### Community 105 - "Odometer.tsx"
Cohesion: 0.39
Nodes (5): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 106 - "fonts.test.ts"
Cohesion: 0.33
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 107 - "graphify-sync-docs"
Cohesion: 0.11
Nodes (30): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-extractor agent, graphify-out/cache/semantic, Job knowledge_graph (CI), Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 1: bin/graphify-sync-docs pending (+22 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "Convenção: FormSection por seção e SaveBar no fim do <form>"
Cohesion: 0.27
Nodes (10): Changelog: seções de formulário em vidro, barra de salvar, ConfirmDialog em vidro, toast 2,8s/6s, Padrão de tela de formulário: seções em vidro + barra de salvar, SaveBar sticky bottom-0, nunca fixed, nunca cobre o último campo, Toast: aviso 2,8s, erro 6s (WCAG 2.2.1), Convenção: FormSection por seção e SaveBar no fim do <form>, Botão salvar type=submit, desabilitado sem dirty; status role=status, Convenção: Toast aviso 2,8s e erro 6s (duration configurável), FormSection (+2 more)

### Community 134 - "surfaceEffects.test.tsx"
Cohesion: 0.25
Nodes (6): TiltSurface(), TiltSurfaceProps, TiltSurfaceEntry(), buttonWrapper(), RECT, withRect()

### Community 135 - "react-hook-form"
Cohesion: 0.16
Nodes (14): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+6 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "Button.tsx"
Cohesion: 0.16
Nodes (7): Magnetic(), Spinner(), SpinnerProps, spinner, DrawerEntry(), MagneticEntry(), ShineSweepEntry()

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.10
Nodes (25): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+17 more)

### Community 172 - "ADR 0010"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "accessibility"
Cohesion: 0.10
Nodes (21): Carregamento por aria-busy, role=status e texto, Avatar: contêiner é a imagem acessível, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, FileDropzone role=presentation, Trocar de página leva foco ao main, forced-colors desliga efeito decorativo (+13 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "admin_responsive_layout_spec.rb"
Cohesion: 0.33
Nodes (3): react/prop-types falso positivo com usePage().props, PanelLayout, PR-14 PanelLayout com vidro

### Community 194 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 238 - "lucide-react"
Cohesion: 0.31
Nodes (5): quickActions, filterQuickActions(), QuickAction, actions, lucide-react

### Community 239 - "Label"
Cohesion: 0.12
Nodes (21): FilterPopover(), FilterOption, FilterPopoverProps, Checkbox(), CheckboxProps, checkbox, Label(), LabelProps (+13 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.09
Nodes (42): Skeleton(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+34 more)

### Community 242 - "useAdminsEditForm.ts"
Cohesion: 0.24
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminToEdit, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Decisão, Status

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.22
Nodes (6): ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, pt-BR

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 253 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "EmptyState"
Cohesion: 0.43
Nodes (4): EmptyState(), EmptyStateProps, emptyState, EmptyStateEntry()

### Community 269 - "usePasswordGenerator.ts"
Cohesion: 0.24
Nodes (7): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, Consequências

### Community 271 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 276 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 278 - "radix-ui"
Cohesion: 0.16
Nodes (11): DropdownMenuContentProps, DropdownMenuTriggerProps, Separator(), SeparatorProps, separator, Switch(), SwitchProps, switchRoot (+3 more)

### Community 279 - "MobileNav.tsx"
Cohesion: 0.48
Nodes (4): MobileNav(), mobileNav, renderMobileNav(), sections

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 284 - "Admins/Edit.tsx"
Cohesion: 0.12
Nodes (14): ResetTwoFactorButton(), AdminsEdit(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, renderDialog(), { routerDeleteMock } (+6 more)

### Community 287 - "Nunca usar tag ERB de saída dentro de comentário ERB"
Cohesion: 0.50
Nodes (3): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, docs/bugs/code-structure.md

### Community 319 - "app_frontend_routes"
Cohesion: 0.10
Nodes (18): AuthLayout(), Banner(), BannerProps, banner, PasswordEdit(), PasswordNew(), SessionNew(), TwoFactorAuthenticationNew() (+10 more)

### Community 320 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 322 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 324 - "@hookform/resolvers"
Cohesion: 0.47
Nodes (4): AdminsNewFormValues, adminsNewSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 326 - "zod"
Cohesion: 0.47
Nodes (4): ProfileShowFormValues, profileShowSchema, zod@^4.6.7, zod

### Community 327 - "AuditEventFilters.tsx"
Cohesion: 0.23
Nodes (8): Badge(), BadgeProps, badge, MultiSelect(), AuditEventFilters(), AuditEventFiltersProps, AuditActor, actors

### Community 328 - "tailwind-variants"
Cohesion: 0.36
Nodes (5): DropdownMenuItemProps, dropdownMenuItem, SkeletonProps, skeleton, tailwind-variants

### Community 330 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 331 - "useDeleteAdminForm.ts"
Cohesion: 0.60
Nodes (3): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema

### Community 333 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 337 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.40
Nodes (4): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Contexto, Decisão, Status

### Community 339 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 341 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 344 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 346 - "on"
Cohesion: 0.50
Nodes (4): on, pull_request, push, branches

## Knowledge Gaps
- **214 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+209 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1079 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **194 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `CLAUDE.md`, `Reformulação do painel admin: plano de implementação`, `Convenção: FormSection por seção e SaveBar no fim do <form>`, `Popover.tsx`, `admin-redesign-pending-features.md`, `docs/environment-setup.md`, `Topbar.test.tsx`, `Bugs: estrutura de código`, `Admins/Edit.tsx`, `GlassEntry.tsx`, `ADR 0021 RBAC role and permission model`, `accessibility`, `eslint.config.mjs`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `@inertiajs/react`, `app_frontend_routes`, `admin_responsive_layout_spec.rb`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `CONTRIBUTING.md`, `Itens que já existem e só são religados à interface nova`, `usePanelLayout.ts`, `inertia.tsx`, `testing`, `Label`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _214 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CLAUDE.md` be split into smaller, more focused modules?**
  _Cohesion score 0.10574712643678161 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `EmptyState`, `Roles/Index.tsx`, `surfaceEffects.test.tsx`, `react-hook-form`, `SkipLink.tsx`, `Popover.tsx`, `vitest`, `package.json`, `usePasswordGenerator.ts`, `radix-ui`, `Button.tsx`, `dependencies`, `Topbar.test.tsx`, `radix-ui`, `MobileNav.tsx`, `Tabs.tsx`, `Profile/Show.tsx`, `Admins/Edit.tsx`, `CardBody.tsx`, `DataTable.tsx`, `Admins/Index.tsx`, `Tooltip.tsx`, `Sparkline.tsx`, `Drawer.tsx`, `useAuditEventFilters.ts`, `useMotionDisabled`, `useTheme.ts`, `@inertiajs/react`, `app_frontend_routes`, `CardFooter.tsx`, `Button`, `CardHeader.tsx`, `Select.tsx`, `Magnetic.tsx`, `useTwoFactorRecoveryCodes.ts`, `AuditEventFilters.tsx`, `tailwind-variants`, `DateRangePicker.tsx`, `FilterPopoverEntry.tsx`, `useDataTable.ts`, `QuickActions.tsx`, `usePanelLayout.ts`, `auditEventTypes.ts`, `inertia.tsx`, `useSidebarState.ts`, `DesignSystemGallery.tsx`, `LightRibbons.tsx`, `Odometer.tsx`, `Label`, `registry.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.08465608465608465 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `useSidebarState.ts` to `useTheme.ts`, `.update`, `navigation.types.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._