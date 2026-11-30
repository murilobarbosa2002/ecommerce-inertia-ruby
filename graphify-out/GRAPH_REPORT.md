# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 647 files · ~179,851 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2614 nodes · 5440 edges · 287 communities (140 shown, 147 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.63)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51ffcbc9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActivityFeed.test.tsx
- AdminPanel::RolesController
- Button
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- auditEventTypes.ts
- lucide-react
- vitest
- package.json
- admin_routes_spec
- docs/contributing/README.md - Índice de convenções
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- FileDropzone.tsx
- accessibility
- Bugs: estrutura de código
- ActivityFeed.tsx
- testing
- .call
- ADR 0019 Frontend component hierarchy and file organization
- ResetTwoFactorButton.tsx
- compilerOptions
- CardBody.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- react-hook-form
- useAuditEventFilters.ts
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- docs/adr/README.md - Índice de ADRs
- Current
- AdminPanel::Authentication
- react-i18next
- workers
- ADR 0021 RBAC role and permission model
- .update
- eslint.config.mjs
- Popover.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0020 Dark mode class strategy
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- browser-verification (skill)
- ADR 0018 js-routes typed path helpers
- tailwind-variants
- FormField.tsx
- Drawer.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- on
- Profile/Show.tsx
- vite.config.ts
- routes.rb
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Role
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- Scaffold do Inertia Rails nunca removido; root_url dependia dele
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- usePanelLayout.ts
- admin-redesign-pending-features.md
- auditEventColumns.tsx
- Badge
- useTwoFactorAuthenticationNewForm.ts
- create
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- admins
- Changelog: Não lançado
- ADR 0028 - Acessibilidade como baseline obrigatório
- ADR 0026 FormField shared component
- Admins/Index.tsx
- Avatar.tsx
- Bug: novo AuditEvent#event_type sem rótulo do badge Tipo
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- FormField
- setup.ts
- clear_solid_queue_finished_jobs
- DateRangePicker.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- two_factors
- Registro de bugs (README)
- @hookform/resolvers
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
- graphify-extractor agent
- DataTable.tsx
- Breadcrumbs.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- Comentario ERB com tag aninhada vazava texto cru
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
- Bug: borda de campo abaixo do contraste 3:1 (token field)
- Job knowledge_graph (CI)
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- errors
- .call
- .call
- AdminSession
- GradientBlob.test.tsx
- Animação só por primitivos de components/motion/
- useTheme
- ApplicationController
- graph
- Banner.tsx
- usePasswordGenerator.ts
- app_frontend_routes
- attributes
- desc de rake task nunca usa I18n.t
- development
- ADR 0033 - Partes de componente composto ficam na pasta do componente pai
- code-style-and-architecture
- i18n
- Separator.tsx
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- useDisableTwoFactorForm.ts
- AuditEvents::RecordAuditEvent
- infrastructure
- SessionNewForm.tsx
- Bug: dois campos 'Senha atual' com o mesmo label
- audit_event
- Spec de auditoria deve checar whodunnit e change_reason
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- layout_spec
- auditEventTypes.test
- profiles_spec
- RSpec + Capybara/Cuprite e Vitest + RTL
- roles
- disable_two_factor
- docs/bugs/testing-and-tooling.md
- CardFooter.tsx
- CardHeader.tsx
- Rake task com exit/abort derruba o RSpec
- AdminAuthentication::RecordFailedLoginAttempt
- destroy
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- passwords
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- PasswordGenerator

## God Nodes (most connected - your core abstractions)
1. `vitest` - 93 edges
2. `@testing-library/react` - 80 edges
3. `react` - 71 edges
4. `Convenções de frontend (React/TypeScript)` - 69 edges
5. `docs/environment-setup.md` - 61 edges
6. `react-i18next` - 59 edges
7. `Button()` - 57 edges
8. `docs/adr/README.md - Índice de ADRs` - 52 edges
9. `testing` - 50 edges
10. `@testing-library/user-event` - 49 edges

