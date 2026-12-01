# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- 807 files · ~217,734 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3222 nodes · 7032 edges · 353 communities (145 shown, 208 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7393ea11`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Reformulação do painel admin: plano de implementação
- Roles/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- DESIGN.md
- Button
- app_frontend_routes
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
- SegmentedControl.tsx
- FormField
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- .mcp.json
- compilerOptions
- Card.test.tsx
- Admin
- FormField.tsx
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Sidebar.test.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- groupByDay.ts
- Current
- AdminPanel::Authentication
- fonts.test.ts
- workers
- ADR 0021 RBAC role and permission model
- create
- TimeInput.tsx
- react
- useAdminRowActions.ts
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Admins/Edit.test.tsx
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
- @hookform/resolvers
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- inertia.test.tsx
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- DateRangePicker.tsx
- Tooltip.tsx
- scripts
- .update
- CLAUDE.md
- Card
- StoreSettingsEditForm.tsx
- GradientBlob.test.tsx
- AdminPanel::TwoFactorsController
- useDataTable.test.ts
- admin
- updates
- ADR 0022 Test environment credentials committed
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- radix-ui
- ActivityFeed.tsx
- FilterChip.tsx
- dataTableRow.test.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- AuthLayout.tsx
- clear_solid_queue_finished_jobs
- i18n.ts
- EcommerceInertiaRuby
- CreateActiveStorageTables
- DataTable.test.tsx
- dataEffects.test.tsx
- graphify-sync-docs
- setup.ts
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
- tailwind-variants
- StatCard.tsx
- vitest
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useFocusOnPageChange
- SaveBar.test.tsx
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido
- GlassEntry.tsx
- Popover.tsx
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Avatar.tsx
- attributes
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- DropdownMenuItem.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- Separator.tsx
- quickActions.ts
- FilterPopover.tsx
- graph
- react-i18next
- ConfirmDialog.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- DropdownMenuLabel.tsx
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
- DataTable.tsx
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
- Roles/Index.test.tsx
- PanelLayout.test.tsx
- BrowserHelpers
- Rails.application.routes.append num spec causava 404 só em CI
- reset
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- on
- useRowDrawer.test.ts
- useMotionDisabled.test.tsx
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- markdownlint MD024 falso positivo no template de docs/bugs
- auditEventColumns.tsx
- AdminPanel::DesignSystemsController
- params chave: [] chega como [""]
- Todo Tree com chave de configuração errada
- Roles/Edit.test.tsx
- Trocar de página leva foco ao main
- SkipLink em layout com navegação
- PasswordEditForm.tsx
- useTwoFactorAuthenticationNewForm.ts
- rack-attack é no-op em teste por :null_store
- useAdminsEditForm.ts
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- FileDropzone
- Contraste sobre vidro no pior caso, com fallback sólido
- useProfileShowForm.ts
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- application.html
- Rake task com exit/abort derrubava o RSpec
- Separator decorativo e Skeleton aria-hidden
- Bug: dois campos 'Senha atual' com o mesmo label
- Array vazio via router.reload some dos params (qs)
- Cursor personalizado com anel inercial

## God Nodes (most connected - your core abstractions)
1. `vitest` - 127 edges
2. `react` - 127 edges
3. `react-i18next` - 119 edges
4. `@testing-library/react` - 98 edges
5. `Convenções de frontend (React/TypeScript)` - 98 edges
6. `Button()` - 94 edges
7. `DESIGN.md` - 68 edges
8. `lucide-react` - 64 edges
9. `docs/environment-setup.md` - 59 edges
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
- `Contexto` --references--> `AdminToEdit`  [INFERRED]
  docs/adr/0025-page-prop-types-own-file-and-page-only-composes.md → app/frontend/pages/Admin/Admins/Edit.types.ts

## Import Cycles
- None detected.

## Communities (353 total, 208 thin omitted)

