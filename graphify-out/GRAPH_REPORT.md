# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- 629 files · ~157,397 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2586 nodes · 5068 edges · 287 communities (132 shown, 155 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.68)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2e611400`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- useRolesEditForm.ts
- lucide-react
- with
- ApplicationRecord
- admin
- PanelLayout
- cable
- ActivityFeed.tsx
- DeleteAdminDialog.tsx
- vitest
- package.json
- admin_routes_spec
- backend-conventions
- UserMenu.tsx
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
- Obrigatoriedade do 2FA não bloqueava visualização, só mutação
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
- ADR 0023 Require two-factor enforcement
- ADR 0018 js-routes typed path helpers
- Gotcha: setState em useEffect e ref.current proibidos
- Checkbox.tsx
- Nunca alternar wrapper Radix (Tooltip/Popover) por ternário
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
- FormField
- auditEventTypes.ts
- compilerOptions
- AdminPanel::DashboardsController
- react-i18next
- tokens.test.ts
- scripts
- SkipLink.tsx
- react
- PanelLayout.test.tsx
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- vite.config.ts
- Label
- react-hook-form
- Dialog
- updates
- Formulário com Zod + zodResolver + RHF; UI com Radix; tv
- AdminPanel::TwoFactorAuthenticationsController
- GradientBlob.test.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- i18next
- app_frontend_routes
- AuthLayout.tsx
- useRowDrawer
- .call
- local
- reset
- AdminPanel::QuickActionsController
- lucide-react
- react/prop-types confunde variável props
- setup.ts
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Animação só por primitivos de components/motion/
- Registro de bugs (README)
- ActivityFeed.tsx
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
- QuickActions.tsx
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- motion
- Admins/Index.tsx
- useTheme
- Toast.tsx
- graph
- testing-and-tooling
- Avatar.tsx
- Topbar.test.tsx
- ConfirmDialog.tsx
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- Drawer.tsx
- Vitest
- infrastructure
- Banner.tsx
- Separator.tsx
- useSidebarState.ts
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- Admins/Edit.types.ts
- all(minimum:) para no primeiro elemento; usar count:
- Spec de auditoria deve checar whodunnit
- Roles/Edit.test.tsx
- Profile/Show.test.tsx
- useFocusOnPageChange.test.tsx
- authentication
- Gesto de UI vira função pura testada isolada
- attach reidentifica content_type; usar identify: false
- Agentes do projeto (README)
- Roles/Index.test.tsx
- `rack-attack` é no-op silencioso em teste por causa de `:null_store`
- cache_store :null_store anula rack-attack nos testes
- TOTP é o mesmo na janela de 30s; usar travel_to
- AuthLayout.test.tsx
- AuditEvents/Index.test.tsx
- Dashboard/Show.test.tsx
- mockMobileViewport
- no-hardcoded-palette.test.ts

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `@testing-library/react` - 80 edges
3. `react` - 70 edges
4. `react-i18next` - 58 edges
5. `Button()` - 57 edges
6. `docs/adr/README.md - Índice de ADRs` - 51 edges
7. `@testing-library/user-event` - 49 edges
8. `lucide-react` - 48 edges
9. `@inertiajs/react` - 46 edges
10. `testing` - 45 edges

## Surprising Connections (you probably didn't know these)
- `rack_attack` --references--> `testing`  [EXTRACTED]
  spec/support/rack_attack.rb → docs/contributing/testing.md
- `test` --references--> `testing`  [EXTRACTED]
  config/environments/test.rb → docs/contributing/testing.md
- `pt-BR` --references--> ``rails-i18n` não traduz a chave `password_too_long` do `has_secure_password``  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md

## Import Cycles
- None detected.

