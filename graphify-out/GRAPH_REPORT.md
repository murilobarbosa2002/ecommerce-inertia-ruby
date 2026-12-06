# Graph Report - ecommerce-inertia-ruby  (2026-12-05)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3894 nodes · 8497 edges · 378 communities (180 shown, 198 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 205 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae1214ab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Mapa do desenho para o código
- Reformulação do painel admin: plano de implementação
- DesignSystemGallery.tsx
- with
- Sidebar.test.tsx
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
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
- ADR 0054 - Releases versionadas e tags git
- Funcionalidades pendentes da reformulação do painel admin
- Popover.tsx
- Badge.tsx
- Login dos system specs espera SIGN_IN_WAIT (30s)
- .call
- SegmentedControl.tsx
- Topbar.tsx
- compilerOptions
- records.ts
- Admin
- eslint.config.mjs
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Dashboard/Show.tsx
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- PanelLayout
- Current
- AdminPanel::Authentication
- ADR 0053 - PanelLayout como layout persistente do Inertia
- workers
- ADR 0021 RBAC role and permission model
- create
- v0.2.0-preview: Autenticação do admin
- DataTable.test.tsx
- usePanelLayout.ts
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Label
- PanelLayout.test.tsx
- TiltSurface.tsx
- package.json
- zod
- production
- useCommandPaletteBody.ts
- NavigationProgress.tsx
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- CommandPalette.tsx
- Card
- FileDropzone.tsx
- pr-self-review skill
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação
- useTheme.ts
- compilerOptions
- .mcp.json
- ADR 0022 Test environment credentials committed
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
- CONTRIBUTING.md
- Card.test.tsx
- Roles/Index.tsx
- Sparkline.tsx
- Timeline.tsx
- Tabs.tsx
- Changelog: Não lançado
- updates
- v0.14.0-preview: Fundo do painel e vidro
- LightRibbons.tsx
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Banner.tsx
- admin_shortcut_preferences_spec.rb
- CommandPaletteBody.tsx
- useShortcutSequence.ts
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
- admins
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
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- prism.test.tsx
- vitest
- v0.22.0-preview: Telas de acesso
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- FormSection e SaveBar sticky, nunca fixed
- two_factors
- Estados de carregamento seguem DESIGN.md seção 9
- call
- call
- admin_credentials.rb
- Tooltip.tsx
- tokens.test.ts
- v0.19.0-preview: Atalhos de teclado
- Fundo Prisma (cena WebGL2 com 7 objetos de vidro)
- Dialog.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- surfaceEffects.test.tsx
- v0.1.0-preview: Fundação do projeto e identidade do admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- lucide-react
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- FilterPopover.tsx
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- PasswordEditForm.tsx
- graph
- react-i18next
- AdminPanel::RolesController
- 0027 - Ícones agrupados em `components/shared/icons/`
- useRowDrawer
- useIsVisible.test.tsx
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- barAction.test.tsx
- Registro de bugs (README)
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- models
- audit_event
- Spec de auditoria deve checar whodunnit e change_reason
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
- Roles/Edit.test.tsx
- ConfirmDialog.tsx
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- ShineSweep.tsx
- Backend Conventions
- destroy
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- Movimento por primitivos, respeita prefers-reduced-motion
- AdminPanel::DesignSystemsController
- skill close-step
- admin_tabs_and_segmented_spec.rb
- success
- .call
- useAdminsNewForm.ts
- motion
- @inertiajs/react
- FilterPopover.test.tsx
- SkipLink em layout com navegação
- ChangePasswordForm.tsx
- DisableTwoFactorForm.tsx
- passwords
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- Admins/Edit.test.tsx
- Toast.tsx
- TwoFactorNewForm.tsx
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
- MultiSelect.test.tsx
- Dashboard/Show.test.tsx
- Bugs: estrutura de código
- Popover.test.tsx
- AuditEvents/Index.test.tsx
- interactiveEntries.test.tsx
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- PageHeader.types.ts
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- react
- rake.rb
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- audit-logging
- v0.20.0-preview: Paleta de comandos
- roles
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- on

