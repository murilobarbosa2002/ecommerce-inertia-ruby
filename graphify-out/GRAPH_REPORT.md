# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- 633 files · ~160,063 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2566 nodes · 5108 edges · 270 communities (118 shown, 152 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.67)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2343f8e1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- useRolesEditForm.ts
- lucide-react
- with
- ApplicationRecord
- admin
- Tooltip da sidebar preso/flash (#71)
- cable
- ActivityFeed.test.tsx
- lucide-react
- vitest
- package.json
- admin_routes_spec
- backend-conventions
- react
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0021 RBAC role and permission model
- pt-BR
- dependencies
- Current
- AdminPanel::AuditEventsController
- StoreSettingsEditForm.tsx
- accessibility
- Bugs: estrutura de código
- Convenções de frontend (React/TypeScript)
- testing
- .call
- i18next
- admin
- compilerOptions
- Card.test.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- Badge
- useAuditEventFilters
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
- ActivityFeed.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Button
- ADR 0018 js-routes typed path helpers
- useRowDrawer
- FormField
- motion
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- no-ai-attribution.yml
- Profile/Show.tsx
- ADR 0031 - Tokens de design semânticos para o painel admin
- infrastructure
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Drawer.tsx
- auditEventTypes.ts
- compilerOptions
- AdminPanel::DashboardsController
- useProfileShowForm.ts
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- app_frontend_routes
- AuthLayout.test.tsx
- vite.config.ts
- Avatar.tsx
- @hookform/resolvers
- Tema escuro via classe .dark e tokens semânticos
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- Lista em cascata exige key que muda com o conjunto
- ADR 0028 - Acessibilidade como baseline obrigatório
- Dialog
- Admins/Edit.test.tsx
- PanelLayout.tsx
- Input.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- AuditEventRecord
- ResizeObserverStub
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Zero comentário em página/componente de apresentação
- Registro de bugs (README)
- graphify-sync-docs
- AuditEventFilters.test.tsx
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
- Controller com Radix exige defaultValues definido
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
- GradientBackdrop
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Link.tsx
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- useFocusOnPageChange.test.tsx
- Admins/Index.test.tsx
- Animação só por primitivos de components/motion/
- useTheme
- Toast.tsx
- graph
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- MultiSelect.test.tsx
- Popover.test.tsx
- ConfirmDialog.tsx
- Dashboard/Show.test.tsx
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- Popover.tsx
- github
- useSidebarState.ts
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- browser-verification (skill)
- Roles/Edit.test.tsx
- docs/bugs/testing-and-tooling.md
- Admins/Index.tsx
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
10. `tailwind-variants` - 44 edges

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

## Communities (270 total, 152 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.16
Nodes (15): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, docs-writer agent (+7 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "lucide-react"
Cohesion: 0.05
Nodes (43): QuickActions, MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem() (+35 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.05
Nodes (19): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+11 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "Tooltip da sidebar preso/flash (#71)"
Cohesion: 0.24
Nodes (10): Sidebar, SidebarItem, SidebarNav, Tooltip, Scrollbar horizontal no nav da sidebar (#71), Tooltip da sidebar preso/flash (#71), Fix tooltip/scrollbar da sidebar, Tooltips com animação de entrada/saída (+2 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ActivityFeed.test.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 9 - "lucide-react"
Cohesion: 0.13
Nodes (13): QuickActions(), QuickActionsProps, Dialog(), DialogProps, dialogContent, dialogOverlay, EmptyState(), EmptyStateProps (+5 more)

### Community 10 - "vitest"
Cohesion: 0.09
Nodes (16): { routerPatchMock }, mockUseReducedMotion, movement, mockUseReducedMotion, mockUseReducedMotion, { routerReloadMock }, defaultProps, fakeRegister (+8 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "backend-conventions"
Cohesion: 0.09
Nodes (29): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+21 more)

### Community 14 - "react"
Cohesion: 0.09
Nodes (31): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), CheckboxProps, DropdownMenuContent() (+23 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.15
Nodes (5): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0036 - Nome, sobrenome e celular na conta de admin, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.13
Nodes (10): AdminPanel::SessionsController, InertiaExampleController, AdminPanel::TwoFactorsController, ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, Namespace Admin:: colide com model Admin (#28), Scaffold Inertia não removido (#41), Assets do scaffold não removidos (#57) (+2 more)

### Community 18 - "pt-BR"
Cohesion: 0.11
Nodes (21): Opções do gerador de senha sem agrupamento semântico, `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo" (+13 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+18 more)

### Community 20 - "Current"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "StoreSettingsEditForm.tsx"
Cohesion: 0.17
Nodes (12): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+4 more)

### Community 23 - "accessibility"
Cohesion: 0.08
Nodes (29): DataTableHeaderCell, MultiSelect, RadixDialog, Separator, Skeleton, ADR 0028, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby` (+21 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (23): Admins::Search, Avatar, DataTable, FlashData, AdminPanel::RequireTwoFactor, Roles::Search, SharedProps, UserMenu (+15 more)

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.05
Nodes (48): @fontsource-variable/inter, @inertiajs/core, AnimatePresence, Context7, Edit.tsx, FileDropzone, Popover, Popover.variants (+40 more)

### Community 26 - "testing"
Cohesion: 0.08
Nodes (23): Drawer.tsx, StoreSetting, Regra: todo comportamento novo tem teste e bug tem teste de regressão, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing (+15 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "i18next"
Cohesion: 0.22
Nodes (7): emailOrFallback(), getAuditEventDescription(), ptBR, t, i18next, CustomTypeOptions, i18next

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
Cohesion: 0.11
Nodes (44): ADR 0011: Tidewave MCP for debugging, ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Regra: nunca commitar com grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho (+36 more)

### Community 34 - "Badge"
Cohesion: 0.33
Nodes (5): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns()

### Community 35 - "useAuditEventFilters"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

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

### Community 42 - "react-i18next"
Cohesion: 0.20
Nodes (11): AuthLayout(), PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm(), TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema (+3 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "Changelog: Não lançado"
Cohesion: 0.07
Nodes (31): PasswordInput, SkipLink, Store settings screen, Admin login-only criado via bin/rails admin:create, Entradas animadas em listas, dashboard e perfil, Excluir admin com permissão delete_admin, Upload de logo por drag-and-drop, Painel de filtros como drawer no celular (+23 more)

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "ActivityFeed.tsx"
Cohesion: 0.13
Nodes (20): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), DateRangePicker(), toDate() (+12 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.07
Nodes (32): Card, ADR 0003: Fully custom admin, no page builder, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis (+24 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.08
Nodes (14): ADR 0026, ADR 0019 Frontend component hierarchy and file organization, ADR 0020 Dark mode class strategy, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Comentário ERB aninhado vaza texto (#62) (+6 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.17
Nodes (12): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+4 more)

### Community 52 - "Button"
Cohesion: 0.14
Nodes (14): PaginationProps, Button(), PasswordNewForm(), usePasswordNewForm(), DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm() (+6 more)

### Community 53 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.13
Nodes (7): AuthorizationTestController, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, authorization_spec.rb, namespace as: prefixa admin_ (#39), PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Bug: Rails.application.routes.append causava 404 flaky só em CI

### Community 54 - "useRowDrawer"
Cohesion: 0.33
Nodes (3): useRowDrawer(), Row, rows

### Community 55 - "FormField"
Cohesion: 0.19
Nodes (13): FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, AdminsEditForm(), AdminsNewForm(), AdminsEditFormValues (+5 more)

### Community 56 - "motion"
Cohesion: 0.27
Nodes (6): ScaleFade(), directionOffset, SlideFadeDirection, mockUseReducedMotion, mockUseReducedMotion, motion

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
Cohesion: 0.15
Nodes (10): ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, DataTable, PasswordGenerator, auditEventTypes, getAuditEventDescription (+2 more)

### Community 61 - "no-ai-attribution.yml"
Cohesion: 0.14
Nodes (14): Regra: nunca incluir atribuição de autoria de IA, commitlint, name, on, pull_request, push, types, branches (+6 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.25
Nodes (11): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+3 more)

### Community 63 - "ADR 0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.29
Nodes (6): ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, tokens.test, vite.config, react-day-picker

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

### Community 68 - "Drawer.tsx"
Cohesion: 0.40
Nodes (6): SlideFade(), Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay

### Community 69 - "auditEventTypes.ts"
Cohesion: 0.23
Nodes (13): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+5 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 73 - "tokens.test.ts"
Cohesion: 0.27
Nodes (8): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes, Gotcha: Vitest devolve string vazia para import de .css

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.17
Nodes (12): ADR 0010: Security practices as baseline, pr-self-review skill, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade (+4 more)

### Community 77 - "app_frontend_routes"
Cohesion: 0.10
Nodes (12): PasswordNew(), LoginFormValues, loginSchema, SessionNew(), defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles (+4 more)

### Community 79 - "vite.config.ts"
Cohesion: 0.20
Nodes (9): Bug: testing-library sem afterEach(cleanup), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+1 more)

### Community 80 - "Avatar.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 81 - "@hookform/resolvers"
Cohesion: 0.14
Nodes (12): AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues, passwordResetSchema, PasswordRequestFormValues, passwordRequestSchema, RolesNewFormValues, rolesNewSchema (+4 more)

### Community 82 - "Tema escuro via classe .dark e tokens semânticos"
Cohesion: 0.22
Nodes (9): Label.variants, ADR 0020, ADR 0031, application.html.erb, Tema escuro via classe .dark e tokens semânticos, <html> sempre com lang, no-hardcoded-palette.test, tokens.css (+1 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.15
Nodes (17): Checkbox(), checkbox, Label(), LabelProps, label, PasswordGenerator(), PasswordGeneratorProps, MAX_LENGTH (+9 more)

### Community 86 - "Lista em cascata exige key que muda com o conjunto"
Cohesion: 0.33
Nodes (6): ActivityFeed, StaggerGroup, StaggerItem, Data+hora em branco cai em início/fim do dia, Lista em cascata exige key que muda com o conjunto, toTimestamp

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.12
Nodes (14): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, Dialog, Input, eslint.config, lucide-react, docs/bugs/accessibility, Bugs: Audit logging (audit-logging.md) (+6 more)

### Community 89 - "Dialog"
Cohesion: 0.40
Nodes (4): ConfirmDialog, RadixAlertDialog, Confirmação de reset 2FA via Dialog, ConfirmDialog só para ação irreversível

### Community 90 - "Admins/Edit.test.tsx"
Cohesion: 0.22
Nodes (6): renderDialog(), { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 91 - "PanelLayout.tsx"
Cohesion: 0.18
Nodes (12): TWO_FACTOR_SETUP_PAGES, useFocusOnPageChange(), ResetTwoFactorButton(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, @inertiajs/core (+4 more)

### Community 92 - "Input.tsx"
Cohesion: 0.53
Nodes (3): Input(), InputProps, input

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
Cohesion: 0.12
Nodes (28): PageHeader(), PageHeaderProps, PanelLayout(), StatCard(), StatCardProps, directionOffset, Reveal(), RevealDirection (+20 more)

### Community 98 - "AuditEventRecord"
Cohesion: 0.47
Nodes (4): AuditEventRecord, AuditEventFiltersProps, AuditActor, AuditEventsIndexProps

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "Zero comentário em página/componente de apresentação"
Cohesion: 0.29
Nodes (7): MotionProvider, ADR (decisão de arquitetura), Zero comentário em página/componente de apresentação, prefers-reduced-motion em duas camadas, docs/bugs/, docs/contributing/, components/motion/ (primitivos)

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "AuditEventFilters.test.tsx"
Cohesion: 0.27
Nodes (3): actors, permissions, { routerPostMock }

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 132 - "Controller com Radix exige defaultValues definido"
Cohesion: 0.40
Nodes (5): Controller, React Hook Form, forwardRef, Controller com Radix exige defaultValues definido, React 19: não usar forwardRef

### Community 135 - "DataTable.types.ts"
Cohesion: 0.15
Nodes (14): DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection (+6 more)

### Community 136 - "RakeTaskExited"
Cohesion: 0.40
Nodes (3): Bug: rake task com exit/abort derrubava o RSpec, Gotcha: rake task com exit derruba o RSpec (stub RakeTaskExited), RakeTaskExited

### Community 159 - "PanelLayout"
Cohesion: 0.09
Nodes (21): AdminsController, MobileNav, SidebarBrand, Toast, admin_keyboard_navigation_spec, ADR 0017 Motion for component animations, Linha divisória do drawer mobile (#69), PanelLayout sem flash (#48) (+13 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.08
Nodes (40): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Regra: todo bug corrigido ganha entrada em docs/bugs, Regra: PR com mudança visível ganha entrada no changelog, Regra: mostrar mensagem de commit antes de commitar, Regra: decisão confirmada gera ADR, Regra: ler docs/contributing antes de mudar, Skill close-step (fechar uma etapa) (+32 more)

### Community 174 - "GradientBackdrop"
Cohesion: 0.60
Nodes (3): GradientBackdrop(), GradientBlob(), GradientBlobProps

### Community 233 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 235 - "Animação só por primitivos de components/motion/"
Cohesion: 0.19
Nodes (9): ScaleFade, SlideFade, MotionProvider(), withApp(), { createInertiaApp }, WithApp, Animação só por primitivos de components/motion/, useReducedMotion (+1 more)

### Community 239 - "Toast.tsx"
Cohesion: 0.47
Nodes (5): Toast(), ToastProvider(), ToastProps, toast, renderToast()

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 244 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 250 - "Popover.tsx"
Cohesion: 0.29
Nodes (4): PopoverProps, popoverContent, popoverScrollArea, useMediaQuery()

### Community 251 - "github"
Cohesion: 0.67
Nodes (3): GITHUB_PERSONAL_ACCESS_TOKEN, docker, github

### Community 258 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 268 - "browser-verification (skill)"
Cohesion: 0.18
Nodes (10): browser_helpers.rb, Bug: rack-attack no-op com :null_store em teste, Bug: throttle de login do Rack::Attack acumulava entre system specs, Teste com Inertia/Motion/Radix simulados codifica suposição; verificar no Chromium real, Comportamento regressível vira system spec permanente em spec/system, Spec descartável fora do repositório, banco de teste, Convenção: zerar cache do Rack::Attack antes de cada exemplo, browser-verification (skill) (+2 more)

### Community 270 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.12
Nodes (18): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AuditEvents::RecentActivity, DashboardsController, PanelLayout.tsx, QuickActionsController, Bug: params array vazio chega como [""] no Rails (+10 more)

### Community 277 - "Admins/Index.tsx"
Cohesion: 0.09
Nodes (25): Pagination(), ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, useDataTable(), changePage(), changeSearch() (+17 more)

## Knowledge Gaps
- **243 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+238 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 891 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **152 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `infrastructure`, `lucide-react`, `Controller com Radix exige defaultValues definido`, `Tooltip da sidebar preso/flash (#71)`, `CLAUDE.md`, `Zero comentário em página/componente de apresentação`, `Animação só por primitivos de components/motion/`, `docs/adr/README.md - Índice de ADRs`, `ADR 0026 FormField shared component`, `Tema escuro via classe .dark e tokens semânticos`, `Lista em cascata exige key que muda com o conjunto`, `accessibility`, `Dialog`, `testing`, `PanelLayout`?**
  _High betweenness centrality (0.218) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _243 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.053297199638663056 - nodes in this community are weakly interconnected._
- **Why does `ADR 0021 RBAC role and permission model` connect `ADR 0021 RBAC role and permission model` to `Current`, `backend-conventions`, `ADR 0013 Admin auth and audit logging`, `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb``, `ADR 0018 js-routes typed path helpers`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `Current` connect `Current` to `Admin`, `AdminPanel::QuickActionsController`, `.call`, `AdminPanel::DashboardsController`, `Current`, `AdminPanel::Authentication`, `.update`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `ApplicationRecord` be split into smaller, more focused modules?**
  _Cohesion score 0.05021173623714459 - nodes in this community are weakly interconnected._