### Community 0 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.10
Nodes (28): Acessibilidade é baseline obrigatório, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, FIELD_CONTROLS, sources (+20 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.12
Nodes (29): ADR 0035 - react-day-picker exceção ao radix, ADR 0041 - Exclusão de conta de admin, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design como referência viva, registry.ts (galeria), docs/adapting-to-a-new-niche.md (+21 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.23
Nodes (13): ButtonProps, button, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort(), reload() (+5 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.05
Nodes (19): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+11 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (59): ConfirmDialog, FilterPopover, PageHeader, Popover, Sidebar, SidebarNav, Tooltip, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack (+51 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.11
Nodes (26): StatCard, Timeline, admin-redesign-pending-features.md, ADR 0019 - Frontend component hierarchy and file organization, ADR 0025 - Page logic extraction, ADR 0026 - FormField component, ADR 0027 - Icons, ADR 0029 - Component hook extraction (+18 more)

### Community 9 - "Button"
Cohesion: 0.12
Nodes (19): MobileNav(), mobileNav, Button(), Dialog(), DialogProps, dialogContent, dialogOverlay, AdminRowActionsButtons() (+11 more)

### Community 10 - "app_frontend_routes"
Cohesion: 0.12
Nodes (14): AuthLayout(), PasswordNewForm(), PasswordNew(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm(), SessionNew(), MockPage (+6 more)

### Community 11 - "package.json"
Cohesion: 0.05
Nodes (53): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2 (+45 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.08
Nodes (30): AdminSession, SceneBackground, Skeleton, StoreSetting, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Fundo Prisma WebGL2 com fallbacks (sem WebGL2, movimento reduzido, perda de contexto), Gotcha: perda de contexto WebGL, docs/roadmap/ (+22 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.30
Nodes (13): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator(), DropdownMenuTrigger() (+5 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (9): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me, code-style-and-architecture, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha (+1 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.14
Nodes (15): Trocar o papel de um admin não gerava nenhum registro de auditoria, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+7 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.18
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.09
Nodes (22): Fontes Geist self-hosted, dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+14 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (45): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql) (+37 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "SegmentedControl.tsx"
Cohesion: 0.26
Nodes (9): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator(), PERIODS (+1 more)

### Community 23 - "FormField"
Cohesion: 0.14
Nodes (17): Checkbox(), CheckboxProps, checkbox, FormField(), label, MultiSelectOption, MultiSelectProps, CheckboxEntry() (+9 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.08
Nodes (32): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries, designSystemGroups (+24 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.13
Nodes (14): Teste da galeria estourava 5s só na suíte completa, window.matchMedia ausente no jsdom quebrava Popover, react/prop-types falso positivo com usePage().props, *.test.tsx em app/frontend/pages vazava pro build, Todo Tree sem o binário ripgrep, userEvent.setup() substitui navigator.clipboard, vi.mock com variável externa no factory quebrava (ReferenceError), @inertiajs/vite (+6 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.25
Nodes (15): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+7 more)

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

### Community 33 - "FormField.tsx"
Cohesion: 0.23
Nodes (7): FieldError(), FieldErrorProps, fieldError, FormFieldProps, AdminsEditForm(), useAdminsEditForm(), fakeRegister

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.09
Nodes (29): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria (+21 more)

### Community 35 - "Sidebar.test.tsx"
Cohesion: 0.17
Nodes (14): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, SidebarNav() (+6 more)

### Community 36 - "audit-logging"
Cohesion: 0.10
Nodes (23): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec (+15 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "groupByDay.ts"
Cohesion: 0.33
Nodes (6): DayGroup, dayKey(), DayRelation, groupByDay(), pad(), relateToToday()

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission() (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "fonts.test.ts"
Cohesion: 0.18
Nodes (5): sources, Troca de tema com revelacao circular, Troca de tema por revelação circular (View Transitions), Troca de tema ignora novo clique durante a transição, theme-transition.css

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "create"
Cohesion: 0.06
Nodes (31): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+23 more)

### Community 46 - "TimeInput.tsx"
Cohesion: 0.31
Nodes (5): HOURS, MINUTES, parseValue(), TimeInput(), TimeInputProps

### Community 47 - "react"
Cohesion: 0.25
Nodes (9): PageHeaderMetric, PageHeaderProps, PageHeaderVariant, Toast(), ToastProvider(), ToastProps, toast, renderToast() (+1 more)

### Community 48 - "useAdminRowActions.ts"
Cohesion: 0.24
Nodes (5): useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 52 - "Admins/Edit.test.tsx"
Cohesion: 0.22
Nodes (6): renderDialog(), { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.20
Nodes (19): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização (+11 more)

### Community 55 - "lucide-react"
Cohesion: 0.08
Nodes (30): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), Pagination(), PaginationProps (+22 more)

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
Cohesion: 0.14
Nodes (15): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Versão única em package.json injetada como __APP_VERSION__ pelo Vite, Barra superior de 48px e selo de versao, formatVersion, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6 (+7 more)

### Community 62 - "@inertiajs/react"
Cohesion: 0.12
Nodes (27): PageHeader(), pageHeader, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, DataTableSearchInput() (+19 more)

### Community 63 - "@hookform/resolvers"
Cohesion: 0.13
Nodes (14): DeleteAdminFormValues, deleteAdminSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, RolesNewFormValues, rolesNewSchema, LoginFormValues, loginSchema (+6 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.16
Nodes (14): PasswordGenerator(), Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue (+6 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "inertia.test.tsx"
Cohesion: 0.13
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.29
Nodes (7): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "DateRangePicker.tsx"
Cohesion: 0.27
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns (+1 more)

### Community 73 - "Tooltip.tsx"
Cohesion: 0.47
Nodes (3): Tooltip só complementa nome acessível, TooltipProps, tooltipContent

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CLAUDE.md"
Cohesion: 0.06
Nodes (47): ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Versão 0.x-preview sobe um menor por PR do plano de reformulação, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, CHANGELOG.md (+39 more)

### Community 77 - "Card"
Cohesion: 0.14
Nodes (18): QuickActions(), StatCard(), StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, Card() (+10 more)

### Community 78 - "StoreSettingsEditForm.tsx"
Cohesion: 0.16
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+6 more)

### Community 79 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 80 - "AdminPanel::TwoFactorsController"
Cohesion: 0.18
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 82 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "radix-ui"
Cohesion: 0.16
Nodes (10): DropdownMenuContentProps, DropdownMenuSeparatorProps, dropdownMenuSeparator, DropdownMenuTriggerProps, DropdownMenuProps, Switch(), SwitchProps, switchRoot (+2 more)

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.28
Nodes (10): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+2 more)

### Community 91 - "FilterChip.tsx"
Cohesion: 0.52
Nodes (4): FilterChip(), FilterChipProps, filterChip, filterChipCount

### Community 92 - "dataTableRow.test.tsx"
Cohesion: 0.48
Nodes (5): isRowActivation(), isRowKeyActivation(), Row(), react-dom@^19.3.1, react-dom

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.22
Nodes (9): passwords_mailer, loading, messages, boot, password_too_long, pt-BR, admin_panel, errors (+1 more)

### Community 97 - "testing"
Cohesion: 0.08
Nodes (20): sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Convenção dizia que PanelLayout/AuthLayout persistem, mas remontam (#107), Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, PasswordsMailer, rack_attack (+12 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.35
Nodes (5): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, formatVersion()

### Community 100 - "AuthLayout.tsx"
Cohesion: 0.06
Nodes (39): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount, SidebarProps, Banner() (+31 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18n.ts"
Cohesion: 0.32
Nodes (5): ptBR, i18next, CustomTypeOptions, i18next@^26.7.2, i18next

### Community 105 - "DataTable.test.tsx"
Cohesion: 0.33
Nodes (6): columns, desktopTable(), firstRow(), renderTable(), Row, rows

### Community 107 - "graphify-sync-docs"
Cohesion: 0.17
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+26 more)

### Community 108 - "setup.ts"
Cohesion: 0.33
Nodes (3): ResizeObserverStub, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "tailwind-variants"
Cohesion: 0.30
Nodes (6): BadgeProps, badge, Spinner(), SpinnerProps, spinner, tailwind-variants

### Community 134 - "StatCard.tsx"
Cohesion: 0.06
Nodes (45): deltaTone, StatCardDelta, StatCardProps, StatCardTrend, GlowSurface(), follow(), GlowSurfaceProps, LightRibbons() (+37 more)

### Community 135 - "vitest"
Cohesion: 0.05
Nodes (24): renderMobileNav(), sections, { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, defaultProps, options (+16 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "SaveBar.test.tsx"
Cohesion: 0.67
Nodes (3): SaveBar(), SaveBarProps, renderBar()

### Community 159 - "Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido"
Cohesion: 0.29
Nodes (12): GlowSurface, LightRibbons, Magnetic, Odometer, ShineSweep, Sparkline, StaggerItem, TiltSurface (+4 more)

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.09
Nodes (30): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+22 more)

### Community 172 - "Popover.tsx"
Cohesion: 0.13
Nodes (18): ScaleFade(), offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent (+10 more)

### Community 174 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.09
Nodes (23): AuditEventFilters, DeleteAdminDialog, FormSection, MultiSelect, SaveBar, Toast, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom (+15 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.13
Nodes (15): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum (+7 more)

### Community 193 - "Avatar.tsx"
Cohesion: 0.24
Nodes (7): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

### Community 194 - "attributes"
Cohesion: 0.14
Nodes (14): attributes, errors, logo, role, store_setting, models, store_setting, activerecord (+6 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 238 - "quickActions.ts"
Cohesion: 0.31
Nodes (4): quickActions, filterQuickActions(), QuickAction, actions

### Community 239 - "FilterPopover.tsx"
Cohesion: 0.27
Nodes (5): FilterPopover(), FilterOption, FilterPopoverProps, Harness(), options

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react-i18next"
Cohesion: 0.10
Nodes (37): GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry(), sizes (+29 more)

### Community 242 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 245 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.33
Nodes (3): desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md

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
Cohesion: 0.11
Nodes (19): Skill close-step (fechar uma etapa), pr-self-review skill, Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, router.reload com array vazio some da query string (+11 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "DataTable.tsx"
Cohesion: 0.10
Nodes (20): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSort (+12 more)

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.15
Nodes (12): PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio (+4 more)

### Community 274 - "PanelLayout.test.tsx"
Cohesion: 0.13
Nodes (6): defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPatchMock, routerDeleteMock }, { routerPostMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 276 - "Rails.application.routes.append num spec causava 404 só em CI"
Cohesion: 0.67
Nodes (3): Rails.application.routes.append num spec causava 404 só em CI, AdminPanel::AuthorizationTestController, spec/controllers/concerns/admin_panel/authorization_spec.rb

### Community 278 - "reset"
Cohesion: 0.40
Nodes (5): reset, expires_in, intro, link_text, subject

### Community 279 - "Input"
Cohesion: 0.14
Nodes (14): FormSection(), FormSectionProps, card, Input(), InputProps, input, Label(), LabelProps (+6 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 287 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.33
Nodes (4): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout

### Community 320 - "auditEventColumns.tsx"
Cohesion: 0.22
Nodes (10): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+2 more)

### Community 328 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 333 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.29
Nodes (6): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, TwoFactorAuthenticationNew(), useTwoFactorAuthenticationNewForm(), { routerPostMock }

### Community 335 - "useAdminsEditForm.ts"
Cohesion: 0.17
Nodes (11): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+3 more)

### Community 344 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 355 - "Separator decorativo e Skeleton aria-hidden"
Cohesion: 0.67
Nodes (3): Separator decorativo e Skeleton aria-hidden, Separator, Skeleton

### Community 356 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 358 - "Array vazio via router.reload some dos params (qs)"
Cohesion: 0.67
Nodes (3): Array vazio via router.reload some dos params (qs), AdminPanel::DashboardsController, AuditEvents::RecentActivity

## Knowledge Gaps
- **237 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+232 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1113 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **208 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `DESIGN.md`, `admin-redesign-pending-features.md`, `dependencies`, `docs/environment-setup.md`, `FormField`, `Bugs: estrutura de código`, `Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `fonts.test.ts`, `Popover.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `docs/adr/README.md - Índice de ADRs`, `@inertiajs/react`, `auditEventColumns.tsx`, `inertia.test.tsx`, `Tooltip.tsx`, `CLAUDE.md`, `testing`, `Topbar.tsx`, `AuthLayout.tsx`, `pr-self-review skill`?**
  _High betweenness centrality (0.219) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _237 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação` be split into smaller, more focused modules?**
  _Cohesion score 0.10114942528735632 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `DataTable.tsx`, `Roles/Index.tsx`, `tailwind-variants`, `StatCard.tsx`, `vitest`, `SkipLink.tsx`, `Button`, `package.json`, `PasswordGenerator.tsx`, `UserMenu.tsx`, `dependencies`, `SegmentedControl.tsx`, `FormField`, `Input`, `Bugs: estrutura de código`, `Tabs.tsx`, `useMotionDisabled.test.tsx`, `Card.test.tsx`, `FormField.tsx`, `Sidebar.test.tsx`, `Popover.tsx`, `useAuditEventFilters.ts`, `lucide-react`, `useTheme.ts`, `@inertiajs/react`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `inertia.test.tsx`, `DateRangePicker.tsx`, `Tooltip.tsx`, `Card`, `StoreSettingsEditForm.tsx`, `radix-ui`, `FilterChip.tsx`, `dataTableRow.test.tsx`, `Topbar.tsx`, `AuthLayout.tsx`, `DropdownMenuItem.tsx`, `dataEffects.test.tsx`, `Separator.tsx`, `FilterPopover.tsx`, `react-i18next`, `DropdownMenuLabel.tsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.11724137931034483 - nodes in this community are weakly interconnected._
- **Why does `Decisão` connect `AuthLayout.tsx` to `useTheme.ts`, `.update`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._