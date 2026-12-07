# Graph Report - ecommerce-inertia-ruby  (2026-12-06)

## Corpus Check
- 968 files · ~268,262 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 4008 nodes · 8719 edges · 403 communities (188 shown, 215 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 200 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cd582865`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAdminsEditForm.ts
- app_frontend_routes
- Label
- with
- Sidebar.test.tsx
- v0.2.0-preview: Autenticação do admin
- ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página
- cable
- ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova
- QuickActions.tsx
- DESIGN.md
- package.json
- admin_routes_spec
- ADR 0053 - PanelLayout como layout persistente do Inertia
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- docs/bugs/i18n-and-data-validation.md
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable
- Bug: system specs no CI lentos por WebGL em software (--disable-3d-apis)
- DateRangePicker.tsx
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- navigation.types.ts
- .call
- @inertiajs/react
- CustomCursor.tsx
- compilerOptions
- Reformulação do painel admin: plano de implementação
- Admin
- Current
- react
- CommandPalette.tsx
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app
- AdminPanel::Authentication
- AdminPanel::ErrorPages
- Convenções de frontend (React/TypeScript)
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- NavigationProgress.tsx
- DataTable.tsx
- support/rack_attack.rb
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Button
- .mcp.json
- Magnetic.tsx
- Card.test.tsx
- zod
- production
- useCommandPaletteBody.ts
- StatCard.tsx
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- records.ts
- Card
- react-hook-form
- v0.23.0-preview: Páginas 404 e 403
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- command_merge
- useTheme.ts
- compilerOptions
- Reformulação do painel admin: funcionalidades pendentes
- ADR 0022 Test environment credentials committed
- Bugs: estrutura de código
- scripts
- .update
- CONTRIBUTING.md
- DesignSystemGallery.tsx
- Admins/Index.tsx
- Sparkline.tsx
- Timeline.tsx
- Tabs.tsx
- ErrorPage.tsx
- updates
- README.md
- LightRibbons.tsx
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- ActivityFeed.tsx
- admin_shortcut_preferences_spec.rb
- CommandPaletteBody.tsx
- AdminPanel::DashboardsController
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- motion
- AdminRowActionsMenu.tsx
- clear_solid_queue_finished_jobs
- DataTable.types.ts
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
- inertia.tsx
- tailwind-variants
- Backend Conventions
- vitest
- BrowserHelpers
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- Avatar.tsx
- admin
- v0.22.0-preview: Telas de acesso
- call
- call
- admin_credentials.rb
- Tooltip.tsx
- GradientBlob.test.tsx
- GlassEntry.tsx
- v0.19.0-preview: Atalhos de teclado
- docs/bugs/testing-and-tooling.md
- useSidebarState.ts
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- graphify_sync_docs_test.py
- glass.test.ts
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- useActivityFeed.ts
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- ActivityFilter.tsx
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- ref_entrypoints_application_css_raw
- AdminPanel::SearchesController
- react-i18next
- AdminPanel::RolesController
- 0027 - Ícones agrupados em `components/shared/icons/`
- disable_two_factor
- v0.25.0-preview: Atividade recente do painel
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- i18n
- Componentes (botão, chip, popover, campo, tabela, drawer, modal, toast)
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- models
- Estados de carregamento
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
- Admins/Edit.test.tsx
- disable_two_factor
- Dialog.tsx
- react
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- ActivityFeed.test.tsx
- ADR 0054 - Releases versionadas e tags git
- designSystemEntries
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- Namespace Admin:: colidia com o model Admin (#28)
- AdminPanel::DesignSystemsController
- i18next
- setup.ts
- useAuditEventFilters.ts
- v0.4.0-preview: Painel de administração v1
- admin_tabs_and_segmented_spec.rb
- admin
- lucide-react
- barAction.test.tsx
- SkipLink em layout com navegação
- InertiaHelpers
- Badge.tsx
- Componentes Input, Button, Label, FieldError
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- PasswordEditForm.tsx
- scene.test.ts
- Contraste sobre vidro no pior caso, com fallback sólido
- scrollbar.test.ts
- Permission
- v0.20.0-preview: Paleta de comandos
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- auditEventTypes.ts
- application.html
- .call
- SegmentedControl.tsx
- .call
- Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)
- PanelLayout.test.tsx
- AdminSession
- Role
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- usePasswordGenerator.ts
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- ADR 0022 Test environment credentials committed
- Separator.tsx
- Rake task com exit/abort derrubava o RSpec (#24)
- useActivityFeed
- ApplicationController
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- Roles/Edit.test.tsx
- Banner.tsx
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- request.get? sozinho trata HEAD como mutação (#51)
- ErrorsController
- AuditEventRecord
- admin_error_pages_spec.rb
- FilterPopover.test.tsx
- DataTable.test.tsx
- v0.21.0-preview: Busca de registros na paleta
- Registro de bugs (README)
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- persistentLayout.test.tsx
- useFocusOnPageChange.test.tsx
- AuditEvents/Index.test.tsx
- no-hardcoded-palette.test.ts
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- admin_scene_background_spec.rb
- no-comments-in-components.test.ts
- ADR 0035 - react-day-picker
- Dashboard/Show.test.tsx

## God Nodes (most connected - your core abstractions)
1. `vitest` - 158 edges
2. `react` - 149 edges
3. `Convenções de frontend (React/TypeScript)` - 138 edges
4. `react-i18next` - 133 edges
5. `@testing-library/react` - 117 edges
6. `Button()` - 102 edges
7. `DESIGN.md` - 88 edges
8. `lucide-react` - 83 edges
9. `testing` - 73 edges
10. `@testing-library/user-event` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `filterNavigation()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/lib/navigation/filterNavigation.ts

## Import Cycles
- None detected.

## Communities (403 total, 215 thin omitted)

### Community 0 - "useAdminsEditForm.ts"
Cohesion: 0.11
Nodes (18): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, RolesEditFormValues (+10 more)

### Community 1 - "app_frontend_routes"
Cohesion: 0.17
Nodes (13): ErrorPage(), ErrorScreen(), errorScreen, useErrorSuggestions(), useGoBack(), useReload(), ErrorsForbidden(), ErrorsForbiddenProps (+5 more)

### Community 2 - "Label"
Cohesion: 0.09
Nodes (34): FilterPopover(), FilterOption, FilterPopoverProps, Checkbox(), CheckboxProps, checkbox, FieldError(), FieldErrorProps (+26 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.15
Nodes (15): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps (+7 more)

### Community 5 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.07
Nodes (27): bin/rails admin:create, bin/rails db:seed, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants (+19 more)

### Community 6 - "ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página"
Cohesion: 0.15
Nodes (17): ADR 0013, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, AuthLayout, Nenhuma tela de acesso exibe o e-mail da conta, has_many through com dependent: :destroy para auditar revogação (+9 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.20
Nodes (11): ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), cmdk, commandPalette.ts, CommandPalette, Paleta de comandos sobre Radix Dialog (+3 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.06
Nodes (58): KeyboardShortcuts(), QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, ShortcutHint(), ShortcutHintProps (+50 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.09
Nodes (41): Acessibilidade é baseline obrigatório, ADR 0003: Fully custom admin, no page builder, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação (+33 more)

### Community 11 - "package.json"
Cohesion: 0.05
Nodes (58): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4 (+50 more)

### Community 13 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.14
Nodes (11): BarActionContext, PageHeader, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto, entries (+3 more)

### Community 14 - "radix-ui"
Cohesion: 0.14
Nodes (22): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+14 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.14
Nodes (3): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.22
Nodes (10): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, two_factors_spec, TwoFactorsController (+2 more)

### Community 18 - "docs/bugs/i18n-and-data-validation.md"
Cohesion: 0.13
Nodes (15): Trocar o papel de um admin não gerava nenhum registro de auditoria, Bug: trocar senha com password em branco passava sem trocar, Bug: dois campos de senha atual com o mesmo label, Bug: gerador de senha não validava quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste de tradução tautológico com I18n.t() (+7 more)

### Community 19 - "dependencies"
Cohesion: 0.06
Nodes (37): Bug: testing-library sem afterEach(cleanup) acumulava DOM, cleanup global via afterEach no setup do Vitest, dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0 (+29 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.09
Nodes (36): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API) (+28 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Um event_type de AuditEvent por fato

### Community 22 - "ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable"
Cohesion: 0.07
Nodes (33): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, MultiSelect, ScaleFade, SlideFade (+25 more)

### Community 23 - "Bug: system specs no CI lentos por WebGL em software (--disable-3d-apis)"
Cohesion: 0.17
Nodes (11): Bug: system specs no CI lentos por WebGL em software (--disable-3d-apis), Bug: login nos system specs estourava 2s com cena WebGL, Bug: specs de login manual sem prazo largo (submit_login_form), Bug: exemplo de CPU lenta estourava timeout de 5s do Ferrum, System specs com marcação fine_pointer: true (Chromium headless sem apontador), Cuprite com timeout de 30s; exemplos de CPU lenta só fora do CI, SceneBackground, StaggerGroup (+3 more)

### Community 24 - "DateRangePicker.tsx"
Cohesion: 0.11
Nodes (20): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, MultiSelect(), Popover(), HOURS, MINUTES (+12 more)

### Community 25 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.13
Nodes (22): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Galeria de design renderiza componentes reais, registry.ts (galeria), Teste de navegador é system spec, não Playwright Test, Pendente: Playwright como dependência de dev em testes reais (+14 more)

### Community 26 - "navigation.types.ts"
Cohesion: 0.17
Nodes (15): MobileNavProps, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount, SidebarProps, filterNavigation(), findActiveNavItem() (+7 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "@inertiajs/react"
Cohesion: 0.14
Nodes (11): ErrorPageSuggestion, TWO_FACTOR_SETUP_PAGES, adminNavigation, ERROR_SUGGESTIONS, useFocusOnPageChange(), Layout(), @inertiajs/core, InertiaConfig (+3 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.12
Nodes (13): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, useMediaQuery(), CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA (+5 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.13
Nodes (20): SceneBackground, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Fundo Prisma WebGL2 com fallbacks, Perda de contexto WebGL cai para fundo CSS, Fundo de tela cheia sem filter blur, Shader em .glsl com ?raw e data-scene-webgl, Fundo WebGL trata perda de contexto, admin-redesign-pending-features.md (+12 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Current"
Cohesion: 0.08
Nodes (11): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::RequireTwoFactor (+3 more)

### Community 34 - "react"
Cohesion: 0.12
Nodes (10): FormSectionProps, StaggerItemEffect, StaggerItemElement, CardProps, card, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion (+2 more)

### Community 35 - "CommandPalette.tsx"
Cohesion: 0.14
Nodes (18): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), answerWith() (+10 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.13
Nodes (12): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms (+4 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app"
Cohesion: 0.12
Nodes (23): AdminPanel::BaseController, AdminPanel::ErrorPages, ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app, 403 mostra só a chave da permissão e vem antes da busca do registro, Rota catch-all sob /admin renderiza o 404 e herda a autenticação, 500 via config.exceptions_app e ErrorsController sem auth, sessão ou banco, Destino do login vem do Referer só se for caminho do próprio painel, Em produção, páginas de erro sem detalhe técnico (só request_id no 500) (+15 more)

### Community 40 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 41 - "AdminPanel::ErrorPages"
Cohesion: 0.15
Nodes (6): AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel::ErrorPages

### Community 42 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (57): ActivityFeed, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, ADR 0025 - Page logic extraction, ADR 0026 - FormField, ADR 0027 - Ícones SVG estáticos, ADR 0029 - Hook por componente complexo, ADR 0032 - lucide-react (+49 more)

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
Nodes (14): aria-sort=none em coluna ordenável, DataTableHeaderCell(), dataTableHeaderCell, DataTable(), dataTable, useRowDrawer(), Skeleton(), SkeletonProps (+6 more)

### Community 48 - "support/rack_attack.rb"
Cohesion: 0.29
Nodes (6): Bug: rack-attack no-op em teste por :null_store, Bug: spec de limite de requisições quebrava na virada do minuto, Bug: throttle de login do Rack::Attack acumulava entre system specs, cache_store :null_store torna rack-attack no-op em teste, Cache do Rack::Attack zerado a cada exemplo (request e system), Spec de rate limit congela o relógio no começo da janela

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap em db/seeds.rb idempotente, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 52 - "Button"
Cohesion: 0.11
Nodes (19): Button(), Spinner(), SpinnerProps, spinner, DialogEntry(), DrawerEntry(), CommandPaletteEntry(), MagneticEntry() (+11 more)

### Community 53 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 54 - "Magnetic.tsx"
Cohesion: 0.10
Nodes (25): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, Parallax(), ParallaxProps (+17 more)

### Community 55 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 56 - "zod"
Cohesion: 0.07
Nodes (23): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues, passwordResetSchema, PasswordRequestFormValues (+15 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.11
Nodes (22): Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), ACTION_ORDER (+14 more)

### Community 59 - "StatCard.tsx"
Cohesion: 0.15
Nodes (13): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Odometer(), OdometerProps, Sparkline() (+5 more)

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "records.ts"
Cohesion: 0.15
Nodes (16): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+8 more)

### Community 62 - "Card"
Cohesion: 0.10
Nodes (34): PageHeader(), pageHeader, useBarAction(), withPanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement (+26 more)

### Community 63 - "react-hook-form"
Cohesion: 0.15
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+6 more)

### Community 64 - "v0.23.0-preview: Páginas 404 e 403"
Cohesion: 0.12
Nodes (20): v0.23.0-preview: Páginas 404 e 403, 500 passa da página estática para a página do painel, Página 500 em tela cheia com código de erro copiável, Página 403 mostra a chave da permissão exigida e não revela existência do registro, Página 404 do painel no visual novo, com numeral em gradiente e telas sugeridas por permissão, Permissão negada deixa de redirecionar ao dashboard e mostra a página 403, Título da página de erro recebe foco; movimento reduzido para o numeral; status HTTP real, Entrada 'Páginas de erro' na galeria de design (+12 more)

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

### Community 71 - "Reformulação do painel admin: funcionalidades pendentes"
Cohesion: 0.05
Nodes (51): DESIGN.md, DESIGN.md, ADR 0021 - permissoes no backend, ADR 0030 - Store settings logo, ADR 0039 - Admin session expiration, ADR 0042 - owner imutavel, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend (+43 more)

### Community 72 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 73 - "Bugs: estrutura de código"
Cohesion: 0.10
Nodes (18): MobileNav, New.test.tsx, SEARCH_DEBOUNCE_MS, Sidebar, SidebarBrand, SidebarItem, SidebarNav, Tooltip (+10 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (28): ADR 0001 - Record architecture decisions, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Primeiro spec de sistema e CONTRIBUTING dividido por área, Agentes do projeto (README), Regra: nenhuma atribuição de IA em artefatos (commit-msg hook + CI), Skill create-adr (+20 more)

### Community 77 - "DesignSystemGallery.tsx"
Cohesion: 0.26
Nodes (10): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemEntry (+2 more)

### Community 78 - "Admins/Index.tsx"
Cohesion: 0.14
Nodes (15): ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, ShortcutKey(), useShortcutSequence(), AdminsIndex(), AdminsIndexProps (+7 more)

### Community 79 - "Sparkline.tsx"
Cohesion: 0.15
Nodes (9): SparklineProps, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions, disconnect, FakeIntersectionObserver (+1 more)

### Community 80 - "Timeline.tsx"
Cohesion: 0.13
Nodes (17): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, EmptyState(), EmptyStateProps, emptyState (+9 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.17
Nodes (17): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+9 more)

### Community 82 - "ErrorPage.tsx"
Cohesion: 0.20
Nodes (9): ErrorCode(), ErrorMeta(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, errorPage, useAutoFocus(), useCopyToClipboard() (+1 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "README.md"
Cohesion: 0.14
Nodes (14): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, docs/adapting-to-a-new-niche.md, docs/contributing/README.md - Índice de convenções (+6 more)

### Community 85 - "LightRibbons.tsx"
Cohesion: 0.14
Nodes (13): LightRibbons(), LightRibbonsProps, drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec (+5 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "ActivityFeed.tsx"
Cohesion: 0.26
Nodes (7): ActivityFeed(), Pagination(), PaginationProps, emailOrFallback(), getAuditEventDescription(), t, i18next

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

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
Nodes (37): Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, admins_spec, BaseController#user_for_paper_trail, styles/cursor.css, FileDropzone, .markdownlint.json (+29 more)

### Community 98 - "motion"
Cohesion: 0.14
Nodes (15): offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+7 more)

### Community 100 - "AdminRowActionsMenu.tsx"
Cohesion: 0.42
Nodes (5): AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog(), useAdminRowActions(), AdminRow

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "DataTable.types.ts"
Cohesion: 0.16
Nodes (15): DataTableHeaderCellProps, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable() (+7 more)

### Community 105 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "graphify-sync-docs"
Cohesion: 0.15
Nodes (37): docs/roadmap/admin-redesign-pending-features.md, ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Regra: nunca commitar com o grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho (+29 more)

### Community 108 - "Topbar.tsx"
Cohesion: 0.23
Nodes (9): Layout recebe titleKey (chave de I18n tipada) em vez de title, Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps (+1 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "inertia.tsx"
Cohesion: 0.20
Nodes (6): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp

### Community 132 - "tailwind-variants"
Cohesion: 0.19
Nodes (11): PanelLayout(), SkipLink(), SkipLinkProps, skipLink, Toast(), ToastProvider(), ToastProps, toast (+3 more)

### Community 134 - "Backend Conventions"
Cohesion: 0.10
Nodes (15): AdminPanel, application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Erro do painel vira página Inertia (AdminPanel::ErrorPages), Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco, Namespace não colide com model (AdminPanel vs Admin), PaperTrail só rastreia campo editorial, URL de entrada sem /new (scope em vez de namespace) (+7 more)

### Community 135 - "vitest"
Cohesion: 0.07
Nodes (19): base, { visitMock, pageProps }, mockUseReducedMotion, defaultProps, fakeRegister, options, mockMobileViewport(), options (+11 more)

### Community 143 - "Avatar.tsx"
Cohesion: 0.24
Nodes (7): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

### Community 145 - "admin"
Cohesion: 0.05
Nodes (48): admins, passwords, profiles, quick_actions, roles, sessions, store_settings, two_factor_authentications (+40 more)

### Community 148 - "v0.22.0-preview: Telas de acesso"
Cohesion: 0.25
Nodes (8): v0.22.0-preview: Telas de acesso, ADR 0057 registra marca da loja e que nenhuma tela de acesso expõe o e-mail, Telas de login, 2FA, esqueci senha e nova senha com visual novo (fundo 3D, cartão de vidro), FormField ganha hint e --beam-duration, Aviso do Lembrar de mim muda com a marcação (24h / 30 dias), Login dos system specs espera com prazo largo, Botão de enviar mostra spinner de envio, Campo do código 2FA grande e centralizado com dica

### Community 159 - "Tooltip.tsx"
Cohesion: 0.25
Nodes (8): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, Tooltip(), TooltipProps, tooltipContent

### Community 167 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.23
Nodes (13): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, formatRatio() (+5 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.10
Nodes (22): Bug: userEvent.setup() sobrescreve navigator.clipboard, Bug: opções do Cuprite ignoradas porque driven_by re-registra o driver, Bug: params chave [] chega como [""] no controller, Bug: flags do Chromium só valem na primeira sessão (specs do cursor), Bug: teste da galeria estourava 5s só na suíte completa, Bug: window.matchMedia ausente no jsdom quebrava Popover, Bug: markdownlint MD024 falso positivo em docs/bugs, Bug: react/prop-types falso positivo com props de usePage() (+14 more)

### Community 180 - "useSidebarState.ts"
Cohesion: 0.21
Nodes (10): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed(), 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto (+2 more)

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 194 - "glass.test.ts"
Cohesion: 0.22
Nodes (8): MEASURED_SCENE_BACKDROP, sources, WORST_CASE_BACKDROP, DESIGN.md, Superfícies de vidro, raios e elevação, Cartões do tema escuro usavam a sombra do tema claro (--shadow-card em @theme) (#146), Vidro só em contêineres principais, glass.css

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "useActivityFeed.ts"
Cohesion: 0.29
Nodes (5): FILTERABLE_EVENT_TYPES, ActivityFilters, NO_FILTERS, localTimestamp(), Bug: filtro de período da atividade no fuso do servidor

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "ActivityFilter.tsx"
Cohesion: 0.16
Nodes (15): ActivityFilter(), togglePreset(), PRESETS, ActivityFilterProps, ActivityFilterValue, FilterChip(), FilterChipProps, filterChip (+7 more)

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.11
Nodes (22): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec (+14 more)

### Community 241 - "react-i18next"
Cohesion: 0.07
Nodes (51): Badge(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+43 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "disable_two_factor"
Cohesion: 0.25
Nodes (5): ADR 0014 - Locale padrão e separação de conteúdo, desc de rake task nunca usa I18n.t, Bug: descrições de rake tasks admin como Translation missing, pt-BR, Convenção: todo texto visível passa por chave de I18n

### Community 245 - "v0.25.0-preview: Atividade recente do painel"
Cohesion: 0.28
Nodes (9): ActivityFilter, Timeline, v0.25.0-preview: Atividade recente do painel, lib/activity (periodPreset, localTimestamp), PR-21B: atividade recente no visual novo (em revisão), useActivityFeed, Estado vazio com Limpar filtros, Atividade recente: painel de filtros com Hoje, Ontem, tipo e intervalo (+1 more)

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 252 - "i18n"
Cohesion: 0.22
Nodes (8): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero

### Community 253 - "Componentes (botão, chip, popover, campo, tabela, drawer, modal, toast)"
Cohesion: 0.25
Nodes (9): Componentes (botão, chip, popover, campo, tabela, drawer, modal, toast), Princípio: dado real ou nada, Controles de formulário seguem medidas do DESIGN.md, Indicador deslizante usa useSlidingIndicator, StatCard e Timeline só com dado real, admin-redesign-pending-features.md, StatCard, Timeline (+1 more)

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
Cohesion: 0.25
Nodes (8): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, attributes

### Community 258 - "Estados de carregamento"
Cohesion: 0.32
Nodes (8): Separator decorativo e Skeleton aria-hidden, _boot_screen.html.erb, Separator, Skeleton, Estados de carregamento, Estados de carregamento seguem DESIGN.md seção 9, NavigationProgress, Skeleton com varredura de luz

### Community 269 - "pr-self-review skill"
Cohesion: 0.13
Nodes (20): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, security, Busca entre tipos checa permissão no servidor e devolve vazio, dangerouslySetInnerHTML só com conteúdo do servidor, Valor aleatório sensível usa fonte criptográfica, Validação sempre no servidor (+12 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.32
Nodes (4): center_of(), current_center_of(), mouse(), wait_until()

### Community 275 - "Admins/Edit.test.tsx"
Cohesion: 0.14
Nodes (8): renderDialog(), { routerDeleteMock }, admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 276 - "disable_two_factor"
Cohesion: 0.29
Nodes (7): disable_two_factor, admin, description, not_enabled, not_found, success, cli

### Community 278 - "Dialog.tsx"
Cohesion: 0.22
Nodes (10): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, Dialog(), DialogProps, dialogContent (+2 more)

### Community 279 - "react"
Cohesion: 0.19
Nodes (11): FormSection(), SaveBar(), SaveBarProps, Input(), InputProps, input, FieldEntry(), FormSectionEntry() (+3 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "ActivityFeed.test.tsx"
Cohesion: 0.17
Nodes (9): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), localTime() (+1 more)

### Community 283 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.06
Nodes (55): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, CHANGELOG.md (índice de versões) (+47 more)

### Community 284 - "designSystemEntries"
Cohesion: 0.29
Nodes (3): designSystemEntries, entry(), renderEntry()

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "Namespace Admin:: colidia com o model Admin (#28)"
Cohesion: 0.29
Nodes (6): Bug: Rails.application.routes.append em spec causava 404 flaky só no CI, AdminPanel::SessionsController, authorization_spec.rb, authorization_test_controller.rb, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39)

### Community 322 - "i18next"
Cohesion: 0.25
Nodes (8): ADR 0041 - Auditoria de evento sem admin, ptBR, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo, docs/bugs/i18n-and-data-validation.md, Gotcha: valor novo de enum exige atualizar todos os mapeamentos, Convenção: i18next com chave literal, sem sintaxe de seletor

### Community 323 - "setup.ts"
Cohesion: 0.33
Nodes (3): ResizeObserverStub, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 324 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 325 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 326 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.29
Nodes (6): useSlidingIndicator, System spec que mede posição não usa sleep fixo, box(), wait_until_aligned(), jsdom não calcula layout (offsetLeft/Width = 0), Radix RadioGroup/Tabs: seta precisa estar pressionada (hold_key)

### Community 327 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

### Community 328 - "lucide-react"
Cohesion: 0.11
Nodes (19): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, ErrorAction(), PageHeaderMetric (+11 more)

### Community 330 - "barAction.test.tsx"
Cohesion: 0.25
Nodes (4): Callback, FakeIntersectionObserver, observers, jsdom sem IntersectionObserver nem inert

### Community 333 - "Badge.tsx"
Cohesion: 0.36
Nodes (5): BadgeProps, badge, ColorTokensEntry(), formatRatio(), themes

### Community 339 - "attributes"
Cohesion: 0.22
Nodes (9): attributes, role, store_setting, activerecord, change_reason, name, change_reason, logo (+1 more)

### Community 340 - "PasswordEditForm.tsx"
Cohesion: 0.57
Nodes (4): PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm()

### Community 341 - "scene.test.ts"
Cohesion: 0.38
Nodes (5): block(), hex(), over(), SCENE_TOKENS, sceneColor()

### Community 344 - "scrollbar.test.ts"
Cohesion: 0.33
Nodes (4): blendedThumb(), sources, themeBlock(), Barra de rolagem temática só em quatro contêineres e regras mortas no Chromium (#128)

### Community 345 - "Permission"
Cohesion: 0.12
Nodes (6): Permission, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 346 - "v0.20.0-preview: Paleta de comandos"
Cohesion: 0.29
Nodes (7): docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design, Busca da paleta sem acento/maiúscula, navegação só por teclado, aviso a leitor de tela, Botão de busca da barra lateral passa a abrir a paleta, v0.20.0-preview: Paleta de comandos

### Community 350 - "auditEventTypes.ts"
Cohesion: 0.23
Nodes (13): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+5 more)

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
Cohesion: 0.16
Nodes (13): Trocar de página leva foco ao main, AuthLayout, Avatar, current_admin_json, PanelLayout, SharedProps, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68) (+5 more)

### Community 358 - "PanelLayout.test.tsx"
Cohesion: 0.18
Nodes (6): LoginFormValues, loginSchema, defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 366 - "usePasswordGenerator.ts"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.33
Nodes (7): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.31
Nodes (7): jsdom sem scrollIntoView; portal Radix e innerHTML, keyboard(), open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

### Community 372 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 373 - "Rake task com exit/abort derrubava o RSpec (#24)"
Cohesion: 0.40
Nodes (3): Bug: exit/abort de rake task derrubava o RSpec (SystemExit), Rake task com exit/abort derruba o RSpec; stub RakeTaskExited, RakeTaskExited

### Community 376 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.25
Nodes (6): AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 377 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 378 - "Banner.tsx"
Cohesion: 0.39
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 379 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 386 - "DataTable.test.tsx"
Cohesion: 0.29
Nodes (7): columns, desktopTable(), firstRow(), renderTable(), Row, rows, Drawer de detalhe da DataTable repetia a primeira coluna (#81)

### Community 387 - "v0.21.0-preview: Busca de registros na paleta"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 388 - "Registro de bugs (README)"
Cohesion: 0.16
Nodes (12): ADR 0015 - Organização de registro de bugs e changelog, ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, accessibility.md, audit-logging.md, authentication.md, infrastructure.md, testing-and-tooling.md (+4 more)

### Community 389 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.29
Nodes (7): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, Grafo de conhecimento graphify versionado, MCP server e CI, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, usePanelLayout

### Community 394 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 395 - "admin_scene_background_spec.rb"
Cohesion: 0.25
Nodes (3): SceneBackground, System specs rodam com WebGL desligado; webgl: true só pro exemplo 3D, Stub de getContext devolve null para webgl2

## Knowledge Gaps
- **368 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+363 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1381 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **215 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Label`, `inertia.tsx`, `Estados de carregamento`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `QuickActions.tsx`, `DESIGN.md`, `no-hardcoded-palette.test.ts`, `no-comments-in-components.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `package.json`, `docs/environment-setup.md`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `ADR 0054 - Releases versionadas e tags git`, `@inertiajs/react`, `CustomCursor.tsx`, `Reformulação do painel admin: plano de implementação`, `Tooltip.tsx`, `ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app`, `GlassEntry.tsx`, `ADR 0021 RBAC role and permission model`, `DataTable.tsx`, `Card`, `glass.test.ts`, `Reformulação do painel admin: funcionalidades pendentes`, `Bugs: estrutura de código`, `CONTRIBUTING.md`, `Componentes Input, Button, Label, FieldError`, `Timeline.tsx`, `README.md`, `ActivityFeed.tsx`, `scrollbar.test.ts`, `auditEventTypes.ts`, `testing`, `motion`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `graphify-sync-docs`, `Topbar.tsx`, `ref_entrypoints_application_css_raw`, `Componentes (botão, chip, popover, campo, tabela, drawer, modal, toast)`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _368 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useAdminsEditForm.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10837438423645321 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `app_frontend_routes`, `Label`, `inertia.tsx`, `Sidebar.test.tsx`, `tailwind-variants`, `FilterPopover.test.tsx`, `vitest`, `persistentLayout.test.tsx`, `QuickActions.tsx`, `useFocusOnPageChange.test.tsx`, `package.json`, `radix-ui`, `dependencies`, `Dialog.tsx`, `react`, `DateRangePicker.tsx`, `@inertiajs/react`, `CustomCursor.tsx`, `designSystemEntries`, `Tooltip.tsx`, `CommandPalette.tsx`, `prism.test.tsx`, `NavigationProgress.tsx`, `DataTable.tsx`, `Button`, `useSidebarState.ts`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `StatCard.tsx`, `records.ts`, `Card`, `react-hook-form`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `useAuditEventFilters.ts`, `useTheme.ts`, `lucide-react`, `Badge.tsx`, `Admins/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `ErrorPage.tsx`, `DesignSystemGallery.tsx`, `LightRibbons.tsx`, `motion`, `SegmentedControl.tsx`, `AdminRowActionsMenu.tsx`, `DataTable.types.ts`, `useActivityFeed.ts`, `ActivityFilter.tsx`, `Topbar.tsx`, `usePasswordGenerator.ts`, `react-i18next`, `Separator.tsx`, `Banner.tsx`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `Label` be split into smaller, more focused modules?**
  _Cohesion score 0.08688524590163935 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `FilterPopover.test.tsx`, `app_frontend_routes`, `inertia.tsx`, `Sidebar.test.tsx`, `DataTable.test.tsx`, `persistentLayout.test.tsx`, `tailwind-variants`, `useFocusOnPageChange.test.tsx`, `QuickActions.tsx`, `AuditEvents/Index.test.tsx`, `DESIGN.md`, `no-comments-in-components.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `radix-ui`, `Avatar.tsx`, `no-hardcoded-palette.test.ts`, `package.json`, `Admins/Edit.test.tsx`, `dependencies`, `Dialog.tsx`, `react`, `DateRangePicker.tsx`, `ActivityFeed.test.tsx`, `navigation.types.ts`, `@inertiajs/react`, `CustomCursor.tsx`, `designSystemEntries`, `Dashboard/Show.test.tsx`, `react`, `CommandPalette.tsx`, `prism.test.tsx`, `GradientBlob.test.tsx`, `GlassEntry.tsx`, `Convenções de frontend (React/TypeScript)`, `NavigationProgress.tsx`, `DataTable.tsx`, `Button`, `useSidebarState.ts`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `StatCard.tsx`, `records.ts`, `Card`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `setup.ts`, `useTheme.ts`, `glass.test.ts`, `lucide-react`, `barAction.test.tsx`, `DesignSystemGallery.tsx`, `Admins/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `ErrorPage.tsx`, `LightRibbons.tsx`, `scene.test.ts`, `ActivityFeed.tsx`, `scrollbar.test.ts`, `auditEventTypes.ts`, `motion`, `PanelLayout.test.tsx`, `DataTable.types.ts`, `useActivityFeed.ts`, `ActivityFilter.tsx`, `Topbar.tsx`, `usePasswordGenerator.ts`, `ref_entrypoints_application_css_raw`, `Separator.tsx`, `Roles/Edit.test.tsx`, `Banner.tsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._