## Surprising Connections (you probably didn't know these)
- `roles_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/roles_spec.rb → docs/contributing/testing.md
- `Navegador Chromium (snap) pro Chrome DevTools MCP` --conceptually_related_to--> `rails_helper`  [INFERRED]
  docs/environment-setup.md → spec/rails_helper.rb
- `pt-BR` --references--> `i18n`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/i18n.md
- `Ids canônicos evitam nós duplicados` --conceptually_related_to--> `graph.json`  [INFERRED]
  .claude/agents/graphify-extractor.md → docs/adr/0043-graphify-knowledge-graph-versioned-in-repo.md
- `Formato JSON de saída do extrator` --conceptually_related_to--> `graph.json`  [INFERRED]
  .claude/agents/graphify-extractor.md → docs/adr/0043-graphify-knowledge-graph-versioned-in-repo.md

## Import Cycles
- None detected.

## Communities (287 total, 147 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 1 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 2 - "Button"
Cohesion: 0.18
Nodes (12): Button(), ButtonProps, button, AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog(), useAdminRowActions(), useDeleteAdminForm() (+4 more)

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
Cohesion: 0.10
Nodes (22): Contraste sobre vidro no pior caso, com fallback sólido, ADR 0018, sources, E-mail longo no feed de atividade estourava largura no celular, Select Radix uncontrolled to controlled sem defaultValues, useDataTable, DESIGN.md, Convenções de frontend (React/TypeScript) (+14 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "auditEventTypes.ts"
Cohesion: 0.23
Nodes (10): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+2 more)

### Community 9 - "lucide-react"
Cohesion: 0.15
Nodes (10): QuickActions(), QuickActionsProps, StatCardProps, ThemeToggle(), themeToggle, quickActions, filterQuickActions(), QuickAction (+2 more)

### Community 10 - "vitest"
Cohesion: 0.05
Nodes (29): { routerPatchMock }, mockUseReducedMotion, defaultProps, fakeRegister, options, mockMobileViewport(), renderDialog(), { routerDeleteMock } (+21 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "docs/contributing/README.md - Índice de convenções"
Cohesion: 0.12
Nodes (17): ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, Busca da DataTable: requisição e histórico por tecla, Skill create-adr, Registro de bugs (README), Code Style and Architecture, docs/contributing/README.md - Índice de convenções, SECURITY.md (+9 more)

### Community 14 - "radix-ui"
Cohesion: 0.15
Nodes (19): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+11 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.14
Nodes (5): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, react-day-picker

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
Cohesion: 0.09
Nodes (22): dependencies, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+14 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.12
Nodes (26): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API), CLI standalone do Claude Code (+18 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+2 more)

### Community 22 - "FileDropzone.tsx"
Cohesion: 0.16
Nodes (11): FileDropzone role=presentation, FieldError(), FieldErrorProps, fieldError, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps (+3 more)

### Community 23 - "accessibility"
Cohesion: 0.10
Nodes (22): Carregamento por aria-busy, role=status e texto, Avatar: contêiner é a imagem acessível, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, forced-colors desliga efeito decorativo, Campo de usuário oculto em formulário de senha, label for sobrescreve nome de controle custom, prefers-reduced-motion em duas camadas (+14 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.14
Nodes (14): MobileNav, RequireTwoFactor, Sidebar, SidebarBrand, SidebarNav, Avatar com delayMs fixo atrasava iniciais, Cartao mobile da DataTable aninhava div em p, Drawer de detalhe repetia a primeira coluna (+6 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.23
Nodes (10): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), Pagination(), PaginationProps (+2 more)

### Community 26 - "testing"
Cohesion: 0.05
Nodes (37): admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing, attach reidentifica content_type; usar identify: false, Dublê parcial de attachment falha com content_type, click_button não acha botão só com aria-label (+29 more)

### Community 27 - ".call"
Cohesion: 0.18
Nodes (4): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts

### Community 29 - "ResetTwoFactorButton.tsx"
Cohesion: 0.30
Nodes (7): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, ResetTwoFactorButton(), renderConfirmDialog(), ConfirmDialog só pra confirmação irreversível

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
Cohesion: 0.19
Nodes (30): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 2: reuse para mudança sem alteração de conteúdo, Passo 5: conferir e commitar grafo junto, Instalação do graphify (graphifyy[mcp], pip --user) (+22 more)

### Community 34 - "react-hook-form"
Cohesion: 0.33
Nodes (8): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm(), react-hook-form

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

### Community 39 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.15
Nodes (20): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0026, ADR 0027, ADR 0029, ADR 0032, ADR 0033, ADR 0034 (+12 more)

### Community 40 - "Current"
Cohesion: 0.11
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "react-i18next"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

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
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "Popover.tsx"
Cohesion: 0.17
Nodes (12): MultiSelect(), Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery(), AuditEventFilters(), AuditEventFiltersProps (+4 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.16
Nodes (15): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, docs/adapting-to-a-new-niche.md (+7 more)

### Community 49 - "ADR 0020 Dark mode class strategy"
Cohesion: 0.33
Nodes (3): ADR 0020 Dark mode class strategy, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, adminNavigation

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.15
Nodes (13): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec (+5 more)

### Community 52 - "browser-verification (skill)"
Cohesion: 0.19
Nodes (17): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, browser_helpers.rb, Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Passo 1: spec descartável fora do repo usando helpers do Capybara, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Passo 2: olhar capturas nos dois temas e animação quadro a quadro, System specs usam browser_helpers (+9 more)

### Community 53 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.20
Nodes (3): ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`

