# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3182 nodes · 6858 edges · 355 communities (158 shown, 197 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 200 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `86bad2f3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pr-self-review skill
- Reformulação do painel admin: plano de implementação
- Admins/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- Changelog: Não lançado
- Popover.tsx
- vitest
- package.json
- admin_routes_spec
- admin-redesign-pending-features.md
- radix-ui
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
- PanelLayout.test.tsx
- compilerOptions
- Card.test.tsx
- Admin
- Sparkline.tsx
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
- eslint.config.mjs
- Toast.tsx
- adminNavigation.ts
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
- SessionNewForm.tsx
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- inertia.test.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- DateRangePicker.tsx
- DESIGN.md
- scripts
- .update
- CONTRIBUTING.md
- Card
- FileDropzone.tsx
- FormField
- AdminPanel::TwoFactorsController
- DataTable.types.ts
- Dialog.tsx
- updates
- MobileNav.tsx
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- usePanelLayout.ts
- ActivityFeed.tsx
- DesignSystemGallery.tsx
- motion
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- ADR 0022 Test environment credentials committed
- useSidebarState.ts
- clear_solid_queue_finished_jobs
- i18next
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Banner.tsx
- AdminRowActionsButtons.tsx
- graphify-sync-docs
- SegmentedControl.tsx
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
- Estados de carregamento (progress, skeleton, spinner, botão, boot screen)
- registry.ts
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
- disable_two_factor
- GlassEntry.tsx
- TimeInput.tsx
- docs/bugs/accessibility.md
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
- QuickActions.tsx
- FilterPopover.tsx
- graph
- GalleryExample
- AdminsEditForm.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- Skill close-step (fechar uma etapa)
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- useRowDrawer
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
- Skeleton
- loadingStyles.test.ts
- Button
- verification_admin
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- SidebarItem.tsx
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- on
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- react-i18next
- ActivityFeed.tsx
- AdminPanel::DesignSystemsController
- AuditEventFilters.tsx
- @hookform/resolvers
- rack-attack é no-op em teste por :null_store
- Badge
- useProfileShowForm.ts
- Trocar de página leva foco ao main
- SkipLink em layout com navegação
- PasswordEditForm.tsx
- destroy
- useFocusOnPageChange.test.tsx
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
- AuthLayout.test.tsx
- application.html
- Array vazio via router.reload some dos params (qs)

## God Nodes (most connected - your core abstractions)
1. `vitest` - 126 edges
2. `react` - 126 edges
3. `react-i18next` - 116 edges
4. `@testing-library/react` - 98 edges
5. `Button()` - 92 edges
6. `Convenções de frontend (React/TypeScript)` - 77 edges
7. `docs/adr/README.md - Índice de ADRs` - 60 edges
8. `DESIGN.md` - 60 edges
9. `lucide-react` - 59 edges
10. `docs/environment-setup.md` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Decisão` --references--> `AuditEvent`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/audit_event.rb
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Contexto` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts

## Import Cycles
- None detected.

## Communities (355 total, 197 thin omitted)

