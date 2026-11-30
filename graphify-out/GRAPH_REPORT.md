# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- 633 files · ~159,717 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2559 nodes · 5081 edges · 269 communities (116 shown, 153 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 54 edges (avg confidence: 0.67)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f3fd0cec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- useRolesEditForm.ts
- MobileNav.tsx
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
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0021 RBAC role and permission model
- pt-BR
- dependencies
- Current
- AdminPanel::AuditEventsController
- FileDropzone.tsx
- accessibility
- Bugs: estrutura de código
- Convenções de frontend (React/TypeScript)
- testing
- .call
- auditEventColumns.tsx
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
- DateRangePicker.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- navigation.types.ts
- Namespace Admin:: colide com model Admin (#28)
- useRowDrawer
- radix-ui
- PasswordGenerator.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- no-ai-attribution.yml
- Profile/Show.tsx
- Grafo de conhecimento (graphify) - guia
- infrastructure
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Drawer.tsx
- auditEventTypes.ts
- compilerOptions
- AdminPanel::DashboardsController
- i18n.ts
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- PanelLayout.test.tsx
- AuthLayout.test.tsx
- vite.config.ts
- Avatar.tsx
- app_frontend_routes
- Tema escuro via classe .dark e tokens semânticos
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- Topbar.test.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- Dialog
- Admins/Edit.test.tsx
- PanelLayout.tsx
- Separator.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- Skeleton.tsx
- ResizeObserverStub
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Animação só por primitivos de components/motion/
- Registro de bugs (README)
- graphify-sync-docs
- tailwind-variants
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
- useDataTable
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
- Tooltip.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- StoreSetting
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- Gotcha: Capybara all(minimum:) pega lista animada pela metade; usar count:
- react
- useTheme
- Toast.tsx
- graph
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- Spec de auditoria deve checar whodunnit além de change_reason
- Código TOTP igual na janela de 30s (travel_to)
- ConfirmDialog.tsx
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- Popover.tsx
- Banner.tsx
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

## Communities (269 total, 153 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.16
Nodes (15): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, docs-writer agent (+7 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "MobileNav.tsx"
Cohesion: 0.17
Nodes (14): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem (+6 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (50): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+42 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.05
Nodes (19): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+11 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "Tooltip da sidebar preso/flash (#71)"
Cohesion: 0.15
Nodes (13): AnimatePresence, Popover, Popover.variants, SidebarItem, Tooltip, ADR 0017, Bug: window.matchMedia ausente no jsdom quebrava Popover, Tooltips com animação de entrada/saída (+5 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ActivityFeed.test.tsx"
Cohesion: 0.15
Nodes (15): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp(), ActivityData, ActivityEvent, ActivityFeedProps (+7 more)

### Community 9 - "lucide-react"
Cohesion: 0.12
Nodes (13): QuickActions(), QuickActionsProps, Dialog(), DialogProps, dialogContent, dialogOverlay, EmptyState(), EmptyStateProps (+5 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (21): sections, { routerPatchMock }, { routerReloadMock }, defaultProps, options, roles, { routerPostMock }, actors (+13 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "backend-conventions"
Cohesion: 0.09
Nodes (28): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+20 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.24
Nodes (13): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator() (+5 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (8): ADR 0013 Admin auth and audit logging, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, ADR 0024 AuditEvent actor distinct from subject, ADR 0036 - Nome, sobrenome e celular na conta de admin, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Admin session expiration and remember me

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.13
Nodes (10): AdminPanel::SessionsController, InertiaExampleController, AdminPanel::TwoFactorsController, ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, Namespace Admin:: colide com model Admin (#28), Scaffold Inertia não removido (#41), Assets do scaffold não removidos (#57) (+2 more)

### Community 18 - "pt-BR"
Cohesion: 0.11
Nodes (22): Opções do gerador de senha sem agrupamento semântico, `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo" (+14 more)

### Community 19 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+14 more)

### Community 20 - "Current"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "FileDropzone.tsx"
Cohesion: 0.15
Nodes (13): FileDropzone, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, PanelLayout, FileDropzone é role=presentation (+5 more)

### Community 23 - "accessibility"
Cohesion: 0.09
Nodes (26): DataTableHeaderCell, MultiSelect, Separator, Skeleton, ADR 0028, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11) (+18 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.08
Nodes (32): Admins::Search, Avatar, DataTable, FlashData, MobileNav, AdminPanel::RequireTwoFactor, Roles::Search, SharedProps (+24 more)

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.05
Nodes (41): @fontsource-variable/inter, @inertiajs/core, Context7, Controller, Edit.tsx, QuickActions, React Hook Form, ResetTwoFactorButton (+33 more)

### Community 26 - "testing"
Cohesion: 0.10
Nodes (20): Drawer.tsx, PanelLayout.tsx, Bug: react/prop-types falso positivo com usePage().props, Bug: userEvent.setup() sobrescreve navigator.clipboard, Regra: todo comportamento novo tem teste e bug tem teste de regressão, admin_enable_two_factor_flow_spec, rack_attack, test (+12 more)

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

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.13
Nodes (21): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, Regra: consultar o grafo antes de mudança não trivial, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, graphify MCP server / python3 -m graphify.serve, graphifyy[mcp] extra, Consultar o grafo antes de mudança não trivial (+13 more)

### Community 34 - "Badge"
Cohesion: 0.22
Nodes (8): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns(), RoleRow, RolesIndexProps, i18next

### Community 35 - "useAuditEventFilters"
Cohesion: 0.48
Nodes (7): toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters()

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
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "Changelog: Não lançado"
Cohesion: 0.07
Nodes (29): PasswordInput, Store settings screen, Admin login-only criado via bin/rails admin:create, Entradas animadas em listas, dashboard e perfil, Excluir admin com permissão delete_admin, Upload de logo por drag-and-drop, Painel de filtros como drawer no celular, Ícones com traço unificado (+21 more)

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "DateRangePicker.tsx"
Cohesion: 0.16
Nodes (13): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+5 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.07
Nodes (32): Card, ADR 0003: Fully custom admin, no page builder, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis (+24 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.07
Nodes (16): ADR 0026, ADR 0019 Frontend component hierarchy and file organization, ADR 0020 Dark mode class strategy, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+8 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.17
Nodes (12): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+4 more)

### Community 52 - "navigation.types.ts"
Cohesion: 0.22
Nodes (11): MobileNavProps, SidebarNavProps, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf(), ActiveNavItem (+3 more)

### Community 53 - "Namespace Admin:: colide com model Admin (#28)"
Cohesion: 0.40
Nodes (4): AuthorizationTestController, authorization_spec.rb, namespace as: prefixa admin_ (#39), Bug: Rails.application.routes.append causava 404 flaky só em CI

### Community 54 - "useRowDrawer"
Cohesion: 0.33
Nodes (3): useRowDrawer(), Row, rows

### Community 55 - "radix-ui"
Cohesion: 0.19
Nodes (7): CheckboxProps, DropdownMenuLabelProps, dropdownMenuLabel, DropdownMenuSeparatorProps, dropdownMenuSeparator, DropdownMenuProps, radix-ui

### Community 56 - "PasswordGenerator.tsx"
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

### Community 61 - "no-ai-attribution.yml"
Cohesion: 0.14
Nodes (14): Regra: nunca incluir atribuição de autoria de IA, commitlint, name, on, pull_request, push, types, branches (+6 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.13
Nodes (19): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ChangePasswordForm() (+11 more)

### Community 63 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.14
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-extractor agent, graphify-out/cache/semantic, Regra: nunca commitar com grafo desatualizado, Ids canônicos evitam nós duplicados, Formato JSON de saída do extrator, Regra: extrair sempre de leitura do disco, não do contexto, .gitignore (+26 more)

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
Cohesion: 0.24
Nodes (9): directionOffset, SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+1 more)

### Community 69 - "auditEventTypes.ts"
Cohesion: 0.19
Nodes (14): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+6 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "i18n.ts"
Cohesion: 0.47
Nodes (3): ptBR, i18next, CustomTypeOptions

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
Cohesion: 0.14
Nodes (14): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, SecureRandom, security, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas (+6 more)

### Community 77 - "PanelLayout.test.tsx"
Cohesion: 0.22
Nodes (5): defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPostMock }, Bug: vi.mock com ReferenceError, usar vi.hoisted

### Community 79 - "vite.config.ts"
Cohesion: 0.20
Nodes (9): Bug: testing-library sem afterEach(cleanup), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+1 more)

### Community 80 - "Avatar.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 81 - "app_frontend_routes"
Cohesion: 0.07
Nodes (31): DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, AdminToEdit, AdminsNewFormValues, adminsNewSchema, PasswordRequestFormValues (+23 more)

### Community 82 - "Tema escuro via classe .dark e tokens semânticos"
Cohesion: 0.22
Nodes (9): Label.variants, ADR 0020, ADR 0031, application.html.erb, Tema escuro via classe .dark e tokens semânticos, <html> sempre com lang, no-hardcoded-palette.test, tokens.css (+1 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.10
Nodes (27): Checkbox(), checkbox, FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, Input() (+19 more)

### Community 86 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.11
Nodes (14): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, Dialog, Input, eslint.config (+6 more)

### Community 89 - "Dialog"
Cohesion: 0.25
Nodes (7): ConfirmDialog, RadixAlertDialog, RadixDialog, Confirmação de reset 2FA via Dialog, ConfirmDialog só para ação irreversível, Dialog sem onOpenChange é não-fechável, Diálogo associa descrição via RadixDialog.Description

### Community 90 - "Admins/Edit.test.tsx"
Cohesion: 0.40
Nodes (4): admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 91 - "PanelLayout.tsx"
Cohesion: 0.11
Nodes (18): AuthLayout(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, PasswordNewForm(), PasswordNew(), usePasswordNewForm() (+10 more)

### Community 92 - "Separator.tsx"
Cohesion: 0.48
Nodes (3): Separator(), SeparatorProps, separator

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
Cohesion: 0.09
Nodes (37): PageHeader(), PageHeaderProps, PanelLayout(), TWO_FACTOR_SETUP_PAGES, StatCard(), StatCardProps, GradientBackdrop(), directionOffset (+29 more)

### Community 98 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "Animação só por primitivos de components/motion/"
Cohesion: 0.09
Nodes (19): ActivityFeed, MotionProvider, ScaleFade, SlideFade, StaggerGroup, StaggerItem, ADR 0017 Motion for component animations, ADR (decisão de arquitetura) (+11 more)

### Community 108 - "tailwind-variants"
Cohesion: 0.67
Nodes (3): DropdownMenuItemProps, dropdownMenuItem, tailwind-variants

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 132 - "useDataTable"
Cohesion: 0.70
Nodes (5): useDataTable(), changePage(), changeSearch(), changeSort(), reload()

### Community 135 - "DataTable.types.ts"
Cohesion: 0.16
Nodes (12): DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams (+4 more)

### Community 136 - "RakeTaskExited"
Cohesion: 0.40
Nodes (3): Bug: rake task com exit/abort derrubava o RSpec, Gotcha: rake task com exit derruba o RSpec (stub RakeTaskExited), RakeTaskExited

### Community 159 - "PanelLayout"
Cohesion: 0.15
Nodes (16): AdminsController, SkipLink, Toast, admin_keyboard_navigation_spec, PanelLayout sem flash (#48), Convenção de layout persistente errada (#107), Telas de auth com painel de marca, Flash como toast no painel (+8 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.10
Nodes (33): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Regra: todo bug corrigido ganha entrada em docs/bugs, Regra: PR com mudança visível ganha entrada no changelog, Regra: mostrar mensagem de commit antes de commitar, Regra: decisão confirmada gera ADR, Regra: ler docs/contributing antes de mudar, Skill close-step (fechar uma etapa) (+25 more)

### Community 194 - "StoreSetting"
Cohesion: 0.67
Nodes (3): StoreSetting, ActiveStorage attach reidentifica content_type (identify: false), allow(attachment).to receive falha por method_missing

### Community 235 - "react"
Cohesion: 0.10
Nodes (17): GradientBlob(), GradientBlobProps, MotionProvider(), StaggerElement, withApp(), mockUseReducedMotion, movement, mockUseReducedMotion (+9 more)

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
Cohesion: 0.28
Nodes (7): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, mockUseReducedMotion, renderConfirmDialog()

### Community 250 - "Popover.tsx"
Cohesion: 0.23
Nodes (6): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery(), mockMobileViewport()

### Community 256 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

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
Cohesion: 0.14
Nodes (16): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AuditEvents::RecentActivity, DashboardsController, QuickActionsController, Bug: params array vazio chega como [""] no Rails, Bug: array vazio no router.reload nunca chega nos params (+8 more)

### Community 277 - "Admins/Index.tsx"
Cohesion: 0.09
Nodes (29): FILTERABLE_EVENT_TYPES, Pagination(), PaginationProps, Button(), ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps (+21 more)

## Knowledge Gaps
- **246 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+241 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 892 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **153 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `infrastructure`, `Tooltip da sidebar preso/flash (#71)`, `CLAUDE.md`, `Animação só por primitivos de components/motion/`, `docs/adr/README.md - Índice de ADRs`, `ADR 0026 FormField shared component`, `Tema escuro via classe .dark e tokens semânticos`, `FileDropzone.tsx`, `accessibility`, `Dialog`, `testing`, `PanelLayout`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _246 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05176470588235294 - nodes in this community are weakly interconnected._
- **Why does `ADR 0021 RBAC role and permission model` connect `ADR 0021 RBAC role and permission model` to `Current`, `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb``, `backend-conventions`, `ADR 0013 Admin auth and audit logging`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `ApplicationRecord` be split into smaller, more focused modules?**
  _Cohesion score 0.05021173623714459 - nodes in this community are weakly interconnected._
- **Why does `Current` connect `Current` to `Admin`, `AdminPanel::QuickActionsController`, `.call`, `AdminPanel::DashboardsController`, `Current`, `AdminPanel::Authentication`, `.update`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.04846938775510204 - nodes in this community are weakly interconnected._