### Community 54 - "tailwind-variants"
Cohesion: 0.27
Nodes (6): DropdownMenuLabelProps, dropdownMenuLabel, Skeleton(), SkeletonProps, skeleton, tailwind-variants

### Community 55 - "FormField.tsx"
Cohesion: 0.24
Nodes (9): AdminsEditForm(), AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption (+1 more)

### Community 56 - "Drawer.tsx"
Cohesion: 0.16
Nodes (14): directionOffset, SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+6 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.39
Nodes (6): applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme()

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
Cohesion: 0.44
Nodes (8): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, renderTabs()

### Community 63 - "vite.config.ts"
Cohesion: 0.18
Nodes (10): Vitest devolve string vazia pra .css; test.css.include libera, Vitest devolve vazio pra import de .css, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite (+2 more)

### Community 64 - "routes.rb"
Cohesion: 0.29
Nodes (5): Admin (model), AdminPanel::SessionsController, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin, namespace com as: prefixa admin_ antes do nome

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.20
Nodes (12): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, AdminsNewForm() (+4 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.27
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele"
Cohesion: 0.20
Nodes (7): AdminPanel, AdminPanel, Scaffold do Inertia Rails nunca removido; root_url dependia dele, Remocao do scaffold nao incluiu assets estaticos, InertiaExampleController, root_spec.rb, app/frontend/assets/*.svg

### Community 73 - "tokens.test.ts"
Cohesion: 0.18
Nodes (14): ADR 0031, Teste de contraste WCAG dos tokens nos dois temas, Tokens em duas camadas: escalas cruas e semânticos, Token field: borda de campo com contraste 3:1 (border-field), channel(), contrastRatio(), readColorTokens(), relativeLuminance() (+6 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.20
Nodes (10): pr-self-review skill, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade, Checklist: verificações reais rodadas (+2 more)

### Community 77 - "usePanelLayout.ts"
Cohesion: 0.05
Nodes (43): MobileNav(), MobileNavProps, mobileNav, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarBrand(), SidebarBrandProps (+35 more)

### Community 78 - "admin-redesign-pending-features.md"
Cohesion: 0.09
Nodes (41): ActivityFeed, ADR 0010: Security practices as baseline, ADR 0019, ADR 0020, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0025, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+33 more)

### Community 79 - "auditEventColumns.tsx"
Cohesion: 0.21
Nodes (11): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+3 more)

### Community 80 - "Badge"
Cohesion: 0.33
Nodes (5): Badge(), BadgeProps, badge, formatPhone(), getAdminColumns()

### Community 81 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.33
Nodes (5): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, TwoFactorAuthenticationNew(), useTwoFactorAuthenticationNewForm()

### Community 82 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.18
Nodes (14): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelectOption, MultiSelectProps (+6 more)

### Community 86 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 87 - "Changelog: Não lançado"
Cohesion: 0.15
Nodes (11): ScaleFade, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0017 Motion for component animations, Bug: animações ignoravam prefers-reduced-motion, Changelog: borda dos campos atinge contraste 3:1, CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo, Changelog: paleta do painel admin renovada (+3 more)

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.22
Nodes (7): ADR 0028 - Acessibilidade como baseline obrigatório, Dialog, Input, PanelLayout, eslint.config, lucide-react, code-style-and-architecture

### Community 90 - "Admins/Index.tsx"
Cohesion: 0.13
Nodes (16): DataTableSearchInput(), DataTableSearchInputProps, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort(), reload() (+8 more)

### Community 91 - "Avatar.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 92 - "Bug: novo AuditEvent#event_type sem rótulo do badge Tipo"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo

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
Nodes (29): PageHeader(), PageHeaderProps, PanelLayout(), StatCard(), directionOffset, Reveal(), RevealDirection, RevealElement (+21 more)

### Community 98 - "FormField"
Cohesion: 0.16
Nodes (13): FormField(), FormFieldProps, Input(), InputProps, input, PasswordNewForm(), usePasswordNewForm(), ChangePasswordForm() (+5 more)

### Community 100 - "setup.ts"
Cohesion: 0.15
Nodes (9): MockPage, usePageMock, ResizeObserverStub, Bug: window.matchMedia ausente no jsdom quebrava Popover, Bug: testing-library sem afterEach(cleanup), Cleanup do RTL via afterEach no setup global, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants (+1 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "DateRangePicker.tsx"
Cohesion: 0.14
Nodes (13): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+5 more)

### Community 105 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 108 - "@hookform/resolvers"
Cohesion: 0.15
Nodes (12): DeleteAdminFormValues, deleteAdminSchema, PasswordRequestFormValues, passwordRequestSchema, RolesNewFormValues, rolesNewSchema, TwoFactorNewFormValues, twoFactorNewSchema (+4 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 134 - "graphify-extractor agent"
Cohesion: 0.22
Nodes (9): docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Passo 3: extração em paralelo com agents por lote, Ids canônicos evitam nós duplicados, Formato JSON de saída do extrator (+1 more)

### Community 135 - "DataTable.tsx"
Cohesion: 0.06
Nodes (29): aria-sort=none em coluna ordenável, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell (+21 more)

### Community 136 - "Breadcrumbs.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 143 - "Comentario ERB com tag aninhada vazava texto cru"
Cohesion: 0.33
Nodes (4): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, Comentario ERB com tag aninhada vazava texto cru, docs/bugs/code-structure.md

### Community 145 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 148 - "Ordenação por duas colunas só aplicava direção na segunda"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por duas colunas só aplicava direção na segunda, call()

### Community 159 - "AuthLayout"
Cohesion: 0.14
Nodes (11): SharedProps, UserMenu, Trocar de página leva foco ao main, Nome do admin logado não chegava ao menu da conta e avatar, usePage().props.flash sempre undefined, Convenção errada: PanelLayout/AuthLayout persistem entre navegações, PanelLayout nao exibia flash de notice/alert, useFocusOnPageChange (+3 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.10
Nodes (25): Skill close-step (fechar uma etapa), Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, generatePassword, SecureRandom, Padrão de nome de branch (+17 more)

### Community 172 - "ADR 0010"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "motion"
Cohesion: 0.20
Nodes (11): ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, Tooltip(), TooltipProps, tooltipContent (+3 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.19
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "Bug: borda de campo abaixo do contraste 3:1 (token field)"
Cohesion: 0.12
Nodes (15): FileDropzone, Select, TimeInput, Acessibilidade é baseline obrigatório, ADR 0028, FIELD_CONTROLS, sources, Bug: Dialog sem aria-describedby (+7 more)

### Community 194 - "Job knowledge_graph (CI)"
Cohesion: 0.25
Nodes (8): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, name, on, pull_request, push, branches, CI bloqueia PR com doc sem extração; versão do graphify fixada

### Community 214 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 234 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 235 - "Animação só por primitivos de components/motion/"
Cohesion: 0.29
Nodes (4): MotionProvider(), withApp(), { createInertiaApp }, WithApp

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.27
Nodes (6): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 243 - "app_frontend_routes"
Cohesion: 0.12
Nodes (10): AuthLayout(), PasswordNew(), SessionNew(), defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles, { routerPostMock } (+2 more)

### Community 244 - "attributes"
Cohesion: 0.12
Nodes (17): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+9 more)

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.29
Nodes (4): desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, pt-BR

### Community 247 - "ADR 0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.50
Nodes (4): ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, CardHeader, DataTable

### Community 249 - "i18n"
Cohesion: 0.29
Nodes (6): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, i18n

### Community 250 - "Separator.tsx"
Cohesion: 0.48
Nodes (3): Separator(), SeparatorProps, separator

### Community 251 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.13
Nodes (18): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, MCP GitHub via Docker com GITHUB_PAT, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker (+10 more)

### Community 253 - "useDisableTwoFactorForm.ts"
Cohesion: 0.48
Nodes (4): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm()

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "SessionNewForm.tsx"
Cohesion: 0.48
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 257 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 269 - "RSpec + Capybara/Cuprite e Vitest + RTL"
Cohesion: 0.38
Nodes (6): rails_helper, Navegador Chromium (snap) pro Chrome DevTools MCP, Playwright/Chrome DevTools MCP: --executable-path chromium e --no-sandbox, headed, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), RSpec + Capybara/Cuprite e Vitest + RTL, Gotcha: Chromium snap, downloads fora do confinamento e clipboard-read trava

### Community 271 - "disable_two_factor"
Cohesion: 0.29
Nodes (7): disable_two_factor, admin, description, not_enabled, not_found, success, cli

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.11
Nodes (20): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AuditEvents::RecentActivity, AuthorizationTestController, DashboardsController, QuickActionsController, authorization_spec.rb (+12 more)

### Community 274 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 275 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 276 - "Rake task com exit/abort derruba o RSpec"
Cohesion: 0.33
Nodes (4): Bug: rake task com exit/abort derrubava o RSpec, Rake task com exit/abort derruba o RSpec, RakeTaskExited, RakeTaskExited

### Community 280 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 284 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

## Ambiguous Edges - Review These
- `Busca da DataTable: requisição e histórico por tecla` → `E-mail longo no feed de atividade estourava largura no celular`  [AMBIGUOUS]
  docs/bugs/code-structure.md · relation: conceptually_related_to

## Knowledge Gaps
- **220 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+215 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 880 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **147 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Breadcrumbs.tsx`, `docs/contributing/README.md - Índice de convenções`, `FileDropzone.tsx`, `accessibility`, `Bugs: estrutura de código`, `ActivityFeed.tsx`, `testing`, `PasswordGenerator`, `ResetTwoFactorButton.tsx`, `AuthLayout`, `docs/adr/README.md - Índice de ADRs`, `CLAUDE.md`, `ADR 0021 RBAC role and permission model`, `eslint.config.mjs`, `Popover.tsx`, `motion`, `ADR 0020 Dark mode class strategy`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `tokens.test.ts`, `usePanelLayout.ts`, `admin-redesign-pending-features.md`, `auditEventColumns.tsx`, `Label`, `Changelog: Não lançado`, `ADR 0026 FormField shared component`, `PanelLayout`, `Animação só por primitivos de components/motion/`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `accessibility` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _220 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `Backend Conventions` connect `Backend Conventions` to `routes.rb`, `CLAUDE.md`, `docs/contributing/README.md - Índice de convenções`, `Comentario ERB com tag aninhada vazava texto cru`, `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb``, `desc de rake task nunca usa I18n.t`, `AdminPanel::AuditEventsController`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `docs/environment-setup.md` (e.g. with `ADR 0005: Native WSL dev environment (no Docker)` and `browser-verification (skill)`) actually correct?**
  _`docs/environment-setup.md` has 2 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Busca da DataTable: requisição e histórico por tecla` and `E-mail longo no feed de atividade estourava largura no celular`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._