# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 749 files · ~196,890 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3019 nodes · 6462 edges · 334 communities (145 shown, 189 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 156 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef92eafa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ActivityFeed.test.tsx
- Reformulação do painel admin: plano de implementação
- @inertiajs/react
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- AuditEventFilters.tsx
- GlowSurface.tsx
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
- TwoFactor/New.tsx
- DataTable.tsx
- Bugs: estrutura de código
- i18next
- testing
- .call
- Profile/Show.tsx
- Sidebar.tsx
- compilerOptions
- CardBody.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- react-hook-form
- Badge
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- tailwind-variants
- Current
- AdminPanel::Authentication
- PasswordEditForm.tsx
- workers
- ADR 0021 RBAC role and permission model
- .update
- eslint.config.mjs
- adminNavigation.ts
- CLAUDE.md
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- LightRibbons.tsx
- Reveal
- useAdminsEditForm.ts
- Registro de bugs (README)
- production
- ThemeToggle.tsx
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- vite.config.ts
- AuthLayout.tsx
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
- usePanelLayout.ts
- DESIGN.md
- admins
- Popover.tsx
- fonts.test.ts
- create
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Admins/Edit.tsx
- app_frontend_routes
- Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)
- auditEventColumns.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- react-i18next
- DesignSystemGallery.tsx
- TimeInput.tsx
- clear_solid_queue_finished_jobs
- CardFooter.tsx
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
- inertia.tsx
- CardHeader.tsx
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- README.md
- ADR 0010
- accessibility
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- Role
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- StaggerBlurEntry.tsx
- BrowserHelpers
- FieldError
- graph
- registry.ts
- PasswordGenerator.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- Tooltip do botão da sidebar preso ou reabrindo num flash (#71)
- on
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- store_setting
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
- Dialog
- Nunca usar tag ERB de saída dentro de comentário ERB
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- destroy
- DateRangePicker.tsx
- AdminPanel::DesignSystemsController
- passwords
- Tooltip.tsx
- ActivityFeed
- .call
- AdminSession
- ApplicationController

## God Nodes (most connected - your core abstractions)
1. `vitest` - 112 edges
2. `react` - 107 edges
3. `react-i18next` - 105 edges
4. `@testing-library/react` - 90 edges
5. `Button()` - 88 edges
6. `Convenções de frontend (React/TypeScript)` - 75 edges
7. `DESIGN.md` - 74 edges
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
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts
- `Contexto` --references--> `AdminToEdit`  [INFERRED]
  docs/adr/0025-page-prop-types-own-file-and-page-only-composes.md → app/frontend/pages/Admin/Admins/Edit.types.ts

## Import Cycles
- None detected.

## Communities (334 total, 189 thin omitted)

### Community 0 - "ActivityFeed.test.tsx"
Cohesion: 0.19
Nodes (11): FILTERABLE_EVENT_TYPES, ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event() (+3 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.07
Nodes (29): ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, DataTable, PageHeader, PanelLayout, SceneBackground, StatCard, Reformulação do painel admin: plano de implementação, Drawer de detalhe em admins e auditoria (+21 more)

### Community 2 - "@inertiajs/react"
Cohesion: 0.08
Nodes (32): Pagination(), PaginationProps, PanelLayout(), ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTableSort (+24 more)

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
Cohesion: 0.07
Nodes (30): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0018 - js-routes typed path helpers, ADR 0019, Busca da DataTable: requisição e histórico por tecla (#116), CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo, Botões ganham novo visual, variantes e estado de carregamento, Foco vai ao conteúdo ao trocar de página (+22 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "AuditEventFilters.tsx"
Cohesion: 0.16
Nodes (16): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+8 more)

### Community 9 - "GlowSurface.tsx"
Cohesion: 0.07
Nodes (35): GlowSurface(), follow(), GlowSurfaceProps, LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, Magnetic() (+27 more)

### Community 10 - "vitest"
Cohesion: 0.09
Nodes (17): designSystemEntries, DesignSystemGallery, DesignSystemShow(), { routerPatchMock }, mockUseReducedMotion, defaultProps, options, mockMobileViewport() (+9 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "admin-redesign-implementation-plan.md"
Cohesion: 0.05
Nodes (50): AdminSession, AuditEventFilters, DeleteAdminDialog, Skeleton, StoreSetting, Toast, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0023 - Aplicação real da obrigatoriedade do 2FA (+42 more)

### Community 14 - "radix-ui"
Cohesion: 0.07
Nodes (38): Avatar: contêiner é a imagem acessível, Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar() (+30 more)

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
Cohesion: 0.12
Nodes (16): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), Admin/Profile/Show (+8 more)

### Community 19 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1, react-dom@^19.3.1 (+12 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.09
Nodes (34): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+26 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "TwoFactor/New.tsx"
Cohesion: 0.27
Nodes (6): TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, TwoFactorNew(), TwoFactorNewProps, useTwoFactorNewForm()

### Community 23 - "DataTable.tsx"
Cohesion: 0.09
Nodes (21): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+13 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.08
Nodes (29): AdminPanel::Authentication, Admins::Search, AdminsController, Avatar, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Banner, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68) (+21 more)

### Community 25 - "i18next"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, i18next

### Community 26 - "testing"
Cohesion: 0.09
Nodes (21): GALLERY_LOAD_TIMEOUT, Show.test.tsx, sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Bug: teste da galeria de design estourava 5s só na suíte completa, Bug: userEvent.setup() substitui navigator.clipboard, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/ (+13 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Profile/Show.tsx"
Cohesion: 0.44
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, TabsEntry() (+1 more)

### Community 29 - "Sidebar.tsx"
Cohesion: 0.16
Nodes (17): MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarNavProps (+9 more)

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
Cohesion: 0.17
Nodes (13): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+5 more)

### Community 35 - "Badge"
Cohesion: 0.23
Nodes (11): Badge(), BadgeProps, badge, AuditEventFilters(), toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors() (+3 more)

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
Cohesion: 0.50
Nodes (4): Spinner(), SpinnerProps, spinner, tailwind-variants

### Community 40 - "Current"
Cohesion: 0.09
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "PasswordEditForm.tsx"
Cohesion: 0.31
Nodes (5): PasswordEditForm(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 48 - "CLAUDE.md"
Cohesion: 0.06
Nodes (43): ADR 0001 - Record architecture decisions, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Skill close-step (fechar uma etapa), Skill create-adr, Limpeza de branches via gh api DELETE (evita pre-push) (+35 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.15
Nodes (21): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Id de entrada da galeria colidia com #boot-screen e cobria a página (#132), Galeria de design no painel (seção Referência), Efeitos de movimento de superfície na galeria (brilho, inclinação, magnético, brilho varrendo), Galeria de design: componentes reais, todos os ambientes, Galeria de design (/admin/design-system), Galeria de design acompanha o front: componente novo/alterado ganha entrada no registro no mesmo PR (+13 more)

### Community 53 - "LightRibbons.tsx"
Cohesion: 0.13
Nodes (13): Sparkline(), SparklineProps, SparklineTone, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions (+5 more)

### Community 54 - "Reveal"
Cohesion: 0.15
Nodes (15): PageHeader(), PageHeaderProps, directionOffset, Reveal(), RevealDirection, RevealElement, RolesEdit(), RolesNew() (+7 more)

### Community 55 - "useAdminsEditForm.ts"
Cohesion: 0.17
Nodes (11): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+3 more)

### Community 56 - "Registro de bugs (README)"
Cohesion: 0.13
Nodes (17): ADR 0015 - Organização de registro de bugs e changelog, ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, docs/bugs/two-factor-authentication.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/code-structure.md, docs/bugs/i18n-and-data-validation.md (+9 more)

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

### Community 61 - "vite.config.ts"
Cohesion: 0.14
Nodes (15): rails_helper, Gotcha: Vitest devolve string vazia pra import de .css (liberar em test.css.include), Navegador Chromium (snap) pro Chrome DevTools MCP, Playwright/Chrome DevTools MCP: --executable-path chromium e --no-sandbox, headed, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), RSpec + Capybara/Cuprite e Vitest + RTL, Gotcha: Chromium snap, downloads fora do confinamento e clipboard-read trava, @inertiajs/vite@^3.11.0 (+7 more)

### Community 62 - "AuthLayout.tsx"
Cohesion: 0.09
Nodes (19): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, PasswordEdit(), SessionNew(), TwoFactorAuthenticationNew(), MockPage (+11 more)

### Community 63 - "@hookform/resolvers"
Cohesion: 0.09
Nodes (21): AdminsNewForm(), AdminsNewFormValues, adminsNewSchema, useAdminsNewForm(), PasswordRequestFormValues, passwordRequestSchema, DisableTwoFactorFormValues, disableTwoFactorSchema (+13 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.18
Nodes (8): downloadRecoveryCodesImage(), downloadTextFile(), TwoFactorRecoveryCodes(), RecoveryCodesProps, useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt(), {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 68 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.26
Nodes (7): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "ResetTwoFactorButton.tsx"
Cohesion: 0.14
Nodes (14): ScaleFade, ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, Dialog(), DialogProps (+6 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.19
Nodes (12): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, ColorTokensEntry(), formatRatio(), themes (+4 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.22
Nodes (9): pr-self-review skill, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade, Checklist: verificações reais rodadas, Checklist: HTML semântico (+1 more)

### Community 77 - "usePanelLayout.ts"
Cohesion: 0.10
Nodes (23): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), listeners, readCollapsed(), subscribe(), useSidebarState() (+15 more)

### Community 78 - "DESIGN.md"
Cohesion: 0.11
Nodes (39): ADR 0017, ADR 0020, ADR 0034, Efeitos de dados: odômetro, mini-gráfico, fitas de luz, entrada com desfoque, Linhas de listagem com entrada animada em cascata, ThemeToggle, useTheme, DESIGN.md (+31 more)

### Community 79 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 80 - "Popover.tsx"
Cohesion: 0.24
Nodes (7): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery(), PopoverEntry(), Primitivo Radix com animação de saída: open controlado e forceMount no Content

### Community 81 - "fonts.test.ts"
Cohesion: 0.18
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 82 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.14
Nodes (18): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelectOption, MultiSelectProps (+10 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Admins/Edit.tsx"
Cohesion: 0.19
Nodes (8): ResetTwoFactorButton(), AdminsEdit(), admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 90 - "app_frontend_routes"
Cohesion: 0.11
Nodes (15): Link(), LinkProps, link, AdminsNew(), LinkEntry(), PasswordNew(), ProfileShow(), ProfileShowProps (+7 more)

### Community 91 - "Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)"
Cohesion: 0.20
Nodes (17): boot.css, _boot_screen.html.erb, Estados de carregamento: barra de progresso de navegação, skeleton com varredura, spinner, botão em carregamento, tela inicial, Carregamento comunica por aria-busy, role=status e texto, Tela de carregamento inicial em HTML/CSS puros antes do bundle, Botão em carregamento mantém largura, aria-busy, gerúndio, Estados de carregamento: barra, skeleton, spinner, botão, tela inicial, Barra de progresso própria ligada a start/finish; progress:false do Inertia (+9 more)

### Community 92 - "auditEventColumns.tsx"
Cohesion: 0.24
Nodes (9): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+1 more)

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.14
Nodes (14): passwords_mailer, loading, messages, boot, password_too_long, reset, pt-BR, admin_panel (+6 more)

### Community 97 - "react-i18next"
Cohesion: 0.12
Nodes (16): QuickActions(), QuickActionsProps, StatCard(), StatCardProps, Card(), CardProps, card, quickActions (+8 more)

### Community 98 - "DesignSystemGallery.tsx"
Cohesion: 0.30
Nodes (9): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemEntry (+1 more)

### Community 100 - "TimeInput.tsx"
Cohesion: 0.29
Nodes (6): HOURS, MINUTES, parseValue(), TimeInput(), TimeInputProps, TimeInputEntry()

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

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
Cohesion: 0.15
Nodes (19): Button(), FieldError(), FormField(), FormFieldProps, AdminsEditForm(), useAdminsEditForm(), DemoValues, FormFieldEntry() (+11 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 134 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 135 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 136 - "Drawer.tsx"
Cohesion: 0.17
Nodes (14): directionOffset, SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+6 more)

### Community 143 - "inertia.tsx"
Cohesion: 0.12
Nodes (15): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+7 more)

### Community 145 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 168 - "README.md"
Cohesion: 0.21
Nodes (11): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, docs/adapting-to-a-new-niche.md (+3 more)

### Community 172 - "ADR 0010"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "accessibility"
Cohesion: 0.09
Nodes (23): Carregamento por aria-busy, role=status e texto, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, FileDropzone role=presentation, Trocar de página leva foco ao main, forced-colors desliga efeito decorativo, Contraste sobre vidro no pior caso, com fallback sólido (+15 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.07
Nodes (38): FileDropzone, Select, TimeInput, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0025, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação (+30 more)

### Community 194 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "StaggerBlurEntry.tsx"
Cohesion: 0.24
Nodes (8): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, ITEMS, StaggerBlurEntry(), mockUseReducedMotion

### Community 239 - "FieldError"
Cohesion: 0.22
Nodes (6): FieldErrorProps, fieldError, Input(), InputProps, input, FieldEntry()

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.12
Nodes (28): Odometer(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+20 more)

### Community 242 - "PasswordGenerator.tsx"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.29
Nodes (4): Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 251 - "Tooltip do botão da sidebar preso ou reabrindo num flash (#71)"
Cohesion: 0.40
Nodes (5): Nav da sidebar com barra horizontal nativa ao expandir (#71), Tooltip do botão da sidebar preso ou reabrindo num flash (#71), Sidebar, SidebarNav, Tooltip

### Community 253 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 269 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.13
Nodes (16): ResizeObserverStub, Bug: params de array vazio chega como [""] e router.reload descarta array vazio, Bug: window.matchMedia ausente no jsdom quebrava Popover, Bug: rack-attack no-op com :null_store em teste, Bug: throttle de login do Rack::Attack acumulava entre system specs, Bug: rake task com exit/abort derrubava o RSpec, Bug: testing-library sem afterEach(cleanup), Bug: *.test.tsx em app/frontend/pages vazava pro build (+8 more)

### Community 271 - "disable_two_factor"
Cohesion: 0.25
Nodes (8): disable_two_factor, admin, description, not_enabled, not_found, success, pt-BR, cli

### Community 273 - "OdometerEntry.tsx"
Cohesion: 0.50
Nodes (3): ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 275 - "Skeleton.tsx"
Cohesion: 0.35
Nodes (6): Skeleton(), SkeletonProps, skeleton, SkeletonEntry(), SkeletonLayoutEntry(), STATS

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 287 - "Nunca usar tag ERB de saída dentro de comentário ERB"
Cohesion: 0.50
Nodes (3): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, docs/bugs/code-structure.md

### Community 319 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 320 - "DateRangePicker.tsx"
Cohesion: 0.23
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns (+1 more)

### Community 324 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 326 - "Tooltip.tsx"
Cohesion: 0.26
Nodes (7): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, Tooltip(), TooltipProps, tooltipContent

### Community 327 - "ActivityFeed"
Cohesion: 0.31
Nodes (7): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp(), MultiSelect(), MultiSelectEntry()

### Community 332 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

## Knowledge Gaps
- **215 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+210 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1045 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **189 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Reformulação do painel admin: plano de implementação`, `admin-redesign-implementation-plan.md`, `radix-ui`, `inertia.tsx`, `docs/environment-setup.md`, `Bugs: estrutura de código`, `testing`, `ADR 0021 RBAC role and permission model`, `accessibility`, `adminNavigation.ts`, `CLAUDE.md`, `eslint.config.mjs`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `AuthLayout.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `DESIGN.md`, `Popover.tsx`, `Label`, `Admins/Edit.tsx`, `Estados de carregamento seguem o vocabulário do DESIGN.md (seção 9)`, `Tooltip do botão da sidebar preso ou reabrindo num flash (#71)`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _215 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.07258064516129033 - nodes in this community are weakly interconnected._
- **Why does `react` connect `GlowSurface.tsx` to `ActivityFeed.test.tsx`, `@inertiajs/react`, `Banner.tsx`, `Drawer.tsx`, `AuditEventFilters.tsx`, `vitest`, `package.json`, `radix-ui`, `inertia.tsx`, `CardHeader.tsx`, `Skeleton.tsx`, `dependencies`, `DataTable.tsx`, `Profile/Show.tsx`, `Sidebar.tsx`, `CardBody.tsx`, `react-hook-form`, `Badge`, `LightRibbons.tsx`, `Reveal`, `ThemeToggle.tsx`, `AuthLayout.tsx`, `DateRangePicker.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `Tooltip.tsx`, `ActivityFeed`, `ResetTwoFactorButton.tsx`, `SkipLink.tsx`, `usePanelLayout.ts`, `Popover.tsx`, `Label`, `Admins/Edit.tsx`, `app_frontend_routes`, `react-i18next`, `DesignSystemGallery.tsx`, `TimeInput.tsx`, `CardFooter.tsx`, `StaggerBlurEntry.tsx`, `Button`, `FieldError`, `registry.ts`, `PasswordGenerator.tsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `@inertiajs/react` be split into smaller, more focused modules?**
  _Cohesion score 0.08007013442431327 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `usePanelLayout.ts` to `ThemeToggle.tsx`, `.update`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._