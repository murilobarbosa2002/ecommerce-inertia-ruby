# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2511 nodes · 4939 edges · 251 communities (107 shown, 144 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.67)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `005b60f5`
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
- QuickActions.tsx
- DeleteAdminDialog.tsx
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
- AuditEventFilters.tsx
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
- ADR 0021 RBAC role and permission model
- ADR 0018 js-routes typed path helpers
- Gotcha: setState em useEffect e ref.current proibidos
- Checkbox.tsx
- Tooltip da sidebar preso/flash (#71)
- usePasswordGenerator.ts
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
- auditEventTypes.ts
- compilerOptions
- AdminPanel::DashboardsController
- Button
- tokens.test.ts
- scripts
- SkipLink.tsx
- useTwoFactorAuthenticationNewForm.ts
- CardBody.tsx
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- vite.config.ts
- FormField
- react-hook-form
- Dialog
- updates
- Formulário com Zod + zodResolver + RHF; UI com Radix; tv
- AdminPanel::TwoFactorAuthenticationsController
- GradientBlob.test.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- i18next
- CardHeader.tsx
- PanelLayout.tsx
- useRowDrawer
- .call
- local
- reset
- AdminPanel::QuickActionsController
- react
- react/prop-types confunde variável props
- setup.ts
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Animação só por primitivos de components/motion/
- Registro de bugs (README)
- Skills README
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
- useTheme
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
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
7. `docs/adr/README.md - Índice de ADRs` - 49 edges
8. `lucide-react` - 48 edges
9. `@inertiajs/react` - 46 edges
10. `testing` - 45 edges

## Surprising Connections (you probably didn't know these)
- `pt-BR` --references--> ``rails-i18n` não traduz a chave `password_too_long` do `has_secure_password``  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `backend-conventions`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/backend-conventions.md
- `admins_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/admins_spec.rb → docs/contributing/testing.md

## Import Cycles
- None detected.

## Communities (251 total, 144 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.17
Nodes (12): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, Agents README (+4 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.27
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "lucide-react"
Cohesion: 0.05
Nodes (43): MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps (+35 more)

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
Cohesion: 0.08
Nodes (32): PanelLayout(), QuickActions(), StatCard(), StatCardProps, directionOffset, Reveal(), RevealDirection, RevealElement (+24 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "QuickActions.tsx"
Cohesion: 0.20
Nodes (5): QuickActionsProps, EmptyState(), EmptyStateProps, emptyState, quickActions

### Community 9 - "DeleteAdminDialog.tsx"
Cohesion: 0.31
Nodes (6): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (23): defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPatchMock }, { routerReloadMock }, defaultProps, options, admin (+15 more)

### Community 11 - "package.json"
Cohesion: 0.08
Nodes (35): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+27 more)

### Community 13 - "backend-conventions"
Cohesion: 0.11
Nodes (24): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec (+16 more)

### Community 14 - "react"
Cohesion: 0.06
Nodes (39): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar(), AvatarProps (+31 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.16
Nodes (4): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.17
Nodes (12): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+4 more)

### Community 18 - "pt-BR"
Cohesion: 0.12
Nodes (19): `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Dois campos de "senha atual" na mesma página com o mesmo label, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo", auditEventTypes, auditEventTypes.test (+11 more)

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
Cohesion: 0.16
Nodes (13): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+5 more)