### Community 0 - "pr-self-review skill"
Cohesion: 0.12
Nodes (17): ADR 0010: Security practices as baseline, pr-self-review skill, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Exportar com permissão e auditoria, Checklist: arquitetura, Checklist: bugs e changelog (+9 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.08
Nodes (31): Separator decorativo e Skeleton aria-hidden, ADR 0041 - Exclusão de conta de admin, DataTable, PageHeader, SceneBackground, Separator, Skeleton, StatCard (+23 more)

### Community 2 - "Admins/Index.tsx"
Cohesion: 0.12
Nodes (22): Pagination(), PaginationProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), useDataTable(), cancelPendingSearch() (+14 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.05
Nodes (19): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+11 more)

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, forbidden, invalid_credentials, update (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.10
Nodes (13): ADR 0019 - Frontend component hierarchy and file organization, sources, Troca de tema com revelação circular, Troca de tema por revelação circular (View Transitions), Convenções de frontend (React/TypeScript), Ler DESIGN.md antes de qualquer mudança visual, Flash do Inertia via usePage().flash, não props.flash, Medidas dos controles de formulário (+5 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "Changelog: Não lançado"
Cohesion: 0.09
Nodes (25): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, Não lançado: PRs #24–#117, painel admin completo, Corrigido: admin sem 2FA só vê dashboard e perfil, Excluir admin com reautenticação e motivo, Chip de filtro e popover de opções marcáveis (galeria), Corrigido: foco volta à linha ao fechar o detalhe, Seções de formulário em vidro e barra de salvar (+17 more)

### Community 9 - "Popover.tsx"
Cohesion: 0.10
Nodes (18): Tooltip só complementa nome acessível, ScaleFade(), Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, Popover() (+10 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (20): options, { routerPatchMock }, mockUseReducedMotion, defaultProps, fakeRegister, options, options, baseProps (+12 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (39): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+31 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.07
Nodes (36): AdminSession, AuditEventFilters, DeleteAdminDialog, StoreSetting, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", ADR 0042 - Papel owner sempre tem toda permissão existente (+28 more)

### Community 14 - "radix-ui"
Cohesion: 0.06
Nodes (40): Avatar: contêiner é a imagem acessível, Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar() (+32 more)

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
Cohesion: 0.08
Nodes (26): dependencies, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+18 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (50): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, rails_helper, docs/environment-setup.md, Vitest devolve string vazia para import de .css (liberar em test.css.include), Pacotes de sistema apt (build-essential, libpq-dev, postgresql) (+42 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "CLAUDE.md"
Cohesion: 0.20
Nodes (11): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, CHANGELOG.md, docs-writer agent, docs/adapting-to-a-new-niche.md (+3 more)

### Community 23 - "Label"
Cohesion: 0.14
Nodes (19): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelectOption, MultiSelectProps (+11 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (22): Gotcha: jsdom não aplica media query; testes verificam estrutura, não visibilidade, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39) (+14 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.23
Nodes (9): ActivityData, ActivityEvent, DashboardShowProps, DashboardStats, activity(), event(), openFilters(), openTypeFilter() (+1 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.10
Nodes (19): Teste da galeria estourava 5s só na suíte completa, markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], Rails.application.routes.append num spec causava 404 só em CI, *.test.tsx em app/frontend/pages vazava pro build, Todo Tree sem o binário ripgrep, Todo Tree com chave de configuração errada, userEvent.setup() substitui navigator.clipboard (+11 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.25
Nodes (15): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+7 more)

### Community 29 - "PanelLayout.test.tsx"
Cohesion: 0.15
Nodes (5): defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPatchMock, routerDeleteMock }, { routerPostMock }

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Sparkline.tsx"
Cohesion: 0.12
Nodes (13): StatCardDelta, StatCardProps, StatCardTrend, SparklineProps, SparklineTone, toneClass, useIsVisible(), buildSparkline() (+5 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.11
Nodes (23): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+15 more)

### Community 35 - "Sidebar.tsx"
Cohesion: 0.24
Nodes (11): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps, Sidebar(), sidebar (+3 more)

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
Cohesion: 0.29
Nodes (8): MobileNavProps, SidebarNavProps, SidebarAccount, SidebarProps, ActiveNavItem, NavCountKey, NavItem, NavSection

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission() (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "useMotionDisabled"
Cohesion: 0.07
Nodes (37): deltaTone, StatCard(), GlowSurface(), follow(), GlowSurfaceProps, LightRibbons(), LightRibbonsProps, RibbonLayer() (+29 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "Toast.tsx"
Cohesion: 0.21
Nodes (11): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+3 more)

### Community 48 - "adminNavigation.ts"
Cohesion: 0.10
Nodes (28): ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, adminNavigation, Painel admin com novo layout: sidebar recolhível e topbar, Corrigido: barra horizontal na sidebar ao expandir, Menu lateral renovado: busca ⌘K desabilitada, contadores, pílula, usuário no rodapé, Corrigido: tooltip da sidebar preso na tela, Sidebar, SidebarItem (+20 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.17
Nodes (17): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design (renderiza componentes reais), Galeria de design acompanha o front, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050) (+9 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.12
Nodes (24): ADR 0003: Fully custom admin, no page builder, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0013 - Autenticação de admin e audit logging, ADR 0014 - pt-BR como locale padrão, ADR 0022 - Credentials de teste comitadas, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0024 - AuditEvent distingue ator de sujeito, ADR 0025 - Page logic extraction (+16 more)

### Community 55 - "Timeline.tsx"
Cohesion: 0.17
Nodes (13): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+5 more)

### Community 56 - "Registro de bugs (README)"
Cohesion: 0.25
Nodes (7): ADR 0015 - Organização de registro de bugs e changelog, ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, Registro de bugs (README), Ler o índice de bugs antes de trabalho não trivial, Template de entrada de bug (O que aconteceu / Causa raiz / ...), Todo bug corrigido ganha entrada em docs/bugs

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

### Community 61 - "setup.ts"
Cohesion: 0.22
Nodes (6): ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, Popover, useMediaQuery, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 62 - "@inertiajs/react"
Cohesion: 0.11
Nodes (28): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, Link() (+20 more)

### Community 63 - "SessionNewForm.tsx"
Cohesion: 0.39
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.18
Nodes (13): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, AdminsNewForm() (+5 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "inertia.test.tsx"
Cohesion: 0.14
Nodes (15): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+7 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.17
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "DateRangePicker.tsx"
Cohesion: 0.27
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns (+1 more)

### Community 73 - "DESIGN.md"
Cohesion: 0.11
Nodes (30): Acessibilidade é baseline obrigatório, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, FIELD_CONTROLS, sources (+22 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.07
Nodes (36): ADR 0001 - Record architecture decisions, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Skill create-adr, auditEventTypes, cli.pt-BR (+28 more)

### Community 77 - "Card"
Cohesion: 0.15
Nodes (14): QuickActions(), StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, Card(), CardProps, DashboardShow() (+6 more)

### Community 78 - "FileDropzone.tsx"
Cohesion: 0.26
Nodes (7): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry()

### Community 79 - "FormField"
Cohesion: 0.16
Nodes (14): FormField(), FormFieldProps, DemoValues, FormFieldEntry(), PasswordNewForm(), usePasswordNewForm(), DisableTwoFactorForm(), useDisableTwoFactorForm() (+6 more)

### Community 80 - "AdminPanel::TwoFactorsController"
Cohesion: 0.18
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 81 - "DataTable.types.ts"
Cohesion: 0.09
Nodes (24): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection (+16 more)

### Community 82 - "Dialog.tsx"
Cohesion: 0.13
Nodes (15): Dialog(), DialogProps, dialogContent, dialogOverlay, DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema (+7 more)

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
Cohesion: 0.25
Nodes (9): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), filterNavigation(), findActiveNavItem(), matches(), pathOf() (+1 more)

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.22
Nodes (14): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+6 more)

### Community 91 - "DesignSystemGallery.tsx"
Cohesion: 0.29
Nodes (9): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), DesignSystemEntry, DesignSystemGroup (+1 more)

### Community 92 - "motion"
Cohesion: 0.14
Nodes (8): GradientBlob(), GradientBlobProps, StaggerElement, mockUseReducedMotion, movement, mockUseReducedMotion, mockUseReducedMotion, motion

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
Nodes (20): sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, PasswordsMailer, rack_attack, test (+12 more)

### Community 98 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 100 - "useSidebarState.ts"
Cohesion: 0.21
Nodes (10): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed(), 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto (+2 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18next"
Cohesion: 0.22
Nodes (7): emailOrFallback(), getAuditEventDescription(), ptBR, t, i18next, CustomTypeOptions, i18next

### Community 105 - "Banner.tsx"
Cohesion: 0.27
Nodes (6): Banner(), BannerProps, banner, tooltipContent, BannerEntry(), tailwind-variants

### Community 106 - "AdminRowActionsButtons.tsx"
Cohesion: 0.16
Nodes (6): useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }, { routerReloadMock, routerPostMock, usePageMock }

### Community 107 - "graphify-sync-docs"
Cohesion: 0.17
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+26 more)

### Community 108 - "SegmentedControl.tsx"
Cohesion: 0.35
Nodes (7): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "Estados de carregamento (progress, skeleton, spinner, botão, boot screen)"
Cohesion: 0.40
Nodes (5): Skeleton, Estados de carregamento do painel, Estados de carregamento (progress, skeleton, spinner, botão, boot screen), Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-, Carregamento e troca de tema

### Community 134 - "registry.ts"
Cohesion: 0.22
Nodes (7): DrawerEntry(), PopoverEntry(), BootScreenEntry(), MagneticEntry(), ShineSweepEntry(), designSystemEntries, designSystemGroups

### Community 135 - "StoreSettingsEditForm.tsx"
Cohesion: 0.29
Nodes (8): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm(), react-hook-form

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "SpinnerEntry.tsx"
Cohesion: 0.42
Nodes (5): Spinner(), SpinnerProps, spinner, sizes, SpinnerEntry()

### Community 159 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.12
Nodes (21): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+13 more)

### Community 172 - "TimeInput.tsx"
Cohesion: 0.29
Nodes (6): HOURS, MINUTES, parseValue(), TimeInput(), TimeInputProps, TimeInputEntry()

### Community 174 - "docs/bugs/accessibility.md"
Cohesion: 0.14
Nodes (11): MultiSelect, ScaleFade, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56), Bug: borda de campo inválido com contraste insuficiente (#56) (+3 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.13
Nodes (15): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum (+7 more)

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

### Community 238 - "QuickActions.tsx"
Cohesion: 0.17
Nodes (9): QuickActionsProps, EmptyState(), EmptyStateProps, emptyState, quickActions, filterQuickActions(), QuickAction, EmptyStateEntry() (+1 more)

### Community 239 - "FilterPopover.tsx"
Cohesion: 0.23
Nodes (9): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry() (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "GalleryExample"
Cohesion: 0.10
Nodes (28): GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry(), sizes (+20 more)

### Community 242 - "AdminsEditForm.tsx"
Cohesion: 0.16
Nodes (12): FieldError(), FieldErrorProps, fieldError, AdminsEditForm(), AdminsEditFormValues, adminsEditSchema, AdminsEditProps, ResetTwoFactorButtonProps (+4 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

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

### Community 253 - "Skill close-step (fechar uma etapa)"
Cohesion: 0.24
Nodes (9): Skill close-step (fechar uma etapa), Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, Checklist: nenhum *.test.tsx em pages/, create-adr (+1 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "useRowDrawer"
Cohesion: 0.29
Nodes (3): useRowDrawer(), Row, rows

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 271 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 274 - "Skeleton"
Cohesion: 0.35
Nodes (6): Skeleton(), SkeletonProps, skeleton, SkeletonEntry(), SkeletonLayoutEntry(), STATS

### Community 275 - "loadingStyles.test.ts"
Cohesion: 0.14
Nodes (5): sources, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 276 - "Button"
Cohesion: 0.14
Nodes (15): SaveBar(), SaveBarProps, Button(), ButtonProps, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+7 more)

### Community 278 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 279 - "Input"
Cohesion: 0.20
Nodes (9): FormSection(), FormSectionProps, card, Input(), InputProps, input, FormSectionEntry(), FIELDS (+1 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 283 - "SidebarItem.tsx"
Cohesion: 0.52
Nodes (4): SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount

### Community 284 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.33
Nodes (4): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout

### Community 287 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 319 - "react-i18next"
Cohesion: 0.21
Nodes (10): AuthLayout(), GradientBackdrop(), SessionNew(), TwoFactorAuthenticationNew(), @inertiajs/core, InertiaConfig, FlashData, SharedProps (+2 more)

### Community 320 - "ActivityFeed.tsx"
Cohesion: 0.24
Nodes (9): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityFeedProps, MultiSelect() (+1 more)

### Community 322 - "AuditEventFilters.tsx"
Cohesion: 0.48
Nodes (4): AuditEventRecord, AuditEventFiltersProps, AuditActor, AuditEventsIndexProps

### Community 324 - "@hookform/resolvers"
Cohesion: 0.14
Nodes (12): PasswordRequestFormValues, passwordRequestSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, RolesNewFormValues, rolesNewSchema, TwoFactorFormValues, twoFactorSchema (+4 more)

### Community 327 - "Badge"
Cohesion: 0.40
Nodes (5): Badge(), BadgeProps, badge, at(), TimelineEntry()

### Community 328 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 333 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 335 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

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

### Community 350 - "AuthLayout.test.tsx"
Cohesion: 0.50
Nodes (3): MockPage, usePageMock, @testing-library/react não limpava o DOM entre exemplos

### Community 354 - "Array vazio via router.reload some dos params (qs)"
Cohesion: 0.67
Nodes (3): Array vazio via router.reload some dos params (qs), AdminPanel::DashboardsController, AuditEvents::RecentActivity

## Knowledge Gaps
- **241 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `ADR-0029` (+236 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1116 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **197 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `pr-self-review skill`, `Reformulação do painel admin: plano de implementação`, `Estados de carregamento (progress, skeleton, spinner, botão, boot screen)`, `Changelog: Não lançado`, `Popover.tsx`, `admin-redesign-pending-features.md`, `radix-ui`, `Label`, `Bugs: estrutura de código`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `ADR 0021 RBAC role and permission model`, `docs/bugs/accessibility.md`, `eslint.config.mjs`, `adminNavigation.ts`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `docs/adr/README.md - Índice de ADRs`, `@inertiajs/react`, `react-i18next`, `admin_responsive_layout_spec.rb`, `inertia.test.tsx`, `DESIGN.md`, `CONTRIBUTING.md`, `testing`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _241 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pr-self-review skill` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `useSidebarState.ts` to `useTheme.ts`, `.update`, `usePanelLayout.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.07526881720430108 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useMotionDisabled` to `useRowDrawer`, `registry.ts`, `SkipLink.tsx`, `Popover.tsx`, `vitest`, `package.json`, `PasswordGenerator.tsx`, `radix-ui`, `Skeleton`, `dependencies`, `Button`, `Input`, `Label`, `Tabs.tsx`, `Card.test.tsx`, `Sparkline.tsx`, `navigation.types.ts`, `TimeInput.tsx`, `Toast.tsx`, `useAuditEventFilters.ts`, `Timeline.tsx`, `useTheme.ts`, `@inertiajs/react`, `react-i18next`, `ActivityFeed.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `inertia.test.tsx`, `Badge`, `DateRangePicker.tsx`, `Card`, `FileDropzone.tsx`, `FormField`, `useFocusOnPageChange.test.tsx`, `DataTable.types.ts`, `Dialog.tsx`, `MobileNav.tsx`, `usePanelLayout.ts`, `DesignSystemGallery.tsx`, `motion`, `useSidebarState.ts`, `Banner.tsx`, `AdminRowActionsButtons.tsx`, `SegmentedControl.tsx`, `QuickActions.tsx`, `FilterPopover.tsx`, `GalleryExample`, `AdminsEditForm.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `Admins/Index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1241565452091768 - nodes in this community are weakly interconnected._