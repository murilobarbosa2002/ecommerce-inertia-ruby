# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 805 files · ~216,011 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3219 nodes · 6972 edges · 366 communities (150 shown, 216 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 185 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `41fbf68b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Changelog: Não lançado
- Reformulação do painel admin: plano de implementação
- Admins/Index.tsx
- with
- Role
- admin
- Convenções de frontend (React/TypeScript)
- cable
- DESIGN.md
- admin-redesign-implementation-plan.md
- AuthLayout
- devDependencies
- admin_routes_spec
- admin-redesign-pending-features.md
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- SegmentedControl.tsx
- Label
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- .mcp.json
- compilerOptions
- CardBody.tsx
- Admin
- Sparkline.tsx
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Tooltip.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- StatCard.tsx
- Current
- AdminPanel::Authentication
- fonts.test.ts
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- package.json
- Toast.tsx
- app_frontend_routes
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ApplicationRecord
- useAuditEventFilters.ts
- docs/adr/README.md - Índice de ADRs
- Timeline.tsx
- ADR 0015 Bug tracking and changelog organization
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- vite.config.ts
- @inertiajs/react
- zod
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- inertia.test.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- DateRangePicker.tsx
- Tooltip.tsx
- scripts
- .update
- CONTRIBUTING.md
- DataTable.tsx
- StoreSettingsEditForm.tsx
- useDisableTwoFactorForm.ts
- AdminPanel::TwoFactorsController
- DataTableEntry.tsx
- inertia.test.tsx
- updates
- ADR 0022 Test environment credentials committed
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- radix-ui
- ActivityFeed.tsx
- DesignSystemGallery.tsx
- Troca de tema por revelação circular (View Transitions)
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- AuthLayout.tsx
- clear_solid_queue_finished_jobs
- i18n.ts
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Permission
- LightRibbons.tsx
- graphify-sync-docs
- .call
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
- tailwind-variants
- useMotionDisabled
- vitest
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useFocusOnPageChange
- AdminSession
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido
- GlassEntry.tsx
- Popover.tsx
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Avatar.tsx
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- create
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- Separator.tsx
- QuickActions.tsx
- FilterPopover.tsx
- graph
- react-i18next
- ConfirmDialog.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- pr-self-review skill
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- DataTable.tsx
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
- PasswordGenerator.tsx
- roles
- disable_two_factor
- PanelLayout.test.tsx
- BrowserHelpers
- routes.rb
- ADR 0022 Test environment credentials committed
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- CardFooter.tsx
- CardHeader.tsx
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- auditEventColumns.tsx
- AdminPanel::DesignSystemsController
- ActivityFeed
- usePasswordNewForm.ts
- DropdownMenuSeparator.tsx
- AuditEventFilters.tsx
- useRolesEditForm.ts
- Trocar de página leva foco ao main
- SkipLink em layout com navegação
- usePasswordEditForm.ts
- useTwoFactorAuthenticationNewForm.ts
- rack-attack é no-op em teste por :null_store
- useAdminsEditForm.ts
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- FileDropzone
- useAdminsNewForm.ts
- Contraste sobre vidro no pior caso, com fallback sólido
- useProfileShowForm.ts
- @hookform/resolvers
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- useRolesNewForm.ts
- application.html
- useTwoFactorNewForm.ts
- Rake task com exit/abort derrubava o RSpec
- ChangePasswordForm.tsx
- Separator decorativo e Skeleton aria-hidden
- Bug: dois campos 'Senha atual' com o mesmo label
- Array vazio via router.reload some dos params (qs)
- window.matchMedia ausente no jsdom quebrava Popover
- eslint-plugin-jsx-a11y
- eslint-plugin-react-hooks
- lint-staged@^17.6.0
- prettier@^3.9.10
- @types/react@^19.3.0
- Cursor personalizado com anel inercial

## God Nodes (most connected - your core abstractions)
1. `vitest` - 127 edges
2. `react` - 127 edges
3. `react-i18next` - 117 edges
4. `Convenções de frontend (React/TypeScript)` - 110 edges
5. `@testing-library/react` - 98 edges
6. `Button()` - 92 edges
7. `DESIGN.md` - 68 edges
8. `docs/environment-setup.md` - 59 edges
9. `lucide-react` - 57 edges
10. `@testing-library/user-event` - 56 edges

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

