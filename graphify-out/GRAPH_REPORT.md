# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 683 files · ~184,258 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2855 nodes · 5846 edges · 338 communities (147 shown, 191 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 141 edges (avg confidence: 0.68)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5ad5824f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActivityFeed.test.tsx
- AdminPanel::RolesController
- Admins/Index.tsx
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
- admin-redesign-implementation-plan.md
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- app_frontend_routes
- accessibility
- Avatar.tsx
- ActivityFeed.tsx
- testing
- .call
- Itens que já existem e só são religados à interface nova
- Sidebar.tsx
- compilerOptions
- CardBody.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- react-hook-form
- useAuditEventFilters.ts
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- MobileNav.tsx
- Current
- AdminPanel::Authentication
- react-i18next
- workers
- ADR 0021 RBAC role and permission model
- .update
- eslint.config.mjs
- QuickActions.tsx
- useDataTable.ts
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- ADR 0018 js-routes typed path helpers
- useSidebarState.ts
- FormField.tsx
- Drawer.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- on
- Profile/Show.tsx
- DeleteAdminDialog.tsx
- routes.rb
- cache.yml
- Select.tsx
- DataTable.tsx
- Role
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- Scaffold do Inertia Rails nunca removido; root_url dependia dele
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- navigation.types.ts
- docs/adr/README.md - Índice de ADRs
- admins
- AuditEventFilters.tsx
- fonts.test.ts
- create
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Changelog: Não lançado
- Roles/Index.tsx
- DESIGN.md seção 18 - Mapa para o código
- PasswordEditForm.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- FileDropzone.tsx
- AuditEvent
- clear_solid_queue_finished_jobs
- DateRangePicker.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- two_factors
- Registro de bugs (README)
- graphify-sync-docs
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
- Breadcrumbs.tsx
- useDataTable.ts
- admin
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- GradientBlob.test.tsx
- .call
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- Bugs: estrutura de código
- CLAUDE.md
- ADR 0010
- EmptyState
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Bug: borda de campo abaixo do contraste 3:1 (token field)
- AuditEvent
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- .call
- 0018 - js-routes para helpers de rota tipados no frontend
- AdminSession
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- react
- useTheme
- ApplicationController
- graph
- registry.ts
- usePasswordGenerator.ts
- 0027 - Ícones agrupados em `components/shared/icons/`
- attributes
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- Skeleton.tsx
- Bug: novo AuditEvent#event_type sem rótulo do badge Tipo
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- AuditEvents/Index.tsx
- audit_event
- admins_spec.rb
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- layout_spec
- auditEventTypes.test
- profiles_spec
- vite.config.ts
- roles
- disable_two_factor
- docs/bugs/testing-and-tooling.md
- 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- CardHeader.tsx
- Rake task com exit/abort derruba o RSpec
- CardFooter.tsx
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- .call
- .call
- Bug: throttle de login do Rack::Attack acumulava entre system specs
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- destroy
- Decisão
- AdminPanel::DesignSystemsController
- SidebarBrand.tsx
- DropdownMenuSeparator.tsx
- passwords
- AuditEvents::RecordAuditEvent
- no-hardcoded-palette.test.ts
- attach reidentifica content_type
- Vitest devolve vazio para import de .css
- Capybara all minimum: 1 pega lista animada pela metade
- Gesto extraído para função pura
- Código TOTP igual na janela de 30s
- userEvent.setup substitui navigator.clipboard
- userEvent.upload filtra por accept

## God Nodes (most connected - your core abstractions)
1. `vitest` - 97 edges
2. `@testing-library/react` - 81 edges
3. `react-i18next` - 81 edges
4. `Convenções de frontend (React/TypeScript)` - 80 edges
5. `react` - 77 edges
6. `docs/environment-setup.md` - 60 edges
7. `Button()` - 59 edges
8. `docs/adr/README.md - Índice de ADRs` - 52 edges
9. `lucide-react` - 51 edges
10. `@testing-library/user-event` - 50 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Decisão` --references--> `useSidebarState()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useSidebarState.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts

## Import Cycles
- None detected.

## Communities (338 total, 191 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.17
Nodes (12): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity() (+4 more)

### Community 2 - "Admins/Index.tsx"
Cohesion: 0.22
Nodes (10): ButtonProps, button, AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog(), useAdminRowActions(), AdminsIndex(), AdminRow (+2 more)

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
Cohesion: 0.05
Nodes (39): SidebarItem, StaggerGroup/StaggerItem, ADR 0018, application.css, Select Radix uncontrolled to controlled sem defaultValues, Busca das listas com debounce e replace no histórico, Convenções de frontend (React/TypeScript), docs/bugs/code-structure.md (+31 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "auditEventTypes.ts"
Cohesion: 0.23
Nodes (13): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType() (+5 more)

### Community 9 - "lucide-react"
Cohesion: 0.18
Nodes (6): adminNavigation, quickActions, filterQuickActions(), QuickAction, actions, lucide-react

### Community 10 - "vitest"
Cohesion: 0.08
Nodes (19): { routerPatchMock }, defaultProps, options, mockMobileViewport(), renderDialog(), { routerDeleteMock }, admin, { routerPostMock, usePageMock } (+11 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (39): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+31 more)

### Community 13 - "admin-redesign-implementation-plan.md"
Cohesion: 0.07
Nodes (45): Skeleton, ADR 0035, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, components/motion, docs/roadmap/, admin-redesign-pending-features.md, admin-redesign-implementation-plan.md (+37 more)

### Community 14 - "radix-ui"
Cohesion: 0.15
Nodes (19): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+11 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.12
Nodes (5): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.20
Nodes (12): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, RecordFailedLoginAttempt (+4 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.12
Nodes (16): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), Admin/Profile/Show (+8 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+22 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (43): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API) (+35 more)

### Community 22 - "app_frontend_routes"
Cohesion: 0.09
Nodes (20): AuthLayout(), TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), PasswordEdit(), PasswordNew(), SessionNew() (+12 more)

### Community 23 - "accessibility"
Cohesion: 0.08
Nodes (26): Carregamento por aria-busy, role=status e texto, Avatar: contêiner é a imagem acessível, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, Trocar de página leva foco ao main, forced-colors desliga efeito decorativo, Contraste sobre vidro no pior caso, com fallback sólido (+18 more)

### Community 24 - "Avatar.tsx"
Cohesion: 0.24
Nodes (7): Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns(), Avatar com delayMs fixo atrasava iniciais

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.21
Nodes (11): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), emailOrFallback(), getAuditEventDescription() (+3 more)

