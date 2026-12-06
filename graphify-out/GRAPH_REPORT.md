# Graph Report - ecommerce-inertia-ruby  (2026-12-05)

## Corpus Check
- 941 files · ~260,762 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3937 nodes · 8622 edges · 388 communities (180 shown, 208 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 216 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2d14e49e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- groupByDay.ts
- Reformulação do painel admin: plano de implementação
- DesignSystemGallery.tsx
- with
- Sidebar.test.tsx
- radix-ui
- Hierarquia fixa de componente/arquivo
- cable
- docs/adr/README.md - Índice de ADRs
- QuickActions.tsx
- DESIGN.md
- devDependencies
- admin_routes_spec
- Odometer.tsx
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- CLAUDE.md
- ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página
- react
- useCommandPaletteBody.ts
- navigation.types.ts
- .call
- SegmentedControl.tsx
- PanelLayout.tsx
- compilerOptions
- records.ts
- Admin
- Erro do painel vira página Inertia via AdminPanel::ErrorPages (404/403)
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Dashboard/Show.tsx
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app
- Current
- AdminPanel::TwoFactorAuthenticationsController
- Convenções de frontend (React/TypeScript)
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- v0.2.0-preview: Autenticação do admin
- DataTable.tsx
- usePanelLayout.ts
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Label
- app_frontend_routes
- GlowSurface.tsx
- shortcuts.ts
- useRolesEditForm.ts
- production
- useCommandPaletteBody.ts
- CommandPalette.tsx
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- CommandPalette.tsx
- Card
- FileDropzone.tsx
- quickActions.ts
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- useTheme.ts
- compilerOptions
- .mcp.json
- ADR 0022 Test environment credentials committed
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
- CONTRIBUTING.md
- CardBody.tsx
- Admins/Index.tsx
- Sparkline.tsx
- Timeline.tsx
- Tabs.tsx
- useDataTable.ts
- updates
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- LightRibbons.tsx
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- fonts.test.ts
- CommandPaletteBody.tsx
- Avatar.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- i18n
- StatCard.tsx
- clear_solid_queue_finished_jobs
- useMotionDisabled
- EcommerceInertiaRuby
- CreateActiveStorageTables
- create
- CommandPalette::Search
- graphify-sync-docs
- BrowserHelpers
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
- useErrorSuggestions.ts
- prism.test.tsx
- vitest
- v0.22.0-preview: Telas de acesso
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useKeyboardShortcuts.test.tsx
- admin
- useAdminsEditForm.ts
- call
- call
- admin_credentials.rb
- Tooltip.tsx
- tokens.test.ts
- v0.19.0-preview: Atalhos de teclado
- setup.ts
- tailwind-variants
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- surfaceEffects.test.tsx
- Paleta de comandos própria sobre Radix Dialog
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- v0.23.0-preview: Páginas 404 e 403
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- FilterPopover.tsx
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- Separator.tsx
- graph
- react-i18next
- AdminPanel::RolesController
- 0027 - Ícones agrupados em `components/shared/icons/`
- disable_two_factor
- .call
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- barAction.test.tsx
- ADR 0015 Bug tracking and changelog organization
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- models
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
- pr-self-review skill
- roles
- admin_custom_cursor_spec.rb
- desc de rake task nunca usa I18n.t
- useSidebarState.ts
- Admins/Edit.types.ts
- Button
- usePasswordGenerator.ts
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- ADR 0022 Test environment credentials committed
- Backend Conventions
- CardFooter.tsx
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- Movimento por primitivos, respeita prefers-reduced-motion
- AdminPanel::DesignSystemsController
- CardHeader.tsx
- admin_tabs_and_segmented_spec.rb
- quickActions.types.ts
- @hookform/resolvers
- useAdminsNewForm.ts
- inertia.tsx
- @inertiajs/react
- routes.rb
- SkipLink em layout com navegação
- InertiaHelpers
- ApplicationController
- DropdownMenuItem.tsx
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- Admins/Edit.test.tsx
- motion
- useDeleteAdminForm.ts
- Contraste sobre vidro no pior caso, com fallback sólido
- persistentLayout.test.tsx
- Permission
- on
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- auditEventColumns.tsx
- application.html
- v0.4.0-preview: Painel de administração v1
- Índice de bugs (tabela)
- usePasswordEditForm.ts
- usePasswordNewForm.ts
- Bugs: estrutura de código
- useProfileShowForm.ts
- useSessionNewForm.ts
- useTwoFactorAuthenticationNewForm.ts
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
- Agentes do projeto (README)
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- react
- useRolesNewForm.ts
- rake.rb
- useTwoFactorNewForm.ts
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- v0.20.0-preview: Paleta de comandos
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- request.get? sozinho trata HEAD como mutação (#51)
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)
- admin_error_pages_spec.rb
- on

## God Nodes (most connected - your core abstractions)
1. `vitest` - 153 edges
2. `react` - 146 edges
3. `Convenções de frontend (React/TypeScript)` - 136 edges
4. `react-i18next` - 130 edges
5. `@testing-library/react` - 114 edges
6. `Button()` - 98 edges
7. `lucide-react` - 81 edges
8. `DESIGN.md` - 79 edges
9. `testing` - 69 edges
10. `docs/adr/README.md - Índice de ADRs` - 62 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Decisão` --references--> `useSidebarState()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useSidebarState.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts

## Import Cycles
- None detected.

## Communities (388 total, 208 thin omitted)

### Community 0 - "groupByDay.ts"
Cohesion: 0.12
Nodes (20): DayGroup, dayKey(), DayRelation, groupByDay(), pad(), relateToToday(), ActivityFeed, DataTable (+12 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.15
Nodes (18): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Checkbox, Label, Galeria de design renderiza componentes reais, Galeria de design acompanha o front, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria (+10 more)

### Community 2 - "DesignSystemGallery.tsx"
Cohesion: 0.28
Nodes (10): DesignSystemGallery(), GalleryControls(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), DesignSystemEntry (+2 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.17
Nodes (15): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, SidebarNav() (+7 more)

### Community 5 - "radix-ui"
Cohesion: 0.14
Nodes (11): DropdownMenuContentProps, DropdownMenuLabelProps, dropdownMenuLabel, DropdownMenuSeparatorProps, DropdownMenuTriggerProps, DropdownMenuProps, Switch(), SwitchProps (+3 more)

### Community 6 - "Hierarquia fixa de componente/arquivo"
Cohesion: 0.08
Nodes (25): ADR 0019 - Frontend component hierarchy and file organization, FormField ganha hint e --beam-duration, Button, Card, ConfirmDialog, Controller, Dialog, FieldError (+17 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.05
Nodes (52): DESIGN.md, ADR 0021 - permissoes no backend, ADR 0025 - Page logic extraction, ADR 0026 - FormField component, ADR 0027 - Icons, ADR 0029 - Component hook extraction, ADR 0030 - Store settings logo, ADR 0032 - lucide-react icons (+44 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.19
Nodes (17): QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, buildSequence(), conflictingKeys(), effectiveBindings() (+9 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.08
Nodes (45): Acessibilidade é baseline obrigatório, ADR 0003: Fully custom admin, no page builder, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação (+37 more)

### Community 11 - "devDependencies"
Cohesion: 0.05
Nodes (58): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4 (+50 more)

### Community 13 - "Odometer.tsx"
Cohesion: 0.39
Nodes (5): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 14 - "UserMenu.tsx"
Cohesion: 0.28
Nodes (14): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator(), dropdownMenuSeparator (+6 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.14
Nodes (3): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.20
Nodes (12): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, RecordFailedLoginAttempt (+4 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.11
Nodes (19): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+11 more)

### Community 19 - "dependencies"
Cohesion: 0.05
Nodes (38): Vitest devolve string vazia para import de .css (test.css.include), Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), dependencies, date-fns@^4.4.0, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0 (+30 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (39): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), rails_helper, docs/environment-setup.md, Teste ponta a ponta é system spec, não Playwright Test (+31 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::DashboardsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "CLAUDE.md"
Cohesion: 0.07
Nodes (42): docs/roadmap/admin-redesign-pending-features.md, ADR 0001 - Record architecture decisions, ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão (+34 more)

### Community 23 - "ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página"
Cohesion: 0.09
Nodes (30): ADR 0013, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, AuthLayout, Nenhuma tela de acesso exibe o e-mail da conta, v0.22.0-preview: Telas de acesso (+22 more)

### Community 24 - "react"
Cohesion: 0.09
Nodes (29): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ScaleFade(), Drawer() (+21 more)

### Community 25 - "useCommandPaletteBody.ts"
Cohesion: 0.16
Nodes (12): CommandPaletteBodyGroup, CommandPaletteBodyProps, commandPaletteBody, Entry, EntryGroup, GROUPS, isMoveKey(), MOVES (+4 more)

### Community 26 - "navigation.types.ts"
Cohesion: 0.18
Nodes (14): MobileNav(), MobileNavProps, SidebarNavProps, SidebarAccount, SidebarProps, ActiveNavItem, NavCountKey, NavItem (+6 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "SegmentedControl.tsx"
Cohesion: 0.35
Nodes (7): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator()

### Community 29 - "PanelLayout.tsx"
Cohesion: 0.07
Nodes (27): Layout recebe titleKey (chave de I18n tipada) em vez de title, Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps (+19 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "records.ts"
Cohesion: 0.15
Nodes (15): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+7 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Erro do painel vira página Inertia via AdminPanel::ErrorPages (404/403)"
Cohesion: 0.12
Nodes (9): AdminPanel, AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel, AdminPanel::ErrorPages (+1 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.06
Nodes (37): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, MultiSelect, ScaleFade, SlideFade (+29 more)

### Community 35 - "Dashboard/Show.tsx"
Cohesion: 0.15
Nodes (15): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, formatLongDate(), GreetingPeriod, greetingPeriod() (+7 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.27
Nodes (7): readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.09
Nodes (9): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret (+1 more)

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app"
Cohesion: 0.13
Nodes (22): AdminPanel::BaseController, ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app, Rota catch-all sob /admin renderiza o 404 e herda a autenticação, Em produção, páginas de erro sem detalhe técnico (só request_id no 500), Entrega em dois PRs: 404/403, depois 500 e sessão expirada com exceptions_app, ErrorCode, ErrorPage, Forbidden (+14 more)

### Community 40 - "Current"
Cohesion: 0.08
Nodes (9): AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication, AdminPanel, AdminPanel::RequireTwoFactor (+1 more)

### Community 42 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (66): BarActionContext, PageHeader, Trocar de página leva foco ao main, ADR 0018 - js-routes typed path helpers, ADR 0034, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext) (+58 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.20
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 46 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.10
Nodes (20): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+12 more)

### Community 47 - "DataTable.tsx"
Cohesion: 0.10
Nodes (22): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+14 more)

### Community 48 - "usePanelLayout.ts"
Cohesion: 0.17
Nodes (12): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), filterNavigation(), findActiveNavItem(), matches(), pathOf() (+4 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+2 more)

### Community 52 - "Label"
Cohesion: 0.11
Nodes (29): Checkbox(), CheckboxProps, checkbox, FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps (+21 more)

### Community 53 - "app_frontend_routes"
Cohesion: 0.08
Nodes (21): ErrorCode(), ErrorAction(), ErrorPage(), ErrorPageAction, ErrorPageProps, errorPage, adminNavigation, useAutoFocus() (+13 more)

### Community 54 - "GlowSurface.tsx"
Cohesion: 0.19
Nodes (12): GlowSurface(), follow(), GlowSurfaceProps, Parallax(), ParallaxProps, isHoverPointer(), pointerOffset(), pointerRatio() (+4 more)

### Community 55 - "shortcuts.ts"
Cohesion: 0.24
Nodes (13): useKeyboardShortcuts(), ShortcutBindings, EDITABLE_SELECTOR, findTarget(), isEditableTarget(), isModalOpen(), isPrefix(), SEQUENCE_TIMEOUT_MS (+5 more)

### Community 56 - "useRolesEditForm.ts"
Cohesion: 0.26
Nodes (7): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.18
Nodes (14): ACTION_ORDER, GO_TO_ORDER, buildPaletteItems(), pick(), matchesQuery(), normalizeSearch(), PaletteCommand, PaletteGroup (+6 more)

### Community 59 - "CommandPalette.tsx"
Cohesion: 0.28
Nodes (9): CommandPaletteBody(), CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState() (+1 more)

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "CommandPalette.tsx"
Cohesion: 0.20
Nodes (11): answerWith(), combobox(), fetchMock, jsonResponse(), NO_RECORDS, openAndType(), Opener(), pressCtrlK() (+3 more)

### Community 62 - "Card"
Cohesion: 0.11
Nodes (31): PageHeader(), PageHeaderMetric, PageHeaderProps, PageHeaderVariant, pageHeader, useBarAction(), withPanelLayout(), directionOffset (+23 more)

### Community 63 - "FileDropzone.tsx"
Cohesion: 0.16
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+6 more)

### Community 64 - "quickActions.ts"
Cohesion: 0.29
Nodes (9): KeyboardShortcuts(), ShortcutHint(), quickActions, activeShortcuts(), optionsFor(), ALL_PERMISSIONS, KeyboardShortcutsEntry(), shortcuts (+1 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 69 - "useTheme.ts"
Cohesion: 0.18
Nodes (18): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+10 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - ".mcp.json"
Cohesion: 0.11
Nodes (21): ADR 0011: Tidewave MCP for debugging, graphify MCP server via stdio (python3 -m graphify.serve), MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, graphify MCP server / python3 -m graphify.serve (+13 more)

### Community 72 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.25
Nodes (6): AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.15
Nodes (7): AdminPanel, AdminPanel::StoreSettingsController, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.09
Nodes (28): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, Regra: nenhuma atribuição de IA em artefatos (commit-msg hook + CI), Padrão de nome de branch (+20 more)

### Community 77 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 78 - "Admins/Index.tsx"
Cohesion: 0.09
Nodes (22): Pagination(), PaginationProps, ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, ShortcutKey(), useShortcutSequence() (+14 more)

### Community 79 - "Sparkline.tsx"
Cohesion: 0.12
Nodes (14): StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone, toneClass, useIsVisible() (+6 more)

### Community 80 - "Timeline.tsx"
Cohesion: 0.16
Nodes (14): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, EmptyState(), EmptyStateProps, emptyState (+6 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.25
Nodes (15): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+7 more)

### Community 82 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.09
Nodes (25): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, AppVersion (selo), PageHeader (+17 more)

### Community 85 - "LightRibbons.tsx"
Cohesion: 0.15
Nodes (12): LightRibbons(), LightRibbonsProps, drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec (+4 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "fonts.test.ts"
Cohesion: 0.14
Nodes (3): sources, application.css, Fontes Geist self-hosted

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.28
Nodes (7): CommandPaletteBodyOption, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup, CommandPaletteOption(), CommandPaletteOptionProps, commandPaletteOption

### Community 92 - "Avatar.tsx"
Cohesion: 0.24
Nodes (7): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

### Community 93 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.14
Nodes (14): passwords_mailer, loading, messages, boot, password_too_long, reset, pt-BR, admin_panel (+6 more)

### Community 97 - "testing"
Cohesion: 0.07
Nodes (28): Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing, click_button não acha botão só com aria-label, Spec de auditoria deve checar whodunnit além de change_reason (+20 more)

### Community 98 - "i18n"
Cohesion: 0.22
Nodes (8): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero

### Community 100 - "StatCard.tsx"
Cohesion: 0.26
Nodes (7): deltaTone, StatCard(), Skeleton(), SkeletonProps, skeleton, DesignSystemGallery, DesignSystemShow()

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "useMotionDisabled"
Cohesion: 0.24
Nodes (5): SceneBackground(), Magnetic(), pull(), MagneticProps, useMotionDisabled()

### Community 105 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.11
Nodes (8): AdminPanel, AdminPanel::SearchesController, Admins, Admins::Search, Admins::Search::Result, CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "graphify-sync-docs"
Cohesion: 0.14
Nodes (35): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Job knowledge_graph (CI), Regra: consultar o grafo antes de mudança não trivial, Regra: nunca commitar com o grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho (+27 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "DateRangePicker.tsx"
Cohesion: 0.17
Nodes (11): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+3 more)

### Community 132 - "useErrorSuggestions.ts"
Cohesion: 0.29
Nodes (6): ErrorPageSuggestion, ERROR_SUGGESTIONS, @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 134 - "prism.test.tsx"
Cohesion: 0.29
Nodes (4): canvas(), FakeGl, host(), originalGetContext

### Community 135 - "vitest"
Cohesion: 0.05
Nodes (29): base, defaultShortcuts, renderActions(), { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion, defaultProps, fakeRegister (+21 more)

### Community 136 - "v0.22.0-preview: Telas de acesso"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 143 - "useKeyboardShortcuts.test.tsx"
Cohesion: 0.24
Nodes (7): ShortcutHintProps, ShortcutTarget, onNavigate, press(), Probe(), targets, type()

### Community 145 - "admin"
Cohesion: 0.05
Nodes (48): admins, passwords, profiles, quick_actions, roles, sessions, store_settings, two_factor_authentications (+40 more)

### Community 148 - "useAdminsEditForm.ts"
Cohesion: 0.24
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminToEdit, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Decisão, Status

### Community 159 - "Tooltip.tsx"
Cohesion: 0.47
Nodes (3): Tooltip só complementa nome acessível, TooltipProps, tooltipContent

### Community 168 - "tokens.test.ts"
Cohesion: 0.08
Nodes (35): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+27 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "setup.ts"
Cohesion: 0.12
Nodes (7): SceneBackground, ResizeObserverStub, jsdom sem getContext: stub 2d, webgl2 devolve null, Cleanup global do Testing Library em test/setup.ts, jsdom sem scrollIntoView; portal Radix não zera body.innerHTML, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 180 - "tailwind-variants"
Cohesion: 0.24
Nodes (7): mobileNav, BadgeProps, badge, Spinner(), SpinnerProps, spinner, tailwind-variants

### Community 193 - "surfaceEffects.test.tsx"
Cohesion: 0.18
Nodes (9): ShineSweep(), ShineSweepProps, TiltSurface(), tilt(), TiltSurfaceProps, TiltSurfaceEntry(), buttonWrapper(), RECT (+1 more)

### Community 194 - "Paleta de comandos própria sobre Radix Dialog"
Cohesion: 0.24
Nodes (10): CommandPalette, commandPalette.ts, useCommandPaletteBody, useCommandPaletteRecords, useCommandPaletteState, useKeyboardShortcuts, useShortcutSequence, Teclado: foco visivel, atalhos em sequencia G/N, WCAG 2.1.4 (+2 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "v0.23.0-preview: Páginas 404 e 403"
Cohesion: 0.25
Nodes (9): AdminPanel::ErrorPages, AdminPanel::ErrorsController, 403 mostra só a chave da permissão, antes de qualquer busca de registro, v0.23.0-preview: Páginas 404 e 403, Página 403 mostra a chave da permissão exigida, Página 404 do painel com numeral em gradiente e telas sugeridas, Permissão negada deixa de redirecionar ao dashboard com aviso, Entrada Páginas de erro na galeria de design (+1 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterPopover.tsx"
Cohesion: 0.19
Nodes (10): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry() (+2 more)

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 239 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react-i18next"
Cohesion: 0.07
Nodes (43): Badge(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+35 more)

### Community 242 - "AdminPanel::RolesController"
Cohesion: 0.13
Nodes (6): AdminPanel, AdminPanel::RolesController, Role, Roles, Roles::Search, Roles::Search::Result

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "disable_two_factor"
Cohesion: 0.25
Nodes (8): disable_two_factor, admin, description, not_enabled, not_found, success, pt-BR, cli

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 252 - "barAction.test.tsx"
Cohesion: 0.29
Nodes (3): Callback, FakeIntersectionObserver, observers

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "models"
Cohesion: 0.22
Nodes (9): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, activerecord (+1 more)

### Community 269 - "pr-self-review skill"
Cohesion: 0.14
Nodes (18): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, security, Busca entre tipos checa permissão no servidor e devolve vazio, dangerouslySetInnerHTML só com conteúdo do servidor, Valor aleatório sensível usa fonte criptográfica, Validação sempre no servidor (+10 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.20
Nodes (7): System specs com marcação fine_pointer: true (Chromium headless sem apontador), Opção do Cuprite vai em driven_by options, não register_driver, Chromium headless sem mouse: fine_pointer: true, center_of(), current_center_of(), mouse(), wait_until()

### Community 274 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.29
Nodes (3): ADR 0014 - Locale padrão e separação de conteúdo, Bug: descrições das rake tasks de admin como Translation missing, Convenção: todo texto visível passa por chave de I18n

### Community 275 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 276 - "Admins/Edit.types.ts"
Cohesion: 0.48
Nodes (4): AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 278 - "Button"
Cohesion: 0.10
Nodes (22): Button(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, Dialog(), DialogProps, dialogContent (+14 more)

### Community 279 - "usePasswordGenerator.ts"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 283 - "Backend Conventions"
Cohesion: 0.07
Nodes (25): docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/code-structure.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/two-factor-authentication.md, Backend Conventions (+17 more)

### Community 284 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "Movimento por primitivos, respeita prefers-reduced-motion"
Cohesion: 0.19
Nodes (17): cursor.css, CustomCursor, GlowSurface, LightRibbons, Magnetic, motion.css, MotionProvider, Odometer (+9 more)

### Community 322 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 323 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.33
Nodes (5): jsdom não calcula layout (offsetLeft/Width = 0), Radix RadioGroup/Tabs: seta só marca se a tecla seguir pressionada, System spec com transição não usa sleep fixo (wait_until_aligned, hold_key), box(), wait_until_aligned()

### Community 324 - "quickActions.types.ts"
Cohesion: 0.60
Nodes (3): filterQuickActions(), QuickAction, actions

### Community 325 - "@hookform/resolvers"
Cohesion: 0.47
Nodes (4): DisableTwoFactorFormValues, disableTwoFactorSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 326 - "useAdminsNewForm.ts"
Cohesion: 0.47
Nodes (4): AdminsNewFormValues, adminsNewSchema, zod@^4.6.7, zod

### Community 327 - "inertia.tsx"
Cohesion: 0.09
Nodes (24): Separator decorativo e Skeleton aria-hidden, NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress() (+16 more)

### Community 328 - "@inertiajs/react"
Cohesion: 0.08
Nodes (26): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, Banner(), BannerProps (+18 more)

### Community 330 - "routes.rb"
Cohesion: 0.40
Nodes (4): AdminPanel::SessionsController, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39), URL de ação de entrada sem /new (rotas customizadas, scope em vez de namespace)

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (16): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+8 more)

### Community 340 - "Admins/Edit.test.tsx"
Cohesion: 0.22
Nodes (7): DeleteAdminDialog(), renderDialog(), { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 341 - "motion"
Cohesion: 0.11
Nodes (19): PanelLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, offsetFor(), SlideFade(), SlideFadeDirection, Toast() (+11 more)

### Community 342 - "useDeleteAdminForm.ts"
Cohesion: 0.60
Nodes (3): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema

### Community 345 - "Permission"
Cohesion: 0.10
Nodes (7): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 346 - "on"
Cohesion: 0.50
Nodes (4): on, pull_request, push, branches

### Community 350 - "auditEventColumns.tsx"
Cohesion: 0.06
Nodes (48): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone (+40 more)

### Community 353 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.09
Nodes (21): bin/rails admin:disable_two_factor, bin/rails db:seed, v0.3.0-preview: Auditoria de alterações, telas de acesso e RBAC, Telas de login, 2FA e reset de senha (Zod + RHF + i18next), Auditoria de mudança de registro com motivo e reversão, Estrutura docs/bugs e docs/changelog, Componentes Input, Button, Label, FieldError, Motion, js-routes e tema claro/escuro (+13 more)

### Community 354 - "Índice de bugs (tabela)"
Cohesion: 0.11
Nodes (30): docs/bugs/testing-and-tooling.md, @inertiajs/vite, .markdownlint.json, .vscode/settings.json, AdminPanel::DashboardsController, AdminPanel::QuickActionsController, app/controllers/admin_panel/authorization_test_controller.rb, AuditEvents::RecentActivity (+22 more)

### Community 357 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (16): Login dos system specs espera com prazo largo, DESIGN.md, New.test.tsx, SharedProps, useAdminsNewForm, docs/bugs/code-structure.md, Registro de bugs (README), docs/bugs/testing-and-tooling.md (+8 more)

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 366 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.40
Nodes (5): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)

### Community 367 - "Agentes do projeto (README)"
Cohesion: 0.50
Nodes (4): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README)

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.11
Nodes (11): AdminRecoveryCode, AdminSession, ApplicationRecord, RolePermission, StoreSetting, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission (+3 more)

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.36
Nodes (6): keyboard(), open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

### Community 371 - "react"
Cohesion: 0.17
Nodes (11): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, Input(), InputProps, input, FormSectionEntry() (+3 more)

### Community 376 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.50
Nodes (4): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, change_reason_required

### Community 377 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 378 - "v0.20.0-preview: Paleta de comandos"
Cohesion: 0.29
Nodes (7): docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design, Busca da paleta sem acento/maiúscula, navegação só por teclado, aviso a leitor de tela, Botão de busca da barra lateral passa a abrir a paleta, v0.20.0-preview: Paleta de comandos

### Community 379 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 381 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 382 - "Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)"
Cohesion: 0.50
Nodes (4): SEARCH_DEBOUNCE_MS, useDataTable, Busca da DataTable: uma requisição e entrada de histórico por tecla (#116), Busca com debounce e replace no histórico

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

## Ambiguous Edges - Review These
- `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação` → `Capybara all minimum: 1 pega lista animada pela metade (usar count:)`  [AMBIGUOUS]
  docs/contributing/testing.md · relation: conceptually_related_to

## Knowledge Gaps
- **380 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+375 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1372 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **208 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `groupByDay.ts`, `Reformulação do painel admin: plano de implementação`, `Hierarquia fixa de componente/arquivo`, `docs/adr/README.md - Índice de ADRs`, `QuickActions.tsx`, `DESIGN.md`, `devDependencies`, `docs/environment-setup.md`, `CLAUDE.md`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `react`, `PanelLayout.tsx`, `Tooltip.tsx`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `Dashboard/Show.tsx`, `ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app`, `tokens.test.ts`, `ADR 0021 RBAC role and permission model`, `DataTable.tsx`, `Label`, `app_frontend_routes`, `Card`, `Movimento por primitivos, respeita prefers-reduced-motion`, `Paleta de comandos própria sobre Radix Dialog`, `inertia.tsx`, `CONTRIBUTING.md`, `fonts.test.ts`, `auditEventColumns.tsx`, `v0.4.0-preview: Painel de administração v1`, `testing`, `Bugs: estrutura de código`, `Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _380 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `groupByDay.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11956521739130435 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `DesignSystemGallery.tsx`, `DateRangePicker.tsx`, `Sidebar.test.tsx`, `radix-ui`, `vitest`, `QuickActions.tsx`, `devDependencies`, `Odometer.tsx`, `UserMenu.tsx`, `useSidebarState.ts`, `dependencies`, `Button`, `usePasswordGenerator.ts`, `useCommandPaletteBody.ts`, `CardFooter.tsx`, `PanelLayout.tsx`, `SegmentedControl.tsx`, `records.ts`, `Tooltip.tsx`, `Dashboard/Show.tsx`, `prism.test.tsx`, `DataTable.tsx`, `usePanelLayout.ts`, `tailwind-variants`, `app_frontend_routes`, `GlowSurface.tsx`, `Label`, `shortcuts.ts`, `CommandPalette.tsx`, `Card`, `FileDropzone.tsx`, `quickActions.ts`, `surfaceEffects.test.tsx`, `CardHeader.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `inertia.tsx`, `@inertiajs/react`, `CardBody.tsx`, `Admins/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `DropdownMenuItem.tsx`, `useDataTable.ts`, `Tabs.tsx`, `LightRibbons.tsx`, `motion`, `persistentLayout.test.tsx`, `auditEventColumns.tsx`, `StatCard.tsx`, `useMotionDisabled`, `FilterPopover.tsx`, `Separator.tsx`, `react-i18next`, `react`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação` and `Capybara all minimum: 1 pega lista animada pela metade (usar count:)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._