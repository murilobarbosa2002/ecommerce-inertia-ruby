# Graph Report - ecommerce-inertia-ruby  (2026-12-01)

## Corpus Check
- 814 files · ~219,963 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3283 nodes · 7088 edges · 362 communities (164 shown, 198 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 156 edges (avg confidence: 0.74)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f646fa4d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Reformulação do painel admin: plano de implementação
- Roles/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- DESIGN.md
- react-i18next
- app_frontend_routes
- package.json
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
- useSessionNewForm.ts
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- Sparkline.tsx
- compilerOptions
- CardBody.tsx
- Admin
- @hookform/resolvers
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Sidebar.test.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- Timeline.tsx
- Current
- AdminPanel::Authentication
- ADR 0053 - PanelLayout como layout persistente do Inertia
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- Badge
- Reformulação do painel admin: plano de implementação
- Dialog.tsx
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Label
- useAuditEventFilters.ts
- docs/adr/README.md - Índice de ADRs
- lucide-react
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
- .mcp.json
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- eslint.config.mjs
- Tooltip.tsx
- scripts
- .update
- CONTRIBUTING.md
- DataTable.tsx
- StoreSettingsEditForm.tsx
- MultiSelect.tsx
- inertia.tsx
- DesignSystemGallery.tsx
- admin
- updates
- ADR 0022 Test environment credentials committed
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Separator.tsx
- ActivityFeed.tsx
- MobileNav.tsx
- AdminPanel::RolesController
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- usePanelLayout.ts
- clear_solid_queue_finished_jobs
- ActivityFeed.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- admins
- dataEffects.test.tsx
- graphify-sync-docs
- Role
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
- Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido
- LightRibbons.tsx
- vitest
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useFocusOnPageChange
- two_factors
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- Changelog: Não lançado
- GlassEntry.tsx
- Drawer.tsx
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Avatar.tsx
- errors
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- DropdownMenuItem.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- AdminPanel::TwoFactorsController
- Switch.tsx
- FilterPopover.tsx
- graph
- react
- useMotionDisabled
- 0027 - Ícones agrupados em `components/shared/icons/`
- setup.ts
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
- useDataTable.ts
- audit_event
- roles_spec.rb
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
- .call
- useProfileShowForm.ts
- BrowserHelpers
- Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-
- adminNavigation.ts
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- AdminSession
- fieldBorder.test.ts
- destroy
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- create
- surfaceEffects.test.tsx
- AdminPanel::DesignSystemsController
- useAdminsEditForm.ts
- StatCard.tsx
- useIsVisible.test.tsx
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- AuditEvent
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- SkipLink em layout com navegação
- PasswordEditForm.tsx
- useTwoFactorAuthenticationNewForm.ts
- passwords
- useAdminsEditForm.ts
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- store_setting
- FileDropzone
- disable_two_factor
- Nunca usar tag ERB de saída dentro de comentário ERB
- Contraste sobre vidro no pior caso, com fallback sólido
- TiltSurface.tsx
- CardFooter.tsx
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- barAction.test.tsx
- application.html
- CardHeader.tsx
- StatCard.types.ts
- usePasswordEditForm.ts
- usePasswordNewForm.ts
- Bug: dois campos 'Senha atual' com o mesmo label
- rake.rb
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- on
- useDisableTwoFactorForm.ts
- useRolesNewForm.ts

## God Nodes (most connected - your core abstractions)
1. `vitest` - 130 edges
2. `react` - 130 edges
3. `react-i18next` - 119 edges
4. `Convenções de frontend (React/TypeScript)` - 101 edges
5. `@testing-library/react` - 100 edges
6. `Button()` - 94 edges
7. `DESIGN.md` - 89 edges
8. `lucide-react` - 64 edges
9. `docs/environment-setup.md` - 59 edges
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

## Communities (362 total, 198 thin omitted)

### Community 0 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.16
Nodes (17): Acessibilidade é baseline obrigatório, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, application.css, sources (+9 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.16
Nodes (17): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design como referência viva, Galeria de design acompanha o front, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050), Código da galeria carregado sob demanda (lazy) em chunk à parte (+9 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.10
Nodes (22): Pagination(), PaginationProps, button, DataTableSearchInput(), DataTableSearchInputProps, AdminRowActionsButtons(), AdminRowActionsMenu(), useAdminRowActions() (+14 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, forbidden, invalid_credentials, update (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (40): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, ADR 0025 - Page logic extraction, ADR 0027 - Icons, ADR 0029 - Component hook extraction, ADR 0032 - lucide-react icons, ADR 0033 - Composite component parts (+32 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.07
Nodes (45): Separator decorativo e Skeleton aria-hidden, Barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (#128), _boot_screen.html.erb, BarActionContext, FilterChip, FilterPopover, FormSection, glass.css (+37 more)

### Community 9 - "react-i18next"
Cohesion: 0.13
Nodes (16): Button(), ButtonProps, Spinner(), PopoverEntry(), MagneticEntry(), ShineSweepEntry(), PasswordNewForm(), usePasswordNewForm() (+8 more)

### Community 10 - "app_frontend_routes"
Cohesion: 0.09
Nodes (19): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), BannerProps, banner, PasswordNew() (+11 more)

### Community 11 - "package.json"
Cohesion: 0.08
Nodes (35): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+27 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.10
Nodes (22): AdminSession, StoreSetting, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, admin-redesign-pending-features.md, Fundo WebGL trata perda de contexto, Colunas 2FA e Bloqueada na lista de admins, Marca da loja na tela de login (decidir), Fundo WebGL nas telas de acesso (decidir) (+14 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.16
Nodes (20): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuLabelProps (+12 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.11
Nodes (6): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, BigDecimal, paper_trail, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.22
Nodes (10): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, two_factors_spec, TwoFactorsController (+2 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.18
Nodes (13): Bug: trocar senha com password em branco não trocava nada, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired, CONTRIBUTING.md (+5 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, date-fns@^4.4.0, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0 (+20 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.08
Nodes (40): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql) (+32 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "SegmentedControl.tsx"
Cohesion: 0.29
Nodes (7): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, options

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.12
Nodes (20): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51) (+12 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.17
Nodes (12): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity() (+4 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.09
Nodes (21): Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], react/prop-types falso positivo com usePage().props, Rails.application.routes.append num spec causava 404 só em CI, Todo Tree sem o binário ripgrep, Todo Tree com chave de configuração errada (+13 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.24
Nodes (16): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+8 more)

### Community 29 - "Sparkline.tsx"
Cohesion: 0.16
Nodes (8): Sparkline(), SparklineProps, toneClass, buildSparkline(), SparklineGeometry, SparklineOptions, FakeIntersectionObserver, renderInHost()

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "@hookform/resolvers"
Cohesion: 0.47
Nodes (4): AdminsNewFormValues, adminsNewSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.09
Nodes (28): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria (+20 more)

### Community 35 - "Sidebar.test.tsx"
Cohesion: 0.21
Nodes (10): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps, Sidebar(), sidebar (+2 more)

### Community 36 - "audit-logging"
Cohesion: 0.17
Nodes (15): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+7 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Timeline.tsx"
Cohesion: 0.17
Nodes (13): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+5 more)

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission() (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.12
Nodes (17): BarActionContext, PageHeader, Trocar de página leva foco ao main, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto (+9 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.22
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 46 - "Badge"
Cohesion: 0.27
Nodes (7): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns(), at(), TimelineEntry()

### Community 47 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.12
Nodes (16): docs/roadmap/admin-redesign-pending-features.md, Reformulação do painel admin: plano de implementação, ADR 0035 - react-day-picker exceção ao radix, ADR 0048, Telas de acesso e de erro com mensagens genéricas, Telas de acesso pertencem só ao painel admin, Critérios de pronto válidos para todo PR do redesign, Uma etapa por PR, na ordem, parando para confirmar (+8 more)

### Community 48 - "Dialog.tsx"
Cohesion: 0.14
Nodes (14): Dialog(), DialogProps, dialogContent, dialogOverlay, DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema (+6 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "Label"
Cohesion: 0.11
Nodes (30): Checkbox(), CheckboxProps, checkbox, FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps (+22 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.17
Nodes (14): AuditEventFilters(), AuditEventFiltersProps, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes() (+6 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.12
Nodes (22): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, Todo ADR novo ou com Status alterado ganha linha na tabela no mesmo commit (+14 more)

### Community 55 - "lucide-react"
Cohesion: 0.15
Nodes (12): PageHeaderMetric, PageHeaderProps, PageHeaderVariant, QuickActionsProps, EmptyState(), EmptyStateProps, emptyState, quickActions (+4 more)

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
Cohesion: 0.14
Nodes (13): *.test.tsx em app/frontend/pages vazava pro build, @inertiajs/vite, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version, @inertiajs/vite (+5 more)

### Community 62 - "@inertiajs/react"
Cohesion: 0.06
Nodes (45): PageHeader(), pageHeader, useBarAction(), withPanelLayout(), QuickActions(), LightRibbons(), directionOffset, Reveal() (+37 more)

### Community 63 - "zod"
Cohesion: 0.47
Nodes (4): TwoFactorNewFormValues, twoFactorNewSchema, zod@^4.6.7, zod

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
Nodes (18): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, MCP GitHub via Docker com GITHUB_PAT, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker (+10 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.26
Nodes (7): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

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
Nodes (34): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), auditEventTypes, cli.pt-BR, generatePassword, i18n (+26 more)

### Community 77 - "DataTable.tsx"
Cohesion: 0.10
Nodes (21): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+13 more)

### Community 78 - "StoreSettingsEditForm.tsx"
Cohesion: 0.16
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+6 more)

### Community 79 - "MultiSelect.tsx"
Cohesion: 0.36
Nodes (4): MultiSelect(), MultiSelectOption, MultiSelectProps, MultiSelectEntry()

### Community 80 - "inertia.tsx"
Cohesion: 0.13
Nodes (12): NavigationProgress(), NavigationProgressState, NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider(), withApp() (+4 more)

### Community 81 - "DesignSystemGallery.tsx"
Cohesion: 0.23
Nodes (11): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries, designSystemGroups (+3 more)

### Community 82 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.20
Nodes (15): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+7 more)

### Community 91 - "MobileNav.tsx"
Cohesion: 0.22
Nodes (11): MobileNav(), MobileNavProps, mobileNav, SidebarNavProps, SidebarAccount, SidebarProps, NavCountKey, NavItem (+3 more)

### Community 92 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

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
Cohesion: 0.05
Nodes (39): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec, PasswordsMailer, rack_attack (+31 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.18
Nodes (12): Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps, formatVersion() (+4 more)

### Community 100 - "usePanelLayout.ts"
Cohesion: 0.12
Nodes (18): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), listeners, readCollapsed(), subscribe(), useSidebarState() (+10 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "ActivityFeed.tsx"
Cohesion: 0.15
Nodes (14): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), emailOrFallback(), getAuditEventDescription() (+6 more)

### Community 105 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 106 - "dataEffects.test.tsx"
Cohesion: 0.39
Nodes (5): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 107 - "graphify-sync-docs"
Cohesion: 0.17
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+26 more)

### Community 108 - "Role"
Cohesion: 0.20
Nodes (3): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, role_with()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "DateRangePicker.tsx"
Cohesion: 0.20
Nodes (11): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+3 more)

### Community 132 - "Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido"
Cohesion: 0.12
Nodes (16): sources, Vidro so em conteineres principais, Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido, Zero comentário em página/componente de apresentação, StatCard e Timeline só com dado real, glass.css, motion.css, components/motion/ (+8 more)

### Community 134 - "LightRibbons.tsx"
Cohesion: 0.25
Nodes (11): follow(), LightRibbonsProps, RibbonLayer(), RIBBONS, pull(), tilt(), isHoverPointer(), pointerOffset() (+3 more)

### Community 135 - "vitest"
Cohesion: 0.06
Nodes (25): { on }, defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion (+17 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.31
Nodes (5): PanelLayout(), SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 159 - "Changelog: Não lançado"
Cohesion: 0.24
Nodes (13): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Versão única em package.json injetada como __APP_VERSION__ pelo Vite, Versão 0.x-preview sobe um menor por PR do plano de reformulação, Linha do ADR 0053 no índice (Aceito), CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo, Link Pular para o conteúdo no painel admin (+5 more)

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.08
Nodes (25): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+17 more)

### Community 172 - "Drawer.tsx"
Cohesion: 0.07
Nodes (31): ScaleFade(), offsetFor(), SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+23 more)

### Community 174 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.08
Nodes (19): AuditEventFilters, DeleteAdminDialog, MultiSelect, Toast, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Bug: Dialog sem aria-describedby (#56) (+11 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "Avatar.tsx"
Cohesion: 0.35
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 194 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "DropdownMenuItem.tsx"
Cohesion: 0.36
Nodes (5): DropdownMenuItemProps, dropdownMenuItem, SpinnerProps, spinner, tailwind-variants

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "AdminPanel::TwoFactorsController"
Cohesion: 0.18
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 238 - "Switch.tsx"
Cohesion: 0.52
Nodes (4): Switch(), SwitchProps, switchRoot, switchThumb

### Community 239 - "FilterPopover.tsx"
Cohesion: 0.19
Nodes (9): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, Harness() (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react"
Cohesion: 0.08
Nodes (48): NavigationProgressBar(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+40 more)

### Community 242 - "useMotionDisabled"
Cohesion: 0.24
Nodes (7): GlowSurface(), GlowSurfaceProps, ShineSweep(), ShineSweepProps, useMotionDisabled(), GlowSurfaceEntry(), { reducedMock }

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "setup.ts"
Cohesion: 0.17
Nodes (9): ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, @testing-library/react não limpava o DOM entre exemplos, Popover, useMediaQuery, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants, @testing-library/jest-dom@^7.0.1 (+1 more)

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

### Community 253 - "pr-self-review skill"
Cohesion: 0.12
Nodes (17): Skill close-step (fechar uma etapa), pr-self-review skill, Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, Checklist: comentários (+9 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.19
Nodes (9): PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, Bug: gerador de senha não validava a quantidade de caracteres (+1 more)

### Community 271 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 276 - "Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-"
Cohesion: 0.18
Nodes (10): Skeleton, ADR 0026 - FormField component, Button, Medidas dos controles de formulário, FormField para campos via register(), Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-, FormField, navigation-progress (+2 more)

### Community 278 - "adminNavigation.ts"
Cohesion: 0.20
Nodes (5): ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, adminNavigation, Contador do menu lateral é dado real (nav_counts), nav_counts, Sidebar

### Community 279 - "Input"
Cohesion: 0.16
Nodes (12): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, card, Input(), InputProps, input (+4 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 283 - "fieldBorder.test.ts"
Cohesion: 0.18
Nodes (9): FIELD_CONTROLS, sources, Bug: borda de campo abaixo de 3:1 (#120), docs/bugs/accessibility.md, Borda de campo usa border-field, Detalhe da linha em Drawer, tokens.css, useMediaQuery (+1 more)

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 287 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.12
Nodes (11): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, docs/bugs/testing-and-tooling.md, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, router.reload com array vazio some da query string (+3 more)

### Community 319 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 320 - "surfaceEffects.test.tsx"
Cohesion: 0.24
Nodes (5): Magnetic(), MagneticProps, buttonWrapper(), RECT, withRect()

### Community 322 - "useAdminsEditForm.ts"
Cohesion: 0.24
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminToEdit, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Decisão, Status

### Community 324 - "StatCard.tsx"
Cohesion: 0.23
Nodes (8): deltaTone, StatCard(), Skeleton(), SkeletonProps, skeleton, StatCardEntry(), DesignSystemGallery, DesignSystemShow()

### Community 326 - "useIsVisible.test.tsx"
Cohesion: 0.32
Nodes (4): useIsVisible(), disconnect, FakeIntersectionObserver, Probe()

### Community 327 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 328 - "AuditEvent"
Cohesion: 0.33
Nodes (4): ADR 0024 AuditEvent actor distinct from subject, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha, Coluna Último acesso derivada de login_succeeded

### Community 330 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.57
Nodes (4): PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm()

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 335 - "useAdminsEditForm.ts"
Cohesion: 0.48
Nodes (4): AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 339 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 341 - "disable_two_factor"
Cohesion: 0.29
Nodes (7): disable_two_factor, admin, description, not_enabled, not_found, success, cli

### Community 344 - "TiltSurface.tsx"
Cohesion: 0.47
Nodes (3): TiltSurface(), TiltSurfaceProps, TiltSurfaceEntry()

### Community 345 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 350 - "barAction.test.tsx"
Cohesion: 0.25
Nodes (4): Callback, FakeIntersectionObserver, observers, jsdom sem IntersectionObserver nem inert

### Community 352 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 353 - "StatCard.types.ts"
Cohesion: 0.50
Nodes (4): StatCardDelta, StatCardProps, StatCardTrend, SparklineTone

### Community 356 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 357 - "rake.rb"
Cohesion: 0.40
Nodes (3): Rake task com exit/abort derrubava o RSpec, RakeTaskExited, Rake task com exit derruba o RSpec

### Community 358 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.40
Nodes (4): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Contexto, Decisão, Status

### Community 359 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

## Knowledge Gaps
- **265 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+260 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1151 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **198 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido`, `DESIGN.md`, `admin-redesign-pending-features.md`, `docs/environment-setup.md`, `Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-`, `adminNavigation.ts`, `Bugs: estrutura de código`, `fieldBorder.test.ts`, `Changelog: Não lançado`, `Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Drawer.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `Label`, `@inertiajs/react`, `eslint.config.mjs`, `Tooltip.tsx`, `CONTRIBUTING.md`, `inertia.tsx`, `ActivityFeed.tsx`, `testing`, `Topbar.tsx`, `ActivityFeed.tsx`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _265 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Roles/Index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0996078431372549 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `useDataTable.ts`, `Roles/Index.tsx`, `DateRangePicker.tsx`, `LightRibbons.tsx`, `vitest`, `SkipLink.tsx`, `react-i18next`, `app_frontend_routes`, `package.json`, `PasswordGenerator.tsx`, `UserMenu.tsx`, `dependencies`, `SegmentedControl.tsx`, `Input`, `Tabs.tsx`, `Sparkline.tsx`, `CardBody.tsx`, `Sidebar.test.tsx`, `Timeline.tsx`, `Drawer.tsx`, `Badge`, `Dialog.tsx`, `Label`, `useAuditEventFilters.ts`, `lucide-react`, `useTheme.ts`, `@inertiajs/react`, `surfaceEffects.test.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `StatCard.tsx`, `useIsVisible.test.tsx`, `Tooltip.tsx`, `DataTable.tsx`, `StoreSettingsEditForm.tsx`, `MultiSelect.tsx`, `inertia.tsx`, `DesignSystemGallery.tsx`, `Separator.tsx`, `TiltSurface.tsx`, `CardFooter.tsx`, `MobileNav.tsx`, `CardHeader.tsx`, `Topbar.tsx`, `usePanelLayout.ts`, `ActivityFeed.tsx`, `DropdownMenuItem.tsx`, `dataEffects.test.tsx`, `Switch.tsx`, `FilterPopover.tsx`, `useMotionDisabled`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `.update` to `useTheme.ts`, `usePanelLayout.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._