## Communities (366 total, 216 thin omitted)

### Community 0 - "Changelog: Não lançado"
Cohesion: 0.09
Nodes (33): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Versão única em package.json injetada como __APP_VERSION__ pelo Vite, Versão 0.x-preview sobe um menor por PR do plano de reformulação, CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo, accent é preenchimento, accent-text é texto, Exigências de acessibilidade do sistema de design (+25 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.12
Nodes (21): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Id de entrada da galeria colidia com #boot-screen e cobria a página (#132), Galeria de design como referência viva, /admin/design-system, docs/adapting-to-a-new-niche.md, Changelog: galeria de design no painel, Galeria de design acompanha o front: entrada no registro no mesmo PR (+13 more)

### Community 2 - "Admins/Index.tsx"
Cohesion: 0.15
Nodes (15): Pagination(), PaginationProps, PanelLayout(), ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, AdminsIndex() (+7 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Role"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (58): ActivityFeed, AdminsController, FileDropzone, Popover, QuickActions, ResetTwoFactorButton, StaggerGroup, Toast (+50 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.14
Nodes (20): ADR 0019 - Frontend component hierarchy and file organization, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização, ADR 0048, useTheme, Telas de acesso do painel com respostas genéricas, Mapa do desenho para o código (+12 more)

### Community 9 - "admin-redesign-implementation-plan.md"
Cohesion: 0.12
Nodes (21): ADR 0035 - react-day-picker exceção ao radix, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Atalhos em sequência exigem opção de desativar (WCAG 2.1.4), Fundo Prisma WebGL2 com fallbacks (sem WebGL2, movimento reduzido, perda de contexto), Fundo WebGL precisa tratar perda de contexto, Efeitos e infraestrutura visual (fundo 3D, vidro, cursor), Tratamento de perda de contexto WebGL, Uma etapa por PR, pausa para confirmação (+13 more)

### Community 10 - "AuthLayout"
Cohesion: 0.14
Nodes (14): AuthLayout(), PasswordEditForm(), PasswordNewForm(), PasswordEdit(), PasswordEditProps, PasswordNew(), usePasswordEditForm(), usePasswordNewForm() (+6 more)

### Community 11 - "devDependencies"
Cohesion: 0.08
Nodes (26): devDependencies, @commitlint/config-conventional@^21.2.4, eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, husky@^9.1.7, jsdom@^30.1.3, prettier-plugin-tailwindcss@^0.8.1 (+18 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.10
Nodes (21): AdminSession, Skeleton, StoreSetting, docs/roadmap/, admin-redesign-pending-features.md, Colunas 2FA e Bloqueada na lista de admins, Marca da loja na tela de login (decidir), Fundo WebGL nas telas de acesso (decidir) (+13 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.22
Nodes (16): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator() (+8 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (9): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me, code-style-and-architecture, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha (+1 more)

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
Nodes (24): dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (46): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, ResizeObserverStub, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql) (+38 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "SegmentedControl.tsx"
Cohesion: 0.26
Nodes (9): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator(), PERIODS (+1 more)

### Community 23 - "Label"
Cohesion: 0.09
Nodes (33): Checkbox(), CheckboxProps, checkbox, FormField(), FormFieldProps, Label(), LabelProps, label (+25 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.12
Nodes (18): Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51), E-mail longo no feed estourava largura do Painel no celular (#115), Linha divisória do drawer mobile parava antes do botão de fechar (#69) (+10 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.12
Nodes (15): Teste da galeria estourava 5s só na suíte completa, markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], react/prop-types falso positivo com usePage().props, Todo Tree sem o binário ripgrep, Todo Tree com chave de configuração errada, userEvent.setup() substitui navigator.clipboard, vi.mock com variável externa no factory quebrava (ReferenceError) (+7 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.25
Nodes (14): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+6 more)

### Community 29 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Sparkline.tsx"
Cohesion: 0.16
Nodes (10): SparklineProps, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions, disconnect, FakeIntersectionObserver (+2 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.09
Nodes (29): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria (+21 more)

### Community 35 - "Tooltip.tsx"
Cohesion: 0.13
Nodes (20): MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarNavProps (+12 more)

### Community 36 - "audit-logging"
Cohesion: 0.14
Nodes (18): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession (+10 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "StatCard.tsx"
Cohesion: 0.15
Nodes (13): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Odometer(), OdometerProps, Sparkline() (+5 more)

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission() (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "fonts.test.ts"
Cohesion: 0.14
Nodes (4): sources, docs/bugs/infrastructure.md, Fontes Geist/Geist Mono self-hosted via fontsource, nunca CDN, Troca de tema ignora novo clique durante a transição

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 46 - "package.json"
Cohesion: 0.11
Nodes (17): @commitlint/cli@^21.2.4, eslint@9.39.5, eslint-plugin-react@^7.37.5, globals@^17.14.0, @inertiajs/core@^3.11.0, @types/react-dom@^19.3.0, typescript-eslint@^8.72.1, packageManager (+9 more)

### Community 47 - "Toast.tsx"
Cohesion: 0.20
Nodes (12): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+4 more)

### Community 48 - "app_frontend_routes"
Cohesion: 0.11
Nodes (14): formatPhone(), getAdminColumns(), AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock } (+6 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 52 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.16
Nodes (22): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0015 - Organização de registro de bugs e changelog (+14 more)

### Community 55 - "Timeline.tsx"
Cohesion: 0.14
Nodes (16): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+8 more)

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
Cohesion: 0.12
Nodes (15): MockPage, usePageMock, *.test.tsx em app/frontend/pages vazava pro build, @testing-library/react não limpava o DOM entre exemplos, @inertiajs/vite, Vitest devolve string vazia para import de .css (liberar em test.css.include), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3 (+7 more)

### Community 62 - "@inertiajs/react"
Cohesion: 0.08
Nodes (30): PageHeader(), PageHeaderProps, directionOffset, Reveal(), RevealDirection, RevealElement, Card(), CardProps (+22 more)

### Community 63 - "zod"
Cohesion: 0.47
Nodes (4): LoginFormValues, loginSchema, zod@^4.6.7, zod

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "inertia.test.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.21
Nodes (10): AdminToEdit, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Contexto (+2 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "DateRangePicker.tsx"
Cohesion: 0.23
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns (+1 more)

### Community 73 - "Tooltip.tsx"
Cohesion: 0.25
Nodes (8): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, Tooltip(), TooltipProps, tooltipContent

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (28): docs-writer agent, auditEventTypes, cli.pt-BR, generatePassword, i18n, i18next.d, SecureRandom, Padrão de nome de branch (+20 more)

### Community 77 - "DataTable.tsx"
Cohesion: 0.16
Nodes (12): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, DashboardShow(), TwoFactorRecoveryCodes(), RecoveryCodesProps (+4 more)

### Community 78 - "StoreSettingsEditForm.tsx"
Cohesion: 0.11
Nodes (18): FileDropzone role=presentation, FieldError(), FieldErrorProps, fieldError, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps (+10 more)

### Community 80 - "AdminPanel::TwoFactorsController"
Cohesion: 0.18
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 81 - "DataTableEntry.tsx"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 82 - "inertia.test.tsx"
Cohesion: 0.18
Nodes (8): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp, entryAnchor, Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "radix-ui"
Cohesion: 0.20
Nodes (9): DropdownMenuItemProps, dropdownMenuItem, DropdownMenuLabelProps, dropdownMenuLabel, Switch(), SwitchProps, switchRoot, switchThumb (+1 more)

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.30
Nodes (9): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+1 more)

### Community 91 - "DesignSystemGallery.tsx"
Cohesion: 0.25
Nodes (10): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries, designSystemGroups (+2 more)

### Community 92 - "Troca de tema por revelação circular (View Transitions)"
Cohesion: 0.14
Nodes (13): ADR 0020, sources, Movimento via primitivos de components/motion, Troca de tema por revelação circular (View Transitions), Changelog: troca de tema com revelação circular, import.meta.glob resolve a partir da raiz do Vitest; provar que achou arquivos, Tema escuro por classe .dark; componente usa tokens semânticos, Hook global vai em app/frontend/hooks/ (+5 more)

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
Cohesion: 0.08
Nodes (22): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Convenção dizia que PanelLayout/AuthLayout persistem, mas remontam (#107), Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec, PasswordsMailer (+14 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.35
Nodes (5): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, formatVersion()

### Community 100 - "AuthLayout.tsx"
Cohesion: 0.07
Nodes (31): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), BannerProps (+23 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18n.ts"
Cohesion: 0.28
Nodes (4): ptBR, t, i18next, CustomTypeOptions

### Community 105 - "Permission"
Cohesion: 0.20
Nodes (3): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, role_with()

### Community 106 - "LightRibbons.tsx"
Cohesion: 0.21
Nodes (8): LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, pointerRatio(), LightRibbonsEntry(), FakeIntersectionObserver, renderInHost()

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (43): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, graphify-out/cache/semantic, Agentes do projeto (README) (+35 more)

### Community 108 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "tailwind-variants"
Cohesion: 0.36
Nodes (5): SkeletonProps, skeleton, SpinnerProps, spinner, tailwind-variants

### Community 134 - "useMotionDisabled"
Cohesion: 0.10
Nodes (22): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, ShineSweep(), ShineSweepProps (+14 more)

### Community 135 - "vitest"
Cohesion: 0.08
Nodes (18): Skeleton(), DesignSystemGallery, DesignSystemShow(), { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, defaultProps, options (+10 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 159 - "Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido"
Cohesion: 0.50
Nodes (5): MotionProvider, Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido, Efeitos de ponteiro escrevem style direto e usam useMotionDisabled, useIsVisible, useMotionDisabled

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.09
Nodes (31): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+23 more)

### Community 172 - "Popover.tsx"
Cohesion: 0.08
Nodes (27): ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, Drawer(), shouldDismissOnDrag(), DrawerProps (+19 more)

### Community 174 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.07
Nodes (34): AuditEventFilters, DeleteAdminDialog, MultiSelect, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, ADR 0017, ADR 0028 (+26 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.13
Nodes (15): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum (+7 more)

### Community 193 - "Avatar.tsx"
Cohesion: 0.35
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 194 - "admin"
Cohesion: 0.12
Nodes (16): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+8 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 238 - "QuickActions.tsx"
Cohesion: 0.12
Nodes (11): QuickActions(), QuickActionsProps, EmptyState(), EmptyStateProps, emptyState, adminNavigation, quickActions, filterQuickActions() (+3 more)

### Community 239 - "FilterPopover.tsx"
Cohesion: 0.19
Nodes (9): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, Harness() (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react-i18next"
Cohesion: 0.08
Nodes (49): Button(), Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes (+41 more)

### Community 242 - "ConfirmDialog.tsx"
Cohesion: 0.17
Nodes (12): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, ResetTwoFactorButton(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps (+4 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "errors"
Cohesion: 0.33
Nodes (6): errors, logo, models, store_setting, activerecord, attributes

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

### Community 253 - "pr-self-review skill"
Cohesion: 0.11
Nodes (19): Skill close-step (fechar uma etapa), pr-self-review skill, Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, router.reload com array vazio some da query string (+11 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "DataTable.tsx"
Cohesion: 0.10
Nodes (21): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+13 more)

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.27
Nodes (6): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 271 - "disable_two_factor"
Cohesion: 0.25
Nodes (8): disable_two_factor, admin, description, not_enabled, not_found, success, pt-BR, cli

### Community 274 - "PanelLayout.test.tsx"
Cohesion: 0.29
Nodes (3): defaultPage, MockPage, { routerDeleteMock, usePageMock }

### Community 276 - "routes.rb"
Cohesion: 0.33
Nodes (6): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39), Rails.application.routes.append num spec causava 404 só em CI, AdminPanel::AuthorizationTestController, spec/controllers/concerns/admin_panel/authorization_spec.rb

### Community 279 - "Input"
Cohesion: 0.15
Nodes (12): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, card, Input(), InputProps, input (+4 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 284 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 287 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.33
Nodes (4): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout

### Community 319 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.33
Nodes (5): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências, Contexto, Decisão, Status

### Community 320 - "auditEventColumns.tsx"
Cohesion: 0.23
Nodes (12): FILTERABLE_EVENT_TYPES, AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES (+4 more)

### Community 322 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 327 - "AuditEventFilters.tsx"
Cohesion: 0.25
Nodes (7): Badge(), BadgeProps, badge, AuditEventFilters(), AuditEventFiltersProps, AuditActor, actors

### Community 339 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 345 - "@hookform/resolvers"
Cohesion: 0.47
Nodes (4): DeleteAdminFormValues, deleteAdminSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 355 - "Separator decorativo e Skeleton aria-hidden"
Cohesion: 0.67
Nodes (3): Separator decorativo e Skeleton aria-hidden, Separator, Skeleton

### Community 356 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 358 - "Array vazio via router.reload some dos params (qs)"
Cohesion: 0.67
Nodes (3): Array vazio via router.reload some dos params (qs), AdminPanel::DashboardsController, AuditEvents::RecentActivity

### Community 359 - "window.matchMedia ausente no jsdom quebrava Popover"
Cohesion: 0.67
Nodes (3): window.matchMedia ausente no jsdom quebrava Popover, Popover, useMediaQuery

## Knowledge Gaps
- **255 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+250 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1125 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **216 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Changelog: Não lançado`, `Reformulação do painel admin: plano de implementação`, `DESIGN.md`, `admin-redesign-implementation-plan.md`, `docs/environment-setup.md`, `Label`, `Bugs: estrutura de código`, `Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `fonts.test.ts`, `Popover.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Timeline.tsx`, `@inertiajs/react`, `auditEventColumns.tsx`, `Tooltip.tsx`, `CONTRIBUTING.md`, `inertia.test.tsx`, `Troca de tema por revelação circular (View Transitions)`, `testing`, `Topbar.tsx`, `graphify-sync-docs`, `QuickActions.tsx`, `pr-self-review skill`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _255 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Changelog: Não lançado` be split into smaller, more focused modules?**
  _Cohesion score 0.0855614973262032 - nodes in this community are weakly interconnected._
- **Why does `DESIGN.md` connect `DESIGN.md` to `Changelog: Não lançado`, `Reformulação do painel admin: plano de implementação`, `Convenções de frontend (React/TypeScript)`, `useMotionDisabled`, `admin-redesign-implementation-plan.md`, `admin-redesign-pending-features.md`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `fonts.test.ts`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `package.json`, `docs/adr/README.md - Índice de ADRs`, `useTheme.ts`, `CONTRIBUTING.md`, `inertia.test.tsx`, `Troca de tema por revelação circular (View Transitions)`, `testing`, `Topbar.tsx`, `AuthLayout.tsx`, `QuickActions.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.12380952380952381 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Sparkline.tsx` to `DataTable.tsx`, `Admins/Index.tsx`, `tailwind-variants`, `useMotionDisabled`, `vitest`, `SkipLink.tsx`, `PasswordGenerator.tsx`, `UserMenu.tsx`, `dependencies`, `SegmentedControl.tsx`, `Input`, `Label`, `CardFooter.tsx`, `CardHeader.tsx`, `Tabs.tsx`, `CardBody.tsx`, `Tooltip.tsx`, `StatCard.tsx`, `Popover.tsx`, `package.json`, `Toast.tsx`, `app_frontend_routes`, `useAuditEventFilters.ts`, `Timeline.tsx`, `useTheme.ts`, `@inertiajs/react`, `auditEventColumns.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `inertia.test.tsx`, `DropdownMenuSeparator.tsx`, `AuditEventFilters.tsx`, `DateRangePicker.tsx`, `Tooltip.tsx`, `DataTable.tsx`, `StoreSettingsEditForm.tsx`, `DataTableEntry.tsx`, `inertia.test.tsx`, `radix-ui`, `DesignSystemGallery.tsx`, `Topbar.tsx`, `AuthLayout.tsx`, `LightRibbons.tsx`, `Separator.tsx`, `QuickActions.tsx`, `FilterPopover.tsx`, `react-i18next`, `ConfirmDialog.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._