# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 800 files · ~213,201 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3197 nodes · 6843 edges · 367 communities (152 shown, 215 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 187 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f1af87c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pr-self-review skill
- Reformulação do painel admin: plano de implementação
- Button
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- DESIGN.md
- Drawer.tsx
- vitest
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
- CLAUDE.md
- Label
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- app_frontend_routes
- compilerOptions
- Card.test.tsx
- Admin
- react
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Sidebar.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- navigation.types.ts
- Current
- AdminPanel::Authentication
- useMotionDisabled
- workers
- ADR 0021 RBAC role and permission model
- create
- @eslint/js
- Toast.tsx
- PanelLayout.test.tsx
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- useAuditEventFilters.ts
- docs/adr/README.md - Índice de ADRs
- Timeline.tsx
- Registro de bugs (README)
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- setup.ts
- @inertiajs/react
- FormField
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- ProgressBarEntry.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- DateRangePicker.tsx
- fieldBorder.test.ts
- scripts
- .update
- CONTRIBUTING.md
- .mcp.json
- FileDropzone.tsx
- Avatar.tsx
- useDataTable
- DataTable.types.ts
- Admins/Edit.test.tsx
- updates
- MobileNav.tsx
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- usePanelLayout.ts
- ActivityFeed.tsx
- inertia.test.tsx
- motion
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- ADR 0022 Test environment credentials committed
- useSidebarState.ts
- clear_solid_queue_finished_jobs
- i18n.ts
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Banner.tsx
- AdminRowActionsMenu.tsx
- graphify-sync-docs
- Topbar.test.tsx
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
- Changelog: Não lançado
- Popover.tsx
- StoreSettingsEditForm.tsx
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useFocusOnPageChange
- SpinnerEntry.tsx
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- GlassEntry.tsx
- Separator.tsx
- Itens que já existem e só são religados à interface nova
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- admin_responsive_layout_spec.rb
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- BrowserHelpers
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- admins
- lucide-react
- FilterPopover.tsx
- graph
- registry.ts
- AdminsNewForm.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- GradientBlob.test.tsx
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- .update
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
- PasswordGenerator.tsx
- roles
- two_factors
- DataTable.tsx
- loadingStyles.test.ts
- SaveBar.test.tsx
- radix-ui
- Input.tsx
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- sparkline.ts
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- on
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- react-i18next
- ActivityFeed
- AdminPanel::DesignSystemsController
- DropdownMenuContent.tsx
- @hookform/resolvers
- rack-attack é no-op em teste por :null_store
- AuditEventFilters.tsx
- Tooltip.tsx
- Trocar de página leva foco ao main
- SkipLink em layout com navegação
- PasswordEditForm.tsx
- destroy
- ApplicationController
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- FileDropzone
- passwords
- Contraste sobre vidro no pior caso, com fallback sólido
- store_setting
- Rake task com exit/abort derrubava o RSpec
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- Pagination.tsx
- application.html
- no-comments-in-components.test.ts
- PanelLayout/AuthLayout remontam a cada troca de página
- Array vazio via router.reload some dos params (qs)
- window.matchMedia ausente no jsdom quebrava Popover
- .rubocop.yml
- mockMobileViewport
- userEvent.setup() substitui navigator.clipboard
- vi.mock com variável externa no factory quebrava (ReferenceError)
- eslint@9.39.5
- globals
- prettier@^3.9.10
- prettier-plugin-tailwindcss@^0.8.1
- @vitest/coverage-v8@^5.0.5

