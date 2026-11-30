# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 639 files · ~164,063 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2629 nodes · 5371 edges · 283 communities (138 shown, 145 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.64)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3c3c5c40`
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
- auditEventTypes.ts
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
- usePanelLayout.ts
- testing
- .call
- react
- admin
- compilerOptions
- Card.test.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- adminColumns.tsx
- useAuditEventFilters.ts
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
- browser-verification (skill)
- ADR 0018 js-routes typed path helpers
- lucide-react
- FormField.tsx
- Drawer.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- on
- Profile/Show.tsx
- PanelLayout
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
- pr-self-review skill
- react-i18next
- Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx
- auditEventColumns.tsx
- AuditEventFilters.tsx
- @hookform/resolvers
- admins
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- disable_two_factor
- Scaffold da aplicação (Rails + Inertia + React + pnpm)
- ADR 0028 - Acessibilidade como baseline obrigatório
- ADR 0026 FormField shared component
- app_frontend_routes
- useSidebarState.ts
- Bug: novo AuditEvent#event_type sem rótulo do badge Tipo
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- Breadcrumbs.tsx
- setup.ts
- clear_solid_queue_finished_jobs
- DateRangePicker.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Registro de bugs (README)
- Registro de bugs (README)
- graphify-sync-docs
- FormField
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
- verification_admin
- BrowserHelpers
- two_factors
- useDataTable.ts
- tailwind-variants
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- AdminsNewForm.tsx
- .call
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- AuthLayout
- CLAUDE.md
- ADR 0010
- motion
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Bug: descrições das rake tasks de admin como Translation missing
- FileDropzone.tsx
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- ADR 0031 - Tokens de design semânticos para o painel admin
- .call
- .call
- AdminSession
- Roles/Index.tsx
- Animação só por primitivos de components/motion/
- useTheme
- ApplicationController
- graph
- Banner.tsx
- usePasswordGenerator.ts
- PanelLayout.test.tsx
- attributes
- Separator.tsx
- development
- useRowDrawer
- code-style-and-architecture
- SessionNewForm.tsx
- Rake task com exit/abort derruba o RSpec
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- Roles/Edit.test.tsx
- AuditEvents::RecordAuditEvent
- infrastructure
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- Bug: dois campos 'Senha atual' com o mesmo label
- audit_event
- Spec de auditoria deve checar whodunnit e change_reason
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
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- Busca da DataTable: requisição e histórico por tecla
- passwords
- ConfirmDialog só pra confirmação irreversível
- AdminAuthentication::RecordFailedLoginAttempt
- Acessibilidade é baseline obrigatório

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `Convenções de frontend (React/TypeScript)` - 81 edges
3. `@testing-library/react` - 80 edges
4. `react` - 71 edges
5. `docs/environment-setup.md` - 64 edges
6. `react-i18next` - 59 edges
7. `Button()` - 57 edges
8. `docs/adr/README.md - Índice de ADRs` - 53 edges
9. `testing` - 51 edges
10. `@testing-library/user-event` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Navegador Chromium (snap) pro Chrome DevTools MCP` --conceptually_related_to--> `rails_helper`  [INFERRED]
  docs/environment-setup.md → spec/rails_helper.rb
- `roles_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/roles_spec.rb → docs/contributing/testing.md
- `pt-BR` --references--> `i18n`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/i18n.md
- `admins_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/admins_spec.rb → docs/contributing/testing.md
- `change_reason_required` --references--> `Trocar o papel de um admin não gerava nenhum registro de auditoria`  [EXTRACTED]
  app/models/concerns/change_reason_required.rb → docs/bugs/audit-logging.md

## Import Cycles
- None detected.

## Communities (283 total, 145 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 1 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 2 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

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
Cohesion: 0.08
Nodes (34): ActivityFeed, SidebarItem, Tooltip, ADR 0031, sources, E-mail longo no feed de atividade estourava largura no celular, Select Radix uncontrolled to controlled sem defaultValues, docs/bugs/code-structure.md (+26 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "auditEventTypes.ts"
Cohesion: 0.25
Nodes (11): ADR 0041 - Exclusão de conta de admin, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon() (+3 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.17
Nodes (13): QuickActions(), StatCard(), StatCardProps, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement, Card() (+5 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (19): { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, defaultProps, options, mockMobileViewport(), actors (+11 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (39): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+31 more)

### Community 13 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 14 - "radix-ui"
Cohesion: 0.25
Nodes (13): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem, DropdownMenuLabel() (+5 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.16
Nodes (4): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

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
Cohesion: 0.07
Nodes (27): dependencies, @fontsource-variable/inter@^5.3.0, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+19 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.11
Nodes (26): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0010: Security practices as baseline, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API) (+18 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "StoreSettingsEditForm.tsx"
Cohesion: 0.33
Nodes (8): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm(), react-hook-form

### Community 23 - "accessibility"
Cohesion: 0.08
Nodes (29): DataTableHeaderCell, MultiSelect, Separator, Skeleton, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11), Opções do gerador de senha sem agrupamento semântico (+21 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.10
Nodes (17): Avatar, DataTable, MobileNav, RequireTwoFactor, SidebarBrand, UserMenu, ADR 0020, Avatar com delayMs fixo atrasava iniciais (+9 more)

### Community 25 - "usePanelLayout.ts"
Cohesion: 0.11
Nodes (19): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarProps, adminNavigation, useFocusOnPageChange() (+11 more)

### Community 26 - "testing"
Cohesion: 0.05
Nodes (37): Regra: todo comportamento novo tem teste e bug tem teste de regressão, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing, attach reidentifica content_type; usar identify: false, Dublê parcial de attachment falha com content_type (+29 more)

### Community 27 - ".call"
Cohesion: 0.18
Nodes (4): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts

### Community 28 - "react"
Cohesion: 0.15
Nodes (10): TopbarProps, DropdownMenuContentProps, DropdownMenuLabelProps, dropdownMenuLabel, DropdownMenuSeparatorProps, dropdownMenuSeparator, DropdownMenuTriggerProps, DropdownMenuProps (+2 more)

### Community 29 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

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
Cohesion: 0.16
Nodes (36): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Regra: nunca commitar com grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote (+28 more)

### Community 34 - "adminColumns.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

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

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "Popover.tsx"
Cohesion: 0.29
Nodes (6): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery(), Overflow de painel flutuante num wrapper interno

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.07
Nodes (38): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0023 - Aplicação real da obrigatoriedade do 2FA (+30 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.13
Nodes (9): ADR 0019 Frontend component hierarchy and file organization, ADR 0020 Dark mode class strategy, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, CardHeader, adminNavigation, React 19: ref como prop, nunca forwardRef (+1 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.17
Nodes (12): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+4 more)

### Community 52 - "browser-verification (skill)"
Cohesion: 0.20
Nodes (15): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, browser_helpers.rb, Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Passo 1: spec descartável fora do repo usando helpers do Capybara, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Passo 2: olhar capturas nos dois temas e animação quadro a quadro, System specs usam browser_helpers (+7 more)

### Community 53 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.17
Nodes (5): ADR 0018, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, URLs via helpers tipados do js-routes

### Community 54 - "lucide-react"
Cohesion: 0.13
Nodes (20): Sidebar, SidebarNav, MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem() (+12 more)

### Community 55 - "FormField.tsx"
Cohesion: 0.27
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 56 - "Drawer.tsx"
Cohesion: 0.16
Nodes (14): directionOffset, SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+6 more)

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
Cohesion: 0.15
Nodes (10): ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, DataTable, PasswordGenerator, auditEventTypes, getAuditEventDescription (+2 more)

### Community 61 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.42
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+1 more)

### Community 63 - "PanelLayout"
Cohesion: 0.16
Nodes (15): admin_keyboard_navigation_spec, AdminsController, AuthLayout, Convenção errada: PanelLayout/AuthLayout persistem entre navegações, Trocar de página leva o foco ao main, PanelLayout/AuthLayout remontam a cada troca de página (gotcha), Layout renderiza Banner/Toast do flash desde a criação; erro via redirect alert, Arquivo da página só compõe o layout (+7 more)

### Community 64 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele"
Cohesion: 0.10
Nodes (15): Admin (model), AuthorizationTestController, AdminPanel::SessionsController, AdminPanel, AdminPanel, authorization_spec.rb, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (+7 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.26
Nodes (10): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, AdminsEditForm() (+2 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "lucide-react"
Cohesion: 0.24
Nodes (5): QuickActionsProps, quickActions, filterQuickActions(), QuickAction, actions

### Community 73 - "tokens.test.ts"
Cohesion: 0.27
Nodes (8): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes, Vitest devolve vazio pra import de .css

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.17
Nodes (12): pr-self-review skill, Code Style and Architecture, Checklist: arquitetura, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/, Checklist: nomes e strings mágicas, Checklist: nada pela metade (+4 more)

### Community 77 - "react-i18next"
Cohesion: 0.12
Nodes (18): AuthLayout(), PaginationProps, Button(), ButtonProps, PasswordNewForm(), PasswordNew(), usePasswordNewForm(), SessionNew() (+10 more)

### Community 78 - "Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx"
Cohesion: 0.17
Nodes (15): ADR 0019, ADR 0025, ADR 0027, ADR 0029, ADR 0032, ADR 0033, ADR 0034, Item de menu é entrada em adminNavigation.ts (+7 more)

### Community 79 - "auditEventColumns.tsx"
Cohesion: 0.19
Nodes (12): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+4 more)

### Community 80 - "AuditEventFilters.tsx"
Cohesion: 0.35
Nodes (6): Badge(), BadgeProps, badge, AuditEventFilters(), AuditEventFiltersProps, AuditActor

### Community 81 - "@hookform/resolvers"
Cohesion: 0.14
Nodes (12): PasswordRequestFormValues, passwordRequestSchema, RolesNewFormValues, rolesNewSchema, TwoFactorNewFormValues, twoFactorNewSchema, TwoFactorFormValues, twoFactorSchema (+4 more)

### Community 82 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.18
Nodes (13): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelect(), MultiSelectOption (+5 more)

### Community 86 - "disable_two_factor"
Cohesion: 0.25
Nodes (8): disable_two_factor, admin, description, not_enabled, not_found, success, pt-BR, cli

### Community 87 - "Scaffold da aplicação (Rails + Inertia + React + pnpm)"
Cohesion: 0.32
Nodes (6): ADR 0009: pnpm as Node package manager, mise: Ruby, Node e pnpm (mise.toml com versões exatas), pnpm: .npmrc public-hoist-pattern @inertiajs/core, Scaffold da aplicação (Rails + Inertia + React + pnpm), mise.toml, .npmrc

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.17
Nodes (9): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, Dialog, Input, PanelLayout, eslint.config, lucide-react, docs/bugs/accessibility (+1 more)

### Community 90 - "app_frontend_routes"
Cohesion: 0.10
Nodes (20): formatPhone(), getAdminColumns(), AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog(), useAdminRowActions(), useDeleteAdminForm(), DeleteAdminFormValues (+12 more)

### Community 91 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 92 - "Bug: novo AuditEvent#event_type sem rótulo do badge Tipo"
Cohesion: 0.47
Nodes (3): ptBR, i18next, CustomTypeOptions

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
Cohesion: 0.14
Nodes (23): PageHeader(), PageHeaderProps, PanelLayout(), GradientBackdrop(), directionOffset, Reveal(), RevealDirection, RevealElement (+15 more)

### Community 98 - "Breadcrumbs.tsx"
Cohesion: 0.46
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), Breadcrumb no celular mostra só a página atual

### Community 100 - "setup.ts"
Cohesion: 0.13
Nodes (13): MockPage, usePageMock, ResizeObserverStub, Bug: testing-library sem afterEach(cleanup), rails_helper, Cleanup do RTL via afterEach no setup global, Navegador Chromium (snap) pro Chrome DevTools MCP, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup (+5 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "DateRangePicker.tsx"
Cohesion: 0.14
Nodes (13): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+5 more)

### Community 105 - "Registro de bugs (README)"
Cohesion: 0.18
Nodes (12): ADR 0015 - Organização de registro de bugs e changelog, Regra: todo bug corrigido ganha entrada em docs/bugs, Registro de bugs (README), Categoria de bugs: Acessibilidade, Categoria de bugs: Audit logging, Categoria de bugs: Autenticação, Categoria de bugs: Estrutura de código, Categoria de bugs: I18n e validação (+4 more)

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "FormField"
Cohesion: 0.14
Nodes (14): FormField(), FormFieldProps, Input(), InputProps, input, ChangePasswordForm(), DisableTwoFactorForm(), DisableTwoFactorFormValues (+6 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 134 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 135 - "useDataTable.ts"
Cohesion: 0.11
Nodes (20): DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams (+12 more)

### Community 136 - "tailwind-variants"
Cohesion: 0.50
Nodes (4): Skeleton(), SkeletonProps, skeleton, tailwind-variants

### Community 143 - "AdminsNewForm.tsx"
Cohesion: 0.43
Nodes (5): PasswordGenerator(), AdminsNewForm(), AdminsNewFormValues, adminsNewSchema, useAdminsNewForm()

### Community 145 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 148 - "Ordenação por duas colunas só aplicava direção na segunda"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por duas colunas só aplicava direção na segunda, call()

### Community 159 - "AuthLayout"
Cohesion: 0.15
Nodes (8): AdminsController, SharedProps, SkipLink, ADR 0017 Motion for component animations, usePage().props.flash sempre undefined, PanelLayout nao exibia flash de notice/alert, Layout com navegação começa com SkipLink, Fonte Inter self-hosted via fontsource

### Community 168 - "CLAUDE.md"
Cohesion: 0.07
Nodes (42): ADR 0001 - Record architecture decisions, Regra: mostrar mensagem de commit antes de commitar, Regra: decisão confirmada gera ADR, Regra: nunca incluir atribuição de autoria de IA, Regra: ler docs/contributing antes de mudar, Skill close-step (fechar uma etapa), Skill create-adr, Limpeza de branches via gh api DELETE (evita pre-push) (+34 more)

### Community 172 - "ADR 0010"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "motion"
Cohesion: 0.14
Nodes (13): GradientBlob(), GradientBlobProps, ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, TooltipProps (+5 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.08
Nodes (30): Admin (model), ADR 0013 - Autenticação de admin e audit logging, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Cada event_type de AuditEvent representa um único fato, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Nunca usar tag ERB de saída dentro de comentário ERB (+22 more)

### Community 193 - "Bug: descrições das rake tasks de admin como Translation missing"
Cohesion: 0.25
Nodes (5): ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, Corrigido: bin/rails -T mostra descrições das tasks admin em português

### Community 194 - "FileDropzone.tsx"
Cohesion: 0.19
Nodes (9): FieldError(), FieldErrorProps, fieldError, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone (+1 more)

### Community 214 - "ADR 0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.29
Nodes (6): ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, tokens.test, vite.config, react-day-picker

### Community 234 - "Roles/Index.tsx"
Cohesion: 0.17
Nodes (14): Pagination(), button, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), dataTable, AdminsIndex(), AuditEventsIndex() (+6 more)

### Community 235 - "Animação só por primitivos de components/motion/"
Cohesion: 0.17
Nodes (10): ADR 0017, MotionProvider(), withApp(), { createInertiaApp }, WithApp, Animação só via primitivos de components/motion e prefers-reduced-motion, Zero comentário em página/componente de apresentação, Radix com animação de saída: open controlado e forceMount (+2 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.24
Nodes (7): PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 243 - "PanelLayout.test.tsx"
Cohesion: 0.12
Nodes (8): defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles, { routerPostMock }, { routerPostMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}, Bug: vi.mock com ReferenceError, usar vi.hoisted

### Community 244 - "attributes"
Cohesion: 0.14
Nodes (14): attributes, errors, logo, role, store_setting, models, store_setting, activerecord (+6 more)

### Community 245 - "Separator.tsx"
Cohesion: 0.48
Nodes (3): Separator(), SeparatorProps, separator

### Community 247 - "useRowDrawer"
Cohesion: 0.33
Nodes (3): useRowDrawer(), Row, rows

### Community 249 - "SessionNewForm.tsx"
Cohesion: 0.48
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 250 - "Rake task com exit/abort derruba o RSpec"
Cohesion: 0.33
Nodes (4): Bug: rake task com exit/abort derrubava o RSpec, Rake task com exit/abort derruba o RSpec, RakeTaskExited, RakeTaskExited

### Community 251 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 253 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 257 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 266 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 271 - "ActivityFeed.tsx"
Cohesion: 0.26
Nodes (9): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), EmptyState(), EmptyStateProps (+1 more)

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.13
Nodes (18): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AuditEvents::RecentActivity, DashboardsController, QuickActionsController, Bug: params array vazio chega como [""] no Rails, Bug: array vazio no router.reload nunca chega nos params (+10 more)

### Community 274 - "Busca da DataTable: requisição e histórico por tecla"
Cohesion: 0.50
Nodes (4): Busca da DataTable: requisição e histórico por tecla, Alterado: busca das listas espera parar de digitar e não empilha histórico, Busca com debounce e replace no histórico, useDataTable

### Community 275 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 276 - "ConfirmDialog só pra confirmação irreversível"
Cohesion: 0.50
Nodes (4): ConfirmDialog (RadixAlertDialog), Dialog (RadixDialog), ConfirmDialog só pra confirmação irreversível, Dialog sem onOpenChange é não-fechável

### Community 280 - "Acessibilidade é baseline obrigatório"
Cohesion: 0.67
Nodes (3): ADR 0028, Acessibilidade é baseline obrigatório, eslint-plugin-jsx-a11y

## Ambiguous Edges - Review These
- `Busca da DataTable: requisição e histórico por tecla` → `E-mail longo no feed de atividade estourava largura no celular`  [AMBIGUOUS]
  docs/bugs/code-structure.md · relation: conceptually_related_to

## Knowledge Gaps
- **226 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+221 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 883 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **145 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Busca da DataTable: requisição e histórico por tecla`, `ConfirmDialog só pra confirmação irreversível`, `accessibility`, `Bugs: estrutura de código`, `usePanelLayout.ts`, `testing`, `AuthLayout`, `CLAUDE.md`, `ADR 0021 RBAC role and permission model`, `eslint.config.mjs`, `Popover.tsx`, `docs/adr/README.md - Índice de ADRs`, `ADR 0026 FormField shared component`, `ADR 0018 js-routes typed path helpers`, `lucide-react`, `PanelLayout`, `FileDropzone.tsx`, `tokens.test.ts`, `pr-self-review skill`, `Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx`, `auditEventColumns.tsx`, `Label`, `ADR 0026 FormField shared component`, `PanelLayout`, `Breadcrumbs.tsx`, `Animação só por primitivos de components/motion/`?**
  _High betweenness centrality (0.257) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `docs/environment-setup.md` (e.g. with `ADR 0005: Native WSL dev environment (no Docker)` and `browser-verification (skill)`) actually correct?**
  _`docs/environment-setup.md` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _226 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `AuditEvent` connect `AdminPanel::AuditEventsController` to `.call`, `Backend Conventions`, `ApplicationRecord`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.1323529411764706 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Busca da DataTable: requisição e histórico por tecla` and `E-mail longo no feed de atividade estourava largura no celular`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._