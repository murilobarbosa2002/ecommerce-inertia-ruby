# Graph Report - ecommerce-inertia-ruby  (2026-12-05)

## Corpus Check
- 901 files · ~248,315 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3739 nodes · 8130 edges · 397 communities (192 shown, 205 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 195 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b6fc581e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- docs/bugs/accessibility.md
- Reformulação do painel admin: plano de implementação
- Sidebar.test.tsx
- with
- PanelLayout.test.tsx
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
- eslint-plugin-better-tailwindcss
- app_frontend_routes
- package.json
- admin_routes_spec
- FormField
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- ADR 0054 - Releases versionadas e tags git
- Reformulação do painel admin: funcionalidades pendentes
- Drawer.tsx
- Badge
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- StatCard.tsx
- compilerOptions
- QuickActions.tsx
- Admin
- Checkbox
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Registro de bugs (README)
- usePrismScene.ts
- AdminPanel::TwoFactorsController
- deploy.yml
- Timeline.tsx
- Current
- AdminPanel::Authentication
- ADR 0053 - PanelLayout como layout persistente do Inertia
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- v0.2.0-preview: Autenticação do admin
- Plano de implementação da reformulação do painel admin
- DataTable.types.ts
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- tailwind-variants
- usePanelLayout.ts
- README.md
- AuthLayout.tsx
- StoreSettingsEditForm.tsx
- production
- useCommandPaletteBody.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- CommandPalette.tsx
- Card
- auditEventColumns.tsx
- auditEventTypes.ts
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- LightRibbons.tsx
- useRolesEditForm.ts
- compilerOptions
- .mcp.json
- SkipLink.tsx
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- StoreSetting
- CONTRIBUTING.md
- Card.test.tsx
- Roles/Index.tsx
- AdminPanel::DashboardsController
- inertia.tsx
- DesignSystemGallery.tsx
- ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova
- updates
- pr-self-review skill
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- v0.1.0-preview: Fundação do projeto e identidade do admin
- admin_shortcut_preferences_spec.rb
- Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)
- Admins/Index.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- AuditEventFilters.tsx
- clear_solid_queue_finished_jobs
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- EcommerceInertiaRuby
- CreateActiveStorageTables
- admins
- interactiveEntries.test.tsx
- Grafo de conhecimento (graphify) - guia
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
- CHANGELOG.md
- SegmentedControl.tsx
- vitest
- Componentes Input, Button, Label, FieldError
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- desc de rake task nunca usa I18n.t
- two_factors
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- call
- call
- admin_credentials.rb
- Tooltip do botão da sidebar preso ou reabrindo em flash (#71)
- tokens.test.ts
- v0.19.0-preview: Atalhos de teclado
- DESIGN.md
- useDisableTwoFactorForm.ts
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Tooltip.tsx
- errors
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- Dashboard/Show.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- FilterChip.tsx
- DataTable.tsx
- fonts.test.ts
- graph
- registry.ts
- AdminPanel::RolesController
- 0027 - Ícones agrupados em `components/shared/icons/`
- ActivityFeed.test.tsx
- Avatar.tsx
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- v0.14.0-preview: Fundo do painel e vidro
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- Spinner.tsx
- audit_event
- Convenção: spec de auditoria checa whodunnit e change_reason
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
- admin_custom_cursor_spec.rb
- i18n
- vite.config.ts
- ADR 0022 Test environment credentials committed
- ConfirmDialog.tsx
- Separator.tsx
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- prism.test.tsx
- Backend Conventions
- destroy
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- Animação sempre por primitivo de components/motion
- AdminPanel::DesignSystemsController
- skill close-step
- request.get? sozinho trata HEAD como mutação (#51)
- success
- .call
- Admins/Edit.types.ts
- useRowDrawer
- usePasswordNewForm.ts
- useTwoFactorAuthenticationNewForm.ts
- SkipLink em layout com navegação
- useProfileShowForm.ts
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- passwords
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- Admins/Edit.test.tsx
- barAction.test.tsx
- ApplicationController
- Contraste sobre vidro no pior caso, com fallback sólido
- DataTable.test.tsx
- Permission
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- useAuditEventFilters.ts
- application.html
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- v0.4.0-preview: Painel de administração v1
- setup.ts
- react-hook-form
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Bugs: estrutura de código
- useTwoFactorNewForm.ts
- create
- admin_tabs_and_segmented_spec.rb
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- i18n.ts
- Role
- .call
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- SaveBar.test.tsx
- AdminSession
- Roles/Edit.test.tsx
- ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- audit-logging
- Rake task com exit/abort derrubava o RSpec
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
- roles
- AuthLayout.test.tsx
- FilterPopover.test.tsx
- persistentLayout.test.tsx
- Dashboard/Show.test.tsx
- on
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- Namespace Admin:: colidia com o model Admin (#28)
- Nunca usar tag ERB de saída dentro de comentário ERB
- Bug: dois campos 'Senha atual' com o mesmo label
- Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)
- .rubocop.yml
- @commitlint/cli@^21.2.4
- eslint-plugin-jsx-a11y
- @inertiajs/core@^3.11.0
- jsdom@^30.1.3
- FileDropzone

## God Nodes (most connected - your core abstractions)
1. `vitest` - 148 edges
2. `react` - 141 edges
3. `Convenções de frontend (React/TypeScript)` - 138 edges
4. `react-i18next` - 126 edges
5. `@testing-library/react` - 110 edges
6. `Button()` - 96 edges
7. `DESIGN.md` - 94 edges
8. `lucide-react` - 69 edges
9. `testing` - 62 edges
10. `docs/environment-setup.md` - 60 edges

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

## Communities (397 total, 205 thin omitted)

### Community 0 - "docs/bugs/accessibility.md"
Cohesion: 0.13
Nodes (13): MultiSelect, Acessibilidade é baseline obrigatório, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, ADR 0028, application.html.erb, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56) (+5 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.11
Nodes (25): ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0048, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Tipografia Geist e Geist Mono hospedadas, docs/adapting-to-a-new-niche.md, docs/bugs/infrastructure.md (+17 more)

### Community 2 - "Sidebar.test.tsx"
Cohesion: 0.12
Nodes (21): MobileNav(), mobileNav, PanelLayout(), SceneBackground(), SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem() (+13 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "PanelLayout.test.tsx"
Cohesion: 0.12
Nodes (7): defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }, { routerPatchMock, routerDeleteMock }, { routerPostMock }, { routerPostMock }

### Community 5 - "admin"
Cohesion: 0.22
Nodes (9): authorization, quick_actions, sessions, forbidden, invalid_credentials, admin, update, create (+1 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (56): DataTable, FileDropzone, FilterPopover, SaveBar, Sidebar, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization (+48 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.11
Nodes (25): DESIGN.md, Admin (model), ADR 0030 - Store settings logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado (+17 more)

### Community 10 - "app_frontend_routes"
Cohesion: 0.11
Nodes (8): { visitMock, pageProps }, { visitMock, pageProps }, roles, { routerPostMock }, permissions, { routerPostMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}, { routerPostMock }

### Community 11 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0 (+35 more)

### Community 13 - "FormField"
Cohesion: 0.21
Nodes (11): FieldError(), FieldErrorProps, fieldError, FormField(), AdminsEditForm(), AdminsNewForm(), useAdminsEditForm(), useAdminsNewForm() (+3 more)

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

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.18
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.08
Nodes (39): ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API), Navegador Chromium (snap) pro Chrome DevTools MCP (+31 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.13
Nodes (22): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro) (+14 more)

### Community 23 - "Reformulação do painel admin: funcionalidades pendentes"
Cohesion: 0.09
Nodes (27): ADR 0021 - permissoes no backend, ADR 0039 - Admin session expiration, ADR 0041 - Auditoria de evento sem admin, ADR 0042 - owner imutavel, ActivityFeed, AdminsController, AuditEventFilters, Button (+19 more)

### Community 24 - "Drawer.tsx"
Cohesion: 0.06
Nodes (30): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps (+22 more)

### Community 25 - "Badge"
Cohesion: 0.44
Nodes (5): Badge(), BadgeProps, badge, at(), TimelineEntry()

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.09
Nodes (21): Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], react/prop-types falso positivo com usePage().props, Rails.application.routes.append num spec causava 404 só em CI, Todo Tree sem o binário ripgrep, Todo Tree com chave de configuração errada (+13 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.24
Nodes (16): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+8 more)

### Community 29 - "StatCard.tsx"
Cohesion: 0.05
Nodes (43): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, GlowSurface(), follow(), GlowSurfaceProps (+35 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "QuickActions.tsx"
Cohesion: 0.05
Nodes (61): KeyboardShortcuts(), QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, ShortcutHint(), ShortcutHintProps (+53 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Checkbox"
Cohesion: 0.18
Nodes (11): Checkbox(), CheckboxProps, checkbox, MultiSelectOption, MultiSelectProps, GalleryControls(), GalleryControlsProps, CheckboxEntry() (+3 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.07
Nodes (29): AdminRowActionsButtons, AdminRowActionsMenu, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+21 more)

### Community 35 - "Registro de bugs (README)"
Cohesion: 0.16
Nodes (13): ADR 0015 - Organização de registro de bugs e changelog, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md, docs/bugs/two-factor-authentication.md (+5 more)

### Community 36 - "usePrismScene.ts"
Cohesion: 0.27
Nodes (7): readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.21
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::GenerateSecret

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Timeline.tsx"
Cohesion: 0.17
Nodes (13): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+5 more)

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.08
Nodes (21): BarActionContext, PageHeader, StatCard, Timeline, ADR 0034, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext) (+13 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.20
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 46 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.12
Nodes (17): bin/rails db:seed, v0.2.0-preview: Autenticação do admin, Bloqueio de conta após 5 tentativas, 15 min, Eventos password_verified/login_succeeded/reauthentication_failed, Log de auditoria de eventos de negócio, Correção: verificação de 2FA respeita bloqueio de conta, Correção: desativar 2FA com senha errada conta no limite, Rate limiting no login por IP e e-mail (rack-attack) (+9 more)

### Community 47 - "Plano de implementação da reformulação do painel admin"
Cohesion: 0.12
Nodes (22): SceneBackground, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, DataTable, PanelLayout, SceneBackground, tokens.css, wrap-anywhere, Fundo Prisma (WebGL2 raymarching) (+14 more)

### Community 48 - "DataTable.types.ts"
Cohesion: 0.14
Nodes (17): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams (+9 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 52 - "tailwind-variants"
Cohesion: 0.15
Nodes (13): FormSection(), FormSectionProps, card, Input(), InputProps, input, Label(), LabelProps (+5 more)

### Community 53 - "usePanelLayout.ts"
Cohesion: 0.06
Nodes (32): AdminPanel, AdminPanel::StoreSettingsController, MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount (+24 more)

### Community 54 - "README.md"
Cohesion: 0.12
Nodes (23): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0005: Native WSL dev environment (no Docker), ADR 0006: Open source MIT license, ADR 0007: Digital products only scope (+15 more)

### Community 55 - "AuthLayout.tsx"
Cohesion: 0.11
Nodes (17): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), BannerProps, banner, BannerEntry() (+9 more)

### Community 56 - "StoreSettingsEditForm.tsx"
Cohesion: 0.17
Nodes (13): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES (+5 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.05
Nodes (55): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, GROUPS, isMoveKey(), MOVES (+47 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "CommandPalette.tsx"
Cohesion: 0.25
Nodes (10): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), CommandPaletteEntry() (+2 more)

### Community 62 - "Card"
Cohesion: 0.11
Nodes (33): PageHeader(), PageHeaderMetric, PageHeaderProps, PageHeaderVariant, pageHeader, useBarAction(), withPanelLayout(), directionOffset (+25 more)

### Community 63 - "auditEventColumns.tsx"
Cohesion: 0.23
Nodes (10): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+2 more)

### Community 64 - "auditEventTypes.ts"
Cohesion: 0.28
Nodes (10): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+2 more)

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
Cohesion: 0.13
Nodes (15): LightRibbons(), LightRibbonsProps, useIsVisible(), drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS (+7 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.20
Nodes (12): label, RolesEditForm(), RolesNewForm(), RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - ".mcp.json"
Cohesion: 0.13
Nodes (18): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, MCP GitHub via Docker com GITHUB_PAT, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker (+10 more)

### Community 72 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.22
Nodes (7): ADR 0013, AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.10
Nodes (27): docs/roadmap/admin-redesign-pending-features.md, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Regra: nunca commitar com o grafo desatualizado, Regra: nenhuma atribuição de IA em artefatos (commit-msg hook + CI), generatePassword (+19 more)

### Community 77 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 78 - "Roles/Index.tsx"
Cohesion: 0.16
Nodes (12): ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTableColumn, useShortcutSequence(), RoleRowActionsButton(), RolesIndex() (+4 more)

### Community 80 - "inertia.tsx"
Cohesion: 0.12
Nodes (15): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+7 more)

### Community 81 - "DesignSystemGallery.tsx"
Cohesion: 0.27
Nodes (10): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemGallery (+2 more)

### Community 82 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.16
Nodes (14): CommandPalette, ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), cmdk, commandPalette.ts, commandPalette.ts (+6 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "pr-self-review skill"
Cohesion: 0.17
Nodes (12): pr-self-review skill, docs/bugs/testing-and-tooling.md, Checklist: arquitetura, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/, Checklist: nomes e strings mágicas, Checklist: nada pela metade (+4 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "v0.1.0-preview: Fundação do projeto e identidade do admin"
Cohesion: 0.22
Nodes (9): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+1 more)

### Community 91 - "Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)"
Cohesion: 0.24
Nodes (9): Trocar de página leva foco ao main, AuthLayout, PanelLayout, SharedProps, useFocusOnPageChange, usePage().props.flash sempre undefined; flash é campo da página (#39), Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107), PanelLayout não exibia flash de notice/alert (#48) (+1 more)

### Community 92 - "Admins/Index.tsx"
Cohesion: 0.16
Nodes (15): Pagination(), PaginationProps, Button(), formatPhone(), getAdminColumns(), AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog() (+7 more)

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
Cohesion: 0.07
Nodes (25): .markdownlint.json, PasswordsMailer, StaggerGroup, StoreSetting, AdminAuthentication::VerifyTwoFactorCode, sources, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec (+17 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.24
Nodes (8): Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 100 - "AuditEventFilters.tsx"
Cohesion: 0.18
Nodes (11): MultiSelect(), Popover(), PopoverProps, popoverContent, popoverScrollArea, AuditEventFilters(), AuditEventFiltersProps, AuditActor (+3 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.17
Nodes (13): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, v0.20.0-preview: Paleta de comandos, PanelLayout, v0.13.0-preview: Layout persistente, formatVersion, Menu lateral e barra superior persistem entre páginas, Cada PR sobe o minor em -preview, Barra superior mostra a versão do app (+5 more)

### Community 105 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

### Community 106 - "interactiveEntries.test.tsx"
Cohesion: 0.18
Nodes (6): CustomCursorEntry(), STATES, designSystemEntries, DesignSystemShow(), entry(), renderEntry()

### Community 107 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.17
Nodes (33): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói (+25 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "DateRangePicker.tsx"
Cohesion: 0.22
Nodes (10): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+2 more)

### Community 132 - "CHANGELOG.md"
Cohesion: 0.19
Nodes (9): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, Changelog, Índice, AppVersion (selo), v0.10.0-preview: Barra superior com versão, v0.15.0-preview: Fundo 3D Prisma, Fundo 3D Prisma em WebGL2 com fallback CSS (+1 more)

### Community 134 - "SegmentedControl.tsx"
Cohesion: 0.23
Nodes (9): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, PERIODS, SegmentedControlEntry() (+1 more)

### Community 135 - "vitest"
Cohesion: 0.09
Nodes (11): sections, defaultProps, options, mockMobileViewport(), { routerReloadMock }, { routerPatchMock }, { routerPostMock }, { routerPatchMock } (+3 more)

### Community 143 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.14
Nodes (11): ADR 0014 - Locale padrão e separação de conteúdo, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, dev, verification_otp, pt-BR, cli (+3 more)

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 148 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 159 - "Tooltip do botão da sidebar preso ou reabrindo em flash (#71)"
Cohesion: 0.50
Nodes (4): Sidebar, SidebarItem, Tooltip, Tooltip do botão da sidebar preso ou reabrindo em flash (#71)

### Community 168 - "tokens.test.ts"
Cohesion: 0.07
Nodes (30): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+22 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "DESIGN.md"
Cohesion: 0.07
Nodes (39): navigation-progress, ShortcutKey, Separator decorativo e Skeleton aria-hidden, ADR 0020, ADR 0031, REQUIRED_PAIRS, themes, Bug: borda de campo abaixo de 3:1 (#120) (+31 more)

### Community 180 - "useDisableTwoFactorForm.ts"
Cohesion: 0.48
Nodes (4): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm()

### Community 193 - "Tooltip.tsx"
Cohesion: 0.18
Nodes (10): Tooltip só complementa nome acessível, ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, TooltipProps, tooltipContent (+2 more)

### Community 194 - "errors"
Cohesion: 0.25
Nodes (8): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, attributes

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "Dashboard/Show.tsx"
Cohesion: 0.15
Nodes (16): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, formatLongDate(), GreetingPeriod, greetingPeriod() (+8 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterChip.tsx"
Cohesion: 0.26
Nodes (7): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps

### Community 238 - "DataTable.tsx"
Cohesion: 0.16
Nodes (14): DataTable(), dataTable, EmptyState(), EmptyStateProps, emptyState, Skeleton(), SkeletonProps, skeleton (+6 more)

### Community 239 - "fonts.test.ts"
Cohesion: 0.33
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.10
Nodes (37): GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry(), sizes (+29 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "ActivityFeed.test.tsx"
Cohesion: 0.15
Nodes (16): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+8 more)

### Community 245 - "Avatar.tsx"
Cohesion: 0.35
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 253 - "v0.14.0-preview: Fundo do painel e vidro"
Cohesion: 0.20
Nodes (10): PageHeader, Cabeçalho do Painel: saudação, data, logins com falha, Novo admin, v0.11.0-preview: Cabeçalho de página, v0.12.0-preview: Fundo animado no cabeçalho, v0.14.0-preview: Fundo do painel e vidro, Correção: sombra de cartões/popovers no tema escuro, Fundo animado do cabeçalho (aurora, grão, fitas) e ação condensada na barra, Fitas de luz e aurora de três cores nos cabeçalhos (+2 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "Spinner.tsx"
Cohesion: 0.57
Nodes (3): Spinner(), SpinnerProps, spinner

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.13
Nodes (14): PasswordGenerator(), PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions (+6 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.32
Nodes (4): center_of(), current_center_of(), mouse(), wait_until()

### Community 274 - "i18n"
Cohesion: 0.18
Nodes (10): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero (+2 more)

### Community 275 - "vite.config.ts"
Cohesion: 0.13
Nodes (14): *.test.tsx em app/frontend/pages vazava pro build, @inertiajs/vite, cursor.css, Gotcha: CSS com ?raw precisa entrar em test.css.include, Gotcha: Vitest devolve string vazia pra .css, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1 (+6 more)

### Community 276 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 278 - "ConfirmDialog.tsx"
Cohesion: 0.20
Nodes (8): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, ResetTwoFactorButton(), renderConfirmDialog(), admin, { routerPostMock, usePageMock }

### Community 279 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "prism.test.tsx"
Cohesion: 0.14
Nodes (5): canvas(), FakeGl, host(), originalGetContext, Gotcha: stub getContext só devolve 2d

### Community 283 - "Backend Conventions"
Cohesion: 0.20
Nodes (10): Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, URL de ação de entrada sem /new; namespace prefixa as: com admin_, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, docs/bugs/audit-logging.md, Backend Conventions (+2 more)

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.40
Nodes (5): Odometer, ADR 0017, Animação sempre por primitivo de components/motion, Radix com animação de saída: open controlado + forceMount, useMotionDisabled

### Community 322 - "skill close-step"
Cohesion: 0.22
Nodes (9): skill close-step, close-step: esperar checks aparecerem e terminarem (gh pr checks --watch responde cedo demais), close-step: merge squash e limpeza de branches (gh api DELETE evita pre-push), close-step: corpo do PR com Resumo, Arquivos, Bug, Changelog, Verificações, close-step: passo 1 antes do commit (graphify pending vazio, próximo número de PR, confirmar mensagem), Gotcha: pre-push barrado se investiga, nunca pular o hook; estado compartilhado entre testes, close-step: seção Versão e release, docs/bugs/testing-and-tooling.md (+1 more)

### Community 324 - "success"
Cohesion: 0.22
Nodes (9): profiles, store_settings, update, update, update, blank_password, failure, invalid_current_password (+1 more)

### Community 325 - ".call"
Cohesion: 0.14
Nodes (5): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, admin_with_two_factor()

### Community 326 - "Admins/Edit.types.ts"
Cohesion: 0.21
Nodes (9): AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Decisão (+1 more)

### Community 327 - "useRowDrawer"
Cohesion: 0.29
Nodes (3): useRowDrawer(), Row, rows

### Community 328 - "usePasswordNewForm.ts"
Cohesion: 0.39
Nodes (4): PasswordNewForm(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 330 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.39
Nodes (4): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, useTwoFactorAuthenticationNewForm()

### Community 332 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 333 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.18
Nodes (6): rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, Convenção: system spec usa browser_helpers, Gotcha: cache_store null_store neutraliza rack-attack, Convenção: cache do Rack::Attack zerado em request e system, rack-attack

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (17): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+9 more)

### Community 340 - "Admins/Edit.test.tsx"
Cohesion: 0.25
Nodes (5): { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 341 - "barAction.test.tsx"
Cohesion: 0.25
Nodes (4): Callback, FakeIntersectionObserver, observers, Gotcha: jsdom sem IntersectionObserver nem inert

### Community 344 - "DataTable.test.tsx"
Cohesion: 0.29
Nodes (7): columns, desktopTable(), firstRow(), renderTable(), Row, rows, Drawer de detalhe da DataTable repetia a primeira coluna (#81)

### Community 345 - "Permission"
Cohesion: 0.29
Nodes (3): Permission, admin_with_audit_permission(), role_with()

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 350 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 352 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.25
Nodes (6): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, Gotcha: opções do Cuprite vão em driven_by, Gotcha: Chromium headless sem ponteiro fino (fine_pointer: true)

### Community 353 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 354 - "setup.ts"
Cohesion: 0.18
Nodes (8): ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, Popover, useMediaQuery, Gotcha: jsdom sem getContext de canvas, Gotcha: cleanup do RTL no setup global, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 355 - "react-hook-form"
Cohesion: 0.11
Nodes (18): FormFieldProps, DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues (+10 more)

### Community 356 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 357 - "Bugs: estrutura de código"
Cohesion: 0.15
Nodes (13): DESIGN.md, MobileNav, New.test.tsx, SidebarBrand, SidebarNav, useAdminsNewForm, Cartões do tema escuro usavam a sombra do tema claro (--shadow-card em @theme) (#146), Cartão mobile da DataTable aninhava div dentro de p (#81) (+5 more)

### Community 358 - "useTwoFactorNewForm.ts"
Cohesion: 0.48
Nodes (4): TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, useTwoFactorNewForm()

### Community 361 - "create"
Cohesion: 0.12
Nodes (17): create, disable_two_factor, admin, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name (+9 more)

### Community 362 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.25
Nodes (7): Gotcha: jsdom sem layout (offsetLeft etc.), Gotcha: Radix RadioGroup/Tabs e tecla pressionada, Gotcha: system spec não usa sleep fixo após transição, Indicador deslizante usa useSlidingIndicator, box(), wait_until_aligned(), useSlidingIndicator

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "i18n.ts"
Cohesion: 0.33
Nodes (6): ptBR, i18next, CustomTypeOptions, docs/bugs/i18n-and-data-validation.md, Gotcha: valor novo de enum exige atualizar todos os mapeamentos, Convenção: i18next com chave literal, sem sintaxe de seletor

### Community 367 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.38
Nodes (6): Gotcha: jsdom sem scrollIntoView e portal do Radix, keyboard(), open_palette(), option_names(), palette(), press_ctrl_k()

### Community 371 - "SaveBar.test.tsx"
Cohesion: 0.67
Nodes (3): SaveBar(), SaveBarProps, renderBar()

### Community 373 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 374 - "ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação"
Cohesion: 0.47
Nodes (5): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Decisão: teste de navegador é system spec, não Playwright, Pendente: Playwright como dependência de dev em testes reais, Conta de verificação no navegador (Playwright MCP)

### Community 375 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 376 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.40
Nodes (5): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo

### Community 377 - "audit-logging"
Cohesion: 0.14
Nodes (18): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession (+10 more)

### Community 378 - "Rake task com exit/abort derrubava o RSpec"
Cohesion: 0.40
Nodes (3): Rake task com exit/abort derrubava o RSpec, Gotcha: rake task com exit derruba o RSpec, RakeTaskExited

### Community 379 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.40
Nodes (5): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)

### Community 380 - "roles"
Cohesion: 0.40
Nodes (5): roles, create, success, create, update

### Community 381 - "AuthLayout.test.tsx"
Cohesion: 0.50
Nodes (3): MockPage, usePageMock, @testing-library/react não limpava o DOM entre exemplos

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 386 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 387 - "Namespace Admin:: colidia com o model Admin (#28)"
Cohesion: 0.50
Nodes (3): AdminPanel::SessionsController, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39)

### Community 389 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 390 - "Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)"
Cohesion: 0.67
Nodes (3): SEARCH_DEBOUNCE_MS, useDataTable, Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)

## Knowledge Gaps
- **366 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+361 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **205 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `docs/bugs/accessibility.md`, `Reformulação do painel admin: plano de implementação`, `Sidebar.test.tsx`, `Componentes Input, Button, Label, FieldError`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `docs/environment-setup.md`, `ADR 0054 - Releases versionadas e tags git`, `ConfirmDialog.tsx`, `Drawer.tsx`, `QuickActions.tsx`, `Tooltip do botão da sidebar preso ou reabrindo em flash (#71)`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `Timeline.tsx`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0021 RBAC role and permission model`, `DESIGN.md`, `Plano de implementação da reformulação do painel admin`, `Card`, `auditEventColumns.tsx`, `Animação sempre por primitivo de components/motion`, `Tooltip.tsx`, `useRolesEditForm.ts`, `CONTRIBUTING.md`, `inertia.tsx`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `testing`, `Topbar.tsx`, `AuditEventFilters.tsx`, `Bugs: estrutura de código`, `Dashboard/Show.tsx`, `admin_tabs_and_segmented_spec.rb`, `DataTable.tsx`, `fonts.test.ts`, `ActivityFeed.test.tsx`, `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _366 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `docs/bugs/accessibility.md` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `react` connect `StatCard.tsx` to `Sidebar.test.tsx`, `DateRangePicker.tsx`, `SegmentedControl.tsx`, `vitest`, `package.json`, `FormField`, `radix-ui`, `PasswordGenerator.tsx`, `dependencies`, `ConfirmDialog.tsx`, `Separator.tsx`, `Drawer.tsx`, `Badge`, `Tabs.tsx`, `QuickActions.tsx`, `Checkbox`, `usePrismScene.ts`, `Timeline.tsx`, `DataTable.types.ts`, `tailwind-variants`, `usePanelLayout.ts`, `AuthLayout.tsx`, `StoreSettingsEditForm.tsx`, `useCommandPaletteBody.ts`, `CommandPalette.tsx`, `Card`, `Tooltip.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `LightRibbons.tsx`, `useRowDrawer`, `SkipLink.tsx`, `Card.test.tsx`, `Roles/Index.tsx`, `inertia.tsx`, `DesignSystemGallery.tsx`, `Admins/Index.tsx`, `useAuditEventFilters.ts`, `Topbar.tsx`, `react-hook-form`, `AuditEventFilters.tsx`, `Dashboard/Show.tsx`, `interactiveEntries.test.tsx`, `FilterChip.tsx`, `DataTable.tsx`, `registry.ts`, `ActivityFeed.test.tsx`, `FilterPopover.test.tsx`, `persistentLayout.test.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.11333333333333333 - nodes in this community are weakly interconnected._
- **Why does `DESIGN.md` connect `DESIGN.md` to `docs/bugs/accessibility.md`, `Reformulação do painel admin: plano de implementação`, `Sidebar.test.tsx`, `CHANGELOG.md`, `Convenções de frontend (React/TypeScript)`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `package.json`, `Reformulação do painel admin: funcionalidades pendentes`, `Drawer.tsx`, `StatCard.tsx`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Plano de implementação da reformulação do painel admin`, `README.md`, `AuthLayout.tsx`, `useCommandPaletteBody.ts`, `Animação sempre por primitivo de components/motion`, `CONTRIBUTING.md`, `inertia.tsx`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `Topbar.tsx`, `ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior`, `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação`, `v0.14.0-preview: Fundo do painel e vidro`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._