## God Nodes (most connected - your core abstractions)
1. `vitest` - 126 edges
2. `react` - 125 edges
3. `react-i18next` - 115 edges
4. `@testing-library/react` - 98 edges
5. `Button()` - 92 edges
6. `Convenções de frontend (React/TypeScript)` - 79 edges
7. `docs/adr/README.md - Índice de ADRs` - 60 edges
8. `docs/environment-setup.md` - 59 edges
9. `lucide-react` - 58 edges
10. `@testing-library/user-event` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `filterNavigation()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/filterNavigation.ts

## Import Cycles
- None detected.

## Communities (367 total, 215 thin omitted)

### Community 0 - "pr-self-review skill"
Cohesion: 0.11
Nodes (19): Skill close-step (fechar uma etapa), pr-self-review skill, Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, Checklist: arquitetura (+11 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.08
Nodes (29): Separator decorativo e Skeleton aria-hidden, ADR 0041 - Exclusão de conta de admin, PageHeader, SceneBackground, Separator, Skeleton, StatCard, Reformulação do painel admin: plano de implementação (+21 more)

### Community 2 - "Button"
Cohesion: 0.17
Nodes (12): ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, AdminRowActionsButtons(), AdminsIndex(), RoleRowActionsButton(), RolesIndex() (+4 more)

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
Cohesion: 0.07
Nodes (25): ADR 0020, ADR 0031, Superfície de vidro em cartões, popovers, menus, diálogos e gaveta, Paleta do painel renovada, Troca de tema com revelação circular, ConfirmDialog, Tokens de cor com contraste medido por teste, Vidro: surface translúcida + backdrop-filter, só em contêineres principais (+17 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.10
Nodes (34): Seções de formulário em vidro e barra de salvar, Efeitos de movimento na galeria: brilho, inclinação, botão magnético, Odômetro, mini-gráfico, fitas de luz e entrada escalonada na galeria, Cartões de métrica com odômetro, brilho e inclinação 3D, estados vazio/carregando/erro; atividade como linha do tempo, ThemeToggle, useTheme, Contador animado expõe só o valor final ao leitor de tela, Princípio: dado real ou nada (+26 more)

### Community 9 - "Drawer.tsx"
Cohesion: 0.05
Nodes (32): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+24 more)

### Community 10 - "vitest"
Cohesion: 0.08
Nodes (14): { routerPatchMock }, defaultProps, options, options, { routerReloadMock }, baseProps, { routerPatchMock }, { routerPostMock } (+6 more)

### Community 11 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint-config-prettier@^10.1.8, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1 (+35 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.11
Nodes (27): Acessibilidade é baseline obrigatório, ADR 0017, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0028, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, docs/roadmap/, admin-redesign-pending-features.md (+19 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.22
Nodes (16): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuLabelProps, dropdownMenuLabel, DropdownMenuSeparator() (+8 more)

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
Cohesion: 0.14
Nodes (17): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+9 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+22 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (42): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+34 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "CLAUDE.md"
Cohesion: 0.23
Nodes (10): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, README.md (+2 more)

### Community 23 - "Label"
Cohesion: 0.11
Nodes (22): FormSection(), FormSectionProps, Checkbox(), CheckboxProps, checkbox, Input(), Label(), LabelProps (+14 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (21): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51) (+13 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.17
Nodes (12): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity() (+4 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.12
Nodes (15): Teste da galeria estourava 5s só na suíte completa, markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], Rails.application.routes.append num spec causava 404 só em CI, *.test.tsx em app/frontend/pages vazava pro build, Todo Tree sem o binário ripgrep, Todo Tree com chave de configuração errada, @inertiajs/vite (+7 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.10
Nodes (29): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+21 more)

### Community 29 - "app_frontend_routes"
Cohesion: 0.09
Nodes (13): ProfileShowFormValues, profileShowSchema, roles, { routerPostMock }, { routerPatchMock }, { routerPatchMock, routerDeleteMock }, permissions, role (+5 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "react"
Cohesion: 0.08
Nodes (24): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Odometer(), OdometerProps, Sparkline() (+16 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.08
Nodes (34): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria (+26 more)

### Community 35 - "Sidebar.tsx"
Cohesion: 0.21
Nodes (11): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem, SidebarNav(), Sidebar() (+3 more)

### Community 36 - "audit-logging"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "navigation.types.ts"
Cohesion: 0.23
Nodes (10): MobileNavProps, SidebarNavProps, SidebarProps, findActiveNavItem(), matches(), pathOf(), ActiveNavItem, NavItem (+2 more)

### Community 40 - "Current"
Cohesion: 0.09
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "useMotionDisabled"
Cohesion: 0.09
Nodes (29): GlowSurface(), follow(), GlowSurfaceProps, LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, Magnetic() (+21 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "create"
Cohesion: 0.06
Nodes (31): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+23 more)

### Community 47 - "Toast.tsx"
Cohesion: 0.21
Nodes (11): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+3 more)

### Community 48 - "PanelLayout.test.tsx"
Cohesion: 0.25
Nodes (4): defaultPage, MockPage, { routerDeleteMock, usePageMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.14
Nodes (19): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design (renderiza componentes reais), docs/adapting-to-a-new-niche.md, Galeria de design acompanha o front no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria (+11 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.10
Nodes (29): AdminSession, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão, ADR 0019 - Frontend component hierarchy and file organization, ADR 0022 - Credentials de teste comitadas, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0024 - AuditEvent distingue ator de sujeito, ADR 0025 - Page logic extraction (+21 more)

### Community 55 - "Timeline.tsx"
Cohesion: 0.15
Nodes (15): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+7 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useTheme.ts"
Cohesion: 0.08
Nodes (36): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+28 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "setup.ts"
Cohesion: 0.18
Nodes (7): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, MockPage, usePageMock, ResizeObserverStub, @testing-library/react não limpava o DOM entre exemplos, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 62 - "@inertiajs/react"
Cohesion: 0.11
Nodes (32): PageHeader(), PageHeaderProps, Pagination(), PanelLayout(), QuickActions(), QuickActionsProps, directionOffset, Reveal() (+24 more)

### Community 63 - "FormField"
Cohesion: 0.20
Nodes (10): FormField(), FormFieldProps, DemoValues, FormFieldEntry(), SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm() (+2 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.23
Nodes (11): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, AdminsEditForm() (+3 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "ProgressBarEntry.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.14
Nodes (14): AdminsEditFormValues, adminsEditSchema, AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps (+6 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "DateRangePicker.tsx"
Cohesion: 0.19
Nodes (10): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+2 more)

### Community 73 - "fieldBorder.test.ts"
Cohesion: 0.25
Nodes (7): FIELD_CONTROLS, sources, Bug: borda de campo abaixo de 3:1 (#120), Borda dos campos com contraste mínimo 3:1, docs/bugs/accessibility.md, Convenção: borda de campo usa border-field, nunca border-line-strong, tokens.css

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.06
Nodes (47): ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, CHANGELOG.md, Não lançado: PRs #24–#117, painel admin completo (+39 more)

### Community 77 - ".mcp.json"
Cohesion: 0.12
Nodes (19): ADR 0011: Tidewave MCP for debugging, Playwright/Chrome DevTools MCP: --executable-path chromium e --no-sandbox, headed, MCP servers: configuração do .mcp.json, MCP GitHub via Docker com GITHUB_PAT, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN (+11 more)

### Community 78 - "FileDropzone.tsx"
Cohesion: 0.19
Nodes (9): FileDropzone role=presentation, FieldError(), FieldErrorProps, fieldError, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps (+1 more)

### Community 79 - "Avatar.tsx"
Cohesion: 0.24
Nodes (7): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

### Community 80 - "useDataTable"
Cohesion: 0.67
Nodes (6): useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort(), reload()

### Community 81 - "DataTable.types.ts"
Cohesion: 0.11
Nodes (18): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection (+10 more)

### Community 82 - "Admins/Edit.test.tsx"
Cohesion: 0.15
Nodes (7): { routerDeleteMock }, admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "MobileNav.tsx"
Cohesion: 0.48
Nodes (4): MobileNav(), mobileNav, renderMobileNav(), sections

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "usePanelLayout.ts"
Cohesion: 0.21
Nodes (8): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), filterNavigation(), Hook, Layout(), { usePageMock }

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.16
Nodes (19): FILTERABLE_EVENT_TYPES, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon() (+11 more)

### Community 91 - "inertia.test.tsx"
Cohesion: 0.20
Nodes (6): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp

### Community 92 - "motion"
Cohesion: 0.22
Nodes (10): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, ITEMS, StaggerBlurEntry(), mockUseReducedMotion (+2 more)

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
Cohesion: 0.08
Nodes (20): sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Convenção dizia que PanelLayout/AuthLayout persistem, mas remontam (#107), Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, PasswordsMailer, rack_attack (+12 more)

### Community 98 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 100 - "useSidebarState.ts"
Cohesion: 0.21
Nodes (10): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed(), 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto (+2 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18n.ts"
Cohesion: 0.47
Nodes (3): ptBR, i18next, CustomTypeOptions

### Community 105 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 106 - "AdminRowActionsMenu.tsx"
Cohesion: 0.31
Nodes (6): DeleteAdminDialog(), useAdminRowActions(), useDeleteAdminForm(), AdminRow, AdminsIndexProps, renderDialog()

### Community 107 - "graphify-sync-docs"
Cohesion: 0.18
Nodes (33): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+25 more)

### Community 108 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "Changelog: Não lançado"
Cohesion: 0.09
Nodes (23): Skeleton, CHANGELOG.md, Controles com visual novo e interruptor, Chip de filtro e popover de opções marcáveis (galeria), Painel no celular sem rolagem horizontal com e-mail longo, Estados de carregamento do painel, Busca das listas espera parar de digitar, Abas com traço deslizante e controle segmentado (+15 more)

### Community 134 - "Popover.tsx"
Cohesion: 0.42
Nodes (5): Popover(), PopoverProps, popoverContent, popoverScrollArea, PopoverEntry()

### Community 135 - "StoreSettingsEditForm.tsx"
Cohesion: 0.36
Nodes (7): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm()

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "SpinnerEntry.tsx"
Cohesion: 0.50
Nodes (4): Spinner(), SpinnerProps, spinner, tailwind-variants

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.09
Nodes (30): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+22 more)

### Community 172 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 174 - "Itens que já existem e só são religados à interface nova"
Cohesion: 0.15
Nodes (12): AuditEventFilters, DeleteAdminDialog, StoreSetting, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0042 - Papel owner sempre tem toda permissão existente, Bug: opções do gerador de senha sem fieldset (#56), downloadRecoveryCodesImage (+4 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum (+5 more)

### Community 193 - "admin_responsive_layout_spec.rb"
Cohesion: 0.33
Nodes (3): react/prop-types falso positivo com usePage().props, PanelLayout, PR-14 PanelLayout com vidro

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

### Community 235 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 238 - "lucide-react"
Cohesion: 0.18
Nodes (6): adminNavigation, quickActions, filterQuickActions(), QuickAction, actions, lucide-react

### Community 239 - "FilterPopover.tsx"
Cohesion: 0.19
Nodes (9): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, Harness() (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.08
Nodes (48): Button(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+40 more)

### Community 242 - "AdminsNewForm.tsx"
Cohesion: 0.22
Nodes (8): AdminsNewForm(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewFormValues, adminsNewSchema, AdminsNewProps, RoleOption, useAdminsNewForm()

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

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 271 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 274 - "DataTable.tsx"
Cohesion: 0.15
Nodes (14): DataTable(), dataTable, EmptyState(), EmptyStateProps, emptyState, Skeleton(), SkeletonProps, skeleton (+6 more)

### Community 275 - "loadingStyles.test.ts"
Cohesion: 0.14
Nodes (5): sources, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 276 - "SaveBar.test.tsx"
Cohesion: 0.67
Nodes (3): SaveBar(), SaveBarProps, renderBar()

### Community 278 - "radix-ui"
Cohesion: 0.19
Nodes (9): DropdownMenuItemProps, dropdownMenuItem, DropdownMenuTriggerProps, DropdownMenuProps, Switch(), SwitchProps, switchRoot, switchThumb (+1 more)

### Community 279 - "Input.tsx"
Cohesion: 0.47
Nodes (3): InputProps, input, Bug: borda de campo inválido com contraste insuficiente (#56)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "sparkline.ts"
Cohesion: 0.40
Nodes (3): buildSparkline(), SparklineGeometry, SparklineOptions

### Community 284 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.33
Nodes (4): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout

### Community 287 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 319 - "react-i18next"
Cohesion: 0.13
Nodes (15): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, PasswordNewForm(), PasswordNew(), usePasswordNewForm(), SessionNew() (+7 more)

### Community 320 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 324 - "@hookform/resolvers"
Cohesion: 0.12
Nodes (14): DeleteAdminFormValues, deleteAdminSchema, PasswordRequestFormValues, passwordRequestSchema, RolesNewFormValues, rolesNewSchema, TwoFactorNewFormValues, twoFactorNewSchema (+6 more)

### Community 327 - "AuditEventFilters.tsx"
Cohesion: 0.23
Nodes (8): Badge(), BadgeProps, badge, MultiSelect(), AuditEventFilters(), AuditEventFiltersProps, AuditActor, actors

### Community 328 - "Tooltip.tsx"
Cohesion: 0.47
Nodes (3): Tooltip só complementa nome acessível, TooltipProps, tooltipContent

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 333 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 339 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 341 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 344 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 353 - "PanelLayout/AuthLayout remontam a cada troca de página"
Cohesion: 0.67
Nodes (3): AuthLayout, PanelLayout/AuthLayout remontam a cada troca de página, PanelLayout

### Community 354 - "Array vazio via router.reload some dos params (qs)"
Cohesion: 0.67
Nodes (3): Array vazio via router.reload some dos params (qs), AdminPanel::DashboardsController, AuditEvents::RecentActivity

### Community 355 - "window.matchMedia ausente no jsdom quebrava Popover"
Cohesion: 0.67
Nodes (3): window.matchMedia ausente no jsdom quebrava Popover, Popover, useMediaQuery

## Knowledge Gaps
- **259 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+254 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1132 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **215 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Reformulação do painel admin: plano de implementação`, `Changelog: Não lançado`, `Popover.tsx`, `DESIGN.md`, `admin-redesign-pending-features.md`, `docs/environment-setup.md`, `Label`, `Bugs: estrutura de código`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `ADR 0021 RBAC role and permission model`, `Itens que já existem e só são religados à interface nova`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `docs/adr/README.md - Índice de ADRs`, `setup.ts`, `@inertiajs/react`, `admin_responsive_layout_spec.rb`, `Tooltip.tsx`, `fieldBorder.test.ts`, `CONTRIBUTING.md`, `inertia.test.tsx`, `no-comments-in-components.test.ts`, `testing`, `PanelLayout/AuthLayout remontam a cada troca de página`, `Topbar.test.tsx`, `lucide-react`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _259 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pr-self-review skill` be split into smaller, more focused modules?**
  _Cohesion score 0.11052631578947368 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `useSidebarState.ts` to `useTheme.ts`, `.update`, `navigation.types.ts`, `usePanelLayout.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.0812807881773399 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Button`, `Popover.tsx`, `SkipLink.tsx`, `Drawer.tsx`, `vitest`, `package.json`, `PasswordGenerator.tsx`, `UserMenu.tsx`, `DataTable.tsx`, `dependencies`, `radix-ui`, `Label`, `Input.tsx`, `Tabs.tsx`, `Card.test.tsx`, `useMotionDisabled`, `Separator.tsx`, `Toast.tsx`, `useAuditEventFilters.ts`, `Timeline.tsx`, `useTheme.ts`, `@inertiajs/react`, `react-i18next`, `FormField`, `DropdownMenuContent.tsx`, `Select.tsx`, `ProgressBarEntry.tsx`, `useTwoFactorRecoveryCodes.ts`, `AuditEventFilters.tsx`, `Tooltip.tsx`, `DateRangePicker.tsx`, `FileDropzone.tsx`, `DataTable.types.ts`, `MobileNav.tsx`, `usePanelLayout.ts`, `ActivityFeed.tsx`, `inertia.test.tsx`, `motion`, `useSidebarState.ts`, `Banner.tsx`, `AdminRowActionsMenu.tsx`, `Topbar.test.tsx`, `FilterPopover.tsx`, `registry.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._