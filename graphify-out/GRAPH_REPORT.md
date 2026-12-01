# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 809 files · ~218,837 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3256 nodes · 7080 edges · 353 communities (150 shown, 203 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 159 edges (avg confidence: 0.74)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0c2d0edc`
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
- FormField
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- react
- compilerOptions
- Card.test.tsx
- Admin
- AdminsNewForm.tsx
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Sidebar.test.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- Timeline.tsx
- Current
- AdminPanel::Authentication
- fonts.test.ts
- workers
- ADR 0021 RBAC role and permission model
- create
- AuditEventFilters.tsx
- motion
- app_frontend_routes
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
- @hookform/resolvers
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- inertia.test.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- eslint.config.mjs
- Tooltip.tsx
- scripts
- StoreSetting
- CONTRIBUTING.md
- DataTable.tsx
- StoreSettingsEditForm.tsx
- registry.ts
- inertia.tsx
- DesignSystemGallery.tsx
- admin
- updates
- ADR 0022 Test environment credentials committed
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- radix-ui
- ActivityFeed.tsx
- pr-self-review skill
- AdminPanel::RolesController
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
- SpinnerEntry.tsx
- StatCard.tsx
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
- Banner.tsx
- Switch.tsx
- FilterPopover.tsx
- graph
- react-i18next
- fonts.test.ts
- 0027 - Ícones agrupados em `components/shared/icons/`
- DropdownMenuLabel.tsx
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
- DataTable.types.ts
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
- PanelLayout.test.tsx
- BrowserHelpers
- ADR 0022 Test environment credentials committed
- .update
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- AdminSession
- useRowDrawer
- destroy
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- ApplicationController
- auditEventColumns.tsx
- AdminPanel::DesignSystemsController
- ActivityFeed
- Skeleton.tsx
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Roles/Edit.test.tsx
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
- dashboards_spec.rb
- Nunca usar tag ERB de saída dentro de comentário ERB
- Contraste sobre vidro no pior caso, com fallback sólido
- Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos
- .rubocop.yml
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- FakeIntersectionObserver
- application.html
- Bug: dois campos 'Senha atual' com o mesmo label

## God Nodes (most connected - your core abstractions)
1. `react` - 129 edges
2. `vitest` - 128 edges
3. `react-i18next` - 119 edges
4. `@testing-library/react` - 99 edges
5. `Convenções de frontend (React/TypeScript)` - 95 edges
6. `Button()` - 94 edges
7. `DESIGN.md` - 90 edges
8. `lucide-react` - 64 edges
9. `docs/environment-setup.md` - 59 edges
10. `@testing-library/user-event` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts
- `Contexto` --references--> `AdminToEdit`  [INFERRED]
  docs/adr/0025-page-prop-types-own-file-and-page-only-composes.md → app/frontend/pages/Admin/Admins/Edit.types.ts

## Import Cycles
- None detected.

## Communities (353 total, 203 thin omitted)