### Community 26 - "testing"
Cohesion: 0.11
Nodes (18): Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing, click_button não acha botão só com aria-label, E2E é system spec, Playwright MCP só verificação (+10 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts

### Community 28 - "Itens que já existem e só são religados à interface nova"
Cohesion: 0.09
Nodes (22): AdminsController, AuditEventFilters, DeleteAdminDialog, ResetTwoFactorButton, StoreSetting, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin (+14 more)

### Community 29 - "Sidebar.tsx"
Cohesion: 0.20
Nodes (12): SidebarBrand(), SidebarItem(), SidebarItemProps, sidebarItem, SidebarNav(), Sidebar(), sidebar, Tooltip() (+4 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.18
Nodes (33): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+25 more)

### Community 34 - "react-hook-form"
Cohesion: 0.33
Nodes (8): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm(), react-hook-form

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 36 - "audit-logging"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.13
Nodes (6): AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "MobileNav.tsx"
Cohesion: 0.48
Nodes (4): MobileNav(), mobileNav, renderMobileNav(), sections

### Community 40 - "Current"
Cohesion: 0.11
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "react-i18next"
Cohesion: 0.15
Nodes (20): PaginationProps, Button(), FormField(), FormFieldProps, DemoValues, FormFieldEntry(), PasswordNewForm(), usePasswordNewForm() (+12 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "QuickActions.tsx"
Cohesion: 0.17
Nodes (9): QuickActions(), QuickActionsProps, StatCard(), StatCardProps, Card(), CardProps, card, DashboardShow() (+1 more)

### Community 48 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.14
Nodes (23): /admin/design-system, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel (menu Referência), Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), DESIGN.md seção 17 - Galeria de design, docs/adapting-to-a-new-niche.md (+15 more)

### Community 54 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 55 - "FormField.tsx"
Cohesion: 0.25
Nodes (8): AdminsEditForm(), AdminsEditFormValues, adminsEditSchema, AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, useAdminsEditForm()

### Community 56 - "Drawer.tsx"
Cohesion: 0.06
Nodes (37): ScaleFade, ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent (+29 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.17
Nodes (13): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+5 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, TabsEntry() (+1 more)

### Community 63 - "DeleteAdminDialog.tsx"
Cohesion: 0.53
Nodes (3): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema

### Community 64 - "routes.rb"
Cohesion: 0.29
Nodes (5): Admin (model), AdminPanel::SessionsController, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin, namespace com as: prefixa admin_ antes do nome

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.18
Nodes (13): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, AdminsNewForm() (+5 more)

### Community 67 - "DataTable.tsx"
Cohesion: 0.10
Nodes (17): StaggerGroup(), StaggerItem(), StaggerItemElement, DataTableHeaderCell(), DataTable(), dataTable, useRowDrawer(), downloadRecoveryCodesImage() (+9 more)

### Community 68 - "Role"
Cohesion: 0.24
Nodes (3): Permission, Role, GrantResetTwoFactorAndViewAuditLogToOwner

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.16
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele"
Cohesion: 0.20
Nodes (7): AdminPanel, AdminPanel, Scaffold do Inertia Rails nunca removido; root_url dependia dele, Remocao do scaffold nao incluiu assets estaticos, InertiaExampleController, root_spec.rb, app/frontend/assets/*.svg

### Community 73 - "tokens.test.ts"
Cohesion: 0.22
Nodes (12): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, ColorTokensEntry(), formatRatio(), themes (+4 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.12
Nodes (17): ADR 0010: Security practices as baseline, pr-self-review skill, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Exportar com permissão e auditoria, Checklist: arquitetura, Checklist: bugs e changelog (+9 more)

### Community 77 - "navigation.types.ts"
Cohesion: 0.22
Nodes (11): MobileNavProps, SidebarNavProps, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf(), ActiveNavItem (+3 more)

### Community 78 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.11
Nodes (44): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017 (+36 more)

### Community 79 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 80 - "AuditEventFilters.tsx"
Cohesion: 0.25
Nodes (7): Badge(), BadgeProps, badge, AuditEventFilters(), AuditEventFiltersProps, AuditActor, actors

### Community 81 - "fonts.test.ts"
Cohesion: 0.29
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 82 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.14
Nodes (18): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelect(), MultiSelectOption (+10 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Changelog: Não lançado"
Cohesion: 0.09
Nodes (23): AdminSession, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", 2FA obrigatório de verdade, Excluir admin com reautenticação e motivo, Borda de campos com contraste mínimo 3:1, Campos de formulário usam tokens de cor, Tipografia Geist e Geist Mono self-hosted (+15 more)

### Community 90 - "Roles/Index.tsx"
Cohesion: 0.22
Nodes (8): DataTableSearchInput(), DataTableSearchInputProps, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps, getRoleColumns(), { routerReloadMock }

### Community 91 - "DESIGN.md seção 18 - Mapa para o código"
Cohesion: 0.25
Nodes (8): PageHeader, SceneBackground, DESIGN.md seção 18 - Mapa para o código, Fundo Prisma: cena 3D WebGL2 com shader e fallbacks (CSS, movimento reduzido, perda de contexto), Troca de tema por revelação circular (View Transitions) com fallbacks, Hook global em app/frontend/hooks, Troca de tema por View Transitions, PR-05 Transição de tema

### Community 92 - "PasswordEditForm.tsx"
Cohesion: 0.31
Nodes (5): PasswordEditForm(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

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
Cohesion: 0.08
Nodes (33): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, Link() (+25 more)

### Community 98 - "FileDropzone.tsx"
Cohesion: 0.12
Nodes (15): FileDropzone role=presentation, FieldError(), FieldErrorProps, fieldError, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps (+7 more)

### Community 100 - "AuditEvent"
Cohesion: 0.24
Nodes (5): AuditEvent, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "DateRangePicker.tsx"
Cohesion: 0.39
Nodes (4): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue

### Community 105 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "@hookform/resolvers"
Cohesion: 0.09
Nodes (18): PasswordRequestFormValues, passwordRequestSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema, RolesNewFormValues, rolesNewSchema (+10 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 134 - "Breadcrumbs.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 135 - "useDataTable.ts"
Cohesion: 0.16
Nodes (11): aria-sort=none em coluna ordenável, DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSortDirection, columns, Row (+3 more)

### Community 136 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

### Community 143 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 145 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 148 - "Ordenação por duas colunas só aplicava direção na segunda"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por duas colunas só aplicava direção na segunda, call()

### Community 159 - "Bugs: estrutura de código"
Cohesion: 0.09
Nodes (23): MobileNav, RequireTwoFactor, SharedProps, Sidebar, SidebarBrand, SidebarNav, UserMenu, ADR 0015 - Organização de registro de bugs e changelog (+15 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.05
Nodes (45): ADR 0001 - Record architecture decisions, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, docs-writer agent, Agentes do projeto (README), Skill close-step (fechar uma etapa), Skill create-adr (+37 more)

### Community 172 - "ADR 0010"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "EmptyState"
Cohesion: 0.43
Nodes (4): EmptyState(), EmptyStateProps, emptyState, EmptyStateEntry()

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "Bug: borda de campo abaixo do contraste 3:1 (token field)"
Cohesion: 0.11
Nodes (15): FileDropzone, Select, TimeInput, FIELD_CONTROLS, sources, Nunca usar tag ERB de saída dentro de comentário ERB, Bug: Dialog sem aria-describedby, Bug: borda de campo abaixo do contraste 3:1 (token field) (+7 more)

### Community 194 - "AuditEvent"
Cohesion: 0.33
Nodes (4): ADR 0024 AuditEvent actor distinct from subject, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha, Coluna Último acesso derivada de login_succeeded

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "react"
Cohesion: 0.11
Nodes (16): MotionProvider, MotionProvider(), StaggerElement, withApp(), mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion (+8 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.08
Nodes (34): Banner(), BannerProps, banner, Separator(), SeparatorProps, separator, DesignSystemGallery(), GalleryEntry() (+26 more)

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "attributes"
Cohesion: 0.14
Nodes (14): attributes, errors, logo, role, store_setting, models, store_setting, activerecord (+6 more)

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.25
Nodes (5): Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, pt-BR

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 251 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 253 - "Bug: novo AuditEvent#event_type sem rótulo do badge Tipo"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "AuditEvents/Index.tsx"
Cohesion: 0.47
Nodes (3): Pagination(), AuditEventsIndex(), { routerReloadMock }

### Community 269 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): MockPage, usePageMock, ResizeObserverStub, Bug: testing-library sem afterEach(cleanup), rails_helper, cleanup global do Testing Library no setup.ts, Navegador Chromium (snap) pro Chrome DevTools MCP, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup (+5 more)

### Community 271 - "disable_two_factor"
Cohesion: 0.29
Nodes (7): disable_two_factor, admin, description, not_enabled, not_found, success, cli

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.10
Nodes (21): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AuditEvents::RecentActivity, AuthorizationTestController, DashboardsController, QuickActionsController, authorization_spec.rb (+13 more)

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 275 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 276 - "Rake task com exit/abort derruba o RSpec"
Cohesion: 0.40
Nodes (3): Bug: rake task com exit/abort derrubava o RSpec, Rake task com exit derruba o RSpec, RakeTaskExited

### Community 278 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 284 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 287 - ".call"
Cohesion: 0.33
Nodes (3): AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result

### Community 288 - "Bug: throttle de login do Rack::Attack acumulava entre system specs"
Cohesion: 0.40
Nodes (4): Bug: rack-attack no-op com :null_store em teste, Bug: throttle de login do Rack::Attack acumulava entre system specs, cache_store null_store anula rack-attack nos testes, Cache do Rack::Attack zerado a cada exemplo

### Community 319 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 320 - "Decisão"
Cohesion: 0.33
Nodes (5): 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 324 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 327 - "attach reidentifica content_type"
Cohesion: 0.67
Nodes (3): attach reidentifica content_type, allow em has_one_attached falha, StoreSetting

### Community 328 - "Vitest devolve vazio para import de .css"
Cohesion: 0.67
Nodes (3): Vitest devolve vazio para import de .css, @fontsource-variable/geist, @types/node

## Ambiguous Edges - Review These
- `E-mail longo no feed de atividade estourava largura no celular` → `Busca da DataTable: requisição e histórico por tecla`  [AMBIGUOUS]
  docs/bugs/code-structure.md · relation: conceptually_related_to

## Knowledge Gaps
- **245 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+240 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1017 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **191 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Breadcrumbs.tsx`, `auditEventTypes.ts`, `lucide-react`, `admin-redesign-implementation-plan.md`, `accessibility`, `ActivityFeed.tsx`, `testing`, `Itens que já existem e só são religados à interface nova`, `Bugs: estrutura de código`, `CLAUDE.md`, `ADR 0021 RBAC role and permission model`, `eslint.config.mjs`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `Drawer.tsx`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `no-hardcoded-palette.test.ts`, `tokens.test.ts`, `pr-self-review skill`, `docs/adr/README.md - Índice de ADRs`, `Label`, `DESIGN.md seção 18 - Mapa para o código`, `PanelLayout`, `FileDropzone.tsx`, `react`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Borda de campo usa field, não line-strong (WCAG 1.4.11)` and `accessibility`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _245 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ActivityFeed.test.tsx`, `AuditEvents/Index.tsx`, `Admins/Index.tsx`, `Breadcrumbs.tsx`, `useDataTable.ts`, `auditEventTypes.ts`, `lucide-react`, `package.json`, `vite.config.ts`, `radix-ui`, `GradientBlob.test.tsx`, `app_frontend_routes`, `Avatar.tsx`, `ActivityFeed.tsx`, `Sidebar.tsx`, `useAuditEventFilters.ts`, `MobileNav.tsx`, `react-i18next`, `QuickActions.tsx`, `useDataTable.ts`, `useSidebarState.ts`, `Drawer.tsx`, `ThemeToggle.tsx`, `Profile/Show.tsx`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `Select.tsx`, `DataTable.tsx`, `no-hardcoded-palette.test.ts`, `tokens.test.ts`, `navigation.types.ts`, `AuditEventFilters.tsx`, `fonts.test.ts`, `Label`, `Roles/Index.tsx`, `PanelLayout`, `FileDropzone.tsx`, `DateRangePicker.tsx`, `react`, `registry.ts`, `usePasswordGenerator.ts`, `Skeleton.tsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.1323529411764706 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `E-mail longo no feed de atividade estourava largura no celular` and `Busca da DataTable: requisição e histórico por tecla`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._