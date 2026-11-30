# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- 634 files · ~160,322 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2554 nodes · 5095 edges · 288 communities (135 shown, 153 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.67)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `04c8fa79`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- useRolesEditForm.ts
- Sidebar.tsx
- with
- Role
- admin
- Tooltip da sidebar preso/flash (#71)
- cable
- ActivityFeed.test.tsx
- QuickActions.tsx
- vitest
- package.json
- admin_routes_spec
- backend-conventions
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0023 Require two-factor enforcement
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
- CardBody.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- Badge
- AuditEventFilters.tsx
- Obrigatoriedade do 2FA não bloqueava visualização, só mutação
- .call
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- PasswordEditForm.tsx
- workers
- Changelog: Não lançado
- .update
- eslint.config.mjs
- DateRangePicker.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0019 Frontend component hierarchy and file organization
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Button
- ADR 0018 js-routes typed path helpers
- DataTable.tsx
- FormField
- motion
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- no-ai-attribution.yml
- Profile/Show.tsx
- ADR 0031 - Tokens de design semânticos para o painel admin
- URLs via helpers tipados js-routes
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- react
- auditEventTypes.ts
- compilerOptions
- AdminPanel::DashboardsController
- package.json
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- app_frontend_routes
- ApplicationRecord
- lucide-react
- Avatar.tsx
- @hookform/resolvers
- ADR 0026 FormField shared component
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- MobileNav.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- Dialog
- Admins/Edit.test.tsx
- usePanelLayout.ts
- useAdminsEditForm.ts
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
- Zero comentário em página/componente de apresentação
- Registro de bugs (README)
- graphify-sync-docs
- Formulário com Zod + zodResolver + RHF; UI com Radix; tv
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
- DeleteAdminDialog.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- ADR 0020 Dark mode class strategy
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- useFocusOnPageChange.test.tsx
- Admins/Index.tsx
- Animação só por primitivos de components/motion/
- useTheme
- navigation.types.ts
- graph
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- usePasswordGenerator.ts
- PanelLayout.test.tsx
- Topbar.test.tsx
- BrowserHelpers
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- Popover.tsx
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- Namespace Admin:: colide com model Admin (#28)
- infrastructure
- Gotcha: setState em useEffect e ref.current proibidos
- Separator.tsx
- useSidebarState.ts
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- Skeleton.tsx
- SessionNewForm.tsx
- browser-verification (skill)
- useTwoFactorNewForm.ts
- Permission
- .call
- docs/bugs/testing-and-tooling.md
- Input
- tailwind-variants
- CardFooter.tsx
- Roles/Index.tsx
- CardHeader.tsx
- AdminSession
- Verificação no navegador real (skill: browser-verification)
- Bug: params array vazio chega como [""] no Rails
- ActivityFeed
- ADR 0033 - Partes de componente composto ficam na pasta do componente pai
- no-hardcoded-palette.test.ts

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `@testing-library/react` - 80 edges
3. `react` - 71 edges
4. `react-i18next` - 59 edges
5. `Button()` - 57 edges
6. `docs/adr/README.md - Índice de ADRs` - 50 edges
7. `@testing-library/user-event` - 49 edges
8. `lucide-react` - 48 edges
9. `@inertiajs/react` - 47 edges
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

## Communities (288 total, 153 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.17
Nodes (13): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0009: pnpm as Node package manager (+5 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.27
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "Sidebar.tsx"
Cohesion: 0.30
Nodes (8): SidebarItem(), SidebarItemProps, sidebarItem, SidebarNav(), Sidebar(), sidebar, Tooltip(), sections

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Role"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "Tooltip da sidebar preso/flash (#71)"
Cohesion: 0.17
Nodes (13): MobileNav, Sidebar, SidebarBrand, SidebarItem, SidebarNav, Tooltip, Linha divisória do drawer mobile (#69), Scrollbar horizontal no nav da sidebar (#71) (+5 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ActivityFeed.test.tsx"
Cohesion: 0.19
Nodes (11): FILTERABLE_EVENT_TYPES, ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event() (+3 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.17
Nodes (6): Pagination(), PaginationProps, QuickActions(), QuickActionsProps, LinkProps, link

### Community 10 - "vitest"
Cohesion: 0.06
Nodes (25): { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, { routerReloadMock }, defaultProps, fakeRegister, options, mockMobileViewport() (+17 more)

### Community 11 - "package.json"
Cohesion: 0.08
Nodes (24): devDependencies, @commitlint/cli@^21.2.4, eslint@9.39.5, jsdom@^30.1.3, lint-staged@^17.6.0, @testing-library/jest-dom@^7.0.1, @testing-library/react@^16.3.3, @testing-library/user-event@^14.6.8 (+16 more)

### Community 13 - "backend-conventions"
Cohesion: 0.09
Nodes (28): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+20 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.24
Nodes (13): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuLabelProps, dropdownMenuLabel (+5 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.16
Nodes (4): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0023 Require two-factor enforcement"
Cohesion: 0.19
Nodes (9): ADR 0023 Require two-factor enforcement, ADR 0036 - Nome, sobrenome e celular na conta de admin, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, profiles_spec, ProfilesController, require_two_factor_spec (+1 more)

### Community 18 - "pt-BR"
Cohesion: 0.11
Nodes (22): Opções do gerador de senha sem agrupamento semântico, `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo" (+14 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0 (+22 more)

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
Cohesion: 0.08
Nodes (28): DataTableHeaderCell, MultiSelect, Separator, Skeleton, ADR 0028, application.html.erb, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby` (+20 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.09
Nodes (26): Admins::Search, Avatar, DataTable, FlashData, InertiaExampleController, AdminPanel::RequireTwoFactor, Roles::Search, SharedProps (+18 more)

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (36): @fontsource-variable/inter, @inertiajs/core, AnimatePresence, Context7, Edit.tsx, Popover, Popover.variants, QuickActions (+28 more)

### Community 26 - "testing"
Cohesion: 0.12
Nodes (15): Drawer.tsx, PanelLayout.tsx, Bug: react/prop-types falso positivo com usePage().props, Regra: todo comportamento novo tem teste e bug tem teste de regressão, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test (+7 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "i18next"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, i18next

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.20
Nodes (28): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-extractor agent, graphify-out/cache/semantic, Regra: nunca commitar com grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+20 more)

### Community 34 - "Badge"
Cohesion: 0.57
Nodes (3): Badge(), BadgeProps, badge

### Community 35 - "AuditEventFilters.tsx"
Cohesion: 0.22
Nodes (11): AuditEventFilters(), AuditEventFiltersProps, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 36 - "Obrigatoriedade do 2FA não bloqueava visualização, só mutação"
Cohesion: 0.20
Nodes (12): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, RecordFailedLoginAttempt (+4 more)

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

### Community 42 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "Changelog: Não lançado"
Cohesion: 0.07
Nodes (27): PasswordInput, Store settings screen, Admin login-only criado via bin/rails admin:create, Entradas animadas em listas, dashboard e perfil, Excluir admin com permissão delete_admin, Upload de logo por drag-and-drop, Painel de filtros como drawer no celular, Ícones com traço unificado (+19 more)

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "DateRangePicker.tsx"
Cohesion: 0.19
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+1 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.07
Nodes (34): Card, Label.variants, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, ADR 0019, ADR 0020 (+26 more)

### Community 49 - "ADR 0019 Frontend component hierarchy and file organization"
Cohesion: 0.19
Nodes (3): ADR 0019 Frontend component hierarchy and file organization, ADR 0027 Icons grouped under icons folder, Novo visual e variantes dos botões

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.12
Nodes (15): ADR 0021 RBAC role and permission model, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, Owner com todas as permissões, RBAC com Role e permissões, StoreSetting (+7 more)

### Community 52 - "Button"
Cohesion: 0.20
Nodes (11): Button(), PasswordNewForm(), usePasswordNewForm(), ChangePasswordForm(), DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm() (+3 more)

### Community 53 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.20
Nodes (3): ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`

### Community 54 - "DataTable.tsx"
Cohesion: 0.13
Nodes (13): StaggerElement, StaggerGroup(), DataTableHeaderCell(), dataTableHeaderCell, DataTable(), dataTable, useRowDrawer(), EmptyState() (+5 more)

### Community 55 - "FormField"
Cohesion: 0.21
Nodes (9): FieldError(), FieldErrorProps, fieldError, FormField(), Input(), InputProps, input, AdminsEditForm() (+1 more)

### Community 56 - "motion"
Cohesion: 0.08
Nodes (28): ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+20 more)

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
Nodes (13): Regra: nunca incluir atribuição de autoria de IA, commitlint, name, on, pull_request, push, types, branches (+5 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.25
Nodes (11): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+3 more)

### Community 63 - "ADR 0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.29
Nodes (6): ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, tokens.test, vite.config, react-day-picker

### Community 64 - "URLs via helpers tipados js-routes"
Cohesion: 0.25
Nodes (8): @/routes, ADR 0018, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, environment, js_routes, JsRoutes, URLs via helpers tipados js-routes, js-routes

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.26
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, AdminsNewForm(), useAdminsNewForm() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "react"
Cohesion: 0.17
Nodes (10): CheckboxProps, DropdownMenuContentProps, DropdownMenuItemProps, dropdownMenuItem, DropdownMenuSeparatorProps, dropdownMenuSeparator, DropdownMenuTriggerProps, DropdownMenuProps (+2 more)

### Community 69 - "auditEventTypes.ts"
Cohesion: 0.22
Nodes (12): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "package.json"
Cohesion: 0.11
Nodes (17): react-day-picker@^10.0.2, @commitlint/config-conventional@^21.2.4, husky@^9.1.7, @inertiajs/core@^3.11.0, prettier@^3.9.10, prettier-plugin-tailwindcss@^0.8.1, vite@^8.3.5, packageManager (+9 more)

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

### Community 77 - "app_frontend_routes"
Cohesion: 0.12
Nodes (15): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), PasswordNew(), SessionNew(), TwoFactorAuthenticationNew() (+7 more)

### Community 78 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 79 - "lucide-react"
Cohesion: 0.23
Nodes (6): adminNavigation, quickActions, filterQuickActions(), QuickAction, actions, lucide-react

### Community 80 - "Avatar.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 81 - "@hookform/resolvers"
Cohesion: 0.11
Nodes (16): FormFieldProps, AdminsNewFormValues, adminsNewSchema, PasswordRequestFormValues, passwordRequestSchema, ProfileShowFormValues, profileShowSchema, RolesNewFormValues (+8 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.18
Nodes (14): Checkbox(), checkbox, Label(), LabelProps, label, MultiSelect(), MultiSelectOption, MultiSelectProps (+6 more)

### Community 86 - "MobileNav.tsx"
Cohesion: 0.27
Nodes (7): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, renderMobileNav(), sections

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.12
Nodes (14): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, Dialog, Input, eslint.config, lucide-react, docs/bugs/accessibility, Bugs: Audit logging (audit-logging.md) (+6 more)

### Community 89 - "Dialog"
Cohesion: 0.25
Nodes (7): ConfirmDialog, RadixAlertDialog, RadixDialog, Confirmação de reset 2FA via Dialog, ConfirmDialog só para ação irreversível, Dialog sem onOpenChange é não-fechável, Diálogo associa descrição via RadixDialog.Description

### Community 90 - "Admins/Edit.test.tsx"
Cohesion: 0.20
Nodes (6): admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 91 - "usePanelLayout.ts"
Cohesion: 0.17
Nodes (13): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), filterNavigation(), findActiveNavItem(), matches(), pathOf() (+5 more)

### Community 92 - "useAdminsEditForm.ts"
Cohesion: 0.27
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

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
Nodes (29): PageHeader(), PageHeaderProps, PanelLayout(), StatCard(), StatCardProps, directionOffset, Reveal(), RevealDirection (+21 more)

### Community 98 - "auditEventColumns.tsx"
Cohesion: 0.24
Nodes (9): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+1 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "Zero comentário em página/componente de apresentação"
Cohesion: 0.29
Nodes (7): MotionProvider, ADR (decisão de arquitetura), Zero comentário em página/componente de apresentação, prefers-reduced-motion em duas camadas, docs/bugs/, docs/contributing/, components/motion/ (primitivos)

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "Formulário com Zod + zodResolver + RHF; UI com Radix; tv"
Cohesion: 0.18
Nodes (11): Zod, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0035, Formulário com Zod + zodResolver + RHF; UI com Radix; tv(), Radix UI, radix-ui, react-day-picker, React Hook Form (+3 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 132 - "Controller com Radix exige defaultValues definido"
Cohesion: 0.33
Nodes (5): Controller, React Hook Form, forwardRef, Controller com Radix exige defaultValues definido, React 19: não usar forwardRef

### Community 135 - "DataTable.types.ts"
Cohesion: 0.15
Nodes (15): DataTableHeaderCellProps, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, useDataTable(), changePage() (+7 more)

### Community 159 - "PanelLayout"
Cohesion: 0.11
Nodes (17): AdminsController, SkipLink, Toast, admin_keyboard_navigation_spec, ADR 0017 Motion for component animations, PanelLayout sem flash (#48), Convenção de layout persistente errada (#107), Telas de auth com painel de marca (+9 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.08
Nodes (40): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Regra: todo bug corrigido ganha entrada em docs/bugs, Regra: PR com mudança visível ganha entrada no changelog (+32 more)

### Community 174 - "DeleteAdminDialog.tsx"
Cohesion: 0.31
Nodes (6): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }

### Community 194 - "ADR 0020 Dark mode class strategy"
Cohesion: 0.24
Nodes (6): ADR 0020 Dark mode class strategy, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Comentário ERB aninhado vaza texto (#62), Comentário mal-formado no layout vazava texto e quebrava tema escuro, adminNavigation, Hook global em app/frontend/hooks/

### Community 233 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 234 - "Admins/Index.tsx"
Cohesion: 0.21
Nodes (9): formatPhone(), getAdminColumns(), AdminRowActionsButtons(), AdminRowActionsMenu(), useAdminRowActions(), AdminsIndex(), AdminRow, AdminsIndexProps (+1 more)

### Community 235 - "Animação só por primitivos de components/motion/"
Cohesion: 0.13
Nodes (15): ActivityFeed, ScaleFade, SlideFade, StaggerGroup, StaggerItem, MotionProvider(), withApp(), { createInertiaApp } (+7 more)

### Community 239 - "navigation.types.ts"
Cohesion: 0.33
Nodes (6): MobileNavProps, SidebarNavProps, SidebarProps, ActiveNavItem, NavItem, NavSection

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.27
Nodes (6): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 243 - "PanelLayout.test.tsx"
Cohesion: 0.20
Nodes (4): defaultPage, MockPage, { routerDeleteMock, usePageMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 244 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 250 - "Popover.tsx"
Cohesion: 0.31
Nodes (5): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery()

### Community 251 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.13
Nodes (21): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, Regra: consultar o grafo antes de mudança não trivial, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, graphify MCP server / python3 -m graphify.serve, graphifyy[mcp] extra, Consultar o grafo antes de mudança não trivial (+13 more)

### Community 253 - "Namespace Admin:: colide com model Admin (#28)"
Cohesion: 0.25
Nodes (6): AdminPanel::SessionsController, AuthorizationTestController, authorization_spec.rb, Namespace Admin:: colide com model Admin (#28), namespace as: prefixa admin_ (#39), Bug: Rails.application.routes.append causava 404 flaky só em CI

### Community 255 - "infrastructure"
Cohesion: 0.25
Nodes (8): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy, infrastructure

### Community 256 - "Gotcha: setState em useEffect e ref.current proibidos"
Cohesion: 0.29
Nodes (7): FileDropzone, PanelLayout, FileDropzone é role=presentation, eslint-plugin-react-hooks, Índice de FileList tipado como File, Gotcha: setState em useEffect e ref.current proibidos, no-unnecessary-condition

### Community 257 - "Separator.tsx"
Cohesion: 0.48
Nodes (3): Separator(), SeparatorProps, separator

### Community 258 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 266 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 267 - "SessionNewForm.tsx"
Cohesion: 0.48
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 268 - "browser-verification (skill)"
Cohesion: 0.31
Nodes (6): browser_helpers.rb, Bug: rack-attack no-op com :null_store em teste, Bug: throttle de login do Rack::Attack acumulava entre system specs, click_button nao encontra botao so com aria-label, browser-verification (skill), System specs usam helpers de browser_helpers

### Community 269 - "useTwoFactorNewForm.ts"
Cohesion: 0.48
Nodes (4): TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, useTwoFactorNewForm()

### Community 271 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.20
Nodes (11): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, Bug: markdownlint MD024 falso positivo no template de docs/bugs, Bug: window.matchMedia ausente no jsdom quebrava Popover, Bug: *.test.tsx em pages/ vazava pro build de produção, Bug: Todo Tree sem ripgrep instalado, Bug: Todo Tree com chave todo-tree.ripgrep errada (+3 more)

### Community 275 - "tailwind-variants"
Cohesion: 0.47
Nodes (3): BannerProps, banner, tailwind-variants

### Community 276 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 277 - "Roles/Index.tsx"
Cohesion: 0.18
Nodes (10): ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps (+2 more)

### Community 278 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 281 - "Verificação no navegador real (skill: browser-verification)"
Cohesion: 0.33
Nodes (5): Passo 1 — spec descartável, fora do repositório, Passo 2 — olhar de verdade, Passo 3 — o que vira teste permanente, Quando usar, Verificação no navegador real (skill: browser-verification)

### Community 282 - "Bug: params array vazio chega como [""] no Rails"
Cohesion: 0.40
Nodes (5): AuditEvents::RecentActivity, DashboardsController, QuickActionsController, Bug: params array vazio chega como [""] no Rails, Bug: array vazio no router.reload nunca chega nos params

### Community 283 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 284 - "ADR 0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.50
Nodes (4): ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, CardHeader, DataTable

## Knowledge Gaps
- **234 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+229 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 887 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **153 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `URLs via helpers tipados js-routes`, `Gotcha: setState em useEffect e ref.current proibidos`, `ADR 0020 Dark mode class strategy`, `Controller com Radix exige defaultValues definido`, `CLAUDE.md`, `Zero comentário em página/componente de apresentação`, `Animação só por primitivos de components/motion/`, `Formulário com Zod + zodResolver + RHF; UI com Radix; tv`, `docs/adr/README.md - Índice de ADRs`, `Input`, `accessibility`, `Dialog`, `testing`, `PanelLayout`?**
  _High betweenness centrality (0.220) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _234 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `testing` connect `testing` to `CLAUDE.md`, `browser-verification (skill)`, `backend-conventions`, `pr-self-review skill`, `Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste`, `ADR 0026 FormField shared component`, `pt-BR`, `Convenções de frontend (React/TypeScript)`, `no-hardcoded-palette.test.ts`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.04846938775510204 - nodes in this community are weakly interconnected._
- **Why does `ADR 0021 RBAC role and permission model` connect `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`` to `Current`, `backend-conventions`, `ADR 0013 Admin auth and audit logging`, `ADR 0023 Require two-factor enforcement`, `ADR 0018 js-routes typed path helpers`, `Bugs: estrutura de código`, `Namespace Admin:: colide com model Admin (#28)`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `cable` be split into smaller, more focused modules?**
  _Cohesion score 0.0425531914893617 - nodes in this community are weakly interconnected._