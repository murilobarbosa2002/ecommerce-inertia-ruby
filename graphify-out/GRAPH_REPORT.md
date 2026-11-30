# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2517 nodes · 5132 edges · 265 communities (118 shown, 147 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.67)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e6cbe5a2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- Roles/Edit.test.tsx
- motion
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ActivityFeed.test.tsx
- lucide-react
- vitest
- package.json
- admin_routes_spec
- backend-conventions
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- pt-BR
- dependencies
- Current
- AdminPanel::AuditEventsController
- StoreSettingsEditForm.tsx
- accessibility
- Bugs: estrutura de código
- Tema escuro via classe .dark e tokens semânticos
- testing
- .call
- i18next
- admin
- compilerOptions
- Card.test.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- Badge
- useAuditEventFilters.ts
- audit-logging
- .call
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- ActivityFeed
- workers
- ADR 0021 RBAC role and permission model
- .update
- eslint.config.mjs
- ActivityFeed.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- vite.config.ts
- ADR 0018 js-routes typed path helpers
- RecoveryCodes.tsx
- FieldError.tsx
- Drawer.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- no-ai-attribution.yml
- Profile/Show.tsx
- Toast.tsx
- GradientBlob.test.tsx
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- react
- auditEventTypes.ts
- compilerOptions
- AdminPanel::DashboardsController
- tailwind-variants
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- react-i18next
- DropdownMenuLabel.tsx
- DropdownMenuSeparator.tsx
- Avatar.tsx
- @hookform/resolvers
- Changelog: Não lançado
- updates
- Button
- AdminPanel::TwoFactorAuthenticationsController
- MobileNav.tsx
- Ciclo de vida do Inertia exige system spec, não mock
- ADR 0028 - Acessibilidade como baseline obrigatório
- AuthLayout.test.tsx
- Admins/Edit.test.tsx
- usePanelLayout.ts
- ResetTwoFactorButton.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- auditEventColumns.tsx
- ResizeObserverStub
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Roles/New.test.tsx
- Registro de bugs (README)
- graphify-sync-docs
- github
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
- PRs exigem testes e suíte completa
- mockMobileViewport
- Nome do admin logado nao chegava ao menu/avatar
- DataTable.types.ts
- RakeTaskExited
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- call
- call
- call
- admin_credentials.rb
- PanelLayout
- CLAUDE.md
- Dialog.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- Admins/Index.tsx
- Animação só por primitivos de components/motion/
- useTheme
- graph
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- usePasswordGenerator.ts
- PanelLayout.test.tsx
- Topbar.test.tsx
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- playwright
- Namespace Admin:: colide com model Admin (#28)
- infrastructure
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- Skeleton.tsx
- browser-verification (skill)
- docs/bugs/testing-and-tooling.md
- tailwind-variants
- Roles/Index.tsx
- Verificação no navegador real (skill: browser-verification)
- Bug: params array vazio chega como [""] no Rails

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `Convenções de frontend (React/TypeScript)` - 90 edges
3. `@testing-library/react` - 80 edges
4. `react` - 71 edges
5. `react-i18next` - 59 edges
6. `Button()` - 57 edges
7. `docs/adr/README.md - Índice de ADRs` - 50 edges
8. `@testing-library/user-event` - 49 edges
9. `lucide-react` - 49 edges
10. `@inertiajs/react` - 47 edges

## Surprising Connections (you probably didn't know these)
- `pt-BR` --references--> ``rails-i18n` não traduz a chave `password_too_long` do `has_secure_password``  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `backend-conventions`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/backend-conventions.md
- `admins_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/admins_spec.rb → docs/contributing/testing.md
- `audit_event` --references--> `backend-conventions`  [EXTRACTED]
  app/models/audit_event.rb → docs/contributing/backend-conventions.md

## Import Cycles
- None detected.

## Communities (265 total, 147 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.17
Nodes (15): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, docs-writer agent (+7 more)

### Community 1 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 2 - "motion"
Cohesion: 0.16
Nodes (11): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion (+3 more)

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
Cohesion: 0.08
Nodes (38): ConfirmDialog, MotionProvider, Popover, Sidebar, SidebarItem, Tooltip, ADR 0017, ADR 0018 (+30 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ActivityFeed.test.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 9 - "lucide-react"
Cohesion: 0.14
Nodes (11): PaginationProps, QuickActions(), QuickActionsProps, EmptyState(), EmptyStateProps, emptyState, quickActions, filterQuickActions() (+3 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (17): { routerPatchMock }, { routerReloadMock }, defaultProps, fakeRegister, options, actors, { routerReloadMock }, baseProps (+9 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "backend-conventions"
Cohesion: 0.12
Nodes (16): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, audit_event, BigDecimal (+8 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.31
Nodes (12): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator(), DropdownMenuTrigger() (+4 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.12
Nodes (18): ADR 0036 - Nome, sobrenome e celular na conta de admin, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela (+10 more)

### Community 18 - "pt-BR"
Cohesion: 0.11
Nodes (21): Opções do gerador de senha sem agrupamento semântico, `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo" (+13 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+17 more)

### Community 20 - "Current"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "StoreSettingsEditForm.tsx"
Cohesion: 0.18
Nodes (12): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+4 more)