### Community 23 - "accessibility"
Cohesion: 0.07
Nodes (31): DataTableHeaderCell, MultiSelect, Separator, Skeleton, ADR 0028, application.html.erb, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby` (+23 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.10
Nodes (24): Admins::Search, Avatar, DataTable, FlashData, AdminPanel::RequireTwoFactor, Roles::Search, SharedProps, UserMenu (+16 more)

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (36): @fontsource-variable/inter, AnimatePresence, Context7, Edit.tsx, Label.variants, Popover, Popover.variants, QuickActions (+28 more)

### Community 26 - "testing"
Cohesion: 0.04
Nodes (56): @inertiajs/vite, BaseController, Marcel, PaperTrail, PasswordsMailer, Playwright, ROTP, StoreSetting (+48 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "auditEventColumns.tsx"
Cohesion: 0.24
Nodes (9): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+1 more)

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "AuditEventFilters.tsx"
Cohesion: 0.18
Nodes (10): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, MultiSelect(), MultiSelectOption, MultiSelectProps, AuditEventFilters() (+2 more)

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.09
Nodes (43): ADR 0011: Tidewave MCP for debugging, ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-out/cache/semantic, CONTRIBUTING.md, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, Lacuna: DSL do Rails nao vira conexao (has_many, validates, routes) (+35 more)

### Community 34 - "Badge"
Cohesion: 0.33
Nodes (5): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns()

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.18
Nodes (12): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+4 more)

### Community 36 - "Obrigatoriedade do 2FA não bloqueava visualização, só mutação"
Cohesion: 0.14
Nodes (15): ADR 0036 - Nome, sobrenome e celular na conta de admin, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Obrigatoriedade do 2FA não bloqueava visualização, só mutação (+7 more)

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
Nodes (30): Drawer, PasswordInput, Store settings screen, Admin login-only criado via bin/rails admin:create, Entradas animadas em listas, dashboard e perfil, Excluir admin com permissão delete_admin, Upload de logo por drag-and-drop, Painel de filtros como drawer no celular (+22 more)

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "Popover.tsx"
Cohesion: 0.06
Nodes (36): ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+28 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.08
Nodes (29): Card, ADR 0003: Fully custom admin, no page builder, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis (+21 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.08
Nodes (12): ADR 0019 Frontend component hierarchy and file organization, ADR 0020 Dark mode class strategy, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Novo visual e variantes dos botões (+4 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.13
Nodes (10): AdminPanel::SessionsController, InertiaExampleController, AdminPanel::TwoFactorsController, ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, Namespace Admin:: colide com model Admin (#28), Scaffold Inertia não removido (#41), Assets do scaffold não removidos (#57) (+2 more)

### Community 52 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.17
Nodes (4): ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, namespace as: prefixa admin_ (#39), PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`

### Community 53 - "Gotcha: setState em useEffect e ref.current proibidos"
Cohesion: 0.17
Nodes (11): FileDropzone, PanelLayout, FileDropzone é role=presentation, eslint-plugin-react-hooks, fireEvent, Índice de FileList tipado como File, Gotcha: setState em useEffect e ref.current proibidos, userEvent.setup substitui navigator.clipboard (+3 more)

### Community 54 - "Checkbox.tsx"
Cohesion: 0.26
Nodes (6): CheckboxProps, checkbox, SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 55 - "Tooltip da sidebar preso/flash (#71)"
Cohesion: 0.16
Nodes (14): MobileNav, Sidebar, SidebarBrand, SidebarItem, SidebarNav, Tooltip, Linha divisória do drawer mobile (#69), Scrollbar horizontal no nav da sidebar (#71) (+6 more)

### Community 56 - "usePasswordGenerator.ts"
Cohesion: 0.27
Nodes (6): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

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
Cohesion: 0.32
Nodes (10): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+2 more)

### Community 63 - "Gotcha: graphify-out fora de formatador/linter (CI reprovava)"
Cohesion: 0.67
Nodes (3): Gotcha: graphify-out fora de formatador/linter (CI reprovava), .markdownlint-cli2.jsonc, .prettierignore

### Community 64 - "infrastructure"
Cohesion: 0.12
Nodes (16): @/routes, ADR 0018, Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log (+8 more)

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
Cohesion: 0.16
Nodes (12): FieldError(), FieldErrorProps, fieldError, AdminsEditForm(), AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit (+4 more)

### Community 69 - "auditEventTypes.ts"
Cohesion: 0.36
Nodes (8): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType()

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Button"
Cohesion: 0.20
Nodes (11): Button(), PasswordNewForm(), usePasswordNewForm(), ChangePasswordForm(), DisableTwoFactorForm(), useDisableTwoFactorForm(), useProfileShowForm(), TwoFactorNewForm() (+3 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.33
Nodes (5): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, TwoFactorAuthenticationNew(), useTwoFactorAuthenticationNewForm()

### Community 77 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 78 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.22
Nodes (9): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, admin_spec, ChangeReasonRequired, role, role_permission, RolePermission (+1 more)

### Community 79 - "vite.config.ts"
Cohesion: 0.18
Nodes (10): Vitest devolve string vazia para import de .css, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+2 more)

### Community 80 - "FormField"
Cohesion: 0.16
Nodes (18): Checkbox(), FormField(), FormFieldProps, Input(), InputProps, input, Label(), LabelProps (+10 more)

### Community 81 - "react-hook-form"
Cohesion: 0.13
Nodes (14): AdminsNewFormValues, adminsNewSchema, PasswordRequestFormValues, passwordRequestSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema (+6 more)

### Community 82 - "Dialog"
Cohesion: 0.25
Nodes (7): ConfirmDialog, RadixAlertDialog, RadixDialog, Confirmação de reset 2FA via Dialog, ConfirmDialog só para ação irreversível, Dialog sem onOpenChange é não-fechável, Diálogo associa descrição via RadixDialog.Description

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Formulário com Zod + zodResolver + RHF; UI com Radix; tv"
Cohesion: 0.12
Nodes (16): Controller, React Hook Form, Zod, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0035, Formulário com Zod + zodResolver + RHF; UI com Radix; tv(), forwardRef, Controller com Radix exige defaultValues definido (+8 more)