## God Nodes (most connected - your core abstractions)
1. `vitest` - 149 edges
2. `react` - 143 edges
3. `Convenções de frontend (React/TypeScript)` - 138 edges
4. `react-i18next` - 126 edges
5. `@testing-library/react` - 110 edges
6. `Button()` - 96 edges
7. `DESIGN.md` - 85 edges
8. `lucide-react` - 76 edges
9. `Funcionalidades pendentes da reformulação do painel admin` - 72 edges
10. `testing` - 69 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `AuditEvent`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/audit_event.rb
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Contexto` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb

## Import Cycles
- None detected.

## Communities (378 total, 198 thin omitted)

### Community 0 - "Mapa do desenho para o código"
Cohesion: 0.08
Nodes (24): AdminPanel::BaseController, data-table, DataTable, drawer, filter-chip, filter-popover, Sidebar, SidebarItem (+16 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.12
Nodes (25): ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0048, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, application.css, Galeria de design renderiza componentes reais, docs/adapting-to-a-new-niche.md (+17 more)

### Community 2 - "DesignSystemGallery.tsx"
Cohesion: 0.21
Nodes (12): DesignSystemGallery(), GalleryControls(), GalleryControlsProps, GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor() (+4 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.19
Nodes (13): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), Sidebar() (+5 more)

### Community 5 - "admin"
Cohesion: 0.22
Nodes (9): authorization, quick_actions, sessions, forbidden, invalid_credentials, admin, update, create (+1 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (43): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0024 - AuditEvent distingue quem agiu de quem é o evento, ADR 0025 - Page logic extraction, ADR 0026 - FormField component (+35 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.06
Nodes (37): DESIGN.md, ADR 0030 - Store settings logo, ADR 0035, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear, ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova (+29 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.06
Nodes (61): KeyboardShortcuts(), QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, ShortcutHint(), ShortcutHintProps (+53 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.06
Nodes (46): PageHeader, Acessibilidade é baseline obrigatório, ADR 0020, ADR 0028, ADR 0031, FIELD_CONTROLS, sources, sources (+38 more)

### Community 11 - "devDependencies"
Cohesion: 0.07
Nodes (38): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+30 more)

### Community 13 - "dataEffects.test.tsx"
Cohesion: 0.17
Nodes (9): LightRibbons(), Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), LightRibbonsEntry(), FakeIntersectionObserver (+1 more)

### Community 14 - "radix-ui"
Cohesion: 0.09
Nodes (32): Avatar: contêiner é a imagem acessível, UserMenuProps, UserMenu(), Avatar(), AvatarProps, avatarRoot, DropdownMenuContent(), DropdownMenuContentProps (+24 more)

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
Cohesion: 0.14
Nodes (17): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+9 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (23): dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+15 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.07
Nodes (36): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ResizeObserverStub, rails_helper, docs/environment-setup.md, jsdom sem HTMLCanvasElement.getContext, Pacotes de sistema apt (build-essential, libpq-dev, postgresql) (+28 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::DashboardsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.17
Nodes (14): ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro), System specs com marcação fine_pointer: true (Chromium headless sem apontador), Entrada Cursor personalizado na galeria de design (+6 more)

### Community 23 - "Funcionalidades pendentes da reformulação do painel admin"
Cohesion: 0.06
Nodes (63): ActivityFeed, AdminsController, ADR 0013, ADR 0017, ADR 0021 - permissoes no backend, ADR 0039 - Admin session expiration, ADR 0041 - Auditoria de evento sem admin, ADR 0042 - owner imutavel (+55 more)

### Community 24 - "Popover.tsx"
Cohesion: 0.06
Nodes (33): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps (+25 more)

### Community 25 - "Badge.tsx"
Cohesion: 0.43
Nodes (4): BadgeProps, badge, at(), TimelineEntry()

### Community 26 - "Login dos system specs espera SIGN_IN_WAIT (30s)"
Cohesion: 0.33
Nodes (4): Login dos system specs espera com prazo largo, cache_store null_store torna Rails.cache/rack-attack no-op, Cache do Rack::Attack zerado antes de cada exemplo, Login dos system specs espera SIGN_IN_WAIT (30s)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "SegmentedControl.tsx"
Cohesion: 0.35
Nodes (7): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator()

### Community 29 - "Topbar.tsx"
Cohesion: 0.15
Nodes (13): Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, PanelLayout(), Topbar(), TopbarProps (+5 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "records.ts"
Cohesion: 0.15
Nodes (16): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+8 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.06
Nodes (35): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, MultiSelect, ScaleFade, SlideFade (+27 more)

### Community 35 - "Dashboard/Show.tsx"
Cohesion: 0.18
Nodes (14): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, ShortcutKey(), useShortcutSequence(), formatLongDate() (+6 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.27
Nodes (7): readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.08
Nodes (9): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret (+1 more)

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "PanelLayout"
Cohesion: 0.15
Nodes (16): Trocar de página leva foco ao main, AdminsController, AuthLayout, PanelLayout, SharedProps, useFocusOnPageChange, docs/bugs/code-structure.md, usePage().props.flash sempre undefined; flash é campo da página (#39) (+8 more)

### Community 40 - "Current"
Cohesion: 0.06
Nodes (16): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, ApplicationController, AdminPanel (+8 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.12
Nodes (5): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::TwoFactorAuthenticationsController, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.15
Nodes (11): BarActionContext, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto, Layout recebe titleKey (chave de I18n tipada) em vez de title, entries (+3 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.20
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "create"
Cohesion: 0.06
Nodes (31): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+23 more)

### Community 46 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.12
Nodes (17): bin/rails db:seed, v0.2.0-preview: Autenticação do admin, Bloqueio de conta após 5 tentativas, 15 min, Eventos password_verified/login_succeeded/reauthentication_failed, Log de auditoria de eventos de negócio, Correção: verificação de 2FA respeita bloqueio de conta, Correção: desativar 2FA com senha errada conta no limite, Rate limiting no login por IP e e-mail (rack-attack) (+9 more)

### Community 47 - "DataTable.test.tsx"
Cohesion: 0.11
Nodes (22): DataTableHeaderCellProps, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable() (+14 more)

### Community 48 - "usePanelLayout.ts"
Cohesion: 0.10
Nodes (21): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount, SidebarProps, adminNavigation (+13 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "Label"
Cohesion: 0.07
Nodes (43): Checkbox(), CheckboxProps, checkbox, FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps (+35 more)

### Community 53 - "PanelLayout.test.tsx"
Cohesion: 0.11
Nodes (7): { visitMock, pageProps }, defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }, { routerPatchMock, routerDeleteMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 54 - "TiltSurface.tsx"
Cohesion: 0.22
Nodes (11): follow(), pull(), TiltSurface(), tilt(), TiltSurfaceProps, isHoverPointer(), pointerOffset(), pointerRatio() (+3 more)

### Community 55 - "package.json"
Cohesion: 0.14
Nodes (13): styles/cursor.css, CSS novo com ?raw entra em test.css.include, Cleanup do RTL no setup global, Vitest devolve vazio para import de .css (test.css.include), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6 (+5 more)

### Community 56 - "zod"
Cohesion: 0.05
Nodes (34): DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, AdminToEdit, PasswordResetFormValues, passwordResetSchema, PasswordRequestFormValues (+26 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.11
Nodes (22): Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), ACTION_ORDER (+14 more)

### Community 59 - "NavigationProgress.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "CommandPalette.tsx"
Cohesion: 0.14
Nodes (18): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), answerWith() (+10 more)

### Community 62 - "Card"
Cohesion: 0.11
Nodes (26): PageHeader(), pageHeader, useBarAction(), withPanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement (+18 more)

### Community 63 - "FileDropzone.tsx"
Cohesion: 0.16
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+6 more)

### Community 64 - "pr-self-review skill"
Cohesion: 0.15
Nodes (14): pr-self-review skill, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Checklist: arquitetura, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas (+6 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação"
Cohesion: 0.18
Nodes (9): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), wrap-anywhere, E-mail longo no feed de atividade estourava a largura do Painel no celular (#115), Teste de navegador é system spec, não Playwright Test, Pendente: Playwright como dependência de dev em testes reais, Conta de verificação no navegador (Playwright MCP), Responsividade com dado real longo (wrap-anywhere, truncate) (+1 more)

### Community 69 - "useTheme.ts"
Cohesion: 0.18
Nodes (18): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+10 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - ".mcp.json"
Cohesion: 0.11
Nodes (25): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, Regra: consultar o grafo antes de mudança não trivial, graphify MCP server via stdio (python3 -m graphify.serve), MCP servers: configuração do .mcp.json, MCP GitHub via Docker com GITHUB_PAT, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp) (+17 more)

### Community 72 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.25
Nodes (6): AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.07
Nodes (41): Adapting to a new niche, docs/roadmap/admin-redesign-pending-features.md, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope (+33 more)

### Community 77 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 78 - "Roles/Index.tsx"
Cohesion: 0.23
Nodes (8): ButtonProps, button, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps, getRoleColumns(), { routerReloadMock, pageProps }

### Community 79 - "Sparkline.tsx"
Cohesion: 0.22
Nodes (8): Sparkline(), SparklineProps, toneClass, buildSparkline(), SparklineGeometry, SparklineOptions, SERIES, SparklineEntry()

### Community 80 - "Timeline.tsx"
Cohesion: 0.13
Nodes (17): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, EmptyState(), EmptyStateProps, emptyState (+9 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.25
Nodes (15): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+7 more)

### Community 82 - "Changelog: Não lançado"
Cohesion: 0.21
Nodes (11): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, unreleased.md acumula e esvazia ao fechar versão, v0.19.0-preview: atalhos de teclado, v0.20.0-preview: paleta de comandos com ⌘K, v0.21.0-preview: busca de registros na paleta, Regra: PR com mudança visível ganha entrada em unreleased.md, websocket-driver, Changelog: Não lançado (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "v0.14.0-preview: Fundo do painel e vidro"
Cohesion: 0.20
Nodes (10): PageHeader, Cabeçalho do Painel: saudação, data, logins com falha, Novo admin, v0.11.0-preview: Cabeçalho de página, v0.12.0-preview: Fundo animado no cabeçalho, v0.14.0-preview: Fundo do painel e vidro, Correção: sombra de cartões/popovers no tema escuro, Fundo animado do cabeçalho (aurora, grão, fitas) e ação condensada na barra, Fitas de luz e aurora de três cores nos cabeçalhos (+2 more)

### Community 85 - "LightRibbons.tsx"
Cohesion: 0.27
Nodes (8): LightRibbonsProps, drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec, ribbonY()

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Banner.tsx"
Cohesion: 0.39
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

### Community 92 - "useShortcutSequence.ts"
Cohesion: 0.13
Nodes (9): formatPhone(), getAdminColumns(), AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock } (+1 more)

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
Nodes (29): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, @inertiajs/vite, .markdownlint.json, admin_enable_two_factor_flow_spec, AdminAuthentication::VerifyTwoFactorCode, FileDropzone (+21 more)

### Community 98 - "i18n"
Cohesion: 0.18
Nodes (10): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero (+2 more)

### Community 100 - "StatCard.tsx"
Cohesion: 0.19
Nodes (12): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, SparklineTone, Skeleton(), SkeletonProps (+4 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "useMotionDisabled"
Cohesion: 0.27
Nodes (4): SceneBackground(), Magnetic(), MagneticProps, useMotionDisabled()

### Community 105 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

### Community 106 - "CommandPalette::Search"
Cohesion: 0.17
Nodes (5): AdminPanel, AdminPanel::SearchesController, CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "graphify-sync-docs"
Cohesion: 0.11
Nodes (29): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-extractor agent, graphify-out/cache/semantic, Job knowledge_graph (CI), Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 1: bin/graphify-sync-docs pending (+21 more)

### Community 108 - "BrowserHelpers"
Cohesion: 0.20
Nodes (3): sign_in_as_admin, Helpers de system spec em browser_helpers.rb, BrowserHelpers

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "DateRangePicker.tsx"
Cohesion: 0.16
Nodes (14): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+6 more)

### Community 132 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.13
Nodes (16): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, v0.22.0-preview: Telas de acesso, ADR 0057 registra marca da loja e que nenhuma tela de acesso expõe o e-mail, Telas de login, 2FA, esqueci senha e nova senha com visual novo (fundo 3D, cartão de vidro), Aviso do Lembrar de mim muda com a marcação (24h / 30 dias), Botão de enviar mostra spinner de envio, Campo do código 2FA grande e centralizado com dica, AppVersion (selo) (+8 more)

### Community 134 - "prism.test.tsx"
Cohesion: 0.29
Nodes (4): canvas(), FakeGl, host(), originalGetContext

### Community 135 - "vitest"
Cohesion: 0.09
Nodes (12): designSystemEntries, defaultProps, fakeRegister, { routerPatchMock }, { routerPostMock }, { routerPostMock }, { routerPatchMock }, { routerPostMock } (+4 more)

### Community 136 - "v0.22.0-preview: Telas de acesso"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 143 - "FormSection e SaveBar sticky, nunca fixed"
Cohesion: 0.25
Nodes (6): form-section, FormSection, save-bar, SaveBar, Formulário: FormSection e SaveBar sticky, FormSection e SaveBar sticky, nunca fixed

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 148 - "Estados de carregamento seguem DESIGN.md seção 9"
Cohesion: 0.29
Nodes (10): Separator decorativo e Skeleton aria-hidden, _boot_screen.html.erb, boot.css, Button, navigation-progress, Separator, Skeleton, Spinner (+2 more)

### Community 159 - "Tooltip.tsx"
Cohesion: 0.17
Nodes (11): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, SidebarSearchProps, ScaleFade(), Tooltip() (+3 more)

### Community 168 - "tokens.test.ts"
Cohesion: 0.07
Nodes (28): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+20 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "Fundo Prisma (cena WebGL2 com 7 objetos de vidro)"
Cohesion: 0.13
Nodes (13): glass.css, prism.frag.glsl, scene.css, SceneBackground, usePrismScene, Vidro só nos contêineres principais, Fundo Prisma (cena WebGL2 com 7 objetos de vidro), Perda de contexto WebGL cai para fundo CSS (+5 more)

### Community 180 - "Dialog.tsx"
Cohesion: 0.28
Nodes (7): Dialog(), DialogProps, dialogContent, dialogOverlay, SpinnerProps, spinner, tailwind-variants

### Community 193 - "surfaceEffects.test.tsx"
Cohesion: 0.29
Nodes (6): GlowSurface(), GlowSurfaceProps, GlowSurfaceEntry(), buttonWrapper(), RECT, withRect()

### Community 194 - "v0.1.0-preview: Fundação do projeto e identidade do admin"
Cohesion: 0.22
Nodes (9): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+1 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "lucide-react"
Cohesion: 0.13
Nodes (22): aria-sort=none em coluna ordenável, ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), Pagination() (+14 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterPopover.tsx"
Cohesion: 0.26
Nodes (8): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry()

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.28
Nodes (9): Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, AdminSession, authenticate_with_password_spec, AuthenticateWithPassword, RecordAuditEvent, SessionsController (+1 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react-i18next"
Cohesion: 0.08
Nodes (52): Badge(), Button(), Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry() (+44 more)

### Community 242 - "AdminPanel::RolesController"
Cohesion: 0.13
Nodes (6): AdminPanel, AdminPanel::RolesController, Role, Roles, Roles::Search, Roles::Search::Result

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "useRowDrawer"
Cohesion: 0.29
Nodes (3): useRowDrawer(), Row, rows

### Community 245 - "useIsVisible.test.tsx"
Cohesion: 0.32
Nodes (4): useIsVisible(), disconnect, FakeIntersectionObserver, Probe()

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
Nodes (4): Callback, FakeIntersectionObserver, observers, jsdom sem IntersectionObserver e inert

### Community 253 - "Registro de bugs (README)"
Cohesion: 0.12
Nodes (16): ADR 0015 - Organização de registro de bugs e changelog, ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/code-structure.md, docs/bugs/i18n-and-data-validation.md (+8 more)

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

### Community 269 - "pr-self-review skill"
Cohesion: 0.17
Nodes (14): ADR 0010: Security practices as baseline, handleGenerate(), generatePassword(), GeneratePasswordOptions, generatePassword, security, Mensagem de erro genérica contra enumeração de contas, Busca entre tipos checa permissão no servidor e devolve vazio (+6 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.22
Nodes (6): Opção do Cuprite vai em driven_by options, não register_driver, Chromium headless sem mouse; fine_pointer: true, center_of(), current_center_of(), mouse(), wait_until()

### Community 274 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.22
Nodes (6): ADR 0014 - Locale padrão e separação de conteúdo, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, Convenção: todo texto visível passa por chave de I18n

### Community 275 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 276 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 278 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 279 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.40
Nodes (4): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Contexto, Decisão, Status

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "ShineSweep.tsx"
Cohesion: 0.60
Nodes (3): ShineSweep(), ShineSweepProps, ShineSweepEntry()

### Community 283 - "Backend Conventions"
Cohesion: 0.08
Nodes (23): Admin (model), Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, Cada event_type de AuditEvent representa um único fato, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through (+15 more)

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "Movimento por primitivos, respeita prefers-reduced-motion"
Cohesion: 0.09
Nodes (25): FormField ganha hint e --beam-duration, auth-layout, AuthBrand, FormField, GlowSurface, LightRibbons, Magnetic, motion.css (+17 more)

### Community 322 - "skill close-step"
Cohesion: 0.22
Nodes (9): skill close-step, close-step: esperar checks aparecerem e terminarem (gh pr checks --watch responde cedo demais), close-step: merge squash e limpeza de branches (gh api DELETE evita pre-push), close-step: corpo do PR com Resumo, Arquivos, Bug, Changelog, Verificações, close-step: passo 1 antes do commit (graphify pending vazio, próximo número de PR, confirmar mensagem), Gotcha: pre-push barrado se investiga, nunca pular o hook; estado compartilhado entre testes, close-step: seção Versão e release, docs/bugs/testing-and-tooling.md (+1 more)

### Community 323 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.40
Nodes (4): Radix RadioGroup/Tabs exigem tecla pressionada (hold_key), System spec que mede posição não usa sleep fixo, box(), wait_until_aligned()

### Community 324 - "success"
Cohesion: 0.22
Nodes (9): profiles, store_settings, update, update, update, blank_password, failure, invalid_current_password (+1 more)

### Community 327 - "motion"
Cohesion: 0.08
Nodes (16): GradientBackdrop(), GradientBlob(), GradientBlobProps, MotionProvider(), withApp(), dismissBootScreen(), mockUseReducedMotion, movement (+8 more)

### Community 328 - "@inertiajs/react"
Cohesion: 0.08
Nodes (24): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, Link(), LinkProps (+16 more)

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (17): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+9 more)

### Community 340 - "Admins/Edit.test.tsx"
Cohesion: 0.22
Nodes (6): renderDialog(), { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 341 - "Toast.tsx"
Cohesion: 0.47
Nodes (5): Toast(), ToastProvider(), ToastProps, toast, renderToast()

### Community 344 - "persistentLayout.test.tsx"
Cohesion: 0.24
Nodes (3): adminsLayout, rolesLayout, options

### Community 345 - "Permission"
Cohesion: 0.12
Nodes (6): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with()

### Community 346 - "on"
Cohesion: 0.50
Nodes (4): on, pull_request, push, branches

### Community 350 - "auditEventColumns.tsx"
Cohesion: 0.05
Nodes (52): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone (+44 more)

### Community 353 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 354 - "Índice de bugs (tabela)"
Cohesion: 0.12
Nodes (29): docs/bugs/testing-and-tooling.md, .vscode/settings.json, AdminPanel::DashboardsController, AdminPanel::QuickActionsController, app/controllers/admin_panel/authorization_test_controller.rb, AuditEvents::RecentActivity, Popover, spec/controllers/concerns/admin_panel/authorization_spec.rb (+21 more)

### Community 357 - "Bugs: estrutura de código"
Cohesion: 0.07
Nodes (26): Admins::Search, Avatar, current_admin_json, DESIGN.md, MobileNav, New.test.tsx, RequireTwoFactor, Roles::Search (+18 more)

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 366 - "PageHeader.types.ts"
Cohesion: 0.50
Nodes (3): PageHeaderMetric, PageHeaderProps, PageHeaderVariant

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.14
Nodes (10): AdminRecoveryCode, AdminSession, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole (+2 more)

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.31
Nodes (7): jsdom sem scrollIntoView; não zerar body em portal Radix, keyboard(), open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

### Community 371 - "react"
Cohesion: 0.14
Nodes (14): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, card, Input(), InputProps, input (+6 more)

### Community 376 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.29
Nodes (7): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, Grafo de conhecimento graphify versionado, MCP server e CI, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, usePanelLayout

### Community 377 - "audit-logging"
Cohesion: 0.14
Nodes (14): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, admin_spec, BigDecimal, ChangeReasonRequired, paper_trail (+6 more)

### Community 378 - "v0.20.0-preview: Paleta de comandos"
Cohesion: 0.29
Nodes (7): docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design, Busca da paleta sem acento/maiúscula, navegação só por teclado, aviso a leitor de tela, Botão de busca da barra lateral passa a abrir a paleta, v0.20.0-preview: Paleta de comandos

### Community 380 - "roles"
Cohesion: 0.40
Nodes (5): roles, create, success, create, update

### Community 381 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

## Knowledge Gaps
- **376 isolated node(s):** `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp` (+371 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1360 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **198 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Mapa do desenho para o código`, `Reformulação do painel admin: plano de implementação`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `QuickActions.tsx`, `DESIGN.md`, `FormSection e SaveBar sticky, nunca fixed`, `dependencies`, `Estados de carregamento seguem DESIGN.md seção 9`, `Funcionalidades pendentes da reformulação do painel admin`, `Popover.tsx`, `Topbar.tsx`, `Tooltip.tsx`, `eslint.config.mjs`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `Dashboard/Show.tsx`, `PanelLayout`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0021 RBAC role and permission model`, `Fundo Prisma (cena WebGL2 com 7 objetos de vidro)`, `usePanelLayout.ts`, `Label`, `Card`, `pr-self-review skill`, `Movimento por primitivos, respeita prefers-reduced-motion`, `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação`, `motion`, `CONTRIBUTING.md`, `Timeline.tsx`, `Changelog: Não lançado`, `auditEventColumns.tsx`, `testing`, `Bugs: estrutura de código`, `lucide-react`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker` to the rest of the system?**
  _376 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Mapa do desenho para o código` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `DesignSystemGallery.tsx`, `Sidebar.test.tsx`, `prism.test.tsx`, `Convenções de frontend (React/TypeScript)`, `QuickActions.tsx`, `DESIGN.md`, `devDependencies`, `dataEffects.test.tsx`, `radix-ui`, `pr-self-review skill`, `useSidebarState.ts`, `Roles/Edit.test.tsx`, `docs/environment-setup.md`, `ConfirmDialog.tsx`, `dependencies`, `Popover.tsx`, `Topbar.tsx`, `Tooltip.tsx`, `records.ts`, `Dashboard/Show.tsx`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `DataTable.test.tsx`, `usePanelLayout.ts`, `Label`, `PanelLayout.test.tsx`, `TiltSurface.tsx`, `package.json`, `useCommandPaletteBody.ts`, `NavigationProgress.tsx`, `CommandPalette.tsx`, `Card`, `surfaceEffects.test.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `motion`, `@inertiajs/react`, `FilterPopover.test.tsx`, `Card.test.tsx`, `Roles/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `Admins/Edit.test.tsx`, `Toast.tsx`, `LightRibbons.tsx`, `Banner.tsx`, `persistentLayout.test.tsx`, `useShortcutSequence.ts`, `auditEventColumns.tsx`, `MultiSelect.test.tsx`, `Dashboard/Show.test.tsx`, `useMotionDisabled`, `Popover.test.tsx`, `lucide-react`, `AuditEvents/Index.test.tsx`, `interactiveEntries.test.tsx`, `react`, `useRowDrawer`, `useIsVisible.test.tsx`, `barAction.test.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `DesignSystemGallery.tsx`, `DateRangePicker.tsx`, `Sidebar.test.tsx`, `vitest`, `QuickActions.tsx`, `devDependencies`, `dataEffects.test.tsx`, `radix-ui`, `useSidebarState.ts`, `dependencies`, `Popover.tsx`, `ShineSweep.tsx`, `Badge.tsx`, `SegmentedControl.tsx`, `Topbar.tsx`, `records.ts`, `Tooltip.tsx`, `Dashboard/Show.tsx`, `prism.test.tsx`, `DataTable.test.tsx`, `usePanelLayout.ts`, `Label`, `Dialog.tsx`, `TiltSurface.tsx`, `useCommandPaletteBody.ts`, `NavigationProgress.tsx`, `CommandPalette.tsx`, `Card`, `FileDropzone.tsx`, `surfaceEffects.test.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `motion`, `@inertiajs/react`, `FilterPopover.test.tsx`, `Card.test.tsx`, `Roles/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `LightRibbons.tsx`, `Toast.tsx`, `Banner.tsx`, `persistentLayout.test.tsx`, `useShortcutSequence.ts`, `auditEventColumns.tsx`, `StatCard.tsx`, `useMotionDisabled`, `lucide-react`, `interactiveEntries.test.tsx`, `FilterPopover.tsx`, `PageHeader.types.ts`, `react-i18next`, `useRowDrawer`, `useIsVisible.test.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._