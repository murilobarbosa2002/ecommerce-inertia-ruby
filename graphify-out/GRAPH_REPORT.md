# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2457 nodes · 4780 edges · 267 communities (115 shown, 152 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.67)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b18784cc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- useRolesEditForm.ts
- lucide-react
- with
- ApplicationRecord
- admin
- PageHeader
- cable
- Roles/Index.tsx
- Drawer.tsx
- vitest
- package.json
- admin_routes_spec
- backend-conventions
- react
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
- EmptyState.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- app_frontend_routes
- ADR 0020 Dark mode class strategy
- Obrigatoriedade do 2FA não bloqueava visualização, só mutação
- .call
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- Dashboard/Show.tsx
- workers
- Changelog: Não lançado
- .update
- eslint.config.mjs
- DateRangePicker.tsx
- ADR 0008: Docker allowed for auxiliary tooling
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- ADR 0023 Require two-factor enforcement
- Badge
- Gotcha: setState em useEffect e ref.current proibidos
- usePasswordGenerator.ts
- Tooltip da sidebar preso/flash (#71)
- Button
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- on
- Profile/Show.tsx
- Gotcha: graphify-out fora de formatador/linter (CI reprovava)
- infrastructure
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- useAdminsEditForm.ts
- PanelLayout.tsx
- compilerOptions
- AdminPanel::DashboardsController
- FormField
- tokens.test.ts
- scripts
- SkipLink.tsx
- Admins/Edit.test.tsx
- Card.test.tsx
- environment-setup
- vite.config.ts
- FormField
- react-hook-form
- DataTable.types.ts
- updates
- Formulário com Zod + zodResolver + RHF; UI com Radix; tv
- AdminPanel::TwoFactorAuthenticationsController
- GradientBlob.test.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- Vitest
- useSidebarState.ts
- react-i18next
- Skeleton.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- Animação só por primitivos de components/motion/
- testing-and-tooling
- Formulário com Zod + zodResolver + RHF; UI com radix-ui; tv
- setup.ts
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- all(minimum:) para no primeiro elemento; usar count:
- Registro de bugs (README)
- Banner.tsx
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
- cache_store :null_store anula rack-attack nos testes
- react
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
- react/prop-types confunde variável props
- Spec de auditoria deve checar whodunnit
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- Link.tsx
- useDataTable
- useTheme
- Roles/Edit.test.tsx
- useFocusOnPageChange.test.tsx
- authentication
- Gesto de UI vira função pura testada isolada
- PasswordGenerator
- ADR 0010: Security practices as baseline
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- commitlint
- `rack-attack` é no-op silencioso em teste por causa de `:null_store`
- TOTP é o mesmo na janela de 30s; usar travel_to
- MultiSelect.test.tsx
- Popover.test.tsx
- Dashboard/Show.test.tsx
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `@testing-library/react` - 80 edges
3. `react` - 70 edges
4. `react-i18next` - 58 edges
5. `Button()` - 57 edges
6. `@testing-library/user-event` - 49 edges
7. `lucide-react` - 48 edges
8. `@inertiajs/react` - 46 edges
9. `tailwind-variants` - 44 edges
10. `PanelLayout()` - 40 edges

## Surprising Connections (you probably didn't know these)
- `rack_attack` --references--> `testing`  [EXTRACTED]
  spec/support/rack_attack.rb → docs/contributing/testing.md
- `test` --references--> `testing`  [EXTRACTED]
  config/environments/test.rb → docs/contributing/testing.md
- `pt-BR` --references--> ``rails-i18n` não traduz a chave `password_too_long` do `has_secure_password``  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `backend-conventions`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/backend-conventions.md

## Import Cycles
- None detected.

## Communities (267 total, 152 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.13
Nodes (18): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0009: pnpm as Node package manager (+10 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "lucide-react"
Cohesion: 0.07
Nodes (35): QuickActions, MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem() (+27 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (50): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+42 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.06
Nodes (18): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+10 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "PageHeader"
Cohesion: 0.13
Nodes (16): PageHeader(), directionOffset, Reveal(), RevealDirection, RevealElement, RolesEdit(), RolesNew(), StoreSettingsEdit() (+8 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "Roles/Index.tsx"
Cohesion: 0.17
Nodes (11): ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTableColumn, RoleRowActionsButton(), RolesIndex(), RoleRow (+3 more)

### Community 9 - "Drawer.tsx"
Cohesion: 0.06
Nodes (38): ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, StaggerItemElement, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent (+30 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (20): MockPage, usePageMock, { routerPatchMock }, mockUseReducedMotion, movement, mockUseReducedMotion, { routerReloadMock }, defaultProps (+12 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "backend-conventions"
Cohesion: 0.09
Nodes (28): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+20 more)

### Community 14 - "react"
Cohesion: 0.07
Nodes (35): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar(), AvatarProps (+27 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.10
Nodes (8): ADR 0013 Admin auth and audit logging, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, ADR 0024 AuditEvent actor distinct from subject, ADR 0036 - Nome, sobrenome e celular na conta de admin, generatePassword, SecureRandom, security

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.12
Nodes (15): ADR 0021 RBAC role and permission model, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, Owner com todas as permissões, RBAC com Role e permissões, StoreSetting (+7 more)

### Community 18 - "pt-BR"
Cohesion: 0.13
Nodes (19): `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo", auditEventTypes, auditEventTypes.test (+11 more)

### Community 19 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @fontsource-variable/inter@^5.3.0, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1, react-dom@^19.3.1 (+13 more)

### Community 20 - "Current"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "react-hook-form"
Cohesion: 0.17
Nodes (13): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+5 more)

### Community 23 - "accessibility"
Cohesion: 0.08
Nodes (29): DataTableHeaderCell, MultiSelect, Separator, Skeleton, ADR 0028, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11) (+21 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.07
Nodes (40): AdminsController, Admins::Search, Avatar, DataTable, FlashData, MobileNav, AdminPanel::RequireTwoFactor, Roles::Search (+32 more)

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (35): @fontsource-variable/inter, AnimatePresence, ConfirmDialog, Context7, Edit.tsx, Popover, Popover.variants, RadixAlertDialog (+27 more)

### Community 26 - "testing"
Cohesion: 0.17
Nodes (14): Marcel, PasswordsMailer, StoreSetting, Rake task com `exit`/`abort` derrubava todo o processo RSpec, admin_enable_two_factor_flow_spec, RakeTaskExited, StandardError, SystemExit (+6 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "auditEventColumns.tsx"
Cohesion: 0.06
Nodes (44): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone (+36 more)

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "EmptyState.tsx"
Cohesion: 0.48
Nodes (3): EmptyState(), EmptyStateProps, emptyState

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.19
Nodes (23): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-out/cache/semantic, CONTRIBUTING.md, Lacuna: DSL do Rails nao vira conexao (has_many, validates, routes), Lacuna: arquivos que o graphify nao le (.erb, Gemfile, Dockerfile, .husky), .gitignore, Nome ambiguo faz comando sair com codigo 3, Conflito em graph.json: regenerar, nunca resolver a mao (+15 more)

### Community 34 - "app_frontend_routes"
Cohesion: 0.17
Nodes (8): AdminRowActionsButtons(), useAdminRowActions(), AdminsIndex(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }, { routerReloadMock, routerPostMock, usePageMock }

### Community 35 - "ADR 0020 Dark mode class strategy"
Cohesion: 0.08
Nodes (22): Card, Label.variants, ADR 0019, ADR 0020, ADR 0027, ADR 0031, ADR 0032, ADR 0033 (+14 more)

### Community 36 - "Obrigatoriedade do 2FA não bloqueava visualização, só mutação"
Cohesion: 0.12
Nodes (19): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela (+11 more)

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

### Community 42 - "Dashboard/Show.tsx"
Cohesion: 0.20
Nodes (10): QuickActions(), StatCard(), StatCardProps, StaggerItem(), Card(), CardProps, card, DashboardShow() (+2 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "Changelog: Não lançado"
Cohesion: 0.07
Nodes (30): PasswordInput, SkipLink, Store settings screen, Admin login-only criado via bin/rails admin:create, Entradas animadas em listas, dashboard e perfil, Excluir admin com permissão delete_admin, Upload de logo por drag-and-drop, Ícones com traço unificado (+22 more)

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "DateRangePicker.tsx"
Cohesion: 0.14
Nodes (13): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+5 more)

### Community 48 - "ADR 0008: Docker allowed for auxiliary tooling"
Cohesion: 1.00
Nodes (3): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, Docker

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.09
Nodes (11): ADR 0026, ADR 0019 Frontend component hierarchy and file organization, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, Select Radix uncontrolled->controlled (#48), Novo visual e variantes dos botões, CardHeader (+3 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "ADR 0023 Require two-factor enforcement"
Cohesion: 0.12
Nodes (10): AdminPanel::SessionsController, InertiaExampleController, AdminPanel::TwoFactorsController, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Namespace Admin:: colide com model Admin (#28), namespace as: prefixa admin_ (#39), Scaffold Inertia não removido (#41) (+2 more)

### Community 52 - "Badge"
Cohesion: 0.33
Nodes (5): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns()

### Community 53 - "Gotcha: setState em useEffect e ref.current proibidos"
Cohesion: 0.20
Nodes (10): FileDropzone, PanelLayout, FileDropzone é role=presentation, eslint-plugin-react-hooks, fireEvent, Índice de FileList tipado como File, Gotcha: setState em useEffect e ref.current proibidos, userEvent.upload filtra por accept; usar fireEvent.drop (+2 more)

### Community 54 - "usePasswordGenerator.ts"
Cohesion: 0.27
Nodes (6): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 55 - "Tooltip da sidebar preso/flash (#71)"
Cohesion: 0.25
Nodes (9): Sidebar, SidebarItem, SidebarNav, Tooltip, Scrollbar horizontal no nav da sidebar (#71), Tooltip da sidebar preso/flash (#71), Fix tooltip/scrollbar da sidebar, Tooltips com animação de entrada/saída (+1 more)

### Community 56 - "Button"
Cohesion: 0.15
Nodes (17): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), Pagination(), PaginationProps (+9 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.27
Nodes (8): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme()

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0025 Page prop types own file"
Cohesion: 0.11
Nodes (15): ActivityFeed, StaggerItem, ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, DataTable, PasswordGenerator (+7 more)

### Community 61 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (8): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, renderTabs()

### Community 63 - "Gotcha: graphify-out fora de formatador/linter (CI reprovava)"
Cohesion: 0.50
Nodes (4): Gotcha: graphify-out fora de formatador/linter (CI reprovava), lint-staged.config, .markdownlint-cli2.jsonc, .prettierignore

### Community 64 - "infrastructure"
Cohesion: 0.12
Nodes (17): @/routes, ADR 0018, Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY` (+9 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.33
Nodes (7): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "useAdminsEditForm.ts"
Cohesion: 0.27
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 69 - "PanelLayout.tsx"
Cohesion: 0.11
Nodes (21): PanelLayout(), TWO_FACTOR_SETUP_PAGES, Link(), adminNavigation, useFocusOnPageChange(), ResetTwoFactorButton(), AdminsEdit(), AdminsNew() (+13 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "FormField"
Cohesion: 0.19
Nodes (12): FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, Input(), InputProps, input (+4 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "Admins/Edit.test.tsx"
Cohesion: 0.33
Nodes (4): admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 77 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 78 - "environment-setup"
Cohesion: 0.14
Nodes (19): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, graphify MCP server / python3 -m graphify.serve, graphifyy[mcp] extra, docker, pnpm (+11 more)

### Community 79 - "vite.config.ts"
Cohesion: 0.15
Nodes (12): @testing-library/react, cleanup global em test/setup.ts, Vitest devolve string vazia para import de .css, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite (+4 more)

### Community 80 - "FormField"
Cohesion: 0.21
Nodes (13): Checkbox(), checkbox, Label(), LabelProps, label, MultiSelectOption, MultiSelectProps, PasswordGenerator() (+5 more)

### Community 81 - "react-hook-form"
Cohesion: 0.10
Nodes (19): AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues, passwordResetSchema, PasswordRequestFormValues, passwordRequestSchema, RolesNewFormValues, rolesNewSchema (+11 more)

### Community 82 - "DataTable.types.ts"
Cohesion: 0.36
Nodes (6): DataTableHeaderCellProps, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, UseDataTableOptions

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Formulário com Zod + zodResolver + RHF; UI com Radix; tv"
Cohesion: 0.18
Nodes (11): Controller, React Hook Form, Zod, ADR 0035, Formulário com Zod + zodResolver + RHF; UI com Radix; tv(), forwardRef, Controller com Radix exige defaultValues definido, React 19: não usar forwardRef (+3 more)

### Community 86 - "GradientBlob.test.tsx"
Cohesion: 0.39
Nodes (4): PageHeaderProps, GradientBackdrop(), GradientBlob(), GradientBlobProps

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.11
Nodes (14): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, Dialog, Input, eslint.config (+6 more)

### Community 89 - "Vitest"
Cohesion: 0.25
Nodes (8): @inertiajs/vite, Playwright, Vitest, E2E com Playwright, não Cypress, Nunca *.test.tsx dentro de pages/, import.meta.glob precisa de asserção de sanidade, vi.mock exige vi.hoisted, no-hardcoded-palette.test

### Community 90 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 91 - "react-i18next"
Cohesion: 0.15
Nodes (15): AuthLayout(), PasswordEditForm(), PasswordEdit(), PasswordEditProps, PasswordNew(), usePasswordEditForm(), SessionNew(), TwoFactorAuthenticationNewForm() (+7 more)

### Community 92 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.29
Nodes (7): passwords_mailer, reset, admin_panel, expires_in, intro, link_text, subject

### Community 97 - "Animação só por primitivos de components/motion/"
Cohesion: 0.08
Nodes (19): MotionProvider, ScaleFade, SlideFade, ADR 0017 Motion for component animations, ADR (decisão de arquitetura), MotionProvider(), withApp(), { createInertiaApp } (+11 more)

### Community 98 - "testing-and-tooling"
Cohesion: 0.15
Nodes (11): `Rails.application.routes.append` num spec causava 404 inconsistente só em CI, nunca localmente, `react/prop-types` aponta falso positivo quando `usePage().props` é desestruturado como `props`, `params: { chave: [] }` chega no controller como `[""]`, não `[]`, Array vazio enviado via `router.reload` (Inertia, GET) nunca chegava nos params do Rails, `@testing-library/react` não limpava o DOM entre exemplos (`afterEach(cleanup)` ausente), `vi.mock` quebrava com `ReferenceError` ao referenciar variável externa direto no factory, `*.test.tsx` dentro de `app/frontend/pages/` vazava pro build de produção, Todo Tree sem o binário `ripgrep` instalado (+3 more)

### Community 99 - "Formulário com Zod + zodResolver + RHF; UI com radix-ui; tv"
Cohesion: 0.40
Nodes (5): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, Radix UI, React Hook Form, tailwind-variants, Zod

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "all(minimum:) para no primeiro elemento; usar count:"
Cohesion: 0.33
Nodes (6): Capybara, Cuprite, StaggerGroup, admin_enable_two_factor_flow_spec, all(minimum:) para no primeiro elemento; usar count:, System spec com timeout intermitente na suíte completa

### Community 106 - "Registro de bugs (README)"
Cohesion: 0.18
Nodes (10): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md (+2 more)

### Community 107 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 108 - "useDisableTwoFactorForm.ts"
Cohesion: 0.26
Nodes (6): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm(), TwoFactorNewFormValues, twoFactorNewSchema

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "PRs exigem testes e suíte completa"
Cohesion: 0.29
Nodes (5): RSpec, PRs exigem testes e suíte completa, pnpm test, inherit_gem, rubocop-rails-omakase

### Community 135 - "react"
Cohesion: 0.12
Nodes (13): StaggerElement, StaggerGroup(), DataTableHeaderCell(), dataTableHeaderCell, DataTable(), dataTable, useRowDrawer(), mockUseReducedMotion (+5 more)

### Community 136 - "RakeTaskExited"
Cohesion: 0.40
Nodes (3): RakeTaskExited, Rake task com exit derruba o RSpec, RakeTaskExited

### Community 159 - "react/prop-types confunde variável props"
Cohesion: 0.40
Nodes (5): @inertiajs/core, eslint-plugin-react, Flash lido por usePage().flash, não props.flash, react/prop-types confunde variável props, usePage

### Community 174 - "Spec de auditoria deve checar whodunnit"
Cohesion: 0.40
Nodes (5): BaseController, PaperTrail, admins_spec, Spec de auditoria deve checar whodunnit, roles_spec

### Community 234 - "useDataTable"
Cohesion: 0.70
Nodes (5): useDataTable(), changePage(), changeSearch(), changeSort(), reload()

### Community 239 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 240 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 241 - "authentication"
Cohesion: 0.40
Nodes (5): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, `markdownlint` sinalizava falso positivo de heading duplicado no template de `docs/bugs/`, PasswordsMailer, authentication

### Community 242 - "Gesto de UI vira função pura testada isolada"
Cohesion: 0.50
Nodes (4): Drawer, Painel de filtros como drawer no celular, Gesto de UI vira função pura testada isolada, shouldDismissOnDrag

### Community 243 - "PasswordGenerator"
Cohesion: 0.50
Nodes (4): Opções do gerador de senha sem agrupamento semântico, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, `userEvent.setup()` substitui `navigator.clipboard` por um stub próprio, escondendo o mock de `writeText`, PasswordGenerator

### Community 253 - "`rack-attack` é no-op silencioso em teste por causa de `:null_store`"
Cohesion: 0.50
Nodes (4): `rack-attack` é no-op silencioso em teste por causa de `:null_store`, MemoryStore, rack_attack, test

### Community 255 - "TOTP é o mesmo na janela de 30s; usar travel_to"
Cohesion: 0.67
Nodes (3): ROTP, VerifyTwoFactorCode, TOTP é o mesmo na janela de 30s; usar travel_to

## Knowledge Gaps
- **243 isolated node(s):** `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp` (+238 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 882 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **152 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ADR 0021 RBAC role and permission model` connect `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`` to `Current`, `ADR 0023 Require two-factor enforcement`, `backend-conventions`, `ADR 0013 Admin auth and audit logging`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **What connects `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker` to the rest of the system?**
  _243 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `README.md` be split into smaller, more focused modules?**
  _Cohesion score 0.12561576354679804 - nodes in this community are weakly interconnected._
- **Why does `testing` connect `testing` to `PRs exigem testes e suíte completa`, `cache_store :null_store anula rack-attack nos testes`, `RakeTaskExited`, `backend-conventions`, `pt-BR`, `Bugs: estrutura de código`, `Convenções de frontend (React/TypeScript)`, `react/prop-types confunde variável props`, `Spec de auditoria deve checar whodunnit`, `ADR 0026 FormField shared component`, `Gotcha: setState em useEffect e ref.current proibidos`, `vite.config.ts`, `Vitest`, `Animação só por primitivos de components/motion/`, `testing-and-tooling`, `all(minimum:) para no primeiro elemento; usar count:`, `authentication`, `Gesto de UI vira função pura testada isolada`, `PasswordGenerator`, ``rack-attack` é no-op silencioso em teste por causa de `:null_store``, `TOTP é o mesmo na janela de 30s; usar travel_to`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.07117255504352278 - nodes in this community are weakly interconnected._
- **Why does `Current` connect `Current` to `Admin`, `AdminPanel::QuickActionsController`, `.call`, `AdminPanel::DashboardsController`, `Current`, `AdminPanel::Authentication`, `.update`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05176470588235294 - nodes in this community are weakly interconnected._