# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2582 nodes · 5268 edges · 285 communities (138 shown, 147 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.64)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `74de215a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActivityFeed.test.tsx
- AdminPanel::RolesController
- ConfirmDialog.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ActivityFeed.tsx
- QuickActions.tsx
- vitest
- package.json
- admin_routes_spec
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- StoreSettingsEditForm.tsx
- accessibility
- Bugs: estrutura de código
- navigation.types.ts
- testing
- .call
- Tooltip.tsx
- admin
- compilerOptions
- tailwind-variants
- Admin
- Grafo de conhecimento (graphify) - guia
- adminColumns.tsx
- AuditEventFilters.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- react-i18next
- workers
- ADR 0021 RBAC role and permission model
- .update
- eslint.config.mjs
- Popover.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- vite.config.ts
- ADR 0018 js-routes typed path helpers
- Sidebar.tsx
- FormField.tsx
- Drawer.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- on
- Profile/Show.tsx
- Componente com lógica não-trivial extrai hook próprio
- Scaffold do Inertia Rails nunca removido; root_url dependia dele
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Role
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- lucide-react
- tokens.test.ts
- scripts
- SkipLink.tsx
- docs/contributing/README.md - Índice de convenções
- app_frontend_routes
- Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx
- useTwoFactorAuthenticationNewForm.ts
- Badge
- react-hook-form
- admins
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- disable_two_factor
- Scaffold da aplicação (Rails + Inertia + React + pnpm)
- ADR 0028 - Acessibilidade como baseline obrigatório
- Input.tsx
- Button.tsx
- usePanelLayout.ts
- Bug: novo AuditEvent#event_type sem rótulo do badge Tipo
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- Breadcrumbs.tsx
- ResizeObserverStub
- clear_solid_queue_finished_jobs
- DateRangePicker.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- usePasswordNewForm.ts
- Registro de bugs (README)
- graphify-sync-docs
- useDisableTwoFactorForm.ts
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
- BrowserHelpers
- two_factors
- useDataTable.ts
- DataTable.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- Tooltip da sidebar preso na tela ou reabrindo em flash
- .call
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- AuthLayout
- CLAUDE.md
- i18n
- Dialog.tsx
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Bug: descrições das rake tasks de admin como Translation missing
- FormField
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- .call
- .call
- AdminSession
- Roles/Index.tsx
- Animação só por primitivos de components/motion/
- useTheme
- ApplicationController
- graph
- MobileNav.tsx
- usePasswordGenerator.ts
- PanelLayout.test.tsx
- attributes
- Separator.tsx
- development
- useProfileShowForm.ts
- code-style-and-architecture
- useTwoFactorNewForm.ts
- application.html.erb
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- Namespace Admin:: colidia com o model Admin
- CardFooter.tsx
- infrastructure
- CardHeader.tsx
- Bug: dois campos 'Senha atual' com o mesmo label
- audit_event
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- destroy
- auditEventTypes.test
- profiles_spec
- roles
- ActivityFeed
- docs/bugs/testing-and-tooling.md
- adminNavigation.ts
- passwords
- request.get? trata HEAD como mutação
- Agentes do projeto (README)
- AdminAuthentication::RecordFailedLoginAttempt
- FormField pra campos via register
- Verificação no navegador real (skill: browser-verification)

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `Convenções de frontend (React/TypeScript)` - 81 edges
3. `@testing-library/react` - 80 edges
4. `react` - 71 edges
5. `react-i18next` - 59 edges
6. `Button()` - 57 edges
7. `docs/adr/README.md - Índice de ADRs` - 52 edges
8. `@testing-library/user-event` - 49 edges
9. `lucide-react` - 49 edges
10. `@inertiajs/react` - 47 edges

## Surprising Connections (you probably didn't know these)
- `roles_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/roles_spec.rb → docs/contributing/testing.md
- `pt-BR` --references--> `i18n`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/i18n.md
- `admins_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/admins_spec.rb → docs/contributing/testing.md
- `change_reason_required` --references--> `Trocar o papel de um admin não gerava nenhum registro de auditoria`  [EXTRACTED]
  app/models/concerns/change_reason_required.rb → docs/bugs/audit-logging.md
- `require_two_factor_spec` --references--> `Obrigatoriedade do 2FA não bloqueava visualização, só mutação`  [EXTRACTED]
  spec/requests/admin/require_two_factor_spec.rb → docs/bugs/two-factor-authentication.md

