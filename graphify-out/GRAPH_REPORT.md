# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 727 files · ~192,990 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2907 nodes · 6154 edges · 340 communities (149 shown, 191 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.69)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `25b6f046`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActivityFeed.test.tsx
- Reformulação do painel admin: plano de implementação
- Roles/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- auditEventColumns.tsx
- GlowSurface.tsx
- vitest
- package.json
- admin_routes_spec
- admin-redesign-implementation-plan.md
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- PageHeader.tsx
- DataTable.types.ts
- DataTableSearchInput.tsx
- ActivityFeed.tsx
- testing
- .call
- Profile/Show.tsx
- Sidebar.tsx
- compilerOptions
- Card.test.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- react-hook-form
- useAuditEventFilters.ts
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- tailwind-variants
- Current
- AdminPanel::Authentication
- PasswordEditForm.tsx
- workers
- ADR 0021 RBAC role and permission model
- StoreSetting
- eslint.config.mjs
- app_frontend_routes
- CONTRIBUTING.md
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- LightRibbons.tsx
- Reveal
- AdminsNewForm.tsx
- EmptyState
- production
- ThemeToggle.tsx
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- vite.config.ts
- react-i18next
- @hookform/resolvers
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- .mcp.json
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- ResetTwoFactorButton.tsx
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- navigation.types.ts
- DESIGN.md
- admins
- Popover.tsx
- fonts.test.ts
- create
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Admins/Index.tsx
- app_frontend_routes
- AuditEventFilters.tsx
- Avatar.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- Card
- DesignSystemGallery.tsx
- Toast.tsx
- clear_solid_queue_finished_jobs
- Badge.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- two_factors
- DeleteAdminDialog.tsx
- graphify-sync-docs
- Button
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
- AdminPanel::RolesController
- Banner.tsx
- Drawer.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- inertia.test.tsx
- Bug: Rails.application.routes.append causava 404 flaky só em CI
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- CLAUDE.md
- ADR 0010
- accessibility
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Bug: borda de campo abaixo do contraste 3:1 (token field)
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- Role
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- motion
- BrowserHelpers
- FieldError
- graph
- registry.ts
- PasswordGenerator.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- attributes
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- Breadcrumbs.tsx
- Dialog.tsx
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- Separator.tsx
- audit_event
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- layout_spec
- auditEventTypes.test
- profiles_spec
- docs/bugs/testing-and-tooling.md
- roles
- disable_two_factor
- OdometerEntry.tsx
- 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Skeleton.tsx
- Rake task com exit/abort derruba o RSpec
- .update
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- useRowDrawer
- Nunca usar tag ERB de saída dentro de comentário ERB
- Admins/Edit.test.tsx
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- destroy
- DateRangePicker.tsx
- AdminPanel::DesignSystemsController
- Bug: barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (PR #128)
- passwords
- Tooltip.tsx
- ActivityFeed
- Bug: dois campos 'Senha atual' com o mesmo label
- .call
- AdminSession
- ApplicationController
- Roles/Edit.test.tsx
- useFocusOnPageChange.test.tsx
- AdminTwoFactor::DisableTwoFactor
- Changelog: Não lançado

## God Nodes (most connected - your core abstractions)
1. `vitest` - 106 edges
2. `react` - 103 edges
3. `react-i18next` - 101 edges
4. `@testing-library/react` - 86 edges
5. `Button()` - 83 edges
6. `DESIGN.md` - 70 edges
7. `Convenções de frontend (React/TypeScript)` - 63 edges
8. `docs/environment-setup.md` - 59 edges
9. `lucide-react` - 52 edges
10. `@testing-library/user-event` - 51 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `filterNavigation()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/filterNavigation.ts
- `Decisão` --references--> `findActiveNavItem()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/findActiveNavItem.ts

## Import Cycles
- None detected.

## Communities (340 total, 191 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.18
Nodes (11): ActivityData, ActivityEvent, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity(), event() (+3 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.07
Nodes (30): ADR 0041 - Exclusão de conta de admin, DataTable, PageHeader, PanelLayout, StatCard, ThemeToggle, useTheme, Reformulação do painel admin: plano de implementação (+22 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.16
Nodes (13): PageHeader(), Pagination(), PaginationProps, DataTableSearchInput(), DataTable(), AuditEventsIndex(), RoleRowActionsButton(), RolesIndex() (+5 more)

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
Cohesion: 0.09
Nodes (20): Efeitos de dados: odômetro, sparkline, fitas de luz, entrada escalonada com desfoque, Linhas das listagens com entrada animada em cascata, DESIGN.md, LightRibbons, Odometer, Reveal, Sparkline, StaggerGroup (+12 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "auditEventColumns.tsx"
Cohesion: 0.26
Nodes (12): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType() (+4 more)

### Community 9 - "GlowSurface.tsx"
Cohesion: 0.10
Nodes (27): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, OdometerProps, ShineSweep() (+19 more)

### Community 10 - "vitest"
Cohesion: 0.11
Nodes (10): { routerPatchMock }, defaultProps, fakeRegister, options, { routerPatchMock }, { routerPostMock }, { routerPostMock }, @testing-library/react (+2 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "admin-redesign-implementation-plan.md"
Cohesion: 0.07
Nodes (35): AdminSession, Skeleton, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio (+27 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.22
Nodes (16): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator() (+8 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (9): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me, code-style-and-architecture, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha (+1 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.20
Nodes (12): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, RecordFailedLoginAttempt (+4 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.18
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1, react-dom@^19.3.1, react-hook-form@^7.91.0 (+11 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (39): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ResizeObserverStub, Bug: window.matchMedia ausente no jsdom quebrava Popover, rails_helper (+31 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "PageHeader.tsx"
Cohesion: 0.23
Nodes (5): PageHeaderProps, GradientBackdrop(), TwoFactorNew(), TwoFactorNewProps, { routerPostMock }

### Community 23 - "DataTable.types.ts"
Cohesion: 0.10
Nodes (21): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection (+13 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.17
Nodes (11): FILTERABLE_EVENT_TYPES, ActivityFeedProps, emailOrFallback(), getAuditEventDescription(), ptBR, t, i18next, CustomTypeOptions (+3 more)

### Community 26 - "testing"
Cohesion: 0.07
Nodes (27): GALLERY_LOAD_TIMEOUT, Show.test.tsx, Trocar de página leva foco ao main, ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste (+19 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, TabsEntry() (+1 more)

### Community 29 - "Sidebar.tsx"
Cohesion: 0.16
Nodes (16): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem (+8 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.17
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+26 more)

### Community 34 - "react-hook-form"
Cohesion: 0.15
Nodes (14): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+6 more)

### Community 35 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 36 - "audit-logging"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "tailwind-variants"
Cohesion: 0.22
Nodes (8): DropdownMenuItemProps, dropdownMenuItem, DropdownMenuLabelProps, dropdownMenuLabel, DropdownMenuSeparatorProps, dropdownMenuSeparator, radix-ui, tailwind-variants

### Community 40 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "app_frontend_routes"
Cohesion: 0.16
Nodes (7): ADR 0034, QuickActionsProps, adminNavigation, quickActions, filterQuickActions(), QuickAction, actions

### Community 48 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (28): docs-writer agent, auditEventTypes, cli.pt-BR, generatePassword, i18n, i18next.d, SecureRandom, Padrão de nome de branch (+20 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.17
Nodes (16): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design (/admin/design-system), docs/adapting-to-a-new-niche.md, Galeria de design acompanha o front (entrada no registro), Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050) (+8 more)

### Community 53 - "LightRibbons.tsx"
Cohesion: 0.09
Nodes (20): LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, Sparkline(), SparklineProps, SparklineTone, toneClass (+12 more)

### Community 54 - "Reveal"
Cohesion: 0.19
Nodes (10): directionOffset, Reveal(), RevealDirection, RevealElement, RolesEdit(), RolesNew(), StoreSettingsEdit(), permissions (+2 more)

### Community 55 - "AdminsNewForm.tsx"
Cohesion: 0.24
Nodes (8): AdminsNewForm(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewFormValues, adminsNewSchema, AdminsNewProps, RoleOption, useAdminsNewForm()

### Community 56 - "EmptyState"
Cohesion: 0.39
Nodes (4): EmptyState(), EmptyStateProps, emptyState, EmptyStateEntry()

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.07
Nodes (25): AdminPanel, AdminPanel::StoreSettingsController, ThemeToggle(), themeToggle, listeners, readCollapsed(), subscribe(), useSidebarState() (+17 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "vite.config.ts"
Cohesion: 0.16
Nodes (12): Gotcha: Vitest devolve string vazia pra import de .css (liberar em test.css.include), Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), RSpec + Capybara/Cuprite e Vitest + RTL, Gotcha: Chromium snap, downloads fora do confinamento e clipboard-read trava, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6 (+4 more)

### Community 62 - "react-i18next"
Cohesion: 0.11
Nodes (21): AuthLayout(), TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), Link(), LinkProps, link, useFocusOnPageChange() (+13 more)

### Community 63 - "@hookform/resolvers"
Cohesion: 0.09
Nodes (18): PasswordRequestFormValues, passwordRequestSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema, RolesNewFormValues, rolesNewSchema (+10 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - ".mcp.json"
Cohesion: 0.13
Nodes (18): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, MCP GitHub via Docker com GITHUB_PAT, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker (+10 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.14
Nodes (14): AdminsEditFormValues, adminsEditSchema, AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps (+6 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "ResetTwoFactorButton.tsx"
Cohesion: 0.28
Nodes (7): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, mockUseReducedMotion, renderConfirmDialog()

### Community 73 - "tokens.test.ts"
Cohesion: 0.16
Nodes (15): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, ColorTokensEntry(), formatRatio(), themes (+7 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.20
Nodes (10): pr-self-review skill, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade, Checklist: verificações reais rodadas (+2 more)

### Community 77 - "navigation.types.ts"
Cohesion: 0.22
Nodes (11): MobileNavProps, SidebarNavProps, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf(), ActiveNavItem (+3 more)

### Community 78 - "DESIGN.md"
Cohesion: 0.09
Nodes (46): Acessibilidade é baseline obrigatório, ADR 0017, ADR 0019, ADR 0020, ADR 0025, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação (+38 more)

### Community 79 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 80 - "Popover.tsx"
Cohesion: 0.13
Nodes (13): Popover(), PopoverProps, popoverContent, popoverScrollArea, HOURS, MINUTES, parseValue(), TimeInput() (+5 more)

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
Cohesion: 0.16
Nodes (17): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelectOption, MultiSelectProps (+9 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Admins/Index.tsx"
Cohesion: 0.14
Nodes (12): ButtonProps, button, formatPhone(), getAdminColumns(), AdminRowActionsButtons(), useAdminRowActions(), AdminsIndex(), AdminRow (+4 more)

### Community 90 - "app_frontend_routes"
Cohesion: 0.14
Nodes (12): PanelLayout(), AdminsNew(), DesignSystemGallery, DesignSystemShow(), ProfileShow(), ProfileShowProps, defaultPage, MockPage (+4 more)

### Community 91 - "AuditEventFilters.tsx"
Cohesion: 0.25
Nodes (6): MultiSelect(), AuditEventFilters(), AuditEventFiltersProps, AuditActor, MultiSelectEntry(), actors

### Community 92 - "Avatar.tsx"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.18
Nodes (11): passwords_mailer, messages, password_too_long, reset, pt-BR, admin_panel, errors, expires_in (+3 more)

### Community 97 - "Card"
Cohesion: 0.09
Nodes (23): QuickActions(), StatCard(), StatCardProps, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement (+15 more)

### Community 98 - "DesignSystemGallery.tsx"
Cohesion: 0.38
Nodes (7): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), DesignSystemEntry, DesignSystemGroup

### Community 100 - "Toast.tsx"
Cohesion: 0.33
Nodes (7): Toast(), ToastProvider(), ToastProps, toast, renderToast(), entry(), renderEntry()

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 106 - "DeleteAdminDialog.tsx"
Cohesion: 0.31
Nodes (6): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "Button"
Cohesion: 0.18
Nodes (17): Button(), FormField(), FormFieldProps, DemoValues, FormFieldEntry(), PasswordNewForm(), usePasswordNewForm(), ChangePasswordForm() (+9 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 135 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 136 - "Drawer.tsx"
Cohesion: 0.36
Nodes (6): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, DrawerEntry()

### Community 143 - "inertia.test.tsx"
Cohesion: 0.29
Nodes (4): MotionProvider(), withApp(), { createInertiaApp }, WithApp

### Community 168 - "CLAUDE.md"
Cohesion: 0.10
Nodes (33): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0015 - Organização de registro de bugs e changelog (+25 more)

### Community 172 - "ADR 0010"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "accessibility"
Cohesion: 0.11
Nodes (20): Carregamento por aria-busy, role=status e texto, Avatar: contêiner é a imagem acessível, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, FileDropzone role=presentation, forced-colors desliga efeito decorativo, Contraste sobre vidro no pior caso, com fallback sólido, Campo de usuário oculto em formulário de senha (+12 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.18
Nodes (12): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, URL de ação de entrada sem /new; namespace prefixa as: com admin_, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum (+4 more)

### Community 193 - "Bug: borda de campo abaixo do contraste 3:1 (token field)"
Cohesion: 0.08
Nodes (22): AuditEventFilters, DeleteAdminDialog, FileDropzone, ScaleFade, Select, StoreSetting, TimeInput, Toast (+14 more)

### Community 194 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "Role"
Cohesion: 0.24
Nodes (3): Permission, Role, GrantResetTwoFactorAndViewAuditLogToOwner

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "motion"
Cohesion: 0.13
Nodes (12): GradientBlob(), GradientBlobProps, directionOffset, SlideFade(), SlideFadeDirection, mockUseReducedMotion, movement, mockUseReducedMotion (+4 more)

### Community 239 - "FieldError"
Cohesion: 0.21
Nodes (9): FieldError(), FieldErrorProps, fieldError, Input(), InputProps, input, AdminsEditForm(), useAdminsEditForm() (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.12
Nodes (27): Badge(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+19 more)

### Community 242 - "PasswordGenerator.tsx"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "attributes"
Cohesion: 0.14
Nodes (14): attributes, errors, logo, role, store_setting, models, store_setting, activerecord (+6 more)

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.22
Nodes (6): ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, pt-BR

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 251 - "Breadcrumbs.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 253 - "Dialog.tsx"
Cohesion: 0.38
Nodes (5): Dialog(), DialogProps, dialogContent, dialogOverlay, DialogEntry()

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 269 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.10
Nodes (21): MockPage, usePageMock, Bug: params de array vazio chega como [""] e router.reload descarta array vazio, Bug: rack-attack no-op com :null_store em teste, Bug: throttle de login do Rack::Attack acumulava entre system specs, Bug: rake task com exit/abort derrubava o RSpec, Bug: testing-library sem afterEach(cleanup), Bug: *.test.tsx em app/frontend/pages vazava pro build (+13 more)

### Community 271 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 273 - "OdometerEntry.tsx"
Cohesion: 0.28
Nodes (6): Odometer(), ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), OdometerEntry(), VALUES

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 275 - "Skeleton.tsx"
Cohesion: 0.44
Nodes (4): Skeleton(), SkeletonProps, skeleton, SkeletonEntry()

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 284 - "useRowDrawer"
Cohesion: 0.33
Nodes (3): useRowDrawer(), Row, rows

### Community 287 - "Nunca usar tag ERB de saída dentro de comentário ERB"
Cohesion: 0.50
Nodes (3): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, docs/bugs/code-structure.md

### Community 288 - "Admins/Edit.test.tsx"
Cohesion: 0.40
Nodes (4): admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 319 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 320 - "DateRangePicker.tsx"
Cohesion: 0.27
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns (+1 more)

### Community 322 - "Bug: barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (PR #128)"
Cohesion: 0.28
Nodes (9): Bug: barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (PR #128), Gotcha Chromium 121+: scrollbar-width/scrollbar-color desligam ::-webkit-scrollbar, Busca das listas espera parar de digitar, useDataTable, Bugs: estrutura de código, Busca com debounce e replace no histórico, styles/scrollbar.css, tokens --scrollbar-thumb, --scrollbar-thumb-hover, --scrollbar-thumb-active (+1 more)

### Community 324 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 326 - "Tooltip.tsx"
Cohesion: 0.47
Nodes (3): TooltipProps, tooltipContent, Gotcha: wrapper condicional de Radix remonta o Tooltip

### Community 327 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 328 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 332 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 338 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 340 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 342 - "Changelog: Não lançado"
Cohesion: 0.11
Nodes (20): FIELD_CONTROLS, sources, Galeria de design no painel (menu Referência) com tokens, componentes e controles de tema/movimento, Borda de campos atinge contraste 3:1, Tipografia trocada para Geist e Geist Mono, Paleta do painel renovada com contraste conferido por teste, Efeitos de movimento: brilho, inclinação 3D, botão magnético, brilho varrendo, Animações respeitam movimento reduzido (+12 more)

## Knowledge Gaps
- **205 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+200 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1023 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **191 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Reformulação do painel admin: plano de implementação`, `GlowSurface.tsx`, `admin-redesign-implementation-plan.md`, `inertia.test.tsx`, `docs/environment-setup.md`, `testing`, `CLAUDE.md`, `ADR 0021 RBAC role and permission model`, `accessibility`, `app_frontend_routes`, `CONTRIBUTING.md`, `eslint.config.mjs`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `react-i18next`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `Bug: barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (PR #128)`, `Tooltip.tsx`, `tokens.test.ts`, `DESIGN.md`, `Popover.tsx`, `Label`, `Changelog: Não lançado`, `Breadcrumbs.tsx`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _205 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.07007575757575757 - nodes in this community are weakly interconnected._
- **Why does `react` connect `GlowSurface.tsx` to `Separator.tsx`, `Banner.tsx`, `Drawer.tsx`, `vitest`, `package.json`, `UserMenu.tsx`, `inertia.test.tsx`, `OdometerEntry.tsx`, `Skeleton.tsx`, `dependencies`, `PageHeader.tsx`, `DataTable.types.ts`, `ActivityFeed.tsx`, `useRowDrawer`, `Sidebar.tsx`, `Profile/Show.tsx`, `Card.test.tsx`, `react-hook-form`, `useAuditEventFilters.ts`, `tailwind-variants`, `app_frontend_routes`, `LightRibbons.tsx`, `Reveal`, `EmptyState`, `ThemeToggle.tsx`, `react-i18next`, `DateRangePicker.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `Tooltip.tsx`, `ResetTwoFactorButton.tsx`, `SkipLink.tsx`, `Popover.tsx`, `Label`, `useFocusOnPageChange.test.tsx`, `Admins/Index.tsx`, `app_frontend_routes`, `AuditEventFilters.tsx`, `Card`, `DesignSystemGallery.tsx`, `Toast.tsx`, `Badge.tsx`, `motion`, `Button`, `FieldError`, `registry.ts`, `PasswordGenerator.tsx`, `Breadcrumbs.tsx`, `Dialog.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ActivityFeed.test.tsx`, `Separator.tsx`, `Roles/Index.tsx`, `Drawer.tsx`, `GlowSurface.tsx`, `auditEventColumns.tsx`, `package.json`, `docs/bugs/testing-and-tooling.md`, `UserMenu.tsx`, `inertia.test.tsx`, `OdometerEntry.tsx`, `Skeleton.tsx`, `docs/environment-setup.md`, `PageHeader.tsx`, `DataTable.types.ts`, `ActivityFeed.tsx`, `testing`, `useRowDrawer`, `Sidebar.tsx`, `Profile/Show.tsx`, `Card.test.tsx`, `Admins/Edit.test.tsx`, `useAuditEventFilters.ts`, `app_frontend_routes`, `LightRibbons.tsx`, `Reveal`, `EmptyState`, `ThemeToggle.tsx`, `vite.config.ts`, `react-i18next`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `ResetTwoFactorButton.tsx`, `tokens.test.ts`, `SkipLink.tsx`, `navigation.types.ts`, `Popover.tsx`, `fonts.test.ts`, `Roles/Edit.test.tsx`, `useFocusOnPageChange.test.tsx`, `Changelog: Não lançado`, `Admins/Index.tsx`, `app_frontend_routes`, `AuditEventFilters.tsx`, `Avatar.tsx`, `Card`, `Toast.tsx`, `DeleteAdminDialog.tsx`, `motion`, `registry.ts`, `PasswordGenerator.tsx`, `Breadcrumbs.tsx`, `Dialog.tsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `admin` be split into smaller, more focused modules?**
  _Cohesion score 0.1323529411764706 - nodes in this community are weakly interconnected._