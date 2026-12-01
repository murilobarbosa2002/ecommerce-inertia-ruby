# Graph Report - ecommerce-inertia-ruby  (2026-12-01)

## Corpus Check
- 824 files · ~225,424 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3441 nodes · 7426 edges · 350 communities (157 shown, 193 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.74)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `07473b54`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Reformulação do painel admin: plano de implementação
- Sidebar.test.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- DESIGN.md
- app_frontend_routes
- AuthLayout.tsx
- package.json
- admin_routes_spec
- admin-redesign-pending-features.md
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- Changelog: Não lançado
- motion
- routes.rb
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- StatCard.tsx
- compilerOptions
- Card.test.tsx
- Admin
- @hookform/resolvers
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Registro de bugs (README)
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- Timeline.tsx
- Current
- AdminPanel::Authentication
- ADR 0053 - PanelLayout como layout persistente do Inertia
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- Bug: Drawer de detalhe não devolvia o foco (#139)
- Plano de implementação da reformulação do painel
- SessionNewForm.tsx
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Label
- useAuditEventFilters.ts
- docs/adr/README.md - Índice de ADRs
- lucide-react
- ADR 0015 Bug tracking and changelog organization
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- vite.config.ts
- @inertiajs/react
- react-hook-form
- auditEventColumns.tsx
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- LightRibbons.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- eslint.config.mjs
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
- CONTRIBUTING.md
- DataTable.tsx
- Button
- motion
- inertia.tsx
- DesignSystemGallery.tsx
- admin
- updates
- ADR 0022 Test environment credentials committed
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Separator.tsx
- ActivityFeed.tsx
- Bugs: estrutura de código
- DeleteAdminDialog.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- usePanelLayout.ts
- clear_solid_queue_finished_jobs
- i18next
- EcommerceInertiaRuby
- CreateActiveStorageTables
- admins
- dataEffects.test.tsx
- graphify-sync-docs
- radix-ui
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
- DateRangePicker.tsx
- admin_scene_background_spec.rb
- setup.ts
- vitest
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)
- two_factors
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- call
- call
- admin_credentials.rb
- Tooltip.tsx
- GlassEntry.tsx
- Drawer.tsx
- Animação só por primitivos de components/motion
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Avatar.tsx
- errors
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- Badge
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- .call
- SegmentedControl.tsx
- useAdminsEditForm.ts
- graph
- react
- useMotionDisabled
- 0027 - Ícones agrupados em `components/shared/icons/`
- ADR 0022 Test environment credentials committed
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- pr-self-review skill
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- useDataTable.ts
- audit_event
- roles_spec.rb
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- layout_spec
- auditEventTypes.test
- profiles_spec
- PasswordGenerator.tsx
- roles
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- useProfileShowForm.ts
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
- Estados de carregamento: barra, skeleton, spinner, botão, tela inicial
- support/rack_attack.rb
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Skill close-step (fechar uma etapa)
- barAction.test.tsx
- destroy
- BrowserHelpers
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- create
- fonts.test.ts
- AdminPanel::DesignSystemsController
- PanelLayout.test.tsx
- request.get? sozinho trata HEAD como mutação (#51)
- AuthLayout.test.tsx
- .call
- ApplicationController
- DropdownMenuSeparator.tsx
- rake.rb
- audit-logging
- SkipLink em layout com navegação
- PasswordEditForm.tsx
- useTwoFactorAuthenticationNewForm.ts
- passwords
- persistentLayout.test.tsx
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- store_setting
- FileDropzone
- disable_two_factor
- useFocusOnPageChange.test.tsx
- Contraste sobre vidro no pior caso, com fallback sólido
- Card
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- application.html

## God Nodes (most connected - your core abstractions)
1. `vitest` - 134 edges
2. `react` - 132 edges
3. `react-i18next` - 119 edges
4. `DESIGN.md` - 104 edges
5. `@testing-library/react` - 102 edges
6. `Convenções de frontend (React/TypeScript)` - 97 edges
7. `Button()` - 94 edges
8. `lucide-react` - 64 edges
9. `docs/environment-setup.md` - 59 edges
10. `testing` - 58 edges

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

## Communities (350 total, 193 thin omitted)

### Community 0 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.07
Nodes (33): Acessibilidade é baseline obrigatório, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, FIELD_CONTROLS, sources (+25 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.12
Nodes (21): FilterPopover, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design viva no painel, docs/adapting-to-a-new-niche.md, Galeria de design acompanha o front, Convenção: filtro de lista usa FilterPopover (+13 more)

### Community 2 - "Sidebar.test.tsx"
Cohesion: 0.17
Nodes (13): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps (+5 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.06
Nodes (18): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+10 more)

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, forbidden, invalid_credentials, update (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (59): AdminsController, AdminPanel::BaseController, Card, ConfirmDialog (RadixAlertDialog), Dialog (RadixDialog), PageHeader, SaveBar, Sidebar (+51 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.09
Nodes (43): ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Chip de filtro com popover de opções marcáveis, Seções de formulário em vidro e barra de salvar, Fundo do painel em CSS com massas de cor, feixes, grão e vinheta, Changelog: fundo 3D Prisma em WebGL2 com fallbacks, Cartões de métrica com odômetro e atividade em linha do tempo, Troca de tema com revelação circular, useTheme (+35 more)

### Community 9 - "app_frontend_routes"
Cohesion: 0.08
Nodes (27): Pagination(), PaginationProps, ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, AdminRowActionsButtons(), AdminsIndex() (+19 more)

### Community 10 - "AuthLayout.tsx"
Cohesion: 0.13
Nodes (13): AuthLayout(), Banner(), BannerProps, banner, BannerEntry(), PasswordEdit(), PasswordNew(), SessionNew() (+5 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.08
Nodes (27): AdminSession, AuditEventFilters, DeleteAdminDialog, docs/roadmap/, admin-redesign-pending-features.md, admin-redesign-implementation-plan.md, downloadRecoveryCodesImage, downloadTextFile (+19 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.28
Nodes (14): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator(), DropdownMenuTrigger() (+6 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (9): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me, code-style-and-architecture, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha (+1 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.15
Nodes (14): Trocar o papel de um admin não gerava nenhum registro de auditoria, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+6 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.15
Nodes (16): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), Admin/Profile/Show (+8 more)

### Community 19 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1, react-dom@^19.3.1 (+12 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (47): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API) (+39 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "Changelog: Não lançado"
Cohesion: 0.08
Nodes (34): ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, BarActionContext, Não lançado: PRs #24–#117, painel admin completo, Changelog: autenticação de dois fatores obrigatória, Changelog (corrigido): admin sem 2FA não vê telas além do dashboard e perfil, Changelog: log de auditoria completo, Changelog (corrigido): sombra do cartão no tema escuro, Changelog: cabeçalho com fundo animado e ação condensada na barra (+26 more)

### Community 23 - "motion"
Cohesion: 0.23
Nodes (9): offsetFor(), SlideFade(), SlideFadeDirection, ToastProvider(), ToastProps, mockUseReducedMotion, renderToast(), entry() (+1 more)

### Community 24 - "routes.rb"
Cohesion: 0.25
Nodes (7): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Rails.application.routes.append num spec causava 404 só em CI, AdminPanel::AuthorizationTestController, AdminPanel::SessionsController, spec/controllers/concerns/admin_panel/authorization_spec.rb, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.14
Nodes (17): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+9 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.11
Nodes (18): Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], react/prop-types falso positivo com usePage().props, Todo Tree sem o binário ripgrep, Todo Tree com chave de configuração errada, userEvent.setup() substitui navigator.clipboard (+10 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.24
Nodes (16): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+8 more)

### Community 29 - "StatCard.tsx"
Cohesion: 0.14
Nodes (13): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone (+5 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "@hookform/resolvers"
Cohesion: 0.12
Nodes (14): AdminsNewFormValues, adminsNewSchema, PasswordRequestFormValues, passwordRequestSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, RolesNewFormValues, rolesNewSchema (+6 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.08
Nodes (32): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, StaggerGroup, StaggerItem, Telas Admins, Papéis e Auditoria (+24 more)

### Community 35 - "Registro de bugs (README)"
Cohesion: 0.15
Nodes (13): ADR 0015 - Organização de registro de bugs e changelog, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md, docs/bugs/two-factor-authentication.md (+5 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.13
Nodes (12): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms (+4 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Timeline.tsx"
Cohesion: 0.17
Nodes (13): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+5 more)

### Community 40 - "Current"
Cohesion: 0.11
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.10
Nodes (18): BarActionContext, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto, Layout recebe titleKey (chave de I18n tipada) em vez de title, entries (+10 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 46 - "Bug: Drawer de detalhe não devolvia o foco (#139)"
Cohesion: 0.29
Nodes (3): useRowDrawer(), Row, rows

### Community 47 - "Plano de implementação da reformulação do painel"
Cohesion: 0.11
Nodes (26): ADR 0035 - react-day-picker exceção ao radix, ADR 0041 - Auditoria de evento sem admin, ADR 0048, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Linha do ADR 0053 no índice (Aceito), Changelog: barra superior de 48px com versão v0.10 preview, Telas de acesso do painel (login, 2FA, senha), Cursor personalizado (ponto e anel) (+18 more)

### Community 48 - "SessionNewForm.tsx"
Cohesion: 0.39
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "Label"
Cohesion: 0.12
Nodes (20): FilterOption, FilterPopoverProps, Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label (+12 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.12
Nodes (23): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/ (+15 more)

### Community 55 - "lucide-react"
Cohesion: 0.12
Nodes (14): PageHeaderMetric, PageHeaderProps, PageHeaderVariant, QuickActions(), QuickActionsProps, EmptyState(), EmptyStateProps, emptyState (+6 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useTheme.ts"
Cohesion: 0.13
Nodes (23): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+15 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "vite.config.ts"
Cohesion: 0.13
Nodes (14): Versão única em package.json injetada como __APP_VERSION__ pelo Vite, *.test.tsx em app/frontend/pages vazava pro build, @inertiajs/vite, formatVersion, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6 (+6 more)

### Community 62 - "@inertiajs/react"
Cohesion: 0.09
Nodes (34): PageHeader(), pageHeader, BarActionContext, BarActionContextValue, useBarAction(), PanelLayout(), withPanelLayout(), directionOffset (+26 more)

### Community 63 - "react-hook-form"
Cohesion: 0.16
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+6 more)

### Community 64 - "auditEventColumns.tsx"
Cohesion: 0.22
Nodes (10): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+2 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "LightRibbons.tsx"
Cohesion: 0.11
Nodes (15): LightRibbons(), LightRibbonsProps, useIsVisible(), drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS (+7 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.19
Nodes (10): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências (+2 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.22
Nodes (7): ADR 0013, AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.09
Nodes (27): auditEventTypes, cli.pt-BR, generatePassword, i18n, i18next.d, SecureRandom, Padrão de nome de branch, Sem atribuição de IA (+19 more)

### Community 77 - "DataTable.tsx"
Cohesion: 0.13
Nodes (19): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+11 more)

### Community 78 - "Button"
Cohesion: 0.13
Nodes (20): Button(), FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, AdminsEditForm(), AdminsNewForm() (+12 more)

### Community 79 - "motion"
Cohesion: 0.13
Nodes (10): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion (+2 more)

### Community 80 - "inertia.tsx"
Cohesion: 0.14
Nodes (15): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+7 more)

### Community 81 - "DesignSystemGallery.tsx"
Cohesion: 0.23
Nodes (11): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries, designSystemGroups (+3 more)

### Community 82 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.28
Nodes (10): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+2 more)

### Community 91 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (19): DESIGN.md, MobileNav, New.test.tsx, SEARCH_DEBOUNCE_MS, Sidebar, SidebarBrand, SidebarItem, SidebarNav (+11 more)

### Community 92 - "DeleteAdminDialog.tsx"
Cohesion: 0.31
Nodes (6): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.14
Nodes (14): passwords_mailer, loading, messages, boot, password_too_long, reset, pt-BR, admin_panel (+6 more)

### Community 97 - "testing"
Cohesion: 0.05
Nodes (39): PasswordsMailer, StoreSetting, AdminAuthentication::VerifyTwoFactorCode, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados) (+31 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.32
Nodes (6): Breadcrumbs(), BreadcrumbsProps, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 100 - "usePanelLayout.ts"
Cohesion: 0.08
Nodes (29): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount, SidebarProps, adminNavigation (+21 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18next"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, i18next

### Community 105 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 106 - "dataEffects.test.tsx"
Cohesion: 0.29
Nodes (7): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), OdometerEntry(), VALUES

### Community 107 - "graphify-sync-docs"
Cohesion: 0.12
Nodes (43): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, graphify-out/cache/semantic, Agentes do projeto (README) (+35 more)

### Community 108 - "radix-ui"
Cohesion: 0.18
Nodes (8): DropdownMenuContentProps, DropdownMenuItemProps, dropdownMenuItem, DropdownMenuLabelProps, dropdownMenuLabel, DropdownMenuTriggerProps, DropdownMenuProps, radix-ui

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "DateRangePicker.tsx"
Cohesion: 0.23
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns (+1 more)

### Community 132 - "admin_scene_background_spec.rb"
Cohesion: 0.14
Nodes (9): SceneBackground, Superfícies de vidro com fallback sólido, Convenção: vidro só nos contêineres principais, nunca por item de lista, Vidro só em contêineres principais, SceneBackground sem filter: blur em tela cheia, Fundo WebGL trata perda de contexto, glass.css, PR-07 feat/glass-surfaces (+1 more)

### Community 134 - "setup.ts"
Cohesion: 0.15
Nodes (10): LightRibbons, ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, Popover, useMediaQuery, drawRibbons (lib/motion/ribbons.ts), Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants (+2 more)

### Community 135 - "vitest"
Cohesion: 0.06
Nodes (21): options, { routerPatchMock }, defaultProps, options, mockMobileViewport(), options, actors, { routerReloadMock } (+13 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 143 - "Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)"
Cohesion: 0.32
Nodes (7): Trocar de página leva foco ao main, AdminsController, AuthLayout, PanelLayout, useFocusOnPageChange, Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107), PanelLayout não exibia flash de notice/alert (#48)

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 148 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 159 - "Tooltip.tsx"
Cohesion: 0.25
Nodes (8): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, Tooltip(), TooltipProps, tooltipContent

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.07
Nodes (32): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+24 more)

### Community 172 - "Drawer.tsx"
Cohesion: 0.07
Nodes (31): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, Dialog(), DialogProps, dialogContent (+23 more)

### Community 174 - "Animação só por primitivos de components/motion"
Cohesion: 0.07
Nodes (27): GlowSurface, Magnetic, MotionProvider, MultiSelect, Odometer, ScaleFade, ShineSweep, SlideFade (+19 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.13
Nodes (15): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum (+7 more)

### Community 193 - "Avatar.tsx"
Cohesion: 0.23
Nodes (8): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns(), tailwind-variants

### Community 194 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "Badge"
Cohesion: 0.40
Nodes (5): Badge(), BadgeProps, badge, at(), TimelineEntry()

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 238 - "SegmentedControl.tsx"
Cohesion: 0.26
Nodes (9): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator(), PERIODS (+1 more)

### Community 239 - "useAdminsEditForm.ts"
Cohesion: 0.24
Nodes (8): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, Decisão

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react"
Cohesion: 0.05
Nodes (48): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), Skeleton(), SkeletonProps, skeleton (+40 more)

### Community 242 - "useMotionDisabled"
Cohesion: 0.12
Nodes (22): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, ShineSweep(), ShineSweepProps (+14 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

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

### Community 253 - "pr-self-review skill"
Cohesion: 0.17
Nodes (12): ADR 0010: Security practices as baseline, pr-self-review skill, Exportar com permissão e auditoria, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade (+4 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.13
Nodes (15): PasswordGenerator(), PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions (+7 more)

### Community 271 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.18
Nodes (11): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, rails_helper, Navegador Chromium (snap) pro Chrome DevTools MCP, Playwright/Chrome DevTools MCP: --executable-path chromium e --no-sandbox, headed, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite) (+3 more)

### Community 274 - "useProfileShowForm.ts"
Cohesion: 0.39
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 275 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.22
Nodes (6): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80), role_with()

### Community 276 - "Estados de carregamento: barra, skeleton, spinner, botão, tela inicial"
Cohesion: 0.20
Nodes (15): Skeleton, Spinner, Separator decorativo e Skeleton aria-hidden, styles/boot.css, _boot_screen.html.erb, Estados de carregamento com visual do sistema, Separator, Skeleton (+7 more)

### Community 278 - "support/rack_attack.rb"
Cohesion: 0.18
Nodes (6): rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, docs/bugs/testing-and-tooling.md, System spec usa helpers de spec/support/browser_helpers.rb, cache_store :null_store torna rack-attack no-op nos testes, Cache do Rack::Attack zerado antes de cada exemplo

### Community 279 - "Input"
Cohesion: 0.15
Nodes (13): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, card, Input(), InputProps, input (+5 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Skill close-step (fechar uma etapa)"
Cohesion: 0.24
Nodes (9): Skill close-step (fechar uma etapa), Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, Checklist: nenhum *.test.tsx em pages/, create-adr (+1 more)

### Community 283 - "barAction.test.tsx"
Cohesion: 0.25
Nodes (4): Callback, FakeIntersectionObserver, observers, jsdom sem IntersectionObserver nem inert

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 319 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 320 - "fonts.test.ts"
Cohesion: 0.25
Nodes (6): docs/bugs/infrastructure.md, Fontes Geist e Geist Mono self-hosted, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 322 - "PanelLayout.test.tsx"
Cohesion: 0.29
Nodes (3): defaultPage, MockPage, { routerDeleteMock, usePageMock }

### Community 324 - "AuthLayout.test.tsx"
Cohesion: 0.33
Nodes (5): MockPage, usePageMock, @testing-library/react não limpava o DOM entre exemplos, SharedProps, usePage().props.flash sempre undefined; flash é campo da página (#39)

### Community 328 - "rake.rb"
Cohesion: 0.40
Nodes (3): Rake task com exit/abort derrubava o RSpec, RakeTaskExited, Rake task com exit/abort derruba o RSpec

### Community 330 - "audit-logging"
Cohesion: 0.10
Nodes (23): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec (+15 more)

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.31
Nodes (5): PasswordEditForm(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 333 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.39
Nodes (4): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, useTwoFactorAuthenticationNewForm()

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 339 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 341 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 344 - "Card"
Cohesion: 0.12
Nodes (24): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, Card(), CardProps, DashboardShow() (+16 more)

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (8): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, name, on, pull_request, push, branches, CI bloqueia PR com doc sem extração; versão do graphify fixada

## Knowledge Gaps
- **311 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+306 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1210 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **193 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `admin_scene_background_spec.rb`, `DESIGN.md`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `Estados de carregamento: barra, skeleton, spinner, botão, tela inicial`, `Changelog: Não lançado`, `ActivityFeed.tsx`, `Tooltip.tsx`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0021 RBAC role and permission model`, `Drawer.tsx`, `Animação só por primitivos de components/motion`, `Plano de implementação da reformulação do painel`, `Label`, `@inertiajs/react`, `auditEventColumns.tsx`, `fonts.test.ts`, `eslint.config.mjs`, `CONTRIBUTING.md`, `inertia.tsx`, `Bugs: estrutura de código`, `testing`, `Topbar.tsx`, `usePanelLayout.ts`, `graphify-sync-docs`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `DESIGN.md` (e.g. with `DataTable` and `Borda de campo usa border-field`) actually correct?**
  _`DESIGN.md` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _311 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação` be split into smaller, more focused modules?**
  _Cohesion score 0.06923076923076923 - nodes in this community are weakly interconnected._
- **Why does `DESIGN.md` connect `DESIGN.md` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `admin_scene_background_spec.rb`, `Convenções de frontend (React/TypeScript)`, `AuthLayout.tsx`, `package.json`, `admin-redesign-pending-features.md`, `Estados de carregamento: barra, skeleton, spinner, botão, tela inicial`, `Changelog: Não lançado`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `Animação só por primitivos de components/motion`, `Plano de implementação da reformulação do painel`, `docs/adr/README.md - Índice de ADRs`, `useTheme.ts`, `@inertiajs/react`, `CONTRIBUTING.md`, `testing`, `Topbar.tsx`, `usePanelLayout.ts`, `useMotionDisabled`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `useDataTable.ts`, `Sidebar.test.tsx`, `DateRangePicker.tsx`, `setup.ts`, `Convenções de frontend (React/TypeScript)`, `SkipLink.tsx`, `app_frontend_routes`, `package.json`, `PasswordGenerator.tsx`, `UserMenu.tsx`, `motion`, `Input`, `ActivityFeed.tsx`, `barAction.test.tsx`, `Tabs.tsx`, `StatCard.tsx`, `Card.test.tsx`, `prism.test.tsx`, `Timeline.tsx`, `GlassEntry.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Drawer.tsx`, `Bug: Drawer de detalhe não devolvia o foco (#139)`, `Label`, `lucide-react`, `useTheme.ts`, `vite.config.ts`, `@inertiajs/react`, `auditEventColumns.tsx`, `Avatar.tsx`, `PanelLayout.test.tsx`, `Select.tsx`, `AuthLayout.test.tsx`, `LightRibbons.tsx`, `useTwoFactorRecoveryCodes.ts`, `fonts.test.ts`, `DataTable.tsx`, `Button`, `persistentLayout.test.tsx`, `inertia.tsx`, `motion`, `DesignSystemGallery.tsx`, `useFocusOnPageChange.test.tsx`, `Separator.tsx`, `Card`, `ActivityFeed.tsx`, `DeleteAdminDialog.tsx`, `Topbar.tsx`, `usePanelLayout.ts`, `Badge`, `dataEffects.test.tsx`, `react`, `useMotionDisabled`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._