### Community 86 - "GradientBlob.test.tsx"
Cohesion: 0.27
Nodes (6): PageHeaderProps, GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.11
Nodes (14): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, Dialog, Input, eslint.config (+6 more)

### Community 89 - "i18next"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, i18next

### Community 90 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 91 - "PanelLayout.tsx"
Cohesion: 0.15
Nodes (12): AuthLayout(), TWO_FACTOR_SETUP_PAGES, PasswordNew(), SessionNew(), MockPage, usePageMock, { routerPostMock }, @inertiajs/core (+4 more)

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

### Community 97 - "react"
Cohesion: 0.09
Nodes (21): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement, useFocusOnPageChange(), listeners, readCollapsed(), subscribe() (+13 more)

### Community 98 - "react/prop-types confunde variável props"
Cohesion: 0.40
Nodes (5): @inertiajs/core, eslint-plugin-react, Flash lido por usePage().flash, não props.flash, react/prop-types confunde variável props, usePage

### Community 100 - "setup.ts"
Cohesion: 0.22
Nodes (5): ResizeObserverStub, @testing-library/react, cleanup global em test/setup.ts, @testing-library/jest-dom@^7.0.1, @testing-library/jest-dom

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "Animação só por primitivos de components/motion/"
Cohesion: 0.06
Nodes (31): ActivityFeed, Capybara, Cuprite, MotionProvider, ScaleFade, SlideFade, StaggerGroup, StaggerItem (+23 more)

### Community 106 - "Registro de bugs (README)"
Cohesion: 0.18
Nodes (10): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md (+2 more)

### Community 108 - "ActivityFeed.tsx"
Cohesion: 0.15
Nodes (16): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+8 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "PRs exigem testes e suíte completa"
Cohesion: 0.29
Nodes (5): RSpec, PRs exigem testes e suíte completa, pnpm test, inherit_gem, rubocop-rails-omakase

### Community 135 - "DataTable.types.ts"
Cohesion: 0.16
Nodes (10): DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSortDirection, RoleRow, RolesIndexProps, columns (+2 more)

### Community 136 - "RakeTaskExited"
Cohesion: 0.40
Nodes (3): RakeTaskExited, Rake task com exit derruba o RSpec, RakeTaskExited

### Community 159 - "PanelLayout"
Cohesion: 0.13
Nodes (20): AdminsController, SkipLink, Toast, admin_keyboard_navigation_spec, PanelLayout sem flash (#48), Convenção de layout persistente errada (#107), Telas de auth com painel de marca, Flash como toast no painel (+12 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.08
Nodes (42): ADR 0010: Security practices as baseline, ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Skill create-adr, Skill pr-self-review, generatePassword, SecureRandom, commitlint (+34 more)

### Community 234 - "Admins/Index.tsx"
Cohesion: 0.12
Nodes (24): PageHeader(), Pagination(), PaginationProps, ButtonProps, button, DataTableHeaderCell(), DataTableSearchInput(), DataTableSearchInputProps (+16 more)

## Knowledge Gaps
- **253 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `ADR-0029` (+248 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 893 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **144 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ADR 0021 RBAC role and permission model` connect `ADR 0021 RBAC role and permission model` to `Current`, `backend-conventions`, `ADR 0013 Admin auth and audit logging`, `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb``, `ADR 0018 js-routes typed path helpers`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _253 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.05230678812812224 - nodes in this community are weakly interconnected._
- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `infrastructure`, `react/prop-types confunde variável props`, `CLAUDE.md`, `Animação só por primitivos de components/motion/`, `docs/adr/README.md - Índice de ADRs`, `ADR 0026 FormField shared component`, `Dialog`, `Formulário com Zod + zodResolver + RHF; UI com Radix; tv`, `Gotcha: setState em useEffect e ref.current proibidos`, `Tooltip da sidebar preso/flash (#71)`, `accessibility`, `testing`, `PanelLayout`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05176470588235294 - nodes in this community are weakly interconnected._
- **Why does `Current` connect `Current` to `Admin`, `AdminPanel::QuickActionsController`, `.call`, `AdminPanel::DashboardsController`, `Current`, `AdminPanel::Authentication`, `.update`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `ApplicationRecord` be split into smaller, more focused modules?**
  _Cohesion score 0.061224489795918366 - nodes in this community are weakly interconnected._