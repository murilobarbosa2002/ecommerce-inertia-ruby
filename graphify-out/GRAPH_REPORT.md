# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2585 nodes · 5043 edges · 281 communities (124 shown, 157 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.68)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f51e08d5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- useRolesEditForm.ts
- MobileNav.tsx
- with
- Role
- admin
- PanelLayout
- cable
- ActivityFeed.tsx
- QuickActions.tsx
- vitest
- package.json
- admin_routes_spec
- backend-conventions
- tailwind-variants
- ADR 0013 Admin auth and audit logging
- steps
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- pt-BR
- dependencies
- Current
- AdminPanel::AuditEventsController
- react-hook-form
- accessibility
- Bugs: estrutura de código
- Convenções de frontend (React/TypeScript)
- testing
- .call
- auditEventColumns.tsx
- admin
- compilerOptions
- DateRangePicker.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- Badge
- useAuditEventFilters.ts
- ADR 0010
- .call
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- react-i18next
- workers
- Changelog: Não lançado
- .update
- eslint.config.mjs
- Popover.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- app_frontend_routes
- CONTRIBUTING.md
- Gotcha: setState em useEffect e ref.current proibidos
- Checkbox.tsx
- Tooltip da sidebar preso/flash (#71)
- PasswordGenerator.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- no-ai-attribution.yml
- Profile/Show.tsx
- Grafo de conhecimento (graphify) - guia
- URLs via helpers tipados js-routes
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Card.test.tsx
- auditEventTypes.ts
- compilerOptions
- AdminPanel::DashboardsController
- Button
- tokens.test.ts
- scripts
- SkipLink.tsx
- navigation.types.ts
- PanelLayout.test.tsx
- ApplicationRecord
- vite.config.ts
- FormField
- @hookform/resolvers
- Dialog
- updates
- AuditEventFilters.tsx
- AdminPanel::TwoFactorAuthenticationsController
- GradientBlob.test.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- i18next
- app_frontend_routes
- PanelLayout.tsx
- DataTable.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- react
- BrowserHelpers
- setup.ts
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Animação só por primitivos de components/motion/
- Registro de bugs (README)
- ActivityFeed.test.tsx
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
- ADR 0020 Dark mode class strategy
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
- pr-self-review skill
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- lucide-react
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- EmptyState.tsx
- AuditEvents/Index.tsx
- useTheme
- Toast.tsx
- graph
- testing-and-tooling
- Skeleton.tsx
- Permission
- Tooltip.tsx
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- Drawer.tsx
- .call
- infrastructure
- Banner.tsx
- AdminSession
- useSidebarState.ts
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- Admins/Edit.types.ts
- browser-verification (skill)
- Admins/Edit.test.tsx
- Roles/Edit.test.tsx
- useDisableTwoFactorForm.ts
- graphify-docs-update skill
- Roles/Index.tsx
- AuthLayout.test.tsx
- no-hardcoded-palette.test.ts

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `@testing-library/react` - 80 edges
3. `react` - 70 edges
4. `react-i18next` - 58 edges
5. `Button()` - 57 edges
6. `docs/adr/README.md - Índice de ADRs` - 50 edges
7. `@testing-library/user-event` - 49 edges
8. `lucide-react` - 48 edges
9. `@inertiajs/react` - 46 edges
10. `testing` - 45 edges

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

## Communities (281 total, 157 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.16
Nodes (15): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, docs-writer agent (+7 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "MobileNav.tsx"
Cohesion: 0.16
Nodes (15): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem (+7 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (50): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+42 more)

### Community 4 - "Role"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "PanelLayout"
Cohesion: 0.17
Nodes (18): PageHeader(), PageHeaderProps, PanelLayout(), QuickActions(), StatCard(), StatCardProps, Reveal(), Card() (+10 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ActivityFeed.tsx"
Cohesion: 0.21
Nodes (11): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+3 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.16
Nodes (11): QuickActionsProps, Dialog(), DialogProps, dialogContent, dialogOverlay, DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues (+3 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (21): { routerPatchMock }, { routerReloadMock }, defaultProps, fakeRegister, options, mockMobileViewport(), roles, { routerPostMock } (+13 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "backend-conventions"
Cohesion: 0.09
Nodes (28): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+20 more)

### Community 14 - "tailwind-variants"
Cohesion: 0.07
Nodes (34): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar(), AvatarProps (+26 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (8): ADR 0013 Admin auth and audit logging, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", namespace as: prefixa admin_ (#39), PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Admin session expiration and remember me

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.09
Nodes (18): AdminPanel::SessionsController, ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Namespace Admin:: colide com model Admin (#28), Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb` (+10 more)

### Community 18 - "pt-BR"
Cohesion: 0.13
Nodes (19): `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo", auditEventTypes, auditEventTypes.test (+11 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+18 more)

### Community 20 - "Current"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "react-hook-form"
Cohesion: 0.18
Nodes (13): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+5 more)

### Community 23 - "accessibility"
Cohesion: 0.07
Nodes (31): DataTableHeaderCell, MultiSelect, Separator, Skeleton, ADR 0028, application.html.erb, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby` (+23 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.10
Nodes (24): Admins::Search, Avatar, DataTable, FlashData, InertiaExampleController, AdminPanel::RequireTwoFactor, Roles::Search, SharedProps (+16 more)

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.05
Nodes (43): @fontsource-variable/inter, @inertiajs/core, AnimatePresence, Context7, Controller, Edit.tsx, Popover, Popover.variants (+35 more)

### Community 26 - "testing"
Cohesion: 0.05
Nodes (44): BaseController#user_for_paper_trail, Drawer.tsx, PanelLayout.tsx, PasswordsMailer, StoreSetting, VerifyTwoFactorCode, admin_enable_two_factor_flow_spec.rb, admin_keyboard_navigation_spec.rb (+36 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "auditEventColumns.tsx"
Cohesion: 0.23
Nodes (10): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+2 more)

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "DateRangePicker.tsx"
Cohesion: 0.22
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+1 more)

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.13
Nodes (20): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, graphify MCP server / python3 -m graphify.serve, graphifyy[mcp] extra, Consultar o grafo antes de mudança não trivial, docker (+12 more)

### Community 34 - "Badge"
Cohesion: 0.67
Nodes (3): Badge(), BadgeProps, badge

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 36 - "ADR 0010"
Cohesion: 0.11
Nodes (20): ADR 0036 - Nome, sobrenome e celular na conta de admin, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste (+12 more)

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

### Community 42 - "react-i18next"
Cohesion: 0.28
Nodes (7): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm(), react-i18next

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "Changelog: Não lançado"
Cohesion: 0.07
Nodes (29): PasswordInput, Store settings screen, Toast, Admin login-only criado via bin/rails admin:create, Entradas animadas em listas, dashboard e perfil, Excluir admin com permissão delete_admin, Upload de logo por drag-and-drop, Painel de filtros como drawer no celular (+21 more)

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "Popover.tsx"
Cohesion: 0.31
Nodes (5): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery()

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.06
Nodes (38): Card, Label.variants, ADR 0003: Fully custom admin, no page builder, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n (+30 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.10
Nodes (8): ADR 0019 Frontend component hierarchy and file organization, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, Select Radix uncontrolled->controlled (#48), Novo visual e variantes dos botões, FormField para campos via register(), userEvent.setup() sobrescreve navigator.clipboard, useAdminsNewForm

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "app_frontend_routes"
Cohesion: 0.17
Nodes (10): AuthLayout(), Link(), LinkProps, link, PasswordNew(), RolesNew(), SessionNew(), TwoFactorAuthenticationNew() (+2 more)

### Community 52 - "CONTRIBUTING.md"
Cohesion: 0.14
Nodes (18): Regra: fluxo git (branch por mudança, commit Commitizen em português, sempre PR), Regra: ler docs/contributing antes e atualizá-los junto, Backend Conventions, CODE_OF_CONDUCT.md, Code Style and Architecture, docs/contributing/README.md - Índice de convenções, SECURITY.md, Skills do projeto (.claude/skills/README.md) (+10 more)

### Community 53 - "Gotcha: setState em useEffect e ref.current proibidos"
Cohesion: 0.29
Nodes (7): FileDropzone, PanelLayout, FileDropzone é role=presentation, eslint-plugin-react-hooks, Índice de FileList tipado como File, Gotcha: setState em useEffect e ref.current proibidos, no-unnecessary-condition

### Community 54 - "Checkbox.tsx"
Cohesion: 0.26
Nodes (6): CheckboxProps, checkbox, SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 55 - "Tooltip da sidebar preso/flash (#71)"
Cohesion: 0.16
Nodes (14): MobileNav, Sidebar, SidebarBrand, SidebarItem, SidebarNav, Tooltip, Linha divisória do drawer mobile (#69), Scrollbar horizontal no nav da sidebar (#71) (+6 more)

### Community 56 - "PasswordGenerator.tsx"
Cohesion: 0.17
Nodes (10): Input(), InputProps, input, PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate() (+2 more)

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
Cohesion: 0.14
Nodes (11): ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, CardHeader, PasswordGenerator, auditEventTypes (+3 more)

### Community 61 - "no-ai-attribution.yml"
Cohesion: 0.14
Nodes (12): Regra: nunca incluir atribuição Claude/Anthropic, commitlint, name, on, pull_request, push, types, branches (+4 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.25
Nodes (11): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+3 more)

### Community 63 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.15
Nodes (26): ADR 0043 - Grafo de conhecimento com graphify versionado no git, .gitignore, graph.json, GRAPH_REPORT.md, graphify, graphify-out/, graphify update . --force, Husky (+18 more)

### Community 64 - "URLs via helpers tipados js-routes"
Cohesion: 0.25
Nodes (8): @/routes, ADR 0018, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, environment, js_routes, JsRoutes, URLs via helpers tipados js-routes, js-routes

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.33
Nodes (7): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 69 - "auditEventTypes.ts"
Cohesion: 0.36
Nodes (8): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType()

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Button"
Cohesion: 0.19
Nodes (11): Button(), PasswordNewForm(), usePasswordNewForm(), ChangePasswordForm(), useProfileShowForm(), TwoFactorNewForm(), useTwoFactorNewForm(), TwoFactorAuthenticationNewForm() (+3 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "navigation.types.ts"
Cohesion: 0.22
Nodes (11): MobileNavProps, SidebarNavProps, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf(), ActiveNavItem (+3 more)

### Community 77 - "PanelLayout.test.tsx"
Cohesion: 0.15
Nodes (4): adminNavigation, defaultPage, MockPage, { routerDeleteMock, usePageMock }

### Community 78 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 79 - "vite.config.ts"
Cohesion: 0.22
Nodes (8): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby, @vitejs/plugin-react

### Community 80 - "FormField"
Cohesion: 0.19
Nodes (18): Checkbox(), FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, Label(), LabelProps (+10 more)

### Community 81 - "@hookform/resolvers"
Cohesion: 0.13
Nodes (14): AdminsNewFormValues, adminsNewSchema, PasswordRequestFormValues, passwordRequestSchema, ProfileShowFormValues, profileShowSchema, RolesNewFormValues, rolesNewSchema (+6 more)

### Community 82 - "Dialog"
Cohesion: 0.25
Nodes (7): ConfirmDialog, RadixAlertDialog, RadixDialog, Confirmação de reset 2FA via Dialog, ConfirmDialog só para ação irreversível, Dialog sem onOpenChange é não-fechável, Diálogo associa descrição via RadixDialog.Description

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "AuditEventFilters.tsx"
Cohesion: 0.22
Nodes (7): MultiSelect(), MultiSelectOption, MultiSelectProps, AuditEventFilters(), AuditEventFiltersProps, AuditActor, actors

### Community 86 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.11
Nodes (14): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, Dialog, Input, eslint.config (+6 more)

### Community 89 - "i18next"
Cohesion: 0.47
Nodes (3): ptBR, i18next, CustomTypeOptions

### Community 90 - "app_frontend_routes"
Cohesion: 0.20
Nodes (7): formatPhone(), getAdminColumns(), AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, { routerReloadMock, routerPostMock, usePageMock }

### Community 91 - "PanelLayout.tsx"
Cohesion: 0.14
Nodes (12): TWO_FACTOR_SETUP_PAGES, useFocusOnPageChange(), Hook, Layout(), { usePageMock }, admin, { routerPostMock, usePageMock }, @inertiajs/core (+4 more)

### Community 92 - "DataTable.tsx"
Cohesion: 0.21
Nodes (6): DataTableHeaderCell(), dataTableHeaderCell, dataTable, useRowDrawer(), Row, rows

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.29
Nodes (7): passwords_mailer, reset, admin_panel, expires_in, intro, link_text, subject

### Community 97 - "react"
Cohesion: 0.16
Nodes (14): directionOffset, RevealDirection, RevealElement, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement, TwoFactorRecoveryCodes() (+6 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "Animação só por primitivos de components/motion/"
Cohesion: 0.09
Nodes (23): ActivityFeed, MotionProvider, ScaleFade, SlideFade, StaggerGroup, StaggerItem, ADR (decisão de arquitetura), MotionProvider() (+15 more)

### Community 106 - "Registro de bugs (README)"
Cohesion: 0.18
Nodes (10): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md (+2 more)

### Community 108 - "ActivityFeed.test.tsx"
Cohesion: 0.38
Nodes (5): activity(), event(), openFilters(), openTypeFilter(), { routerReloadMock }

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 132 - "ADR 0020 Dark mode class strategy"
Cohesion: 0.24
Nodes (6): ADR 0020 Dark mode class strategy, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Comentário ERB aninhado vaza texto (#62), Comentário mal-formado no layout vazava texto e quebrava tema escuro, adminNavigation, Hook global em app/frontend/hooks/

### Community 135 - "DataTable.types.ts"
Cohesion: 0.19
Nodes (10): DataTableHeaderCellProps, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, UseDataTableOptions, columns (+2 more)

### Community 159 - "PanelLayout"
Cohesion: 0.11
Nodes (18): AdminsController, SkipLink, admin_keyboard_navigation_spec, ADR 0017 Motion for component animations, PanelLayout sem flash (#48), Convenção de layout persistente errada (#107), Telas de auth com painel de marca, Foco no conteúdo ao trocar de página (+10 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.09
Nodes (29): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Regra: decisão confirmada gera ADR (skill create-adr), Regra: criar branch antes de implementar, Regra: todo bug corrigido ganha entrada em docs/bugs, Regra: PR com mudança visível ganha entrada em unreleased.md, Regra: mostrar mensagem de commit e esperar confirmação, Regra: consultar Context7 em dúvida de biblioteca (+21 more)

### Community 174 - "pr-self-review skill"
Cohesion: 0.12
Nodes (16): ADR 0010: Security practices as baseline, Fluxo obrigatório: planejar, implementar, lint/teste, revisar, reportar, pr-self-review skill, generatePassword, SecureRandom, docs/bugs/testing-and-tooling.md, security, Checklist: comentários (+8 more)

### Community 194 - "lucide-react"
Cohesion: 0.42
Nodes (5): quickActions, filterQuickActions(), QuickAction, actions, lucide-react

### Community 233 - "EmptyState.tsx"
Cohesion: 0.48
Nodes (3): EmptyState(), EmptyStateProps, emptyState

### Community 234 - "AuditEvents/Index.tsx"
Cohesion: 0.22
Nodes (12): Pagination(), PaginationProps, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), useDataTable(), changePage(), changeSearch() (+4 more)

### Community 239 - "Toast.tsx"
Cohesion: 0.25
Nodes (9): directionOffset, SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "testing-and-tooling"
Cohesion: 0.09
Nodes (20): Opções do gerador de senha sem agrupamento semântico, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, `Rails.application.routes.append` num spec causava 404 inconsistente só em CI, nunca localmente, `userEvent.setup()` substitui `navigator.clipboard` por um stub próprio, escondendo o mock de `writeText`, `react/prop-types` aponta falso positivo quando `usePage().props` é desestruturado como `props`, `params: { chave: [] }` chega no controller como `[""]`, não `[]` (+12 more)

### Community 242 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 244 - "Tooltip.tsx"
Cohesion: 0.20
Nodes (9): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, TooltipProps, tooltipContent, mockUseReducedMotion (+1 more)

### Community 250 - "Drawer.tsx"
Cohesion: 0.44
Nodes (5): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay

### Community 253 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 255 - "infrastructure"
Cohesion: 0.25
Nodes (8): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy, infrastructure

### Community 256 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 258 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 267 - "Admins/Edit.types.ts"
Cohesion: 0.27
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 268 - "browser-verification (skill)"
Cohesion: 0.40
Nodes (6): browser_helpers.rb, Teste com Inertia/Motion/Radix simulados codifica suposição; verificar no Chromium real, Comportamento regressível vira system spec permanente em spec/system, Spec descartável fora do repositório, banco de teste, browser-verification (skill), System specs usam helpers de browser_helpers

### Community 269 - "Admins/Edit.test.tsx"
Cohesion: 0.40
Nodes (4): admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 270 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 271 - "useDisableTwoFactorForm.ts"
Cohesion: 0.39
Nodes (4): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm()

### Community 276 - "graphify-docs-update skill"
Cohesion: 0.13
Nodes (18): docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, graphify-out/cache/semantic, Agentes do projeto (README), Nunca commitar mudança de doc com grafo desatualizado, Extração paralela, um extractor por lote (+10 more)

### Community 277 - "Roles/Index.tsx"
Cohesion: 0.23
Nodes (8): ButtonProps, button, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps, getRoleColumns(), { routerReloadMock }

## Knowledge Gaps
- **281 isolated node(s):** `BaseController#user_for_paper_trail`, `Drawer.tsx`, `admin_enable_two_factor_flow_spec.rb`, `admin_keyboard_navigation_spec.rb`, `no-hardcoded-palette.test.ts` (+276 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 932 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **157 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `URLs via helpers tipados js-routes`, `ADR 0020 Dark mode class strategy`, `Animação só por primitivos de components/motion/`, `docs/adr/README.md - Índice de ADRs`, `ADR 0026 FormField shared component`, `Dialog`, `CONTRIBUTING.md`, `Gotcha: setState em useEffect e ref.current proibidos`, `Tooltip da sidebar preso/flash (#71)`, `accessibility`, `testing`, `PanelLayout`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **What connects `BaseController#user_for_paper_trail`, `Drawer.tsx`, `admin_enable_two_factor_flow_spec.rb` to the rest of the system?**
  _281 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05176470588235294 - nodes in this community are weakly interconnected._
- **Why does `ADR 0021 RBAC role and permission model` connect `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`` to `Bugs: estrutura de código`, `Current`, `backend-conventions`, `ADR 0013 Admin auth and audit logging`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.04846938775510204 - nodes in this community are weakly interconnected._
- **Why does `Current` connect `Current` to `Admin`, `AdminPanel::QuickActionsController`, `.call`, `AdminPanel::DashboardsController`, `Current`, `AdminPanel::Authentication`, `.update`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Should `cable` be split into smaller, more focused modules?**
  _Cohesion score 0.0425531914893617 - nodes in this community are weakly interconnected._