### Community 23 - "accessibility"
Cohesion: 0.06
Nodes (34): Avatar, DataTableHeaderCell, MultiSelect, Separator, Skeleton, SkipLink, admin_keyboard_navigation_spec, ADR 0028 (+26 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.08
Nodes (27): Admins::Search, DataTable, InertiaExampleController, MobileNav, Roles::Search, SidebarBrand, SidebarNav, StaggerGroup (+19 more)

### Community 25 - "Tema escuro via classe .dark e tokens semânticos"
Cohesion: 0.09
Nodes (19): ADR 0019, ADR 0020, ADR 0025, ADR 0029, ADR 0031, sources, application.html.erb, Comentario ERB com tag aninhada vazava texto cru (+11 more)

### Community 26 - "testing"
Cohesion: 0.14
Nodes (12): Drawer.tsx, Regra: todo comportamento novo tem teste e bug tem teste de regressão, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing, Capybara all(minimum: 1) para no primeiro elemento; usar count: com stagger (+4 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "i18next"
Cohesion: 0.32
Nodes (5): ptBR, i18next, CustomTypeOptions, i18next@^26.7.2, i18next

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.12
Nodes (42): ADR 0011: Tidewave MCP for debugging, ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Regra: nunca commitar com grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho (+34 more)

### Community 34 - "Badge"
Cohesion: 0.29
Nodes (6): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns(), getRoleColumns()

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 36 - "audit-logging"
Cohesion: 0.17
Nodes (15): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+7 more)

### Community 37 - ".call"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "create"
Cohesion: 0.10
Nodes (19): create, disable_two_factor, admin, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name (+11 more)

### Community 40 - "Current"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::BaseController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel, AdminPanel::RequireTwoFactor (+1 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "ActivityFeed"
Cohesion: 0.18
Nodes (10): ActivityFeed, QuickActions, E-mail longo no feed de atividade estourava largura no celular, Dashboard com números, feed de atividade e atalhos, Corrigido: rolagem horizontal no celular com e-mail longo no feed, Painel de filtros como painel deslizante no celular, Catálogo inteiro no payload pagina no cliente, Data+hora em filtro: hora em branco usa início/fim do dia (+2 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.22
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.11
Nodes (17): Índice de FileList tipado como File, eslint-disable pontual, eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0 (+9 more)

### Community 47 - "ActivityFeed.tsx"
Cohesion: 0.09
Nodes (26): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), DateRangePicker(), toDate() (+18 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.08
Nodes (32): ADR 0003: Fully custom admin, no page builder, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, ADR 0023 - Aplicação real da obrigatoriedade do 2FA (+24 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.08
Nodes (12): ADR 0019 Frontend component hierarchy and file organization, ADR 0020 Dark mode class strategy, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, CardHeader (+4 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.17
Nodes (12): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+4 more)

### Community 52 - "vite.config.ts"
Cohesion: 0.20
Nodes (9): Bug: testing-library sem afterEach(cleanup), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+1 more)

### Community 53 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.20
Nodes (3): ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`

### Community 54 - "RecoveryCodes.tsx"
Cohesion: 0.16
Nodes (10): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement, dataTable, useRowDrawer(), TwoFactorRecoveryCodes(), RecoveryCodesProps (+2 more)

### Community 56 - "Drawer.tsx"
Cohesion: 0.24
Nodes (9): directionOffset, SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+1 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.29
Nodes (8): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme()

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0025 Page prop types own file"
Cohesion: 0.18
Nodes (8): ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, PasswordGenerator, auditEventTypes, getAuditEventDescription, useAuditEventFilters, usePasswordGenerator

### Community 61 - "no-ai-attribution.yml"
Cohesion: 0.14
Nodes (14): Regra: nunca incluir atribuição de autoria de IA, commitlint, name, on, pull_request, push, types, branches (+6 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.32
Nodes (10): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+2 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.47
Nodes (5): Toast(), ToastProvider(), ToastProps, toast, renderToast()

### Community 64 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.32
Nodes (8): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "react"
Cohesion: 0.14
Nodes (12): CheckboxProps, DropdownMenuContentProps, DropdownMenuTriggerProps, DropdownMenuProps, Separator(), SeparatorProps, separator, Tooltip() (+4 more)

### Community 69 - "auditEventTypes.ts"
Cohesion: 0.36
Nodes (8): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType()

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "tailwind-variants"
Cohesion: 0.67
Nodes (3): DropdownMenuItemProps, dropdownMenuItem, tailwind-variants

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.13
Nodes (15): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, SecureRandom, security, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/ (+7 more)

### Community 77 - "react-i18next"
Cohesion: 0.16
Nodes (15): AuthLayout(), PasswordEditForm(), PasswordNewForm(), PasswordEdit(), PasswordEditProps, PasswordNew(), usePasswordEditForm(), usePasswordNewForm() (+7 more)

### Community 80 - "Avatar.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 81 - "@hookform/resolvers"
Cohesion: 0.05
Nodes (33): DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, AdminToEdit, AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues (+25 more)

### Community 82 - "Changelog: Não lançado"
Cohesion: 0.11
Nodes (21): ResetTwoFactorButton, Bug: userEvent.setup() sobrescreve navigator.clipboard, Conta de admin login-only via CLI ou admin autenticado, Telas de gerenciar admins, papéis, perfil, 2FA e configurações da loja, Log de auditoria de eventos de negócio e de mudança de registro, Excluir admin (delete_admin) com reautenticação e motivo, Corrigido: admin sem 2FA não vê telas além do dashboard e perfil, Corrigido: 2FA respeita bloqueio, tentativas de desativar contam, secret não sobrescrito (+13 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Button"
Cohesion: 0.16
Nodes (25): Button(), Checkbox(), checkbox, FieldError(), FormField(), FormFieldProps, Label(), LabelProps (+17 more)

### Community 86 - "MobileNav.tsx"
Cohesion: 0.48
Nodes (4): MobileNav(), mobileNav, renderMobileNav(), sections

### Community 87 - "Ciclo de vida do Inertia exige system spec, não mock"
Cohesion: 0.67
Nodes (3): PanelLayout.tsx, Bug: react/prop-types falso positivo com usePage().props, Ciclo de vida do Inertia exige system spec, não mock

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.11
Nodes (15): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, Dialog, Input, PanelLayout (+7 more)

### Community 90 - "Admins/Edit.test.tsx"
Cohesion: 0.22
Nodes (6): renderDialog(), { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 91 - "usePanelLayout.ts"
Cohesion: 0.06
Nodes (34): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem() (+26 more)

### Community 92 - "ResetTwoFactorButton.tsx"
Cohesion: 0.23
Nodes (8): AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.29
Nodes (7): passwords_mailer, reset, admin_panel, expires_in, intro, link_text, subject

### Community 97 - "PanelLayout"
Cohesion: 0.15
Nodes (25): PageHeader(), PageHeaderProps, PanelLayout(), StatCard(), StatCardProps, directionOffset, Reveal(), RevealDirection (+17 more)

### Community 98 - "auditEventColumns.tsx"
Cohesion: 0.24
Nodes (9): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+1 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 106 - "Registro de bugs (README)"
Cohesion: 0.16
Nodes (11): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, Categoria de bugs: accessibility (WCAG, ARIA), Categoria de bugs: audit logging (AuditEvent, PaperTrail), Categoria de bugs: authentication (login, senha, sessao, bloqueio), Categoria de bugs: code structure (organizacao de codigo), Categoria de bugs: i18n and data validation (locale, validacao), Categoria de bugs: infrastructure (banco, cache, deploy) (+3 more)

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "github"
Cohesion: 0.67
Nodes (3): GITHUB_PERSONAL_ACCESS_TOKEN, docker, github

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 134 - "Nome do admin logado nao chegava ao menu/avatar"
Cohesion: 0.29
Nodes (4): SharedProps, UserMenu, Nome do admin logado nao chegava ao menu/avatar, current_admin_json (BaseController)

### Community 135 - "DataTable.types.ts"
Cohesion: 0.19
Nodes (9): DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSortDirection, columns, Row (+1 more)

### Community 159 - "PanelLayout"
Cohesion: 0.08
Nodes (19): AdminsController, FileDropzone, Toast, ADR 0017 Motion for component animations, usePage().props.flash sempre undefined, Convencao dizia que PanelLayout/AuthLayout persistem, mas remontam, PanelLayout nao exibia flash de notice/alert, Logo por arrastar-e-soltar, só PNG/JPEG/SVG (+11 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.10
Nodes (32): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Regra: todo bug corrigido ganha entrada em docs/bugs, Regra: PR com mudança visível ganha entrada no changelog, Regra: mostrar mensagem de commit antes de commitar, Regra: decisão confirmada gera ADR, Regra: ler docs/contributing antes de mudar, Skill close-step (fechar uma etapa) (+24 more)

### Community 174 - "Dialog.tsx"
Cohesion: 0.38
Nodes (6): Dialog(), DialogProps, dialogContent, dialogOverlay, DeleteAdminDialog(), useDeleteAdminForm()

### Community 234 - "Admins/Index.tsx"
Cohesion: 0.13
Nodes (10): AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }, { routerReloadMock, routerPostMock, usePageMock }, roles (+2 more)

### Community 235 - "Animação só por primitivos de components/motion/"
Cohesion: 0.29
Nodes (4): MotionProvider(), withApp(), { createInertiaApp }, WithApp

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.17
Nodes (10): Input(), InputProps, input, PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate() (+2 more)

### Community 243 - "PanelLayout.test.tsx"
Cohesion: 0.17
Nodes (6): defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPostMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}, Bug: vi.mock com ReferenceError, usar vi.hoisted

### Community 244 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 251 - "playwright"
Cohesion: 0.50
Nodes (4): pnpm, chrome-devtools, playwright, @playwright/mcp

### Community 253 - "Namespace Admin:: colide com model Admin (#28)"
Cohesion: 0.67
Nodes (3): AuthorizationTestController, authorization_spec.rb, Bug: Rails.application.routes.append causava 404 flaky só em CI

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 266 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 268 - "browser-verification (skill)"
Cohesion: 0.33
Nodes (4): browser_helpers.rb, click_button nao encontra botao so com aria-label, browser-verification (skill), System specs usam helpers de browser_helpers

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.18
Nodes (13): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, Bug: markdownlint MD024 falso positivo no template de docs/bugs, Bug: window.matchMedia ausente no jsdom quebrava Popover, Bug: rack-attack no-op com :null_store em teste, Bug: throttle de login do Rack::Attack acumulava entre system specs, Bug: *.test.tsx em pages/ vazava pro build de produção (+5 more)

### Community 275 - "tailwind-variants"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 277 - "Roles/Index.tsx"
Cohesion: 0.13
Nodes (21): Pagination(), ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), DataTableSort, ExtraParams (+13 more)

### Community 281 - "Verificação no navegador real (skill: browser-verification)"
Cohesion: 0.33
Nodes (5): Passo 1 — spec descartável, fora do repositório, Passo 2 — olhar de verdade, Passo 3 — o que vira teste permanente, Quando usar, Verificação no navegador real (skill: browser-verification)

### Community 282 - "Bug: params array vazio chega como [""] no Rails"
Cohesion: 0.40
Nodes (5): AuditEvents::RecentActivity, DashboardsController, QuickActionsController, Bug: params array vazio chega como [""] no Rails, Bug: array vazio no router.reload nunca chega nos params

## Knowledge Gaps
- **193 isolated node(s):** `Drawer.tsx`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `@playwright/mcp`, `python3` (+188 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 847 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **147 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `docs/bugs/testing-and-tooling.md`, `accessibility`, `Bugs: estrutura de código`, `Tema escuro via classe .dark e tokens semânticos`, `testing`, `PanelLayout`, `CLAUDE.md`, `ActivityFeed`, `eslint.config.mjs`, `ActivityFeed.tsx`, `docs/adr/README.md - Índice de ADRs`, `ADR 0026 FormField shared component`, `tokens.test.ts`, `Changelog: Não lançado`, `Button`, `usePanelLayout.ts`, `PanelLayout`, `Animação só por primitivos de components/motion/`, `Topbar.test.tsx`?**
  _High betweenness centrality (0.287) - this node is a cross-community bridge._
- **What connects `Drawer.tsx`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker` to the rest of the system?**
  _193 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `testing` connect `testing` to `Convenções de frontend (React/TypeScript)`, `CLAUDE.md`, `browser-verification (skill)`, `backend-conventions`, `pr-self-review skill`, `Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste`, `Changelog: Não lançado`, `pt-BR`, `Ciclo de vida do Inertia exige system spec, não mock`, `Tema escuro via classe .dark e tokens semânticos`, `PanelLayout`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `ApplicationRecord` be split into smaller, more focused modules?**
  _Cohesion score 0.05021173623714459 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Roles/Edit.test.tsx`, `motion`, `DataTable.types.ts`, `ActivityFeed.test.tsx`, `lucide-react`, `Skeleton.tsx`, `package.json`, `UserMenu.tsx`, `tailwind-variants`, `Roles/Index.tsx`, `Tema escuro via classe .dark e tokens semânticos`, `Card.test.tsx`, `Badge`, `useAuditEventFilters.ts`, `vite.config.ts`, `RecoveryCodes.tsx`, `Drawer.tsx`, `ThemeToggle.tsx`, `Profile/Show.tsx`, `Toast.tsx`, `GradientBlob.test.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `react`, `auditEventTypes.ts`, `tokens.test.ts`, `SkipLink.tsx`, `Avatar.tsx`, `MobileNav.tsx`, `AuthLayout.test.tsx`, `Admins/Edit.test.tsx`, `usePanelLayout.ts`, `auditEventColumns.tsx`, `ResizeObserverStub`, `Roles/New.test.tsx`, `Admins/Index.tsx`, `Animação só por primitivos de components/motion/`, `usePasswordGenerator.ts`, `PanelLayout.test.tsx`, `Topbar.test.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.04846938775510204 - nodes in this community are weakly interconnected._