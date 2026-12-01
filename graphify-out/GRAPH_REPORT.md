# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 805 files · ~215,857 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3240 nodes · 7012 edges · 345 communities (151 shown, 194 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `63623679`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Changelog: Não lançado
- Reformulação do painel admin: plano de implementação
- Admins/Index.tsx
- with
- Role
- admin
- Convenções de frontend (React/TypeScript)
- cable
- DESIGN.md
- admin-redesign-implementation-plan.md
- @testing-library/user-event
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
- GalleryExample
- Label
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- .mcp.json
- compilerOptions
- Card.test.tsx
- Admin
- Sparkline.tsx
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Tooltip.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- Odometer.tsx
- Current
- AdminPanel::Authentication
- fonts.test.ts
- workers
- ADR 0021 RBAC role and permission model
- create
- eslint.config.mjs
- Toast.tsx
- pr-self-review skill
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ApplicationRecord
- useAuditEventFilters.ts
- docs/adr/README.md - Índice de ADRs
- Timeline.tsx
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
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
- Itens que já existem e só são religados à interface nova
- scripts
- .update
- CONTRIBUTING.md
- DataTable.tsx
- FileDropzone.tsx
- Button
- AdminPanel::TwoFactorsController
- DataTableEntry.tsx
- inertia.test.tsx
- updates
- ADR 0022 Test environment credentials committed
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- SwitchEntry.tsx
- ActivityFeed.tsx
- react-i18next
- Tema escuro por classe .dark; componente usa tokens semânticos
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- vite.config.ts
- navigation.types.ts
- clear_solid_queue_finished_jobs
- i18n.ts
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Permission
- dataTableRow.test.tsx
- graphify-sync-docs
- .call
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
- SpinnerEntry.tsx
- useMotionDisabled
- react
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useFocusOnPageChange
- AdminSession
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido
- GlassEntry.tsx
- Popover.tsx
- docs/bugs/accessibility.md
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Banner.tsx
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- AuditEvent
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- admins
- QuickActions.tsx
- FilterChip.tsx
- graph
- GalleryExample
- AdminsNewForm.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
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
- BrowserHelpers
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- on
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- GradientBlob.test.tsx
- auditEventColumns.tsx
- AdminPanel::DesignSystemsController
- react-hook-form
- AuditEventFilters.tsx
- Trocar de página leva foco ao main
- SkipLink em layout com navegação
- PasswordEditForm.tsx
- destroy
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- FileDropzone
- passwords
- Contraste sobre vidro no pior caso, com fallback sólido
- store_setting
- DeleteAdminDialog.tsx
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- application.html
- Separator decorativo e Skeleton aria-hidden
- Nunca usar tag ERB de saída dentro de comentário ERB

## God Nodes (most connected - your core abstractions)
1. `vitest` - 127 edges
2. `react` - 127 edges
3. `react-i18next` - 117 edges
4. `Convenções de frontend (React/TypeScript)` - 107 edges
5. `@testing-library/react` - 98 edges
6. `Button()` - 92 edges
7. `DESIGN.md` - 77 edges
8. `docs/environment-setup.md` - 59 edges
9. `lucide-react` - 57 edges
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
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb

## Import Cycles
- None detected.

## Communities (345 total, 194 thin omitted)

### Community 0 - "Changelog: Não lançado"
Cohesion: 0.07
Nodes (32): ADR 0021 - Modelo de papéis e permissões (RBAC), ADR 0039 - Expiração de sessão e lembrar de mim, _boot_screen.html.erb, Não lançado: PRs #24–#117, painel admin completo, Log de auditoria de eventos e de CRUD, Telas de acesso com painel de marca e botão de olho na senha, Paleta renovada com acento violeta e contraste testado, Sessão expira em 24h ou 30 dias com Lembrar de mim (+24 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.14
Nodes (20): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design como referência viva, /admin/design-system, docs/adapting-to-a-new-niche.md, Galeria de design acompanha o front: entrada no registro no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura (+12 more)