## Import Cycles
- None detected.

## Communities (285 total, 147 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.17
Nodes (12): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity() (+4 more)

### Community 1 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 2 - "ConfirmDialog.tsx"
Cohesion: 0.31
Nodes (7): Button(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, ResetTwoFactorButton(), renderConfirmDialog()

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
Nodes (39): ActivityFeed, ADR 0031, sources, E-mail longo no feed de atividade estourava largura no celular, Busca da DataTable: requisição e histórico por tecla, Select Radix uncontrolled to controlled sem defaultValues, docs/bugs/code-structure.md, docs/bugs/testing-and-tooling.md (+31 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ActivityFeed.tsx"
Cohesion: 0.21
Nodes (17): FILTERABLE_EVENT_TYPES, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+9 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.10
Nodes (18): QuickActions(), QuickActionsProps, StatCard(), StatCardProps, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement (+10 more)

### Community 10 - "vitest"
Cohesion: 0.06
Nodes (29): { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, defaultProps, options, mockMobileViewport(), renderDialog(), { routerDeleteMock } (+21 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 14 - "radix-ui"
Cohesion: 0.13
Nodes (22): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+14 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.17
Nodes (3): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0036 - Nome, sobrenome e celular na conta de admin

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.15
Nodes (14): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController (+6 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.17
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired, CONTRIBUTING.md (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+18 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (36): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0010: Security practices as baseline, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0013 - Autenticação de admin e audit logging, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, ADR 0035, config/credentials/test.yml.enc (+28 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "StoreSettingsEditForm.tsx"
Cohesion: 0.17
Nodes (13): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+5 more)

### Community 23 - "accessibility"
Cohesion: 0.07
Nodes (32): DataTableHeaderCell, MultiSelect, Separator, Skeleton, ADR 0028, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11) (+24 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.09
Nodes (25): Avatar, DataTable, MobileNav, SidebarBrand, UserMenu, admin_keyboard_navigation_spec, columns, Row (+17 more)

### Community 25 - "navigation.types.ts"
Cohesion: 0.24
Nodes (10): MobileNavProps, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf(), ActiveNavItem, NavItem (+2 more)

### Community 26 - "testing"
Cohesion: 0.09
Nodes (23): Drawer.tsx, PanelLayout.tsx, browser_helpers.rb, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Bug: react/prop-types falso positivo com usePage().props, Regra: todo comportamento novo tem teste e bug tem teste de regressão, admin_enable_two_factor_flow_spec (+15 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tooltip.tsx"
Cohesion: 0.23
Nodes (7): SidebarItem(), SidebarItemProps, sidebarItem, SidebarNavProps, Tooltip(), TooltipProps, tooltipContent

### Community 29 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "tailwind-variants"
Cohesion: 0.43
Nodes (4): CardBody(), CardBodyProps, cardBody, tailwind-variants

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.13
Nodes (40): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Regra: nunca commitar com grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote (+32 more)

### Community 34 - "adminColumns.tsx"
Cohesion: 0.27
Nodes (6): Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

### Community 35 - "AuditEventFilters.tsx"
Cohesion: 0.15
Nodes (16): MultiSelect(), AUDIT_EVENT_TYPES, AuditEventFilters(), AuditEventFiltersProps, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra() (+8 more)

### Community 36 - "audit-logging"
Cohesion: 0.10
Nodes (23): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec (+15 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.13
Nodes (6): AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 40 - "Current"
Cohesion: 0.11
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "react-i18next"
Cohesion: 0.26
Nodes (7): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm(), { routerPatchMock }

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.20
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "Popover.tsx"
Cohesion: 0.29
Nodes (6): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery(), Overflow de painel flutuante num wrapper interno

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.09
Nodes (30): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0024 - AuditEvent distingue quem agiu de quem é o evento (+22 more)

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
Nodes (9): Gotcha: teste dentro de app/frontend/pages vaza pro build (import.meta.glob), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+1 more)

### Community 53 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.17
Nodes (5): ADR 0018, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, URLs via helpers tipados do js-routes

### Community 54 - "Sidebar.tsx"
Cohesion: 0.31
Nodes (7): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), Sidebar(), sidebar, sections

### Community 55 - "FormField.tsx"
Cohesion: 0.27
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 56 - "Drawer.tsx"
Cohesion: 0.18
Nodes (13): directionOffset, SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+5 more)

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

### Community 61 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.25
Nodes (11): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+3 more)

### Community 63 - "Componente com lógica não-trivial extrai hook próprio"
Cohesion: 0.18
Nodes (10): AdminsController, ADR 0025, ADR 0029, AuthLayout, Bug: userEvent.setup() sobrescreve navigator.clipboard, Tipo da entidade do backend em arquivo próprio, Componente com lógica não-trivial extrai hook próprio, Layout renderiza Banner/Toast do flash desde a criação; erro via redirect alert (+2 more)

### Community 64 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele"
Cohesion: 0.20
Nodes (7): AdminPanel, AdminPanel, Scaffold do Inertia Rails nunca removido; root_url dependia dele, Remocao do scaffold nao incluiu assets estaticos, InertiaExampleController, root_spec.rb, app/frontend/assets/*.svg

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.32
Nodes (8): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.27
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "lucide-react"
Cohesion: 0.31
Nodes (5): quickActions, filterQuickActions(), QuickAction, actions, lucide-react

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "docs/contributing/README.md - Índice de convenções"
Cohesion: 0.09
Nodes (28): Regra: ler docs/contributing antes de mudar, pr-self-review skill, generatePassword, SecureRandom, CODE_OF_CONDUCT.md, Code Style and Architecture, docs/contributing/README.md - Índice de convenções, security (+20 more)

### Community 77 - "app_frontend_routes"
Cohesion: 0.10
Nodes (16): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), BannerProps, banner, PasswordNew() (+8 more)

### Community 78 - "Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx"
Cohesion: 0.25
Nodes (11): ADR 0019, ADR 0027, ADR 0032, ADR 0033, ADR 0034, Item de menu é entrada em adminNavigation.ts, Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx, Schema, hook e componente de formulário em arquivos separados (+3 more)

### Community 79 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.39
Nodes (4): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, useTwoFactorAuthenticationNewForm()

### Community 80 - "Badge"
Cohesion: 0.24
Nodes (8): Badge(), BadgeProps, badge, DataTableHeaderCellProps, DataTableColumn, DataTableProps, DataTableSortDirection, getRoleColumns()

### Community 81 - "react-hook-form"
Cohesion: 0.14
Nodes (15): DeleteAdminFormValues, deleteAdminSchema, AdminsNewFormValues, adminsNewSchema, RolesNewFormValues, rolesNewSchema, SessionNewForm(), LoginFormValues (+7 more)

### Community 82 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.14
Nodes (18): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelectOption, MultiSelectProps (+10 more)

### Community 86 - "disable_two_factor"
Cohesion: 0.25
Nodes (8): disable_two_factor, admin, description, not_enabled, not_found, success, pt-BR, cli

### Community 87 - "Scaffold da aplicação (Rails + Inertia + React + pnpm)"
Cohesion: 0.20
Nodes (8): ADR 0009: pnpm as Node package manager, app/views/layouts/application.html.erb, .npmrc, Procfile.dev, pnpm: .npmrc public-hoist-pattern @inertiajs/core, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100, Scaffold da aplicação (Rails + Inertia + React + pnpm), Bug: stylesheet_link_tag com --skip-asset-pipeline 404ava

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.12
Nodes (14): ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, Dialog, Input, PanelLayout, eslint.config (+6 more)

### Community 89 - "Input.tsx"
Cohesion: 0.48
Nodes (3): Input(), InputProps, input

### Community 90 - "Button.tsx"
Cohesion: 0.17
Nodes (10): ButtonProps, button, AdminRowActionsButtons(), useAdminRowActions(), AdminsIndex(), AdminRow, AdminsIndexProps, admin (+2 more)

### Community 91 - "usePanelLayout.ts"
Cohesion: 0.13
Nodes (16): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), listeners, readCollapsed(), subscribe(), useSidebarState() (+8 more)

### Community 92 - "Bug: novo AuditEvent#event_type sem rótulo do badge Tipo"
Cohesion: 0.28
Nodes (4): ptBR, t, i18next, CustomTypeOptions

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.18
Nodes (11): passwords_mailer, messages, password_too_long, reset, pt-BR, admin_panel, errors, expires_in (+3 more)

### Community 97 - "PanelLayout"
Cohesion: 0.20
Nodes (20): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, Link() (+12 more)

### Community 98 - "Breadcrumbs.tsx"
Cohesion: 0.36
Nodes (5): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, Breadcrumb no celular mostra só a página atual

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "DateRangePicker.tsx"
Cohesion: 0.19
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+1 more)

### Community 105 - "usePasswordNewForm.ts"
Cohesion: 0.39
Nodes (4): PasswordNewForm(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (8): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, name, on, pull_request, push, branches, CI bloqueia PR com doc sem extração; versão do graphify fixada

### Community 108 - "useDisableTwoFactorForm.ts"
Cohesion: 0.48
Nodes (4): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 134 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 135 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 136 - "DataTable.tsx"
Cohesion: 0.13
Nodes (13): DataTableHeaderCell(), dataTableHeaderCell, DataTable(), dataTable, useRowDrawer(), EmptyState(), EmptyStateProps, emptyState (+5 more)

### Community 143 - "Tooltip da sidebar preso na tela ou reabrindo em flash"
Cohesion: 0.25
Nodes (9): Sidebar, SidebarItem, SidebarNav, Tooltip, Nav da sidebar com barra de rolagem horizontal ao expandir, Tooltip da sidebar preso na tela ou reabrindo em flash, Tooltip só complementa nome acessível, Nunca alternar wrapper Radix (Tooltip) via ternário (gotcha) (+1 more)

### Community 145 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 148 - "Ordenação por duas colunas só aplicava direção na segunda"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por duas colunas só aplicava direção na segunda, call()

### Community 159 - "AuthLayout"
Cohesion: 0.14
Nodes (7): AdminsController, SharedProps, SkipLink, ADR 0017 Motion for component animations, usePage().props.flash sempre undefined, PanelLayout nao exibia flash de notice/alert, Layout com navegação começa com SkipLink

### Community 168 - "CLAUDE.md"
Cohesion: 0.08
Nodes (34): ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Cada event_type de AuditEvent representa um único fato, Alterado: eventos de login divididos em password_verified/login_succeeded/reauthentication_failed, Adicionado: tela de log de auditoria completo, Regra: todo bug corrigido ganha entrada em docs/bugs, Regra: PR com mudança visível ganha entrada no changelog (+26 more)

### Community 172 - "i18n"
Cohesion: 0.29
Nodes (6): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, i18n

### Community 174 - "Dialog.tsx"
Cohesion: 0.25
Nodes (9): ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, DeleteAdminDialog(), useDeleteAdminForm(), mockUseReducedMotion (+1 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.15
Nodes (17): Admin (model), ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes (+9 more)

### Community 193 - "Bug: descrições das rake tasks de admin como Translation missing"
Cohesion: 0.25
Nodes (5): ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, Corrigido: bin/rails -T mostra descrições das tasks admin em português

### Community 194 - "FormField"
Cohesion: 0.24
Nodes (8): FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, AdminsEditForm(), useAdminsEditForm(), fakeRegister

### Community 234 - "Roles/Index.tsx"
Cohesion: 0.18
Nodes (9): Pagination(), PaginationProps, DataTableSearchInput(), DataTableSearchInputProps, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps (+1 more)

### Community 235 - "Animação só por primitivos de components/motion/"
Cohesion: 0.17
Nodes (10): ADR 0017, MotionProvider(), withApp(), { createInertiaApp }, WithApp, Animação só via primitivos de components/motion e prefers-reduced-motion, Zero comentário em página/componente de apresentação, Radix com animação de saída: open controlado e forceMount (+2 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "MobileNav.tsx"
Cohesion: 0.48
Nodes (4): MobileNav(), mobileNav, renderMobileNav(), sections

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.32
Nodes (5): MAX_LENGTH, MIN_LENGTH, handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 243 - "PanelLayout.test.tsx"
Cohesion: 0.20
Nodes (5): defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles, { routerPostMock }

### Community 244 - "attributes"
Cohesion: 0.14
Nodes (14): attributes, errors, logo, role, store_setting, models, store_setting, activerecord (+6 more)

### Community 245 - "Separator.tsx"
Cohesion: 0.48
Nodes (3): Separator(), SeparatorProps, separator

### Community 247 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 249 - "useTwoFactorNewForm.ts"
Cohesion: 0.48
Nodes (4): TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, useTwoFactorNewForm()

### Community 250 - "application.html.erb"
Cohesion: 0.29
Nodes (5): ADR 0020, Nunca usar tag ERB de saída dentro de comentário ERB, Comentario ERB com tag aninhada vazava texto cru, docs/bugs/code-structure.md, Corrigido: comentário mal-formado no layout vazava texto e quebrava tema escuro

### Community 251 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.12
Nodes (21): ADR 0011: Tidewave MCP for debugging, rails_helper, Navegador Chromium (snap) pro Chrome DevTools MCP, MCP GitHub via Docker com GITHUB_PAT, MCP Playwright e Chrome DevTools via Chromium (headed, --no-sandbox), Rails Dev MCP descartado (bug fast-mcp argument), MCP servers - configuração, Tidewave MCP (/tidewave/mcp, só com bin/dev rodando, toolbar mantida) (+13 more)

### Community 253 - "Namespace Admin:: colidia com o model Admin"
Cohesion: 0.29
Nodes (5): Admin (model), AdminPanel::SessionsController, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin, namespace com as: prefixa admin_ antes do nome

### Community 254 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 257 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 266 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 271 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.07
Nodes (27): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AuditEvents::RecentActivity, AuthorizationTestController, DashboardsController, QuickActionsController, authorization_spec.rb (+19 more)

### Community 275 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 277 - "Agentes do projeto (README)"
Cohesion: 0.50
Nodes (4): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README)

### Community 280 - "FormField pra campos via register"
Cohesion: 0.67
Nodes (3): ADR 0026, FormField pra campos via register(), FormField

### Community 281 - "Verificação no navegador real (skill: browser-verification)"
Cohesion: 0.33
Nodes (5): Passo 1 — spec descartável, fora do repositório, Passo 2 — olhar de verdade, Passo 3 — o que vira teste permanente, Quando usar, Verificação no navegador real (skill: browser-verification)

## Ambiguous Edges - Review These
- `E-mail longo no feed de atividade estourava largura no celular` → `Busca da DataTable: requisição e histórico por tecla`  [AMBIGUOUS]
  docs/bugs/code-structure.md · relation: conceptually_related_to

## Knowledge Gaps
- **215 isolated node(s):** `Drawer.tsx`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp` (+210 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 866 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **147 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Tooltip da sidebar preso na tela ou reabrindo em flash`, `adminNavigation.ts`, `docs/environment-setup.md`, `StoreSettingsEditForm.tsx`, `accessibility`, `Bugs: estrutura de código`, `FormField pra campos via register`, `testing`, `AuthLayout`, `CLAUDE.md`, `ADR 0021 RBAC role and permission model`, `eslint.config.mjs`, `Popover.tsx`, `ADR 0026 FormField shared component`, `ADR 0018 js-routes typed path helpers`, `Componente com lógica não-trivial extrai hook próprio`, `tokens.test.ts`, `docs/contributing/README.md - Índice de convenções`, `Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx`, `Label`, `PanelLayout`, `Breadcrumbs.tsx`, `Animação só por primitivos de components/motion/`?**
  _High betweenness centrality (0.310) - this node is a cross-community bridge._
- **What connects `Drawer.tsx`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker` to the rest of the system?**
  _215 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ActivityFeed.test.tsx`, `ConfirmDialog.tsx`, `Convenções de frontend (React/TypeScript)`, `useDataTable.ts`, `DataTable.tsx`, `QuickActions.tsx`, `ActivityFeed.tsx`, `package.json`, `radix-ui`, `Bugs: estrutura de código`, `navigation.types.ts`, `adminColumns.tsx`, `AuditEventFilters.tsx`, `react-i18next`, `Dialog.tsx`, `vite.config.ts`, `Sidebar.tsx`, `Drawer.tsx`, `ThemeToggle.tsx`, `Profile/Show.tsx`, `FormField`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `lucide-react`, `tokens.test.ts`, `app_frontend_routes`, `Badge`, `Label`, `Input.tsx`, `Button.tsx`, `usePanelLayout.ts`, `Bug: novo AuditEvent#event_type sem rótulo do badge Tipo`, `Breadcrumbs.tsx`, `DateRangePicker.tsx`, `Roles/Index.tsx`, `Animação só por primitivos de components/motion/`, `MobileNav.tsx`, `usePasswordGenerator.ts`, `PanelLayout.test.tsx`, `Separator.tsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.1323529411764706 - nodes in this community are weakly interconnected._
- **Why does `pt-BR` connect `reset` to `Bugs: i18n e validação de dado`, `i18n`, `attributes`, `admin`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `E-mail longo no feed de atividade estourava largura no celular` and `Busca da DataTable: requisição e histórico por tecla`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._