### Community 0 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.10
Nodes (26): Acessibilidade é baseline obrigatório, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, FIELD_CONTROLS, sources, Bug: borda de campo abaixo de 3:1 (#120) (+18 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.15
Nodes (20): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design como referência viva, registry.ts (galeria), docs/adapting-to-a-new-niche.md, Galeria acompanha o front no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura (+12 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.13
Nodes (20): Pagination(), PaginationProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTableColumn, useDataTable(), cancelPendingSearch() (+12 more)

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
Cohesion: 0.04
Nodes (46): ConfirmDialog, FilterPopover, Popover, Sidebar, SidebarNav, Tooltip, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes typed path helpers (+38 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.06
Nodes (53): StoreSetting, Separator decorativo e Skeleton aria-hidden, ADR 0017, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, ADR 0035 - react-day-picker exceção ao radix, ADR 0048, Chip de filtro com popover de opções marcáveis, Seções de formulário em vidro e barra de salvar (+45 more)

### Community 9 - "react-i18next"
Cohesion: 0.14
Nodes (17): Button(), ButtonProps, CardEntry(), DialogEntry(), DrawerEntry(), PopoverEntry(), MagneticEntry(), OdometerEntry() (+9 more)

### Community 10 - "app_frontend_routes"
Cohesion: 0.11
Nodes (15): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, PasswordNewForm(), PasswordNew(), PasswordRequestFormValues, passwordRequestSchema (+7 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.06
Nodes (41): AdminSession, AuditEventFilters, DeleteAdminDialog, Skeleton, Toast, ADR 0041 - Exclusão de conta de admin, ADR 0042 - Papel owner sempre tem toda permissão existente, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio (+33 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.28
Nodes (14): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator(), dropdownMenuSeparator (+6 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.12
Nodes (4): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, code-style-and-architecture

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
Nodes (46): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API) (+38 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "SegmentedControl.tsx"
Cohesion: 0.42
Nodes (6): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb

### Community 23 - "FormField"
Cohesion: 0.14
Nodes (13): Checkbox(), CheckboxProps, checkbox, MultiSelectOption, MultiSelectProps, GalleryControls(), GalleryControlsProps, CheckboxEntry() (+5 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.10
Nodes (24): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51) (+16 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.19
Nodes (11): FILTERABLE_EVENT_TYPES, ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event() (+3 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.05
Nodes (36): MockPage, usePageMock, ResizeObserverStub, Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, window.matchMedia ausente no jsdom quebrava Popover, params chave: [] chega como [""] (+28 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.25
Nodes (14): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+6 more)

### Community 29 - "react"
Cohesion: 0.10
Nodes (18): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone (+10 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "AdminsNewForm.tsx"
Cohesion: 0.25
Nodes (7): FieldError(), FieldErrorProps, fieldError, AdminsNewForm(), AdminsNewFormValues, adminsNewSchema, useAdminsNewForm()

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.08
Nodes (31): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria (+23 more)

### Community 35 - "Sidebar.test.tsx"
Cohesion: 0.17
Nodes (13): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps (+5 more)

### Community 36 - "audit-logging"
Cohesion: 0.17
Nodes (15): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, AdminSession, authenticate_with_password_spec, AuthenticateWithPassword (+7 more)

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
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "fonts.test.ts"
Cohesion: 0.14
Nodes (7): sources, Troca de tema com revelação circular, theme-transition.css, ThemeToggle, Troca de tema por revelação circular (View Transitions), Troca de tema ignora novo clique durante a transição, PR-05 troca de tema com View Transitions

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.22
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "create"
Cohesion: 0.07
Nodes (30): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+22 more)

### Community 46 - "AuditEventFilters.tsx"
Cohesion: 0.14
Nodes (15): Badge(), BadgeProps, badge, AuditEventFilters(), BadgeEntry(), sizes, tones, DataTableEntry() (+7 more)

### Community 47 - "motion"
Cohesion: 0.11
Nodes (18): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+10 more)

### Community 48 - "app_frontend_routes"
Cohesion: 0.10
Nodes (17): AdminRowActionsButtons(), DeleteAdminDialog(), useAdminRowActions(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, AdminRow, AdminsIndexProps (+9 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 52 - "Label"
Cohesion: 0.22
Nodes (13): FormField(), FormFieldProps, Label(), LabelProps, label, AdminsEditForm(), useAdminsEditForm(), DemoValues (+5 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.14
Nodes (25): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0015 - Organização de registro de bugs e changelog (+17 more)

### Community 55 - "lucide-react"
Cohesion: 0.12
Nodes (14): PageHeaderMetric, PageHeaderProps, PageHeaderVariant, QuickActions(), QuickActionsProps, EmptyState(), EmptyStateProps, emptyState (+6 more)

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
Nodes (13): *.test.tsx em app/frontend/pages vazava pro build, @inertiajs/vite, Vitest devolve string vazia para import de .css; liberar em test.css.include, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6 (+5 more)

### Community 62 - "@inertiajs/react"
Cohesion: 0.11
Nodes (32): PageHeader(), pageHeader, BarActionContext, BarActionContextValue, useBarAction(), PanelLayout(), directionOffset, Reveal() (+24 more)

### Community 63 - "@hookform/resolvers"
Cohesion: 0.15
Nodes (12): DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema, RolesNewFormValues, rolesNewSchema, TwoFactorNewFormValues, twoFactorNewSchema (+4 more)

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
Cohesion: 0.19
Nodes (10): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências (+2 more)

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

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (28): docs-writer agent, auditEventTypes, cli.pt-BR, generatePassword, i18n, i18next.d, SecureRandom, Padrão de nome de branch (+20 more)

### Community 77 - "DataTable.tsx"
Cohesion: 0.13
Nodes (21): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, DataTable(), dataTable, isRowActivation() (+13 more)

### Community 78 - "StoreSettingsEditForm.tsx"
Cohesion: 0.15
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+6 more)

### Community 79 - "registry.ts"
Cohesion: 0.15
Nodes (11): MultiSelect(), FileDropzoneEntry(), LinkEntry(), MultiSelectEntry(), PERIODS, SegmentedControlEntry(), states, SwitchEntry() (+3 more)

### Community 80 - "inertia.tsx"
Cohesion: 0.19
Nodes (7): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp, Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido

### Community 81 - "DesignSystemGallery.tsx"
Cohesion: 0.30
Nodes (9): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), DesignSystemEntry, DesignSystemGroup (+1 more)

### Community 82 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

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
Cohesion: 0.16
Nodes (9): DropdownMenuContentProps, DropdownMenuSeparatorProps, DropdownMenuTriggerProps, DropdownMenuProps, Separator(), SeparatorProps, separator, SeparatorEntry() (+1 more)

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.26
Nodes (12): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType() (+4 more)

### Community 91 - "pr-self-review skill"
Cohesion: 0.17
Nodes (12): ADR 0010: Security practices as baseline, pr-self-review skill, Exportar com permissão e auditoria, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade (+4 more)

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
Cohesion: 0.04
Nodes (45): Trocar de página leva foco ao main, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec (+37 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.32
Nodes (6): Breadcrumbs(), BreadcrumbsProps, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 100 - "AuthLayout.tsx"
Cohesion: 0.06
Nodes (33): AdminPanel, AdminPanel::StoreSettingsController, MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount (+25 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18n.ts"
Cohesion: 0.32
Nodes (5): ptBR, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo, i18next

### Community 105 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 106 - "dataEffects.test.tsx"
Cohesion: 0.20
Nodes (7): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), FakeIntersectionObserver, renderInHost()

### Community 107 - "graphify-sync-docs"
Cohesion: 0.12
Nodes (44): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, graphify-out/cache/semantic, Agentes do projeto (README) (+36 more)

### Community 108 - "Role"
Cohesion: 0.24
Nodes (3): Permission, Role, GrantResetTwoFactorAndViewAuditLogToOwner

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "SpinnerEntry.tsx"
Cohesion: 0.42
Nodes (5): Spinner(), SpinnerProps, spinner, sizes, SpinnerEntry()

### Community 134 - "StatCard.tsx"
Cohesion: 0.09
Nodes (28): GlowSurface(), follow(), GlowSurfaceProps, LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, Magnetic() (+20 more)

### Community 135 - "vitest"
Cohesion: 0.06
Nodes (21): sections, { routerPatchMock }, defaultProps, fakeRegister, options, mockMobileViewport(), options, roles (+13 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 159 - "Changelog: Não lançado"
Cohesion: 0.13
Nodes (24): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Versão única em package.json injetada como __APP_VERSION__ pelo Vite, Versão 0.x-preview sobe um menor por PR do plano de reformulação, CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo, Efeitos de movimento na galeria de design, Cabeçalho com fundo animado, feixe no Hero e ação condensada na barra superior (+16 more)

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.11
Nodes (22): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, formatRatio() (+14 more)

### Community 172 - "Drawer.tsx"
Cohesion: 0.07
Nodes (33): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, DateRangePicker(), toDate(), DateRangePickerProps (+25 more)

### Community 174 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.15
Nodes (10): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56), Bug: borda de campo inválido com contraste insuficiente (#56), Bug: label for sobrescrevia nome acessível do combobox (#72) (+2 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.21
Nodes (11): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+3 more)

### Community 193 - "Avatar.tsx"
Cohesion: 0.24
Nodes (7): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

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
Cohesion: 0.67
Nodes (3): DropdownMenuItemProps, dropdownMenuItem, tailwind-variants

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 238 - "Switch.tsx"
Cohesion: 0.52
Nodes (4): Switch(), SwitchProps, switchRoot, switchThumb

### Community 239 - "FilterPopover.tsx"
Cohesion: 0.19
Nodes (9): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, Harness() (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react-i18next"
Cohesion: 0.12
Nodes (26): Skeleton(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, ButtonEntry() (+18 more)

### Community 242 - "fonts.test.ts"
Cohesion: 0.29
Nodes (5): Fontes Geist self-hosted, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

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

### Community 253 - "pr-self-review skill"
Cohesion: 0.22
Nodes (10): Skill close-step (fechar uma etapa), Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, router.reload com array vazio some da query string, Checklist: nenhum *.test.tsx em pages/ (+2 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "DataTable.types.ts"
Cohesion: 0.17
Nodes (11): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams (+3 more)

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.13
Nodes (14): PasswordGenerator(), PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions (+6 more)

### Community 271 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 274 - "PanelLayout.test.tsx"
Cohesion: 0.20
Nodes (4): defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPatchMock, routerDeleteMock }

### Community 279 - "Input"
Cohesion: 0.16
Nodes (12): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, card, Input(), InputProps, input (+4 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 283 - "useRowDrawer"
Cohesion: 0.29
Nodes (3): useRowDrawer(), Row, rows

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 287 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.20
Nodes (10): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, rails_helper, Opção do Cuprite vai em driven_by, não em register_driver, Navegador Chromium (snap) pro Chrome DevTools MCP, Playwright/Chrome DevTools MCP: --executable-path chromium e --no-sandbox, headed (+2 more)

### Community 320 - "auditEventColumns.tsx"
Cohesion: 0.24
Nodes (7): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), AuditEventFiltersProps, AuditActor, AuditEventsIndexProps, t

### Community 322 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 327 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 328 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 330 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 333 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.29
Nodes (6): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, TwoFactorAuthenticationNew(), useTwoFactorAuthenticationNewForm(), { routerPostMock }

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 335 - "useAdminsEditForm.ts"
Cohesion: 0.24
Nodes (8): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, Decisão

### Community 339 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 344 - "Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos"
Cohesion: 0.67
Nodes (3): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, admin_spec, ChangeReasonRequired

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 356 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

## Knowledge Gaps
- **250 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+245 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1131 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **203 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `DESIGN.md`, `admin-redesign-pending-features.md`, `Bugs: estrutura de código`, `Changelog: Não lançado`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `fonts.test.ts`, `Drawer.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Label`, `docs/adr/README.md - Índice de ADRs`, `@inertiajs/react`, `eslint.config.mjs`, `Tooltip.tsx`, `CONTRIBUTING.md`, `inertia.tsx`, `testing`, `Topbar.tsx`, `AuthLayout.tsx`, `graphify-sync-docs`, `fonts.test.ts`, `pr-self-review skill`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _250 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação` be split into smaller, more focused modules?**
  _Cohesion score 0.10317460317460317 - nodes in this community are weakly interconnected._
- **Why does `DESIGN.md` connect `DESIGN.md` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `testing`, `Topbar.tsx`, `AuthLayout.tsx`, `Convenções de frontend (React/TypeScript)`, `StatCard.tsx`, `GlassEntry.tsx`, `app_frontend_routes`, `fonts.test.ts`, `CONTRIBUTING.md`, `admin-redesign-pending-features.md`, `package.json`, `docs/adr/README.md - Índice de ADRs`, `useTheme.ts`, `@inertiajs/react`, `Changelog: Não lançado`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.14736842105263157 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `DataTable.types.ts`, `StatCard.tsx`, `vitest`, `SkipLink.tsx`, `react-i18next`, `app_frontend_routes`, `package.json`, `PasswordGenerator.tsx`, `UserMenu.tsx`, `dependencies`, `SegmentedControl.tsx`, `Input`, `FormField`, `ActivityFeed.tsx`, `useRowDrawer`, `Tabs.tsx`, `Card.test.tsx`, `AdminsNewForm.tsx`, `Sidebar.test.tsx`, `Timeline.tsx`, `Drawer.tsx`, `AuditEventFilters.tsx`, `motion`, `app_frontend_routes`, `Label`, `useAuditEventFilters.ts`, `lucide-react`, `useTheme.ts`, `@inertiajs/react`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `inertia.test.tsx`, `Skeleton.tsx`, `Tooltip.tsx`, `DataTable.tsx`, `StoreSettingsEditForm.tsx`, `registry.ts`, `inertia.tsx`, `DesignSystemGallery.tsx`, `radix-ui`, `Topbar.tsx`, `AuthLayout.tsx`, `DropdownMenuItem.tsx`, `dataEffects.test.tsx`, `Banner.tsx`, `Switch.tsx`, `FilterPopover.tsx`, `react-i18next`, `DropdownMenuLabel.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._