### Community 2 - "Admins/Index.tsx"
Cohesion: 0.10
Nodes (17): button, DataTableSearchInput(), DataTableSearchInputProps, AdminRowActionsButtons(), useAdminRowActions(), AdminsIndex(), AdminRow, AdminsIndexProps (+9 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Role"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, forbidden, invalid_credentials, update (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (62): ActivityFeed, AdminsController, FileDropzone, Popover, QuickActions, ResetTwoFactorButton, StaggerGroup, Tooltip (+54 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.11
Nodes (32): Acessibilidade é baseline obrigatório, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0048 (+24 more)

### Community 9 - "admin-redesign-implementation-plan.md"
Cohesion: 0.10
Nodes (26): admin-redesign-pending-features.md, ADR 0035 - react-day-picker exceção ao radix, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Cartões, popovers, diálogos e gaveta com superfície de vidro, Vidro só nos contêineres principais, com fallback sólido, Atalhos em sequência exigem opção de desativar (WCAG 2.1.4), Fundo Prisma WebGL2 com fallbacks (sem WebGL2, movimento reduzido, perda de contexto), Dado real ou nada (+18 more)

### Community 10 - "@testing-library/user-event"
Cohesion: 0.06
Nodes (29): AuthLayout(), GradientBackdrop(), PasswordEdit(), PasswordNew(), SessionNew(), TwoFactorAuthenticationNew(), defaultPage, MockPage (+21 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (40): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+32 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.10
Nodes (21): AdminSession, Skeleton, StoreSetting, docs/roadmap/, admin-redesign-pending-features.md, Colunas 2FA e Bloqueada na lista de admins, Marca da loja na tela de login (decidir), Fundo WebGL nas telas de acesso (decidir) (+13 more)

### Community 14 - "radix-ui"
Cohesion: 0.08
Nodes (34): Avatar: contêiner é a imagem acessível, UserMenuProps, UserMenu(), Avatar(), AvatarProps, avatarRoot, DropdownMenuContent(), DropdownMenuContentProps (+26 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.11
Nodes (6): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, BigDecimal, paper_trail, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.22
Nodes (10): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, two_factors_spec, TwoFactorsController (+2 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.15
Nodes (16): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), Admin/Profile/Show (+8 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+20 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.09
Nodes (35): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+27 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "GalleryExample"
Cohesion: 0.14
Nodes (14): GalleryExample(), GalleryExampleProps, ButtonEntry(), intents, sizes, DataTableEntry(), DemoRow, PERIODS (+6 more)

### Community 23 - "Label"
Cohesion: 0.12
Nodes (21): FilterPopover(), FilterOption, FilterPopoverProps, Checkbox(), CheckboxProps, checkbox, Label(), LabelProps (+13 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (21): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51) (+13 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.15
Nodes (16): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+8 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.05
Nodes (33): MockPage, usePageMock, Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, window.matchMedia ausente no jsdom quebrava Popover, params chave: [] chega como [""], rack-attack é no-op em teste por :null_store (+25 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.13
Nodes (22): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+14 more)

### Community 29 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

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
Cohesion: 0.11
Nodes (17): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone (+9 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.09
Nodes (29): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria (+21 more)

### Community 35 - "Tooltip.tsx"
Cohesion: 0.15
Nodes (16): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem (+8 more)

### Community 36 - "audit-logging"
Cohesion: 0.17
Nodes (15): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+7 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Odometer.tsx"
Cohesion: 0.20
Nodes (7): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), FakeIntersectionObserver, renderInHost()

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission() (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "fonts.test.ts"
Cohesion: 0.13
Nodes (6): sources, Troca de tema ignora novo clique durante a transição, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.22
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "create"
Cohesion: 0.07
Nodes (30): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+22 more)

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "Toast.tsx"
Cohesion: 0.24
Nodes (10): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, renderToast() (+2 more)

### Community 48 - "pr-self-review skill"
Cohesion: 0.15
Nodes (14): pr-self-review skill, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Checklist: arquitetura, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas (+6 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.19
Nodes (15): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização (+7 more)

### Community 55 - "Timeline.tsx"
Cohesion: 0.14
Nodes (16): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+8 more)

### Community 56 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.20
Nodes (6): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useTheme.ts"
Cohesion: 0.14
Nodes (21): applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme(), centerOf(), createRing() (+13 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "setup.ts"
Cohesion: 0.33
Nodes (3): ResizeObserverStub, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 62 - "@inertiajs/react"
Cohesion: 0.11
Nodes (29): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, Link() (+21 more)

### Community 63 - "SessionNewForm.tsx"
Cohesion: 0.39
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.33
Nodes (4): downloadRecoveryCodesImage(), downloadTextFile(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "inertia.test.tsx"
Cohesion: 0.28
Nodes (9): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), ProgressBarEntry() (+1 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.17
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "DateRangePicker.tsx"
Cohesion: 0.50
Nodes (5): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry()

### Community 73 - "Itens que já existem e só são religados à interface nova"
Cohesion: 0.14
Nodes (12): AuditEventFilters, DeleteAdminDialog, Toast, ADR 0041 - Exclusão de conta de admin, ADR 0042 - Papel owner sempre tem toda permissão existente, Exclusão de conta de admin com reautenticação e motivo, Papel owner sempre com toda permissão, downloadRecoveryCodesImage (+4 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.07
Nodes (41): ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Skill create-adr, auditEventTypes (+33 more)

### Community 77 - "DataTable.tsx"
Cohesion: 0.10
Nodes (23): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, DataTable(), DataTableColumn, dataTable (+15 more)

### Community 78 - "FileDropzone.tsx"
Cohesion: 0.22
Nodes (8): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), defaultProps

### Community 79 - "Button"
Cohesion: 0.11
Nodes (21): Button(), ButtonProps, FormField(), FormFieldProps, DemoValues, FormFieldEntry(), PasswordNewForm(), usePasswordNewForm() (+13 more)

### Community 80 - "AdminPanel::TwoFactorsController"
Cohesion: 0.18
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 81 - "DataTableEntry.tsx"
Cohesion: 0.13
Nodes (17): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams (+9 more)

### Community 82 - "inertia.test.tsx"
Cohesion: 0.23
Nodes (6): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "SwitchEntry.tsx"
Cohesion: 0.33
Nodes (6): Switch(), SwitchProps, switchRoot, switchThumb, states, SwitchEntry()

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.28
Nodes (10): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+2 more)

### Community 91 - "react-i18next"
Cohesion: 0.11
Nodes (23): Card(), CardProps, card, ThemeToggle(), themeToggle, DesignSystemGallery(), GalleryControls(), GalleryControlsProps (+15 more)

### Community 92 - "Tema escuro por classe .dark; componente usa tokens semânticos"
Cohesion: 0.20
Nodes (7): sources, docs/bugs/infrastructure.md, import.meta.glob resolve a partir da raiz do Vitest; provar que achou arquivos, Tema escuro por classe .dark; componente usa tokens semânticos, Fontes Geist/Geist Mono self-hosted via fontsource, nunca CDN, Hook global vai em app/frontend/hooks/, application.html.erb (script anti-flash de tema)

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
Nodes (21): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec, PasswordsMailer, rack_attack (+13 more)

### Community 98 - "vite.config.ts"
Cohesion: 0.15
Nodes (20): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Versão única em package.json injetada como __APP_VERSION__ pelo Vite, Versão 0.x-preview sobe um menor por PR do plano de reformulação, Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps (+12 more)

### Community 100 - "navigation.types.ts"
Cohesion: 0.07
Nodes (33): ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount, SidebarProps (+25 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18n.ts"
Cohesion: 0.38
Nodes (4): ptBR, i18next, CustomTypeOptions, i18next

### Community 105 - "Permission"
Cohesion: 0.20
Nodes (3): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, role_with()

### Community 106 - "dataTableRow.test.tsx"
Cohesion: 0.48
Nodes (5): isRowActivation(), isRowKeyActivation(), Row(), react-dom@^19.3.1, react-dom

### Community 107 - "graphify-sync-docs"
Cohesion: 0.17
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+26 more)

### Community 108 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "SpinnerEntry.tsx"
Cohesion: 0.38
Nodes (5): Spinner(), SpinnerProps, spinner, sizes, SpinnerEntry()

### Community 134 - "useMotionDisabled"
Cohesion: 0.10
Nodes (26): GlowSurface(), follow(), GlowSurfaceProps, LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, Magnetic() (+18 more)

### Community 135 - "react"
Cohesion: 0.08
Nodes (16): Harness(), options, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, options (+8 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 159 - "Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido"
Cohesion: 0.50
Nodes (5): MotionProvider, Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido, Efeitos de ponteiro escrevem style direto e usam useMotionDisabled, useIsVisible, useMotionDisabled

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.09
Nodes (30): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+22 more)

### Community 172 - "Popover.tsx"
Cohesion: 0.06
Nodes (35): Tooltip só complementa nome acessível, ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, Dialog(), DialogProps (+27 more)

### Community 174 - "docs/bugs/accessibility.md"
Cohesion: 0.11
Nodes (15): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, FIELD_CONTROLS, sources, application.html.erb, Bug: Dialog sem aria-describedby (#56), Bug: borda de campo abaixo de 3:1 (#120) (+7 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 194 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "AuditEvent"
Cohesion: 0.33
Nodes (4): ADR 0024 AuditEvent actor distinct from subject, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha, Coluna Último acesso derivada de login_succeeded

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 238 - "QuickActions.tsx"
Cohesion: 0.12
Nodes (13): Pagination(), PaginationProps, QuickActions(), QuickActionsProps, EmptyState(), EmptyStateProps, emptyState, quickActions (+5 more)

### Community 239 - "FilterChip.tsx"
Cohesion: 0.52
Nodes (4): FilterChip(), FilterChipProps, filterChip, filterChipCount

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "GalleryExample"
Cohesion: 0.14
Nodes (19): GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry(), sizes, tones, ConfirmDialogEntry() (+11 more)

### Community 242 - "AdminsNewForm.tsx"
Cohesion: 0.13
Nodes (16): FieldError(), FieldErrorProps, fieldError, AdminsEditForm(), AdminsNewForm(), AdminsEditFormValues, adminsEditSchema, AdminsEditProps (+8 more)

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

### Community 253 - "pr-self-review skill"
Cohesion: 0.22
Nodes (10): Skill close-step (fechar uma etapa), Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, router.reload com array vazio some da query string, Checklist: nenhum *.test.tsx em pages/ (+2 more)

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
Cohesion: 0.42
Nodes (5): Skeleton(), SkeletonProps, skeleton, SkeletonLayoutEntry(), STATS

### Community 279 - "Input"
Cohesion: 0.17
Nodes (11): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, Input(), InputProps, input, FormSectionEntry() (+3 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 287 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 319 - "GradientBlob.test.tsx"
Cohesion: 0.40
Nodes (4): GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 320 - "auditEventColumns.tsx"
Cohesion: 0.24
Nodes (9): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+1 more)

### Community 324 - "react-hook-form"
Cohesion: 0.11
Nodes (20): PasswordRequestFormValues, passwordRequestSchema, RolesNewFormValues, rolesNewSchema, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues (+12 more)

### Community 327 - "AuditEventFilters.tsx"
Cohesion: 0.20
Nodes (9): Badge(), BadgeProps, badge, MultiSelect(), AuditEventFilters(), AuditEventFiltersProps, AuditActor, MultiSelectEntry() (+1 more)

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.31
Nodes (5): PasswordEditForm(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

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

### Community 345 - "DeleteAdminDialog.tsx"
Cohesion: 0.31
Nodes (6): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 355 - "Separator decorativo e Skeleton aria-hidden"
Cohesion: 0.67
Nodes (3): Separator decorativo e Skeleton aria-hidden, Separator, Skeleton

## Knowledge Gaps
- **254 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+249 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1124 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **194 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Changelog: Não lançado`, `Reformulação do painel admin: plano de implementação`, `DESIGN.md`, `admin-redesign-implementation-plan.md`, `@testing-library/user-event`, `Label`, `Bugs: estrutura de código`, `Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `fonts.test.ts`, `Popover.tsx`, `eslint.config.mjs`, `docs/bugs/accessibility.md`, `pr-self-review skill`, `Timeline.tsx`, `@inertiajs/react`, `Itens que já existem e só são religados à interface nova`, `CONTRIBUTING.md`, `inertia.test.tsx`, `Tema escuro por classe .dark; componente usa tokens semânticos`, `testing`, `vite.config.ts`, `navigation.types.ts`, `pr-self-review skill`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _254 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Changelog: Não lançado` be split into smaller, more focused modules?**
  _Cohesion score 0.06628787878787878 - nodes in this community are weakly interconnected._
- **Why does `DESIGN.md` connect `DESIGN.md` to `Changelog: Não lançado`, `Reformulação do painel admin: plano de implementação`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `testing`, `navigation.types.ts`, `vite.config.ts`, `Convenções de frontend (React/TypeScript)`, `useMotionDisabled`, `GlassEntry.tsx`, `admin-redesign-implementation-plan.md`, `@testing-library/user-event`, `package.json`, `CONTRIBUTING.md`, `admin-redesign-pending-features.md`, `docs/bugs/accessibility.md`, `fonts.test.ts`, `docs/adr/README.md - Índice de ADRs`, `useTheme.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `useRowDrawer`, `Admins/Index.tsx`, `useMotionDisabled`, `SkipLink.tsx`, `@testing-library/user-event`, `package.json`, `PasswordGenerator.tsx`, `radix-ui`, `Skeleton`, `dependencies`, `GalleryExample`, `Label`, `Input`, `ActivityFeed.tsx`, `Tabs.tsx`, `Card.test.tsx`, `Sparkline.tsx`, `Tooltip.tsx`, `Odometer.tsx`, `Popover.tsx`, `Toast.tsx`, `useAuditEventFilters.ts`, `Timeline.tsx`, `useTheme.ts`, `@inertiajs/react`, `Banner.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `inertia.test.tsx`, `AuditEventFilters.tsx`, `DateRangePicker.tsx`, `DataTable.tsx`, `FileDropzone.tsx`, `Button`, `DataTableEntry.tsx`, `inertia.test.tsx`, `SwitchEntry.tsx`, `react-i18next`, `vite.config.ts`, `navigation.types.ts`, `dataTableRow.test.tsx`, `QuickActions.tsx`, `FilterChip.tsx`, `GalleryExample`, `AdminsNewForm.tsx`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._