## Communities (287 total, 155 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.20
Nodes (10): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, Inertia Rails (+2 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "lucide-react"
Cohesion: 0.06
Nodes (40): MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps (+32 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (50): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+42 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.06
Nodes (18): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+10 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "PanelLayout"
Cohesion: 0.13
Nodes (27): PageHeader(), PageHeaderProps, PanelLayout(), TWO_FACTOR_SETUP_PAGES, directionOffset, Reveal(), RevealDirection, RevealElement (+19 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ActivityFeed.tsx"
Cohesion: 0.18
Nodes (13): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), DateRangePicker(), EmptyState() (+5 more)

### Community 9 - "DeleteAdminDialog.tsx"
Cohesion: 0.18
Nodes (10): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }, admin, defaultPageProps (+2 more)

### Community 10 - "vitest"
Cohesion: 0.08
Nodes (17): { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, { routerReloadMock }, defaultProps, fakeRegister, options (+9 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "backend-conventions"
Cohesion: 0.11
Nodes (24): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec (+16 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.25
Nodes (14): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem, DropdownMenuLabel() (+6 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.16
Nodes (4): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.09
Nodes (19): InertiaExampleController, AdminPanel::TwoFactorsController, ADR 0021 RBAC role and permission model, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Scaffold Inertia não removido (#41), Assets do scaffold não removidos (#57) (+11 more)

### Community 18 - "pt-BR"
Cohesion: 0.15
Nodes (16): `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Dois campos de "senha atual" na mesma página com o mesmo label, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo", auditEventTypes, auditEventTypes.test, cli.pt-BR (+8 more)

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
Cohesion: 0.18
Nodes (12): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+4 more)

### Community 23 - "accessibility"
Cohesion: 0.08
Nodes (29): DataTableHeaderCell, MultiSelect, Separator, Skeleton, ADR 0028, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11) (+21 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.08
Nodes (31): Admins::Search, Avatar, DataTable, FlashData, MobileNav, AdminPanel::RequireTwoFactor, Roles::Search, SharedProps (+23 more)

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (37): @fontsource-variable/inter, Context7, Controller, Edit.tsx, Label.variants, QuickActions, React Hook Form, ResetTwoFactorButton (+29 more)

### Community 26 - "testing"
Cohesion: 0.16
Nodes (15): PasswordsMailer, Opções do gerador de senha sem agrupamento semântico, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, `userEvent.setup()` substitui `navigator.clipboard` por um stub próprio, escondendo o mock de `writeText`, Rake task com `exit`/`abort` derrubava todo o processo RSpec, Regra: todo comportamento novo/alterado tem teste; verificar que pega regressão, admin_enable_two_factor_flow_spec, PasswordGenerator (+7 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "auditEventColumns.tsx"
Cohesion: 0.21
Nodes (11): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+3 more)

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "DateRangePicker.tsx"
Cohesion: 0.28
Nodes (7): toDate(), DateRangePickerProps, DateRangePickerValue, date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns, react-day-picker

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.13
Nodes (20): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, graphify MCP server / python3 -m graphify.serve, graphifyy[mcp] extra, Consultar o grafo antes de mudança não trivial, docker (+12 more)

### Community 34 - "Badge"
Cohesion: 0.33
Nodes (5): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns()

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 36 - "Obrigatoriedade do 2FA não bloqueava visualização, só mutação"
Cohesion: 0.22
Nodes (10): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, two_factors_spec, TwoFactorsController (+2 more)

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
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "Changelog: Não lançado"
Cohesion: 0.07
Nodes (31): PasswordInput, SkipLink, Store settings screen, Admin login-only criado via bin/rails admin:create, Entradas animadas em listas, dashboard e perfil, Telas de auth com painel de marca, Excluir admin com permissão delete_admin, Upload de logo por drag-and-drop (+23 more)

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "Popover.tsx"
Cohesion: 0.19
Nodes (9): Popover(), popoverContent, popoverScrollArea, HOURS, MINUTES, parseValue(), TimeInput(), TimeInputProps (+1 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.08
Nodes (30): Card, ADR 0003: Fully custom admin, no page builder, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis (+22 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.10
Nodes (8): ADR 0019 Frontend component hierarchy and file organization, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, Novo visual e variantes dos botões, CardHeader, FormField para campos via register(), userEvent.setup substitui navigator.clipboard

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "ADR 0023 Require two-factor enforcement"
Cohesion: 0.19
Nodes (9): ADR 0023 Require two-factor enforcement, ADR 0036 - Nome, sobrenome e celular na conta de admin, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, profiles_spec, ProfilesController, require_two_factor_spec (+1 more)

### Community 52 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.13
Nodes (6): AdminPanel::SessionsController, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, Namespace Admin:: colide com model Admin (#28), namespace as: prefixa admin_ (#39), PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`

### Community 53 - "Gotcha: setState em useEffect e ref.current proibidos"
Cohesion: 0.20
Nodes (10): FileDropzone, PanelLayout, FileDropzone é role=presentation, eslint-plugin-react-hooks, fireEvent, Índice de FileList tipado como File, Gotcha: setState em useEffect e ref.current proibidos, userEvent.upload filtra por accept; usar fireEvent.drop (+2 more)

### Community 54 - "Checkbox.tsx"
Cohesion: 0.39
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 55 - "Nunca alternar wrapper Radix (Tooltip/Popover) por ternário"
Cohesion: 0.18
Nodes (11): AnimatePresence, Popover, Popover.variants, SidebarItem, Tooltip, ADR 0017, Tooltips com animação de entrada/saída, Overflow-y-auto em wrapper interno do Popover (+3 more)

### Community 56 - "PasswordGenerator.tsx"
Cohesion: 0.16
Nodes (11): Input(), InputProps, input, PasswordGenerator(), PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator() (+3 more)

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

### Community 61 - "no-ai-attribution.yml"
Cohesion: 0.12
Nodes (15): Regra: nunca incluir atribuição Claude/Anthropic, commitlint, name, on, pull_request, push, types, branches (+7 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (8): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, renderTabs()

### Community 63 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.11
Nodes (36): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-extractor agent, graphify-out/cache/semantic, Nunca commitar mudança de doc com grafo desatualizado, Extração paralela, um extractor por lote, pre-commit atualiza só o grafo do código, Reaproveitar extração quando o conteúdo semântico não muda, Ids canônicos evitam nós duplicados (+28 more)

### Community 64 - "URLs via helpers tipados js-routes"
Cohesion: 0.25
Nodes (8): @/routes, ADR 0018, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, environment, js_routes, JsRoutes, URLs via helpers tipados js-routes, js-routes

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.20
Nodes (11): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, AdminsNewForm(), AdminsNewFormValues (+3 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "FormField"
Cohesion: 0.38
Nodes (6): FieldError(), FieldErrorProps, fieldError, FormField(), AdminsEditForm(), useAdminsEditForm()

### Community 69 - "auditEventTypes.ts"
Cohesion: 0.36
Nodes (8): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType()

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "react-i18next"
Cohesion: 0.15
Nodes (17): AuthLayout(), Button(), ResetTwoFactorButton(), PasswordNewForm(), PasswordNew(), usePasswordNewForm(), ChangePasswordForm(), DisableTwoFactorForm() (+9 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "react"
Cohesion: 0.14
Nodes (11): CheckboxProps, DropdownMenuContentProps, DropdownMenuLabelProps, dropdownMenuLabel, DropdownMenuSeparatorProps, dropdownMenuSeparator, DropdownMenuTriggerProps, DropdownMenuProps (+3 more)

### Community 77 - "PanelLayout.test.tsx"
Cohesion: 0.11
Nodes (9): adminNavigation, ProfileShowFormValues, profileShowSchema, defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles, { routerPostMock } (+1 more)

### Community 78 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.22
Nodes (9): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, admin_spec, ChangeReasonRequired, role, role_permission, RolePermission (+1 more)

### Community 79 - "vite.config.ts"
Cohesion: 0.15
Nodes (12): @testing-library/react, cleanup global em test/setup.ts, Vitest devolve string vazia para import de .css, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite (+4 more)

### Community 80 - "Label"
Cohesion: 0.20
Nodes (12): Checkbox(), checkbox, Label(), LabelProps, label, MultiSelect(), MultiSelectOption, MultiSelectProps (+4 more)

### Community 81 - "react-hook-form"
Cohesion: 0.10
Nodes (19): FormFieldProps, AdminsEditFormValues, adminsEditSchema, AdminToEdit, PasswordRequestFormValues, passwordRequestSchema, DisableTwoFactorFormValues, disableTwoFactorSchema (+11 more)

### Community 82 - "Dialog"
Cohesion: 0.25
Nodes (7): ConfirmDialog, RadixAlertDialog, RadixDialog, Confirmação de reset 2FA via Dialog, ConfirmDialog só para ação irreversível, Dialog sem onOpenChange é não-fechável, Diálogo associa descrição via RadixDialog.Description

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Formulário com Zod + zodResolver + RHF; UI com Radix; tv"
Cohesion: 0.18
Nodes (11): Zod, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0035, Formulário com Zod + zodResolver + RHF; UI com Radix; tv(), Radix UI, radix-ui, react-day-picker, React Hook Form (+3 more)

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.18
Nodes (8): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, Dialog, Input, eslint.config, lucide-react, docs/bugs/accessibility, code-style-and-architecture

### Community 89 - "i18next"
Cohesion: 0.47
Nodes (3): ptBR, i18next, CustomTypeOptions

### Community 90 - "app_frontend_routes"
Cohesion: 0.18
Nodes (7): AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }, { routerReloadMock, routerPostMock, usePageMock }

### Community 91 - "AuthLayout.tsx"
Cohesion: 0.27
Nodes (7): GradientBackdrop(), GradientBlob(), GradientBlobProps, @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 92 - "useRowDrawer"
Cohesion: 0.33
Nodes (3): useRowDrawer(), Row, rows

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.29
Nodes (7): passwords_mailer, reset, admin_panel, expires_in, intro, link_text, subject

### Community 97 - "lucide-react"
Cohesion: 0.20
Nodes (12): StatCard(), StatCardProps, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement, DataTable(), dataTable (+4 more)

### Community 98 - "react/prop-types confunde variável props"
Cohesion: 0.40
Nodes (5): @inertiajs/core, eslint-plugin-react, Flash lido por usePage().flash, não props.flash, react/prop-types confunde variável props, usePage

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "Animação só por primitivos de components/motion/"
Cohesion: 0.08
Nodes (19): MotionProvider, ScaleFade, SlideFade, ADR 0017 Motion for component animations, ADR (decisão de arquitetura), MotionProvider(), withApp(), { createInertiaApp } (+11 more)

### Community 106 - "Registro de bugs (README)"
Cohesion: 0.18
Nodes (10): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md (+2 more)

### Community 108 - "ActivityFeed.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "PRs exigem testes e suíte completa"
Cohesion: 0.29
Nodes (5): RSpec, PRs exigem testes e suíte completa, pnpm test, inherit_gem, rubocop-rails-omakase

### Community 132 - "ADR 0020 Dark mode class strategy"
Cohesion: 0.13
Nodes (12): ADR 0020 Dark mode class strategy, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Comentário ERB aninhado vaza texto (#62), Comentário mal-formado no layout vazava texto e quebrava tema escuro, DateRangePicker, adminNavigation (+4 more)

### Community 135 - "DataTable.types.ts"
Cohesion: 0.19
Nodes (9): DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSortDirection, columns, Row (+1 more)

### Community 136 - "RakeTaskExited"
Cohesion: 0.40
Nodes (3): RakeTaskExited, Rake task com exit derruba o RSpec, RakeTaskExited

### Community 159 - "PanelLayout"
Cohesion: 0.18
Nodes (15): AdminsController, Toast, admin_keyboard_navigation_spec, PanelLayout sem flash (#48), Convenção de layout persistente errada (#107), Flash como toast no painel, Trocar de página leva o foco ao main, Layouts renderizam Banner/Toast do flash; erro via redirect alert (+7 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.07
Nodes (44): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Regra: decisão confirmada gera ADR (skill create-adr), Regra: criar branch antes de implementar, Regra: todo bug corrigido ganha entrada em docs/bugs, Regra: PR com mudança visível ganha entrada em unreleased.md, Regra: mostrar mensagem de commit e esperar confirmação, Regra: consultar Context7 em dúvida de biblioteca (+36 more)

### Community 174 - "pr-self-review skill"
Cohesion: 0.12
Nodes (17): ADR 0010: Security practices as baseline, Fluxo obrigatório: planejar, implementar, lint/teste, revisar, reportar, pr-self-review skill, Skills do projeto (README), docs/bugs/testing-and-tooling.md, Checklist: arquitetura, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/ (+9 more)

### Community 194 - "QuickActions.tsx"
Cohesion: 0.19
Nodes (6): QuickActions(), QuickActionsProps, quickActions, filterQuickActions(), QuickAction, actions

### Community 233 - "motion"
Cohesion: 0.26
Nodes (8): ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, TooltipProps, mockUseReducedMotion, motion

### Community 234 - "Admins/Index.tsx"
Cohesion: 0.13
Nodes (21): Pagination(), PaginationProps, ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTableSort, ExtraParams (+13 more)

### Community 239 - "Toast.tsx"
Cohesion: 0.25
Nodes (9): directionOffset, SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "testing-and-tooling"
Cohesion: 0.15
Nodes (11): `Rails.application.routes.append` num spec causava 404 inconsistente só em CI, nunca localmente, `react/prop-types` aponta falso positivo quando `usePage().props` é desestruturado como `props`, `params: { chave: [] }` chega no controller como `[""]`, não `[]`, Array vazio enviado via `router.reload` (Inertia, GET) nunca chegava nos params do Rails, `@testing-library/react` não limpava o DOM entre exemplos (`afterEach(cleanup)` ausente), `vi.mock` quebrava com `ReferenceError` ao referenciar variável externa direto no factory, `*.test.tsx` dentro de `app/frontend/pages/` vazava pro build de produção, Todo Tree sem o binário `ripgrep` instalado (+3 more)

### Community 242 - "Avatar.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 243 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 244 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 250 - "Drawer.tsx"
Cohesion: 0.44
Nodes (5): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay

### Community 253 - "Vitest"
Cohesion: 0.25
Nodes (8): @inertiajs/vite, Playwright, Vitest, E2E com Playwright, não Cypress, Nunca *.test.tsx dentro de pages/, import.meta.glob precisa de asserção de sanidade, vi.mock exige vi.hoisted, no-hardcoded-palette.test

### Community 255 - "infrastructure"
Cohesion: 0.25
Nodes (8): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy, infrastructure

### Community 256 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 257 - "Separator.tsx"
Cohesion: 0.48
Nodes (3): Separator(), SeparatorProps, separator

### Community 258 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 267 - "Admins/Edit.types.ts"
Cohesion: 0.48
Nodes (4): AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 268 - "all(minimum:) para no primeiro elemento; usar count:"
Cohesion: 0.33
Nodes (6): Capybara, Cuprite, StaggerGroup, admin_enable_two_factor_flow_spec, all(minimum:) para no primeiro elemento; usar count:, System spec com timeout intermitente na suíte completa

### Community 269 - "Spec de auditoria deve checar whodunnit"
Cohesion: 0.40
Nodes (5): BaseController, PaperTrail, admins_spec, Spec de auditoria deve checar whodunnit, roles_spec

### Community 270 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 272 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 273 - "authentication"
Cohesion: 0.40
Nodes (5): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, `markdownlint` sinalizava falso positivo de heading duplicado no template de `docs/bugs/`, PasswordsMailer, authentication

### Community 274 - "Gesto de UI vira função pura testada isolada"
Cohesion: 0.50
Nodes (4): Drawer, Painel de filtros como drawer no celular, Gesto de UI vira função pura testada isolada, shouldDismissOnDrag

### Community 275 - "attach reidentifica content_type; usar identify: false"
Cohesion: 0.50
Nodes (4): Marcel, StoreSetting, allow(attachment).to receive falha por method_missing, attach reidentifica content_type; usar identify: false

### Community 276 - "Agentes do projeto (README)"
Cohesion: 0.50
Nodes (4): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README)

### Community 278 - "`rack-attack` é no-op silencioso em teste por causa de `:null_store`"
Cohesion: 0.50
Nodes (4): `rack-attack` é no-op silencioso em teste por causa de `:null_store`, MemoryStore, rack_attack, test

### Community 280 - "TOTP é o mesmo na janela de 30s; usar travel_to"
Cohesion: 0.67
Nodes (3): ROTP, VerifyTwoFactorCode, TOTP é o mesmo na janela de 30s; usar travel_to

## Knowledge Gaps
- **278 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+273 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 924 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **155 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ADR 0021 RBAC role and permission model` connect `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`` to `Current`, `backend-conventions`, `ADR 0013 Admin auth and audit logging`, `ADR 0023 Require two-factor enforcement`, `ADR 0018 js-routes typed path helpers`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _278 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.056576576576576575 - nodes in this community are weakly interconnected._
- **Why does `Current` connect `Current` to `Admin`, `AdminPanel::QuickActionsController`, `.call`, `AdminPanel::DashboardsController`, `Current`, `AdminPanel::Authentication`, `.update`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05176470588235294 - nodes in this community are weakly interconnected._
- **Should `ApplicationRecord` be split into smaller, more focused modules?**
  _Cohesion score 0.061224489795918366 - nodes in this community are weakly interconnected._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.04846938775510204 - nodes in this community are weakly interconnected._