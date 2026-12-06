# Graph Report - ecommerce-inertia-ruby  (2026-12-06)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3947 nodes · 8631 edges · 383 communities (183 shown, 200 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 222 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `252cea7b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- groupByDay.ts
- Admins/Index.tsx
- DesignSystemGallery.tsx
- with
- Sidebar.test.tsx
- Páginas de erro: ErrorPage, NotFound, Forbidden
- Hierarquia fixa de componente/arquivo
- cable
- ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova
- QuickActions.tsx
- DESIGN.md
- devDependencies
- admin_routes_spec
- dataEffects.test.tsx
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- vite.config.ts
- Specs de login feito à mão caíam no CI: só `sign_in_as_admin` tinha o prazo largo
- ActivityFeed.tsx
- eslint.config.mjs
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
- DataTable.tsx
- useMotionDisabled
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- FormField
- app_frontend_routes
- Magnetic.tsx
- shortcuts.ts
- useRolesEditForm.ts
- production
- useCommandPaletteBody.ts
- package.json
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- CommandPalette.tsx
- Card
- FileDropzone.tsx
- quickActions.ts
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
- CONTRIBUTING.md
- useDataTable.ts
- Dashboard/Show.tsx
- Sparkline.tsx
- Timeline.tsx
- Tabs.tsx
- ADR 0054 - Releases versionadas e tags git
- updates
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- LightRibbons.tsx
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- ref_entrypoints_application_css_raw
- admin_shortcut_preferences_spec.rb
- CommandPaletteBody.tsx
- useSidebarState.ts
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- i18n
- StatCard.tsx
- clear_solid_queue_finished_jobs
- Fundo Prisma (cena WebGL2 com 7 objetos de vidro)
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
- Estados de carregamento
- vitest
- BrowserHelpers
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- CustomCursor.test.tsx
- admin
- ConfirmDialog.tsx
- call
- call
- admin_credentials.rb
- SidebarItem.tsx
- GradientBlob.test.tsx
- contrast.ts
- v0.19.0-preview: Atalhos de teclado
- setup.ts
- Banner.tsx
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
- prism.test.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- FilterPopover.tsx
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- useRowDrawer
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
- barAction.test.tsx
- ADR 0015 Bug tracking and changelog organization
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- models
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
- pr-self-review skill
- roles
- admin_custom_cursor_spec.rb
- AdminPanel::TwoFactorAuthenticationsController
- usePanelLayout.ts
- glass.test.ts
- Dialog.tsx
- Label
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- ActivityFeed.tsx
- ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página
- Odometer.tsx
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- Movimento por primitivos, respeita prefers-reduced-motion
- AdminPanel::DesignSystemsController
- Switch.tsx
- admin_tabs_and_segmented_spec.rb
- quickActions.types.ts
- Button
- zod
- inertia.tsx
- lucide-react
- usePasswordNewForm.ts
- SkipLink em layout com navegação
- InertiaHelpers
- scene.test.ts
- scrollbar.test.ts
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- Admins/Edit.test.tsx
- PanelLayout.tsx
- useTwoFactorAuthenticationNewForm.ts
- Contraste sobre vidro no pior caso, com fallback sólido
- useKeyboardShortcuts.test.tsx
- Permission
- Role
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- auditEventColumns.tsx
- application.html
- .call
- usePasswordEditForm.ts
- .call
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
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
- QuickActions.test.tsx
- rake.rb
- Tooltip do botão da sidebar preso ou reabrindo em flash (#71)
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- request.get? sozinho trata HEAD como mutação (#51)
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
- `Decisão` --references--> `AuditEvent`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/audit_event.rb
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Contexto` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Decisão` --references--> `filterNavigation()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/filterNavigation.ts
- `Decisão` --references--> `findActiveNavItem()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/findActiveNavItem.ts

## Import Cycles
- None detected.

## Communities (383 total, 200 thin omitted)

### Community 0 - "groupByDay.ts"
Cohesion: 0.14
Nodes (18): ActivityFeed, DataTable, drawer, FilterChip, FilterPopover, Odometer, StaggerGroup, StaggerItem (+10 more)

### Community 1 - "Admins/Index.tsx"
Cohesion: 0.15
Nodes (15): Pagination(), PaginationProps, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), DataTableColumn, formatPhone(), getAdminColumns() (+7 more)

### Community 2 - "DesignSystemGallery.tsx"
Cohesion: 0.17
Nodes (16): DesignSystemGallery(), GalleryControls(), GalleryControlsProps, GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor() (+8 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.18
Nodes (13): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps (+5 more)

### Community 5 - "Páginas de erro: ErrorPage, NotFound, Forbidden"
Cohesion: 0.33
Nodes (10): ErrorCode, ErrorPage, Forbidden, NotFound, Parallax, useAutoFocus, useGoBack, withPanelLayout (+2 more)

### Community 6 - "Hierarquia fixa de componente/arquivo"
Cohesion: 0.08
Nodes (26): FormField ganha hint e --beam-duration, Button, Card, Checkbox, ConfirmDialog, Controller, Dialog, FieldError (+18 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.12
Nodes (18): ADR 0035, ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara (+10 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.19
Nodes (17): QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, buildSequence(), conflictingKeys(), effectiveBindings() (+9 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.04
Nodes (97): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, SlideFade, Acessibilidade é baseline obrigatório, Telas Admins, Papéis e Auditoria (+89 more)

### Community 11 - "devDependencies"
Cohesion: 0.08
Nodes (26): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, @inertiajs/core@^3.11.0, lint-staged@^17.6.0, prettier@^3.9.10, prettier-plugin-tailwindcss@^0.8.1 (+18 more)

### Community 13 - "dataEffects.test.tsx"
Cohesion: 0.28
Nodes (4): LightRibbons(), LightRibbonsEntry(), FakeIntersectionObserver, renderInHost()

### Community 14 - "radix-ui"
Cohesion: 0.06
Nodes (46): Avatar: contêiner é a imagem acessível, UserMenuProps, UserMenu(), Avatar(), AvatarProps, avatarRoot, CardBody(), CardBodyProps (+38 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.14
Nodes (3): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.15
Nodes (14): Trocar o papel de um admin não gerava nenhum registro de auditoria, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo (+6 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.13
Nodes (19): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+11 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0 (+22 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.05
Nodes (54): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Code Style and Architecture, docs/environment-setup.md (+46 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::DashboardsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "vite.config.ts"
Cohesion: 0.21
Nodes (11): System specs com marcação fine_pointer: true (Chromium headless sem apontador), cursor.css, tokens.test, Navegador Chromium (snap) pro Chrome DevTools MCP, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), RSpec + Capybara/Cuprite e Vitest + RTL, Gotcha: Chromium snap, downloads fora do confinamento e clipboard-read trava, version (+3 more)

### Community 23 - "Specs de login feito à mão caíam no CI: só `sign_in_as_admin` tinha o prazo largo"
Cohesion: 0.19
Nodes (12): Telas de acesso usam fundo 3D Prisma, Login nos system specs estourava os 2s do Capybara com a cena WebGL, Specs de login feito à mão caíam no CI: só `sign_in_as_admin` tinha o prazo largo, Manutenção: specs de login à mão esperam o prazo largo (submit_login_form), SceneBackground, sign_in_as_admin, sign_in_as_admin, SIGN_IN_WAIT (+4 more)

### Community 24 - "ActivityFeed.tsx"
Cohesion: 0.09
Nodes (23): Badge(), BadgeProps, badge, DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, Popover() (+15 more)

### Community 25 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 26 - "navigation.types.ts"
Cohesion: 0.21
Nodes (13): MobileNavProps, SidebarNavProps, SidebarAccount, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf() (+5 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "ErrorPage.tsx"
Cohesion: 0.17
Nodes (11): ErrorCode(), ErrorAction(), ErrorPage(), ErrorPageAction, ErrorPageProps, ErrorPageSuggestion, errorPage, ERROR_SUGGESTIONS (+3 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.21
Nodes (10): CustomCursor(), useMediaQuery(), CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep() (+2 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "records.ts"
Cohesion: 0.16
Nodes (15): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+7 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Current"
Cohesion: 0.07
Nodes (15): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization (+7 more)

### Community 34 - "docs/bugs/accessibility.md"
Cohesion: 0.13
Nodes (12): MultiSelect, ScaleFade, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56), Bug: borda de campo inválido com contraste insuficiente (#56) (+4 more)

### Community 35 - "CommandPalette.tsx"
Cohesion: 0.30
Nodes (8): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), CommandPaletteEntry()

### Community 36 - "prism.test.tsx"
Cohesion: 0.21
Nodes (8): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.09
Nodes (9): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret (+1 more)

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app"
Cohesion: 0.11
Nodes (23): AdminPanel::BaseController, AdminPanel::ErrorPages, ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app, 403 mostra só a chave da permissão, antes de qualquer busca de registro, Rota catch-all sob /admin renderiza o 404 e herda a autenticação, Em produção, páginas de erro sem detalhe técnico (só request_id no 500), Entrega em dois PRs: 404/403, depois 500 e sessão expirada com exceptions_app, v0.23.0-preview: Páginas 404 e 403 (+15 more)

### Community 40 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 41 - "Drawer.tsx"
Cohesion: 0.21
Nodes (10): offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+2 more)

### Community 42 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.03
Nodes (69): BarActionContext, PageHeader, ADR 0018 - js-routes typed path helpers, ADR 0026 - FormField component, ADR 0027 - Icons, ADR 0029 - Component hook extraction, ADR 0032 - lucide-react icons, ADR 0033 - Composite component parts (+61 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.20
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 46 - "NavigationProgress.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 47 - "DataTable.tsx"
Cohesion: 0.13
Nodes (17): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableProps, DataTableSortDirection, dataTable, isRowActivation() (+9 more)

### Community 48 - "useMotionDisabled"
Cohesion: 0.22
Nodes (7): Parallax(), ParallaxProps, ShineSweep(), ShineSweepProps, useMotionDisabled(), mount(), { reducedMock }

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "FormField"
Cohesion: 0.10
Nodes (23): FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, Input(), InputProps, input (+15 more)

### Community 53 - "app_frontend_routes"
Cohesion: 0.08
Nodes (16): adminNavigation, useErrorSuggestions(), useGoBack(), ErrorsForbidden(), ErrorsForbiddenProps, ErrorsNotFound(), { visitMock, pageProps }, { routerReloadMock, routerPostMock, usePageMock } (+8 more)

### Community 54 - "Magnetic.tsx"
Cohesion: 0.18
Nodes (12): follow(), pull(), MagneticProps, TiltSurface(), tilt(), TiltSurfaceProps, isHoverPointer(), pointerOffset() (+4 more)

### Community 55 - "shortcuts.ts"
Cohesion: 0.24
Nodes (13): useKeyboardShortcuts(), ShortcutBindings, EDITABLE_SELECTOR, findTarget(), isEditableTarget(), isModalOpen(), isPrefix(), SEQUENCE_TIMEOUT_MS (+5 more)

### Community 56 - "useRolesEditForm.ts"
Cohesion: 0.12
Nodes (15): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, permissions (+7 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.11
Nodes (23): Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), ACTION_ORDER (+15 more)

### Community 59 - "package.json"
Cohesion: 0.11
Nodes (18): date-fns@^4.4.0, react-day-picker@^10.0.2, husky@^9.1.7, jsdom@^30.1.3, typescript@6.0.3, vite@^8.3.5, vite-plugin-ruby@^5.2.6, packageManager (+10 more)

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "CommandPalette.tsx"
Cohesion: 0.20
Nodes (11): answerWith(), combobox(), fetchMock, jsonResponse(), NO_RECORDS, openAndType(), Opener(), pressCtrlK() (+3 more)

### Community 62 - "Card"
Cohesion: 0.13
Nodes (28): Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), PageHeader(), pageHeader, useBarAction(), withPanelLayout(), directionOffset, Reveal(), RevealDirection (+20 more)

### Community 63 - "FileDropzone.tsx"
Cohesion: 0.15
Nodes (15): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+7 more)

### Community 64 - "quickActions.ts"
Cohesion: 0.24
Nodes (11): KeyboardShortcuts(), ShortcutHint(), ShortcutHintProps, quickActions, activeShortcuts(), optionsFor(), ShortcutTarget, ALL_PERMISSIONS (+3 more)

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
Cohesion: 0.09
Nodes (13): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+5 more)

### Community 69 - "useTheme.ts"
Cohesion: 0.13
Nodes (23): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+15 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.12
Nodes (19): DESIGN.md, ADR 0030 - Store settings logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear (+11 more)

### Community 72 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.09
Nodes (20): AdminPanel, AdminPanel::SessionsController, app/frontend/assets, InertiaExampleController, MobileNav, New.test.tsx, SharedProps, SidebarBrand (+12 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.06
Nodes (43): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0015 - Organização de registro de bugs e changelog, docs/bugs/accessibility.md (+35 more)

### Community 77 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 78 - "Dashboard/Show.tsx"
Cohesion: 0.20
Nodes (14): ButtonProps, button, ShortcutKey(), useShortcutSequence(), formatLongDate(), GreetingPeriod, greetingPeriod(), DashboardShow() (+6 more)

### Community 79 - "Sparkline.tsx"
Cohesion: 0.12
Nodes (14): StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone, toneClass, useIsVisible() (+6 more)

### Community 80 - "Timeline.tsx"
Cohesion: 0.11
Nodes (19): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, EmptyState(), EmptyStateProps, emptyState (+11 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.15
Nodes (22): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+14 more)

### Community 82 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.03
Nodes (93): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, bin/rails admin:create (+85 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.29
Nodes (7): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, Grafo de conhecimento graphify versionado, MCP server e CI, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, usePanelLayout

### Community 85 - "LightRibbons.tsx"
Cohesion: 0.27
Nodes (8): LightRibbonsProps, drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec, ribbonY()

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

### Community 92 - "useSidebarState.ts"
Cohesion: 0.21
Nodes (10): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed(), 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto (+2 more)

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
Cohesion: 0.06
Nodes (35): Trocar de página leva foco ao main, sources, docs/bugs/code-structure.md, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, Show.test.tsx, FileDropzone, PanelLayout (+27 more)

### Community 98 - "i18n"
Cohesion: 0.22
Nodes (8): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero

### Community 100 - "StatCard.tsx"
Cohesion: 0.32
Nodes (7): deltaTone, StatCard(), Odometer(), Skeleton(), SkeletonProps, skeleton, StatCardEntry()

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "Fundo Prisma (cena WebGL2 com 7 objetos de vidro)"
Cohesion: 0.22
Nodes (14): AuthBrand, glass.css, prism.frag.glsl, scene.css, SceneBackground, usePrismScene, Telas de acesso do painel (cartão de vidro 430px, erros genéricos), Vidro só em contêineres principais (+6 more)

### Community 105 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "graphify-sync-docs"
Cohesion: 0.12
Nodes (42): docs/roadmap/admin-redesign-pending-features.md, ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, docs-writer, graphify-extractor agent, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, graphify-out/cache/semantic (+34 more)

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
Cohesion: 0.08
Nodes (27): Opções do Cuprite nunca valiam: `driven_by` re-registra o driver; Chromium frio estourava 10s do Ferrum, Specs do cursor falhavam na suíte completa: flags do Chromium só valem na primeira sessão, Teste da galeria de design estourava o limite de 5s só na suíte completa, Throttle de login do Rack::Attack acumulava entre system specs, `markdownlint` falso positivo de heading duplicado no template de docs/bugs, `window.matchMedia` ausente no jsdom quebrava testes com `Popover`, `params: { chave: [] }` chega no controller como `[""]`, `react/prop-types` falso positivo com `usePage().props` desestruturado (+19 more)

### Community 132 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 134 - "Estados de carregamento"
Cohesion: 0.29
Nodes (10): Separator decorativo e Skeleton aria-hidden, _boot_screen.html.erb, boot.css, entryAnchor, navigation-progress, Separator, Skeleton, Spinner (+2 more)

### Community 135 - "vitest"
Cohesion: 0.06
Nodes (20): Harness(), options, sections, adminsLayout, rolesLayout, mockUseReducedMotion, defaultProps, fakeRegister (+12 more)

### Community 143 - "CustomCursor.test.tsx"
Cohesion: 0.22
Nodes (3): NATIVE_CURSOR_HIDDEN_ATTRIBUTE, FINE, mockMedia()

### Community 145 - "admin"
Cohesion: 0.05
Nodes (48): admins, passwords, profiles, quick_actions, roles, sessions, store_settings, two_factor_authentications (+40 more)

### Community 148 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 159 - "SidebarItem.tsx"
Cohesion: 0.52
Nodes (4): SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount

### Community 167 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 168 - "contrast.ts"
Cohesion: 0.18
Nodes (16): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+8 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "setup.ts"
Cohesion: 0.12
Nodes (8): ResizeObserverStub, drawRibbons, SceneBackground, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants, Stub de getContext devolve null para webgl2, jsdom sem canvas getContext; testar função pura de desenho, jsdom sem scrollIntoView; não zerar body em teste de portal Radix

### Community 180 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 193 - "surfaceEffects.test.tsx"
Cohesion: 0.29
Nodes (6): GlowSurface(), GlowSurfaceProps, GlowSurfaceEntry(), buttonWrapper(), RECT, withRect()

### Community 194 - "Paleta de comandos própria sobre Radix Dialog"
Cohesion: 0.24
Nodes (10): CommandPalette, commandPalette.ts, useCommandPaletteBody, useCommandPaletteRecords, useCommandPaletteState, useKeyboardShortcuts, useShortcutSequence, Teclado: foco visivel, atalhos em sequencia G/N, WCAG 2.1.4 (+2 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "prism.test.tsx"
Cohesion: 0.29
Nodes (4): canvas(), FakeGl, host(), originalGetContext

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterPopover.tsx"
Cohesion: 0.26
Nodes (8): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry()

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.14
Nodes (18): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession (+10 more)

### Community 239 - "useRowDrawer"
Cohesion: 0.18
Nodes (6): useRowDrawer(), Row, rows, Bug: Drawer de detalhe não devolvia o foco (#139), onCloseAutoFocus, useRowDrawer.restoreFocus

### Community 241 - "react-i18next"
Cohesion: 0.07
Nodes (44): Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+36 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "disable_two_factor"
Cohesion: 0.12
Nodes (12): ADR 0014 - Locale padrão e separação de conteúdo, Bug: descrições das rake tasks de admin como Translation missing, disable_two_factor, admin, description, not_enabled, not_found, success (+4 more)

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
Cohesion: 0.25
Nodes (4): Callback, FakeIntersectionObserver, observers, jsdom sem IntersectionObserver nem inert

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
Cohesion: 0.11
Nodes (22): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, CommandPalette::Search, docs/bugs/testing-and-tooling.md, security, Mensagem de erro genérica contra enumeração de contas, Busca entre tipos checa permissão no servidor e devolve vazio (+14 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.22
Nodes (7): rails_helper, center_of(), current_center_of(), mouse(), wait_until(), Opção do Cuprite vai em driven_by options, não em register_driver, Chromium headless sem ponteiro; marcar fine_pointer: true

### Community 275 - "usePanelLayout.ts"
Cohesion: 0.16
Nodes (11): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), Hook, Layout(), { usePageMock }, @inertiajs/core (+3 more)

### Community 276 - "glass.test.ts"
Cohesion: 0.25
Nodes (5): MEASURED_SCENE_BACKDROP, sources, WORST_CASE_BACKDROP, DESIGN.md, Cartões do tema escuro usavam a sombra do tema claro (--shadow-card em @theme) (#146)

### Community 278 - "Dialog.tsx"
Cohesion: 0.33
Nodes (6): ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, mockUseReducedMotion

### Community 279 - "Label"
Cohesion: 0.09
Nodes (27): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelect(), MultiSelectOption (+19 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "ActivityFeed.tsx"
Cohesion: 0.43
Nodes (6): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp()

### Community 283 - "ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página"
Cohesion: 0.07
Nodes (28): ADR 0013, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, AuthLayout, Nenhuma tela de acesso exibe o e-mail da conta, v0.22.0-preview: Telas de acesso, ADR 0057 registra marca da loja e que nenhuma tela de acesso expõe o e-mail (+20 more)

### Community 284 - "Odometer.tsx"
Cohesion: 0.43
Nodes (4): OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "Movimento por primitivos, respeita prefers-reduced-motion"
Cohesion: 0.22
Nodes (15): CustomCursor, GlowSurface, LightRibbons, Magnetic, motion.css, MotionProvider, ShineSweep, Sparkline (+7 more)

### Community 322 - "Switch.tsx"
Cohesion: 0.52
Nodes (4): Switch(), SwitchProps, switchRoot, switchThumb

### Community 323 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.29
Nodes (6): useSlidingIndicator, box(), wait_until_aligned(), jsdom não calcula layout (offsetLeft/Width = 0), Radix RadioGroup/Tabs exige tecla pressionada; hold_key no system spec, System spec que mede posição pós-transição não usa sleep fixo

### Community 324 - "quickActions.types.ts"
Cohesion: 0.60
Nodes (3): filterQuickActions(), QuickAction, actions

### Community 325 - "Button"
Cohesion: 0.12
Nodes (17): Magnetic(), Button(), DialogEntry(), DrawerEntry(), MagneticEntry(), ShineSweepEntry(), PasswordNewForm(), usePasswordNewForm() (+9 more)

### Community 326 - "zod"
Cohesion: 0.10
Nodes (16): AdminsNewFormValues, adminsNewSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema, RolesNewFormValues, rolesNewSchema (+8 more)

### Community 327 - "inertia.tsx"
Cohesion: 0.20
Nodes (6): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp

### Community 328 - "lucide-react"
Cohesion: 0.10
Nodes (21): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, StaggerElement, StaggerGroup() (+13 more)

### Community 330 - "usePasswordNewForm.ts"
Cohesion: 0.38
Nodes (3): PasswordRequestFormValues, passwordRequestSchema, { routerPostMock }

### Community 333 - "scene.test.ts"
Cohesion: 0.32
Nodes (5): block(), hex(), over(), SCENE_TOKENS, sceneColor()

### Community 334 - "scrollbar.test.ts"
Cohesion: 0.40
Nodes (4): blendedThumb(), sources, themeBlock(), Barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (#128)

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (16): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+8 more)

### Community 340 - "Admins/Edit.test.tsx"
Cohesion: 0.12
Nodes (10): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, { routerDeleteMock }, admin, { routerPostMock, usePageMock }, admin, defaultPageProps (+2 more)

### Community 341 - "PanelLayout.tsx"
Cohesion: 0.20
Nodes (11): Layout recebe titleKey (chave de I18n tipada) em vez de title, BarActionContext, BarActionContextValue, BarActionState, PanelLayout(), TopbarProps, Toast(), ToastProvider() (+3 more)

### Community 342 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.38
Nodes (3): TwoFactorFormValues, twoFactorSchema, { routerPostMock }

### Community 344 - "useKeyboardShortcuts.test.tsx"
Cohesion: 0.33
Nodes (5): onNavigate, press(), Probe(), targets, type()

### Community 345 - "Permission"
Cohesion: 0.17
Nodes (5): Permission, admin_with_audit_permission(), role_with(), admin_with(), admin_with()

### Community 350 - "auditEventColumns.tsx"
Cohesion: 0.05
Nodes (50): Tooltip só complementa nome acessível, ActivityData, ActivityEvent, ActivityFeedProps, Tooltip(), TooltipProps, tooltipContent, AuditEventRecord (+42 more)

### Community 353 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 355 - "usePasswordEditForm.ts"
Cohesion: 0.38
Nodes (3): PasswordResetFormValues, passwordResetSchema, { routerPatchMock }

### Community 356 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 357 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.40
Nodes (5): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)

### Community 358 - "PanelLayout.test.tsx"
Cohesion: 0.15
Nodes (7): LoginFormValues, loginSchema, defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }, { routerPostMock }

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
Cohesion: 0.20
Nodes (10): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, card, FormSectionEntry(), FIELDS, SaveBarEntry() (+2 more)

### Community 372 - "QuickActions.test.tsx"
Cohesion: 0.40
Nodes (3): defaultShortcuts, renderActions(), { routerPatchMock }

### Community 374 - "Tooltip do botão da sidebar preso ou reabrindo em flash (#71)"
Cohesion: 0.67
Nodes (4): SidebarItem, Tooltip, Tooltip do botão da sidebar preso ou reabrindo em flash (#71), Gotcha: Tooltip/Popover condicional remonta Radix

### Community 377 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 379 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 382 - "Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)"
Cohesion: 0.50
Nodes (4): SEARCH_DEBOUNCE_MS, useDataTable, Busca da DataTable: uma requisição e entrada de histórico por tecla (#116), Busca com debounce e replace no histórico

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

## Knowledge Gaps
- **387 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `ADR-0029` (+382 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1377 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **200 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `groupByDay.ts`, `Páginas de erro: ErrorPage, NotFound, Forbidden`, `Hierarquia fixa de componente/arquivo`, `Estados de carregamento`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `QuickActions.tsx`, `DESIGN.md`, `docs/environment-setup.md`, `Label`, `ActivityFeed.tsx`, `ActivityFeed.tsx`, `eslint.config.mjs`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `CustomCursor.tsx`, `docs/bugs/accessibility.md`, `ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app`, `contrast.ts`, `ADR 0021 RBAC role and permission model`, `DataTable.tsx`, `FormField`, `app_frontend_routes`, `Card`, `Movimento por primitivos, respeita prefers-reduced-motion`, `Paleta de comandos própria sobre Radix Dialog`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `inertia.tsx`, `Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)`, `CONTRIBUTING.md`, `Dashboard/Show.tsx`, `scrollbar.test.ts`, `Timeline.tsx`, `ADR 0054 - Releases versionadas e tags git`, `PanelLayout.tsx`, `ref_entrypoints_application_css_raw`, `auditEventColumns.tsx`, `testing`, `Fundo Prisma (cena WebGL2 com 7 objetos de vidro)`, `graphify-sync-docs`, `Topbar.tsx`, `Tooltip do botão da sidebar preso ou reabrindo em flash (#71)`, `Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _387 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `groupByDay.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Admins/Index.tsx`, `DesignSystemGallery.tsx`, `Sidebar.test.tsx`, `QuickActions.tsx`, `DESIGN.md`, `devDependencies`, `dataEffects.test.tsx`, `radix-ui`, `CustomCursor.test.tsx`, `usePanelLayout.ts`, `ConfirmDialog.tsx`, `glass.test.ts`, `Dialog.tsx`, `Label`, `ActivityFeed.tsx`, `vite.config.ts`, `navigation.types.ts`, `ErrorPage.tsx`, `CustomCursor.tsx`, `Odometer.tsx`, `records.ts`, `CommandPalette.tsx`, `prism.test.tsx`, `GradientBlob.test.tsx`, `contrast.ts`, `Drawer.tsx`, `Convenções de frontend (React/TypeScript)`, `NavigationProgress.tsx`, `DataTable.tsx`, `useMotionDisabled`, `setup.ts`, `FormField`, `app_frontend_routes`, `Magnetic.tsx`, `shortcuts.ts`, `useRolesEditForm.ts`, `useCommandPaletteBody.ts`, `package.json`, `CommandPalette.tsx`, `Card`, `quickActions.ts`, `surfaceEffects.test.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `quickActions.types.ts`, `Button`, `useTheme.ts`, `inertia.tsx`, `lucide-react`, `zod`, `usePasswordNewForm.ts`, `useDataTable.ts`, `Dashboard/Show.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `scene.test.ts`, `scrollbar.test.ts`, `Admins/Edit.test.tsx`, `PanelLayout.tsx`, `LightRibbons.tsx`, `useTwoFactorAuthenticationNewForm.ts`, `useKeyboardShortcuts.test.tsx`, `ref_entrypoints_application_css_raw`, `useSidebarState.ts`, `auditEventColumns.tsx`, `testing`, `usePasswordEditForm.ts`, `PanelLayout.test.tsx`, `prism.test.tsx`, `Topbar.tsx`, `useRowDrawer`, `react-i18next`, `react`, `QuickActions.test.tsx`, `barAction.test.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Admins/Index.tsx`, `DesignSystemGallery.tsx`, `Sidebar.test.tsx`, `SkipLink.tsx`, `vitest`, `QuickActions.tsx`, `dataEffects.test.tsx`, `radix-ui`, `usePanelLayout.ts`, `dependencies`, `Dialog.tsx`, `Label`, `ActivityFeed.tsx`, `ActivityFeed.tsx`, `ErrorPage.tsx`, `CustomCursor.tsx`, `Odometer.tsx`, `records.ts`, `CommandPalette.tsx`, `prism.test.tsx`, `Drawer.tsx`, `NavigationProgress.tsx`, `DataTable.tsx`, `useMotionDisabled`, `Banner.tsx`, `FormField`, `Magnetic.tsx`, `shortcuts.ts`, `useCommandPaletteBody.ts`, `package.json`, `Card`, `FileDropzone.tsx`, `quickActions.ts`, `surfaceEffects.test.tsx`, `Switch.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `Button`, `useTheme.ts`, `inertia.tsx`, `lucide-react`, `useDataTable.ts`, `Dashboard/Show.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `PanelLayout.tsx`, `LightRibbons.tsx`, `useSidebarState.ts`, `auditEventColumns.tsx`, `StatCard.tsx`, `FilterPopover.tsx`, `PageHeader.types.ts`, `useRowDrawer`, `react-i18next`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._