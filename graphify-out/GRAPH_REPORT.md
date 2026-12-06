# Graph Report - ecommerce-inertia-ruby  (2026-12-06)

## Corpus Check
- 958 files · ~265,216 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3889 nodes · 8416 edges · 403 communities (184 shown, 219 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 219 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f76f7df7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ADR 0053 - PanelLayout como layout persistente do Inertia
- Admins/Index.tsx
- registry.ts
- with
- Sidebar.test.tsx
- v0.2.0-preview: Autenticação do admin
- Reformulação do painel admin: plano de implementação
- cable
- ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova
- QuickActions.tsx
- DESIGN.md
- package.json
- admin_routes_spec
- dataEffects.test.tsx
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- docs/contributing/README.md - Índice de convenções
- Specs de login feito à mão caíam no CI: só `sign_in_as_admin` tinha o prazo largo
- DateRangePicker.tsx
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- navigation.types.ts
- .call
- ErrorPage.tsx
- CustomCursor.tsx
- compilerOptions
- records.ts
- Admin
- Current
- docs/bugs/accessibility.md
- CommandPalette.tsx
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app
- AdminPanel::Authentication
- Drawer.tsx
- Convenções de frontend (React/TypeScript)
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- NavigationProgress.tsx
- motion
- useMotionDisabled
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- react-i18next
- .mcp.json
- Magnetic.tsx
- Card.test.tsx
- useRolesEditForm.ts
- production
- useCommandPaletteBody.ts
- AuditEvents/Index.tsx
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- radix-ui
- PageHeader
- FileDropzone.tsx
- useAdminsEditForm.ts
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- command_merge
- useTheme.ts
- compilerOptions
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
- ADR 0022 Test environment credentials committed
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
- CLAUDE.md
- useDataTable.ts
- Dashboard/Show.tsx
- Sparkline.tsx
- Timeline.tsx
- Tabs.tsx
- ADR 0054 - Releases versionadas e tags git
- updates
- Reformulação do painel admin: funcionalidades pendentes
- LightRibbons.tsx
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- ref_entrypoints_application_css_raw
- CommandPaletteBody.tsx
- 0034 - Shell do painel admin: navegação como dado e sidebar recolhível
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- i18n
- Skeleton
- clear_solid_queue_finished_jobs
- Telas de erro (seção 14): 404, 403, 500, sessão expirada
- EcommerceInertiaRuby
- CreateActiveStorageTables
- create
- CommandPalette::Search
- graphify-sync-docs
- Topbar.tsx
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
- docs/bugs/testing-and-tooling.md
- SkipLink.tsx
- Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco
- vitest
- BrowserHelpers
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- Avatar.tsx
- admin
- README.md
- call
- call
- admin_credentials.rb
- Tooltip.tsx
- GradientBlob.test.tsx
- contrast.ts
- v0.19.0-preview: Atalhos de teclado
- Banner.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- graphify_sync_docs_test.py
- ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- Registro de bugs (README)
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- FilterPopover.tsx
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- withPanelLayout.tsx
- AdminPanel::SearchesController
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
- AdminPanel::DashboardsController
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
- security
- roles
- admin_custom_cursor_spec.rb
- AdminPanel::TwoFactorAuthenticationsController
- usePanelLayout.ts
- glass.test.ts
- Dialog.tsx
- Label
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- ActivityFeed.tsx
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- tailwind-variants
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- Popover.tsx
- AdminPanel::DesignSystemsController
- i18next
- admin_tabs_and_segmented_spec.rb
- useAuditEventFilters.ts
- v0.4.0-preview: Painel de administração v1
- react-hook-form
- disable_two_factor
- lucide-react
- AdminPanel::ErrorPages
- SkipLink em layout com navegação
- InertiaHelpers
- Badge
- scrollbar.test.ts
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- Admins/Edit.test.tsx
- PanelLayout.tsx
- DataTable.test.tsx
- Contraste sobre vidro no pior caso, com fallback sólido
- EmptyState
- Permission
- Role
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- auditEventColumns.tsx
- application.html
- .call
- SegmentedControl.tsx
- .call
- Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)
- PanelLayout.test.tsx
- AdminSession
- ApplicationController
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- PageHeader.types.ts
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- react
- Separator.tsx
- rake.rb
- Tooltip do botão da sidebar preso ou reabrindo em flash (#71)
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- DataTableHeaderCell.tsx
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- request.get? sozinho trata HEAD como mutação (#51)
- ErrorsController
- Link.tsx
- admin_error_pages_spec.rb
- on
- .call
- v0.21.0-preview: Busca de registros na paleta
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- Roles/Edit.test.tsx
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Dashboard/Show.test.tsx
- PaperTrail só rastreia campo editorial
- mockMobileViewport
- docs/bugs/code-structure.md
- AdminPanel::ErrorPages
- ErrorMeta
- ExceptionsApp
- useCopyToClipboard
- useReload

## God Nodes (most connected - your core abstractions)
1. `vitest` - 156 edges
2. `react` - 148 edges
3. `react-i18next` - 132 edges
4. `@testing-library/react` - 117 edges
5. `Button()` - 100 edges
6. `Convenções de frontend (React/TypeScript)` - 100 edges
7. `DESIGN.md` - 86 edges
8. `lucide-react` - 84 edges
9. `@testing-library/user-event` - 61 edges
10. `docs/environment-setup.md` - 60 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `findActiveNavItem()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/findActiveNavItem.ts

## Import Cycles
- None detected.

## Communities (403 total, 219 thin omitted)

### Community 0 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.09
Nodes (21): BarActionContext, ErrorPage, ErrorScreen, PageHeader, Parallax, Trocar de página leva foco ao main, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros (+13 more)

### Community 1 - "Admins/Index.tsx"
Cohesion: 0.24
Nodes (9): AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog(), useAdminRowActions(), AdminsIndex(), AdminRow, AdminsIndexProps, renderDialog() (+1 more)

### Community 2 - "registry.ts"
Cohesion: 0.07
Nodes (37): Card(), CardProps, card, readColorTokens(), DesignSystemGallery(), GalleryControls(), GalleryControlsProps, GalleryEntry() (+29 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.19
Nodes (13): MobileNav(), mobileNav, SidebarBrand(), SidebarNav(), SidebarSearch(), SidebarSearchProps, Sidebar(), sidebar (+5 more)

### Community 5 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.08
Nodes (26): bin/rails admin:create, bin/rails db:seed, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants (+18 more)

### Community 6 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.11
Nodes (24): ADR 0013, ADR 0039 - Admin session expiration, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, AuthLayout (+16 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.12
Nodes (18): CommandPalette, ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara (+10 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.05
Nodes (63): KeyboardShortcuts(), QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, ShortcutHint(), ShortcutHintProps (+55 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.07
Nodes (50): DataTable, data-table-header-cell, Drawer, Acessibilidade é baseline obrigatório, Separator decorativo e Skeleton aria-hidden, ADR 0003: Fully custom admin, no page builder, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017 (+42 more)

### Community 11 - "package.json"
Cohesion: 0.05
Nodes (58): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4 (+50 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.25
Nodes (14): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), dropdownMenuLabel (+6 more)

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
Cohesion: 0.13
Nodes (19): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+11 more)

### Community 19 - "dependencies"
Cohesion: 0.05
Nodes (38): Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), dependencies, date-fns@^4.4.0, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0 (+30 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (37): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ResizeObserverStub, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+29 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Um event_type de AuditEvent por fato

### Community 22 - "docs/contributing/README.md - Índice de convenções"
Cohesion: 0.10
Nodes (19): Namespace não colide com model (AdminPanel vs Admin), URL de entrada sem /new (scope em vez de namespace), Limite explícito de tamanho em coluna string, pr-self-review skill, Backend Conventions, Code Style and Architecture, docs/contributing/README.md - Índice de convenções, SECURITY.md (+11 more)

### Community 23 - "Specs de login feito à mão caíam no CI: só `sign_in_as_admin` tinha o prazo largo"
Cohesion: 0.26
Nodes (6): Login nos system specs estourava os 2s do Capybara com a cena WebGL, Specs de login feito à mão caíam no CI: só `sign_in_as_admin` tinha o prazo largo, Chromium headless sem mouse: exemplo fine_pointer, sign_in_as_admin, SIGN_IN_WAIT, submit_login_form

### Community 24 - "DateRangePicker.tsx"
Cohesion: 0.22
Nodes (10): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+2 more)

### Community 25 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.13
Nodes (19): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Entrada 'Páginas de erro' na galeria de design, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Galeria de design renderiza componentes reais, Pendente: Playwright como dependência de dev em testes reais, Conta de verificação no navegador (Playwright MCP) (+11 more)

### Community 26 - "navigation.types.ts"
Cohesion: 0.22
Nodes (12): MobileNavProps, SidebarNavProps, SidebarAccount, SidebarProps, findActiveNavItem(), matches(), pathOf(), ActiveNavItem (+4 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "ErrorPage.tsx"
Cohesion: 0.08
Nodes (26): ErrorCode(), ErrorMeta(), ErrorAction(), ErrorPage(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, ErrorPageSuggestion (+18 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.12
Nodes (12): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, useMediaQuery(), CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA (+4 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "records.ts"
Cohesion: 0.15
Nodes (16): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+8 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 34 - "docs/bugs/accessibility.md"
Cohesion: 0.10
Nodes (17): MultiSelect, ScaleFade, SlideFade, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Bug: Dialog sem aria-describedby (#56) (+9 more)

### Community 35 - "CommandPalette.tsx"
Cohesion: 0.14
Nodes (18): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), CommandPaletteEntry() (+10 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.13
Nodes (12): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms (+4 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app"
Cohesion: 0.09
Nodes (33): AdminPanel::BaseController, AdminPanel::ErrorPages, ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app, 403 mostra só a chave da permissão e vem antes da busca do registro, Rota catch-all sob /admin renderiza o 404 e herda a autenticação, 500 via config.exceptions_app e ErrorsController sem auth, sessão ou banco, Destino do login vem do Referer só se for caminho do próprio painel, Em produção, páginas de erro sem detalhe técnico (só request_id no 500) (+25 more)

### Community 40 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 41 - "Drawer.tsx"
Cohesion: 0.21
Nodes (10): offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+2 more)

### Community 42 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (24): SceneBackground, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, adminNavigation, sources, wrap-anywhere, Tipografia Geist e Geist Mono hospedadas, Convenções de frontend (React/TypeScript) (+16 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.20
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 46 - "NavigationProgress.tsx"
Cohesion: 0.14
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 47 - "motion"
Cohesion: 0.10
Nodes (19): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, DataTable(), dataTable, useRowDrawer() (+11 more)

### Community 48 - "useMotionDisabled"
Cohesion: 0.21
Nodes (9): Odometer(), OdometerProps, Parallax(), ParallaxProps, useMotionDisabled(), ODOMETER_DIGITS, OdometerToken, tokenizeOdometer() (+1 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.18
Nodes (11): ADR 0021 - permissoes no backend, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap em db/seeds.rb idempotente, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+3 more)

### Community 52 - "react-i18next"
Cohesion: 0.10
Nodes (26): ShineSweep(), ShineSweepProps, Button(), FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps (+18 more)

### Community 53 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 54 - "Magnetic.tsx"
Cohesion: 0.13
Nodes (17): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, TiltSurface(), tilt() (+9 more)

### Community 55 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 56 - "useRolesEditForm.ts"
Cohesion: 0.23
Nodes (8): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, Contexto, @inertiajs/react

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.11
Nodes (22): Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), ACTION_ORDER (+14 more)

### Community 59 - "AuditEvents/Index.tsx"
Cohesion: 0.20
Nodes (9): Pagination(), PaginationProps, MultiSelect(), AuditEventFilters(), AuditEventFiltersProps, AuditEventsIndex(), AuditActor, AuditEventsIndexProps (+1 more)

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "radix-ui"
Cohesion: 0.18
Nodes (8): DropdownMenuItemProps, dropdownMenuItem, DropdownMenuLabelProps, DropdownMenuSeparatorProps, dropdownMenuSeparator, DropdownMenuTriggerProps, DropdownMenuProps, radix-ui

### Community 62 - "PageHeader"
Cohesion: 0.19
Nodes (17): PageHeader(), pageHeader, useBarAction(), LightRibbons(), directionOffset, Reveal(), RevealDirection, RevealElement (+9 more)

### Community 63 - "FileDropzone.tsx"
Cohesion: 0.26
Nodes (7): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry()

### Community 64 - "useAdminsEditForm.ts"
Cohesion: 0.17
Nodes (11): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+3 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "command_merge"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 69 - "useTheme.ts"
Cohesion: 0.18
Nodes (18): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+10 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.12
Nodes (20): DESIGN.md, ADR 0030 - Store settings logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear (+12 more)

### Community 72 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.11
Nodes (17): AdminPanel::SessionsController, MobileNav, New.test.tsx, SEARCH_DEBOUNCE_MS, SidebarBrand, SidebarNav, useAdminsNewForm, useDataTable (+9 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CLAUDE.md"
Cohesion: 0.10
Nodes (27): docs/roadmap/admin-redesign-pending-features.md, ADR 0001 - Record architecture decisions, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Regra: nunca commitar com o grafo desatualizado, Regra: nenhuma atribuição de IA em artefatos (commit-msg hook + CI) (+19 more)

### Community 77 - "useDataTable.ts"
Cohesion: 0.18
Nodes (14): DataTableHeaderCellProps, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch() (+6 more)

### Community 78 - "Dashboard/Show.tsx"
Cohesion: 0.18
Nodes (10): ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps (+2 more)

### Community 79 - "Sparkline.tsx"
Cohesion: 0.16
Nodes (13): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone (+5 more)

### Community 80 - "Timeline.tsx"
Cohesion: 0.17
Nodes (13): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+5 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.19
Nodes (19): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+11 more)

### Community 82 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.09
Nodes (32): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro) (+24 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Reformulação do painel admin: funcionalidades pendentes"
Cohesion: 0.12
Nodes (16): ActivityFeed, ADR 0041 - Auditoria de evento sem admin, ADR 0042 - owner imutavel, AuditEventFilters, DeleteAdminDialog, Reformulação do painel admin: funcionalidades pendentes, FileDropzone, PasswordGenerator (+8 more)

### Community 85 - "LightRibbons.tsx"
Cohesion: 0.15
Nodes (12): LightRibbonsProps, useIsVisible(), drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec (+4 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

### Community 92 - "0034 - Shell do painel admin: navegação como dado e sidebar recolhível"
Cohesion: 0.40
Nodes (4): 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Status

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
Cohesion: 0.09
Nodes (19): sources, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing, CSS testado com ?raw entra em test.css.include (+11 more)

### Community 98 - "i18n"
Cohesion: 0.22
Nodes (8): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero

### Community 100 - "Skeleton"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "Telas de erro (seção 14): 404, 403, 500, sessão expirada"
Cohesion: 0.06
Nodes (39): ADR 0052 - versões -preview, ADR 0054 - releases e tags, ADR 0058 - páginas de erro (atualizado nesta versão), v0.15.0-preview: fundo 3D Prisma (#147), v0.17.0-preview: cursor personalizado (#152), v0.20.0-preview: paleta de comandos ⌘K (#155), v0.22.0-preview: telas de acesso (#157), v0.23.0-preview: páginas 404 e 403 (#158) (+31 more)

### Community 105 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "graphify-sync-docs"
Cohesion: 0.15
Nodes (35): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Grafo de conhecimento graphify versionado, MCP server e CI, Regra: consultar o grafo antes de mudança não trivial, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote (+27 more)

### Community 108 - "Topbar.tsx"
Cohesion: 0.44
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), formatVersion()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.10
Nodes (21): Opções do Cuprite nunca valiam: `driven_by` re-registra o driver; Chromium frio estourava 10s do Ferrum, Specs do cursor falhavam na suíte completa: flags do Chromium só valem na primeira sessão, Teste da galeria de design estourava o limite de 5s só na suíte completa, Throttle de login do Rack::Attack acumulava entre system specs, `markdownlint` falso positivo de heading duplicado no template de docs/bugs, `window.matchMedia` ausente no jsdom quebrava testes com `Popover`, `params: { chave: [] }` chega no controller como `[""]`, `react/prop-types` falso positivo com `usePage().props` desestruturado (+13 more)

### Community 132 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 134 - "Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco"
Cohesion: 0.12
Nodes (6): AdminPanel, Erro do painel vira página Inertia (AdminPanel::ErrorPages), Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco, Specs de erro 500 e CSRF vencido alteram config só durante o exemplo, errors_controller.rb, ExceptionsApp

### Community 135 - "vitest"
Cohesion: 0.06
Nodes (25): base, { visitMock, pageProps }, mockUseReducedMotion, defaultProps, fakeRegister, options, options, { routerDeleteMock } (+17 more)

### Community 143 - "Avatar.tsx"
Cohesion: 0.26
Nodes (7): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

### Community 145 - "admin"
Cohesion: 0.05
Nodes (48): admins, passwords, profiles, quick_actions, roles, sessions, store_settings, two_factor_authentications (+40 more)

### Community 148 - "README.md"
Cohesion: 0.20
Nodes (10): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, docs/adapting-to-a-new-niche.md, README.md (+2 more)

### Community 159 - "Tooltip.tsx"
Cohesion: 0.25
Nodes (8): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, Tooltip(), TooltipProps, tooltipContent

### Community 167 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 168 - "contrast.ts"
Cohesion: 0.22
Nodes (11): channel(), compositeOver(), contrastRatio(), relativeLuminance(), toHex(), TokenMap, block(), hex() (+3 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 180 - "Banner.tsx"
Cohesion: 0.39
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 194 - "ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable"
Cohesion: 0.15
Nodes (14): AdminRowActionsButtons, AdminRowActionsMenu, Telas Admins, Papéis e Auditoria, rowActions recebe contexto 'table' | 'drawer', ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable, Linha anuncia que abre diálogo; foco preso, Esc, retorno do foco, Decisão: detalhe padrão em toda DataTable, não opt-in por prop, Linha clicável por mouse e teclado; controles internos não abrem; linha aberta destacada (+6 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "Registro de bugs (README)"
Cohesion: 0.15
Nodes (13): ADR 0015 - Organização de registro de bugs e changelog, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/two-factor-authentication.md, Registro de bugs (README) (+5 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterPopover.tsx"
Cohesion: 0.23
Nodes (8): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterPopoverEntry(), Harness(), options

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 239 - "withPanelLayout.tsx"
Cohesion: 0.24
Nodes (6): withPanelLayout(), DesignSystemGallery, DesignSystemShow(), TwoFactorNewProps, adminsLayout, rolesLayout

### Community 241 - "react-i18next"
Cohesion: 0.09
Nodes (31): Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+23 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "disable_two_factor"
Cohesion: 0.22
Nodes (5): ADR 0014 - Locale padrão e separação de conteúdo, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, pt-BR, Convenção: todo texto visível passa por chave de I18n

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

### Community 257 - "models"
Cohesion: 0.22
Nodes (9): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, activerecord (+1 more)

### Community 269 - "security"
Cohesion: 0.16
Nodes (15): ADR 0010: Security practices as baseline, handleGenerate(), generatePassword(), GeneratePasswordOptions, generatePassword, CommandPalette::Search, security, Mensagem de erro genérica contra enumeração de contas (+7 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.32
Nodes (4): center_of(), current_center_of(), mouse(), wait_until()

### Community 275 - "usePanelLayout.ts"
Cohesion: 0.12
Nodes (18): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), listeners, readCollapsed(), subscribe(), useSidebarState() (+10 more)

### Community 276 - "glass.test.ts"
Cohesion: 0.22
Nodes (6): MEASURED_SCENE_BACKDROP, sources, WORST_CASE_BACKDROP, DESIGN.md, Superfícies, elevação e vidro (blur, só em contêineres principais), Cartões do tema escuro usavam a sombra do tema claro (--shadow-card em @theme) (#146)

### Community 278 - "Dialog.tsx"
Cohesion: 0.18
Nodes (11): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, Dialog(), DialogProps, dialogContent (+3 more)

### Community 279 - "Label"
Cohesion: 0.11
Nodes (23): FilterOption, FilterPopoverProps, Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label (+15 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "ActivityFeed.tsx"
Cohesion: 0.15
Nodes (16): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+8 more)

### Community 283 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.06
Nodes (36): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, v0.22.0-preview: Telas de acesso, ADR 0057 registra marca da loja e que nenhuma tela de acesso expõe o e-mail (+28 more)

### Community 284 - "tailwind-variants"
Cohesion: 0.31
Nodes (5): SidebarBrandProps, sidebarBrand, SpinnerProps, spinner, tailwind-variants

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "Popover.tsx"
Cohesion: 0.31
Nodes (6): MultiSelectOption, MultiSelectProps, Popover(), PopoverProps, popoverContent, popoverScrollArea

### Community 322 - "i18next"
Cohesion: 0.25
Nodes (6): ptBR, t, i18next, CustomTypeOptions, Convenção: i18next com chave literal, sem sintaxe de seletor, i18next

### Community 324 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 325 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 326 - "react-hook-form"
Cohesion: 0.05
Nodes (38): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues, passwordResetSchema, PasswordRequestFormValues (+30 more)

### Community 327 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 328 - "lucide-react"
Cohesion: 0.11
Nodes (18): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, PasswordEditForm(), PasswordNewForm() (+10 more)

### Community 330 - "AdminPanel::ErrorPages"
Cohesion: 0.24
Nodes (3): AdminPanel, AdminPanel::ErrorsController, AdminPanel::ErrorPages

### Community 333 - "Badge"
Cohesion: 0.44
Nodes (5): Badge(), BadgeProps, badge, at(), TimelineEntry()

### Community 334 - "scrollbar.test.ts"
Cohesion: 0.22
Nodes (7): ColorTokensEntry(), formatRatio(), themes, blendedThumb(), sources, themeBlock(), Barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (#128)

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (16): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+8 more)

### Community 340 - "Admins/Edit.test.tsx"
Cohesion: 0.18
Nodes (6): admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 341 - "PanelLayout.tsx"
Cohesion: 0.13
Nodes (15): Layout recebe titleKey (chave de I18n tipada) em vez de title, BarActionContext, BarActionContextValue, BarActionState, PanelLayout(), TopbarProps, Toast(), ToastProvider() (+7 more)

### Community 342 - "DataTable.test.tsx"
Cohesion: 0.25
Nodes (8): DataTableColumn, columns, desktopTable(), firstRow(), renderTable(), Row, rows, Drawer de detalhe da DataTable repetia a primeira coluna (#81)

### Community 344 - "EmptyState"
Cohesion: 0.39
Nodes (4): EmptyState(), EmptyStateProps, emptyState, EmptyStateEntry()

### Community 345 - "Permission"
Cohesion: 0.12
Nodes (6): Permission, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 350 - "auditEventColumns.tsx"
Cohesion: 0.16
Nodes (19): AuditEventRecord, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon() (+11 more)

### Community 353 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 355 - "SegmentedControl.tsx"
Cohesion: 0.42
Nodes (6): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb

### Community 356 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 357 - "Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)"
Cohesion: 0.22
Nodes (11): AuthLayout, Avatar, current_admin_json, PanelLayout, SharedProps, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80) (+3 more)

### Community 358 - "PanelLayout.test.tsx"
Cohesion: 0.25
Nodes (4): defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 366 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.40
Nodes (4): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Contexto, Decisão, Status

### Community 367 - "PageHeader.types.ts"
Cohesion: 0.50
Nodes (3): PageHeaderMetric, PageHeaderProps, PageHeaderVariant

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.36
Nodes (6): keyboard(), open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

### Community 371 - "react"
Cohesion: 0.15
Nodes (13): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, Input(), InputProps, input, FieldEntry() (+5 more)

### Community 372 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 374 - "Tooltip do botão da sidebar preso ou reabrindo em flash (#71)"
Cohesion: 0.50
Nodes (4): Sidebar, SidebarItem, Tooltip, Tooltip do botão da sidebar preso ou reabrindo em flash (#71)

### Community 376 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.25
Nodes (6): AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 377 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 378 - "DataTableHeaderCell.tsx"
Cohesion: 0.53
Nodes (3): aria-sort=none em coluna ordenável, DataTableHeaderCell(), dataTableHeaderCell

### Community 379 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 387 - "v0.21.0-preview: Busca de registros na paleta"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 388 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 389 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 390 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

## Knowledge Gaps
- **386 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+381 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1390 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **219 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Reformulação do painel admin: plano de implementação`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `QuickActions.tsx`, `DESIGN.md`, `package.json`, `dependencies`, `docs/contributing/README.md - Índice de convenções`, `Label`, `ActivityFeed.tsx`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `CustomCursor.tsx`, `Tooltip.tsx`, `docs/bugs/accessibility.md`, `ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app`, `contrast.ts`, `ADR 0021 RBAC role and permission model`, `NavigationProgress.tsx`, `motion`, `react-i18next`, `PageHeader`, `Popover.tsx`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)`, `CLAUDE.md`, `scrollbar.test.ts`, `Timeline.tsx`, `ADR 0054 - Releases versionadas e tags git`, `PanelLayout.tsx`, `ref_entrypoints_application_css_raw`, `auditEventColumns.tsx`, `testing`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `Topbar.tsx`, `Tooltip do botão da sidebar preso ou reabrindo em flash (#71)`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _386 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ADR 0053 - PanelLayout como layout persistente do Inertia` be split into smaller, more focused modules?**
  _Cohesion score 0.0873015873015873 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Admins/Index.tsx`, `registry.ts`, `Sidebar.test.tsx`, `SkipLink.tsx`, `vitest`, `QuickActions.tsx`, `package.json`, `dataEffects.test.tsx`, `UserMenu.tsx`, `usePanelLayout.ts`, `dependencies`, `Dialog.tsx`, `Label`, `DateRangePicker.tsx`, `ActivityFeed.tsx`, `tailwind-variants`, `ErrorPage.tsx`, `CustomCursor.tsx`, `records.ts`, `Tooltip.tsx`, `CommandPalette.tsx`, `prism.test.tsx`, `Drawer.tsx`, `NavigationProgress.tsx`, `motion`, `useMotionDisabled`, `react-i18next`, `Banner.tsx`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `radix-ui`, `PageHeader`, `FileDropzone.tsx`, `Popover.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `useAuditEventFilters.ts`, `useTheme.ts`, `lucide-react`, `Badge`, `Dashboard/Show.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `useDataTable.ts`, `Tabs.tsx`, `PanelLayout.tsx`, `LightRibbons.tsx`, `EmptyState`, `SegmentedControl.tsx`, `Skeleton`, `FilterPopover.tsx`, `PageHeader.types.ts`, `withPanelLayout.tsx`, `react-i18next`, `Separator.tsx`, `Link.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `registry.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07117255504352278 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Admins/Index.tsx`, `registry.ts`, `Sidebar.test.tsx`, `Roles/Edit.test.tsx`, `Dashboard/Show.test.tsx`, `QuickActions.tsx`, `DESIGN.md`, `package.json`, `dataEffects.test.tsx`, `UserMenu.tsx`, `Avatar.tsx`, `security`, `usePanelLayout.ts`, `docs/environment-setup.md`, `dependencies`, `Dialog.tsx`, `Label`, `glass.test.ts`, `ActivityFeed.tsx`, `navigation.types.ts`, `ErrorPage.tsx`, `CustomCursor.tsx`, `records.ts`, `CommandPalette.tsx`, `prism.test.tsx`, `GradientBlob.test.tsx`, `contrast.ts`, `Drawer.tsx`, `Convenções de frontend (React/TypeScript)`, `NavigationProgress.tsx`, `motion`, `useMotionDisabled`, `Banner.tsx`, `react-i18next`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `AuditEvents/Index.tsx`, `Select.tsx`, `i18next`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `lucide-react`, `useDataTable.ts`, `Dashboard/Show.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `scrollbar.test.ts`, `Admins/Edit.test.tsx`, `PanelLayout.tsx`, `DataTable.test.tsx`, `LightRibbons.tsx`, `EmptyState`, `ref_entrypoints_application_css_raw`, `auditEventColumns.tsx`, `testing`, `Skeleton`, `PanelLayout.test.tsx`, `FilterPopover.tsx`, `Topbar.tsx`, `withPanelLayout.tsx`, `react`, `Separator.tsx`, `DataTableHeaderCell.tsx`, `Link.tsx`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._