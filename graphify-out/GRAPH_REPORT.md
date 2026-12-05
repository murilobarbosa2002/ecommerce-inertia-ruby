# Graph Report - ecommerce-inertia-ruby  (2026-12-05)

## Corpus Check
- 901 files · ~248,916 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3725 nodes · 8140 edges · 389 communities (188 shown, 201 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 198 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ebbb4302`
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
- shortcuts.ts
- quickActions.ts
- package.json
- admin_routes_spec
- StatCard.tsx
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
- CustomCursor.tsx
- Badge
- Registro de bugs (README)
- .call
- Tabs.tsx
- useMotionDisabled
- compilerOptions
- QuickActions.tsx
- Admin
- SessionNewForm.tsx
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Drawer.tsx
- prism.test.tsx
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
- Label
- usePanelLayout.ts
- README.md
- Banner.tsx
- StoreSettingsEditForm.tsx
- production
- useCommandPaletteBody.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- CommandPalette.tsx
- Card
- AuditEventRecord
- auditEventColumns.tsx
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- LightRibbons.tsx
- useTheme.ts
- compilerOptions
- .mcp.json
- SkipLink.tsx
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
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
- CommandPaletteBody.tsx
- Admins/Index.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- Popover.tsx
- clear_solid_queue_finished_jobs
- AuditEvents/Index.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- admins
- customCursorEntry.test.tsx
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
- AuditEventFilters.tsx
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- NavigationProgress.tsx
- vitest
- DataTable.types.ts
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
- Tooltip.tsx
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
- Dialog.tsx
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
- PasswordEditForm.tsx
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
- motion
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- Spinner.tsx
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
- admin_custom_cursor_spec.rb
- i18n
- EmptyState
- ADR 0022 Test environment credentials committed
- ConfirmDialog.tsx
- Separator.tsx
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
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
- TimeInput.tsx
- GradientBlob.test.tsx
- AuthLayout
- Odometer.tsx
- SkipLink em layout com navegação
- Switch.tsx
- passwords
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- Admins/Edit.test.tsx
- PanelLayout.tsx
- ApplicationController
- Contraste sobre vidro no pior caso, com fallback sólido
- useIsVisible.test.tsx
- Permission
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- useAuditEventFilters.ts
- application.html
- v0.4.0-preview: Painel de administração v1
- setup.ts
- ResetTwoFactorButton.tsx
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Bugs: estrutura de código
- disable_two_factor
- create
- .call
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- i18n.ts
- Skeleton
- .call
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- SaveBar.test.tsx
- AdminSession
- useShortcutSequence.ts
- docs/adr/README.md - Índice de ADRs
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- audit-logging
- v0.20.0-preview: Paleta de comandos
- quickActions.types.ts
- roles
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- FilterPopover.test.tsx
- ThemeToggle.tsx
- on
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste

## God Nodes (most connected - your core abstractions)
1. `vitest` - 148 edges
2. `react` - 141 edges
3. `Convenções de frontend (React/TypeScript)` - 138 edges
4. `react-i18next` - 126 edges
5. `@testing-library/react` - 110 edges
6. `Button()` - 96 edges
7. `DESIGN.md` - 94 edges
8. `lucide-react` - 69 edges
9. `testing` - 69 edges
10. `docs/environment-setup.md` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Decisão` --references--> `useTheme()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useTheme.ts
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb

## Import Cycles
- None detected.

## Communities (389 total, 201 thin omitted)

### Community 0 - "docs/bugs/accessibility.md"
Cohesion: 0.14
Nodes (11): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56), Bug: borda de campo inválido com contraste insuficiente (#56), Bug: label for sobrescrevia nome acessível do combobox (#72) (+3 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.13
Nodes (23): ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0048, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design renderiza componentes reais, Tipografia Geist e Geist Mono hospedadas, Ler DESIGN.md antes de mudança visual (+15 more)

### Community 2 - "Sidebar.test.tsx"
Cohesion: 0.11
Nodes (26): MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps (+18 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "PanelLayout.test.tsx"
Cohesion: 0.12
Nodes (9): defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }, roles, { routerPostMock }, { routerPatchMock, routerDeleteMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
} (+1 more)

### Community 5 - "admin"
Cohesion: 0.22
Nodes (9): authorization, quick_actions, sessions, forbidden, invalid_credentials, admin, update, create (+1 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.05
Nodes (47): DataTable, FilterPopover, SaveBar, Sidebar, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes typed path helpers, ADR 0035, sources (+39 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.12
Nodes (16): DESIGN.md, ADR 0030 - Store settings logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear, Colunas shortcut_bindings e keyboard_shortcuts_enabled em admins; prop keyboard_shortcuts, accessibility.md (+8 more)

### Community 9 - "shortcuts.ts"
Cohesion: 0.14
Nodes (20): ShortcutHintProps, useKeyboardShortcuts(), ShortcutBindings, EDITABLE_SELECTOR, findTarget(), isEditableTarget(), isModalOpen(), isPrefix() (+12 more)

### Community 10 - "quickActions.ts"
Cohesion: 0.19
Nodes (11): KeyboardShortcuts(), ShortcutHint(), quickActions, activeShortcuts(), optionsFor(), ALL_PERMISSIONS, KeyboardShortcutsEntry(), shortcuts (+3 more)

### Community 11 - "package.json"
Cohesion: 0.05
Nodes (58): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4 (+50 more)

### Community 13 - "StatCard.tsx"
Cohesion: 0.14
Nodes (13): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone (+5 more)

### Community 14 - "radix-ui"
Cohesion: 0.14
Nodes (24): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+16 more)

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
Cohesion: 0.13
Nodes (18): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), Admin/Profile/Show (+10 more)

### Community 19 - "dependencies"
Cohesion: 0.05
Nodes (39): CSS novo testado com ?raw entra em test.css.include, Vitest devolve string vazia para import de .css (test.css.include), dependencies, date-fns@^4.4.0, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0 (+31 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.09
Nodes (35): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+27 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.14
Nodes (21): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, v0.17.0-preview: Cursor personalizado, Entrada Cursor personalizado na galeria de design (+13 more)

### Community 23 - "Reformulação do painel admin: funcionalidades pendentes"
Cohesion: 0.09
Nodes (28): ADR 0020, ADR 0021 - permissoes no backend, ADR 0039 - Admin session expiration, ADR 0041 - Auditoria de evento sem admin, ADR 0042 - owner imutavel, ActivityFeed, AdminsController, AuditEventFilters (+20 more)

### Community 24 - "CustomCursor.tsx"
Cohesion: 0.14
Nodes (12): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep() (+4 more)

### Community 25 - "Badge"
Cohesion: 0.57
Nodes (3): Badge(), BadgeProps, badge

### Community 26 - "Registro de bugs (README)"
Cohesion: 0.08
Nodes (39): driven_by re-registra Cuprite, opções ignoradas, timeout do Ferrum (PR #132), Specs do cursor: flags do Chromium só valem na 1ª sessão (PR #155), Teste da galeria estourava 5s só na suíte completa, markdownlint MD024 falso positivo no template de docs/bugs, window.matchMedia ausente no jsdom quebrava Popover, params chave: [] chega como [""], rack-attack é no-op em teste por :null_store, Throttle do Rack::Attack acumulava entre system specs (PR #111) (+31 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.13
Nodes (22): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+14 more)

### Community 29 - "useMotionDisabled"
Cohesion: 0.11
Nodes (21): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, ShineSweep(), ShineSweepProps (+13 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "QuickActions.tsx"
Cohesion: 0.15
Nodes (20): QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, buildSequence(), conflictingKeys(), effectiveBindings() (+12 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "SessionNewForm.tsx"
Cohesion: 0.33
Nodes (5): SessionNewForm(), LoginFormValues, loginSchema, SessionNew(), useSessionNewForm()

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.08
Nodes (28): AdminRowActionsButtons, AdminRowActionsMenu, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+20 more)

### Community 35 - "Drawer.tsx"
Cohesion: 0.15
Nodes (12): offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+4 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.13
Nodes (12): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms (+4 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Timeline.tsx"
Cohesion: 0.15
Nodes (15): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+7 more)

### Community 40 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.10
Nodes (19): BarActionContext, PageHeader, StatCard, Timeline, ADR 0034, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext) (+11 more)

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
Cohesion: 0.11
Nodes (18): ADR 0015 - Organização de registro de bugs e changelog, bin/rails db:seed, v0.2.0-preview: Autenticação do admin, Bloqueio de conta após 5 tentativas, 15 min, Eventos password_verified/login_succeeded/reauthentication_failed, Log de auditoria de eventos de negócio, Correção: verificação de 2FA respeita bloqueio de conta, Correção: desativar 2FA com senha errada conta no limite (+10 more)

### Community 47 - "Plano de implementação da reformulação do painel admin"
Cohesion: 0.12
Nodes (22): SceneBackground, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, DataTable, PanelLayout, SceneBackground, tokens.css, wrap-anywhere, Fundo Prisma (WebGL2 raymarching) (+14 more)

### Community 48 - "DataTable.types.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.20
Nodes (10): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 52 - "Label"
Cohesion: 0.06
Nodes (45): FilterOption, FilterPopoverProps, FormSection(), FormSectionProps, card, Checkbox(), CheckboxProps, checkbox (+37 more)

### Community 53 - "usePanelLayout.ts"
Cohesion: 0.09
Nodes (24): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), listeners, readCollapsed(), subscribe(), useSidebarState() (+16 more)

### Community 54 - "README.md"
Cohesion: 0.20
Nodes (11): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, docs/adapting-to-a-new-niche.md, README.md (+3 more)

### Community 55 - "Banner.tsx"
Cohesion: 0.39
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 56 - "StoreSettingsEditForm.tsx"
Cohesion: 0.12
Nodes (17): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FormFieldProps, FileDropzoneEntry() (+9 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.13
Nodes (21): GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), run(), ACTION_ORDER, GO_TO_ORDER (+13 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "CommandPalette.tsx"
Cohesion: 0.22
Nodes (9): CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), CommandPaletteEntry(), Opener(), renderPalette() (+1 more)

### Community 62 - "Card"
Cohesion: 0.09
Nodes (36): PageHeader(), PageHeaderMetric, PageHeaderProps, PageHeaderVariant, pageHeader, useBarAction(), withPanelLayout(), directionOffset (+28 more)

### Community 64 - "auditEventColumns.tsx"
Cohesion: 0.17
Nodes (19): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType() (+11 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.32
Nodes (8): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "LightRibbons.tsx"
Cohesion: 0.16
Nodes (11): LightRibbons(), LightRibbonsProps, drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec (+3 more)

### Community 69 - "useTheme.ts"
Cohesion: 0.20
Nodes (16): applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme(), centerOf(), createRing() (+8 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - ".mcp.json"
Cohesion: 0.11
Nodes (24): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, Regra: consultar o grafo antes de mudança não trivial, graphify MCP server via stdio (python3 -m graphify.serve), MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN (+16 more)

### Community 72 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 73 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.22
Nodes (7): ADR 0013, AdminPanel, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (33): docs/roadmap/admin-redesign-pending-features.md, ADR 0001 - Record architecture decisions, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Regra: nunca commitar com o grafo desatualizado, Regra: nenhuma atribuição de IA em artefatos (commit-msg hook + CI) (+25 more)

### Community 77 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 78 - "Roles/Index.tsx"
Cohesion: 0.20
Nodes (11): button, DataTableColumn, ShortcutKey(), useShortcutSequence(), AdminsIndex(), RoleRowActionsButton(), RolesIndex(), RoleRow (+3 more)

### Community 80 - "inertia.tsx"
Cohesion: 0.20
Nodes (6): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp

### Community 81 - "DesignSystemGallery.tsx"
Cohesion: 0.18
Nodes (13): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries, designSystemGroups (+5 more)

### Community 82 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.18
Nodes (13): ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), cmdk, commandPalette.ts, commandPalette.ts, Paleta de comandos própria sobre Dialog radix (+5 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "pr-self-review skill"
Cohesion: 0.15
Nodes (14): pr-self-review skill, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Checklist: arquitetura, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas (+6 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "v0.1.0-preview: Fundação do projeto e identidade do admin"
Cohesion: 0.22
Nodes (9): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+1 more)

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

### Community 92 - "Admins/Index.tsx"
Cohesion: 0.16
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
Cohesion: 0.06
Nodes (32): Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing, allow().to receive em has_one_attached falha (method_missing), attach reidentifica content_type; usar identify: false (+24 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.44
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), formatVersion()

### Community 100 - "Popover.tsx"
Cohesion: 0.29
Nodes (6): Popover(), PopoverProps, popoverContent, popoverScrollArea, mockMobileViewport(), Rolagem interna em wrapper, não no Content com padding

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "AuditEvents/Index.tsx"
Cohesion: 0.22
Nodes (6): Pagination(), PaginationProps, DataTableSearchInput(), DataTableSearchInputProps, AuditEventsIndex(), { routerReloadMock }

### Community 105 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

### Community 107 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.22
Nodes (25): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto, Instalação do graphify (graphifyy[mcp], pip --user) (+17 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "AuditEventFilters.tsx"
Cohesion: 0.21
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, AuditEventFilters(), AuditEventFiltersProps, AuditActor, DateRangePickerEntry() (+1 more)

### Community 132 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.08
Nodes (32): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, Changelog, v0.18.0-preview: Atalhos por conta, Mais páginas fixáveis no card: Painel, Admins, Papéis, Auditoria, Meu perfil, Novo admin, Novo papel, Configurações da loja, Atalhos personalizados por conta no diálogo Configurar atalhos (G/N mais tecla), Interruptor Atalhos de teclado (teclas ainda não disparam navegação) (+24 more)

### Community 134 - "NavigationProgress.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 135 - "vitest"
Cohesion: 0.07
Nodes (19): adminsLayout, rolesLayout, options, baseProps, { routerPatchMock, pageProps }, entry(), renderEntry(), { routerPatchMock } (+11 more)

### Community 136 - "DataTable.types.ts"
Cohesion: 0.29
Nodes (6): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableProps, DataTableSortDirection

### Community 143 - "desc de rake task nunca usa I18n.t"
Cohesion: 0.25
Nodes (5): ADR 0014 - Locale padrão e separação de conteúdo, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, docs/bugs/i18n-and-data-validation.md, Convenção: todo texto visível passa por chave de I18n

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 148 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 159 - "Tooltip.tsx"
Cohesion: 0.22
Nodes (7): Tooltip só complementa nome acessível, TooltipProps, tooltipContent, Sidebar, SidebarItem, Tooltip, Tooltip do botão da sidebar preso ou reabrindo em flash (#71)

### Community 168 - "tokens.test.ts"
Cohesion: 0.07
Nodes (29): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+21 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "DESIGN.md"
Cohesion: 0.07
Nodes (40): navigation-progress, ShortcutKey, Acessibilidade é baseline obrigatório, Separator decorativo e Skeleton aria-hidden, ADR 0028, ADR 0031, REQUIRED_PAIRS, themes (+32 more)

### Community 180 - "useDisableTwoFactorForm.ts"
Cohesion: 0.18
Nodes (9): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm(), TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, useTwoFactorNewForm() (+1 more)

### Community 193 - "Dialog.tsx"
Cohesion: 0.46
Nodes (4): Dialog(), DialogProps, dialogContent, dialogOverlay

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
Cohesion: 0.17
Nodes (14): StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, formatLongDate(), GreetingPeriod, greetingPeriod() (+6 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterChip.tsx"
Cohesion: 0.46
Nodes (4): FilterChip(), FilterChipProps, filterChip, filterChipCount

### Community 238 - "DataTable.tsx"
Cohesion: 0.13
Nodes (15): DataTable(), dataTable, useRowDrawer(), isRowActivation(), isRowKeyActivation(), columns, desktopTable(), firstRow() (+7 more)

### Community 239 - "PasswordEditForm.tsx"
Cohesion: 0.35
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.08
Nodes (50): Button(), ButtonProps, GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes (+42 more)

### Community 242 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "ActivityFeed.test.tsx"
Cohesion: 0.14
Nodes (17): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+9 more)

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

### Community 253 - "motion"
Cohesion: 0.42
Nodes (5): CommandPalette(), commandPalette, ScaleFade(), mockUseReducedMotion, motion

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
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.16
Nodes (9): docs/bugs/testing-and-tooling.md, System specs com marcação fine_pointer: true (Chromium headless sem apontador), Specs fine_pointer usam sessão própria do Capybara, Opção do Cuprite vai em driven_by, não em register_driver, Chromium headless sem ponteiro fino; sessão fine_pointer, center_of(), current_center_of(), mouse() (+1 more)

### Community 274 - "i18n"
Cohesion: 0.20
Nodes (9): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Telas de login, 2FA e reset de senha (Zod + RHF + i18next) (+1 more)

### Community 275 - "EmptyState"
Cohesion: 0.39
Nodes (4): EmptyState(), EmptyStateProps, emptyState, EmptyStateEntry()

### Community 276 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.18
Nodes (6): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, require_two_factor_spec, Require 2FA blocks viewing

### Community 278 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 279 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 283 - "Backend Conventions"
Cohesion: 0.08
Nodes (25): Admin (model), Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Nunca usar tag ERB de saída dentro de comentário ERB, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin) (+17 more)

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
Cohesion: 0.25
Nodes (8): skill close-step, close-step: esperar checks aparecerem e terminarem (gh pr checks --watch responde cedo demais), close-step: merge squash e limpeza de branches (gh api DELETE evita pre-push), close-step: corpo do PR com Resumo, Arquivos, Bug, Changelog, Verificações, close-step: passo 1 antes do commit (graphify pending vazio, próximo número de PR, confirmar mensagem), Gotcha: pre-push barrado se investiga, nunca pular o hook; estado compartilhado entre testes, docs/bugs/testing-and-tooling.md, skill pr-self-review

### Community 324 - "success"
Cohesion: 0.22
Nodes (9): profiles, store_settings, update, update, update, blank_password, failure, invalid_current_password (+1 more)

### Community 326 - "TimeInput.tsx"
Cohesion: 0.31
Nodes (5): HOURS, MINUTES, parseValue(), TimeInput(), TimeInputProps

### Community 327 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 328 - "AuthLayout"
Cohesion: 0.17
Nodes (11): AuthLayout(), PasswordNewForm(), PasswordNew(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm(), TwoFactorAuthenticationNewForm(), TwoFactorFormValues (+3 more)

### Community 330 - "Odometer.tsx"
Cohesion: 0.39
Nodes (5): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 332 - "Switch.tsx"
Cohesion: 0.46
Nodes (4): Switch(), SwitchProps, switchRoot, switchThumb

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (17): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+9 more)

### Community 340 - "Admins/Edit.test.tsx"
Cohesion: 0.17
Nodes (10): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }, admin, defaultPageProps (+2 more)

### Community 341 - "PanelLayout.tsx"
Cohesion: 0.14
Nodes (14): Layout recebe titleKey (chave de I18n tipada) em vez de title, BarActionContext, BarActionContextValue, BarActionState, PanelLayout(), TopbarProps, Toast(), ToastProvider() (+6 more)

### Community 344 - "useIsVisible.test.tsx"
Cohesion: 0.32
Nodes (4): useIsVisible(), disconnect, FakeIntersectionObserver, Probe()

### Community 345 - "Permission"
Cohesion: 0.20
Nodes (4): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with()

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 350 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 353 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 354 - "setup.ts"
Cohesion: 0.15
Nodes (9): MockPage, usePageMock, ResizeObserverStub, Testing Library sem afterEach(cleanup) (PR #39), Stub de getContext só devolve contexto para 2d, jsdom sem HTMLCanvasElement.getContext, Cleanup global do Testing Library em test/setup.ts, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup (+1 more)

### Community 355 - "ResetTwoFactorButton.tsx"
Cohesion: 0.07
Nodes (30): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewFormValues, adminsNewSchema, AdminsNewProps (+22 more)

### Community 356 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 357 - "Bugs: estrutura de código"
Cohesion: 0.07
Nodes (30): Trocar de página leva foco ao main, react/prop-types falso positivo com usePage().props, AuthLayout, Avatar, current_admin_json, DESIGN.md, MobileNav, New.test.tsx (+22 more)

### Community 358 - "disable_two_factor"
Cohesion: 0.25
Nodes (8): disable_two_factor, admin, description, not_enabled, not_found, success, pt-BR, cli

### Community 361 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "i18n.ts"
Cohesion: 0.29
Nodes (5): ptBR, t, i18next, CustomTypeOptions, Convenção: i18next com chave literal, sem sintaxe de seletor

### Community 366 - "Skeleton"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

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
Cohesion: 0.32
Nodes (6): jsdom sem scrollIntoView; portal Radix e body.innerHTML, keyboard(), open_palette(), option_names(), palette(), press_ctrl_k()

### Community 371 - "SaveBar.test.tsx"
Cohesion: 0.67
Nodes (3): SaveBar(), SaveBarProps, renderBar()

### Community 373 - "useShortcutSequence.ts"
Cohesion: 0.43
Nodes (4): @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 374 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.17
Nodes (15): ADR 0003: Fully custom admin, no page builder, ADR 0019 - Frontend component hierarchy and file organization, ADR 0025 - Page logic extraction, ADR 0026 - FormField component, ADR 0027 - Icons, ADR 0029 - Component hook extraction, ADR 0032 - lucide-react icons, ADR 0033 - Composite component parts (+7 more)

### Community 375 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 376 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.29
Nodes (7): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, Grafo de conhecimento graphify versionado, MCP server e CI, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, usePanelLayout

### Community 377 - "audit-logging"
Cohesion: 0.14
Nodes (18): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession (+10 more)

### Community 378 - "v0.20.0-preview: Paleta de comandos"
Cohesion: 0.53
Nodes (6): CommandPalette, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Entrada Paleta de comandos na galeria de design, Busca da paleta sem acento/maiúscula, navegação só por teclado, aviso a leitor de tela, Botão de busca da barra lateral passa a abrir a paleta, v0.20.0-preview: Paleta de comandos

### Community 379 - "quickActions.types.ts"
Cohesion: 0.60
Nodes (3): filterQuickActions(), QuickAction, actions

### Community 380 - "roles"
Cohesion: 0.40
Nodes (5): roles, create, success, create, update

### Community 381 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 382 - "FilterPopover.test.tsx"
Cohesion: 0.40
Nodes (3): FilterPopover(), Harness(), options

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 386 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

## Knowledge Gaps
- **364 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+359 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **201 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `docs/bugs/accessibility.md`, `Reformulação do painel admin: plano de implementação`, `vitest`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `quickActions.ts`, `package.json`, `ADR 0054 - Releases versionadas e tags git`, `Reformulação do painel admin: funcionalidades pendentes`, `CustomCursor.tsx`, `QuickActions.tsx`, `Tooltip.tsx`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `Timeline.tsx`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0021 RBAC role and permission model`, `DESIGN.md`, `Plano de implementação da reformulação do painel admin`, `Label`, `Card`, `Animação sempre por primitivo de components/motion`, `auditEventColumns.tsx`, `CONTRIBUTING.md`, `inertia.tsx`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `pr-self-review skill`, `PanelLayout.tsx`, `testing`, `Topbar.tsx`, `ResetTwoFactorButton.tsx`, `Popover.tsx`, `Bugs: estrutura de código`, `Dashboard/Show.tsx`, `DataTable.tsx`, `ActivityFeed.test.tsx`, `docs/adr/README.md - Índice de ADRs`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _364 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `docs/bugs/accessibility.md` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `DESIGN.md` connect `DESIGN.md` to `Reformulação do painel admin: plano de implementação`, `ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior`, `Convenções de frontend (React/TypeScript)`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `package.json`, `Reformulação do painel admin: funcionalidades pendentes`, `CustomCursor.tsx`, `useMotionDisabled`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Plano de implementação da reformulação do painel admin`, `Card`, `Animação sempre por primitivo de components/motion`, `useTheme.ts`, `CONTRIBUTING.md`, `inertia.tsx`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `PanelLayout.tsx`, `Topbar.tsx`, `docs/adr/README.md - Índice de ADRs`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Why does `react` connect `registry.ts` to `Sidebar.test.tsx`, `AuditEventFilters.tsx`, `NavigationProgress.tsx`, `vitest`, `DataTable.types.ts`, `shortcuts.ts`, `quickActions.ts`, `package.json`, `StatCard.tsx`, `radix-ui`, `PasswordGenerator.tsx`, `EmptyState`, `dependencies`, `Separator.tsx`, `CustomCursor.tsx`, `Badge`, `Tabs.tsx`, `useMotionDisabled`, `QuickActions.tsx`, `Tooltip.tsx`, `Drawer.tsx`, `prism.test.tsx`, `Timeline.tsx`, `DataTable.types.ts`, `Label`, `usePanelLayout.ts`, `Banner.tsx`, `StoreSettingsEditForm.tsx`, `useCommandPaletteBody.ts`, `CommandPalette.tsx`, `Card`, `Dialog.tsx`, `useTwoFactorRecoveryCodes.ts`, `LightRibbons.tsx`, `useTheme.ts`, `SkipLink.tsx`, `Odometer.tsx`, `Switch.tsx`, `Card.test.tsx`, `Roles/Index.tsx`, `inertia.tsx`, `DesignSystemGallery.tsx`, `PanelLayout.tsx`, `useIsVisible.test.tsx`, `Admins/Index.tsx`, `useAuditEventFilters.ts`, `ResetTwoFactorButton.tsx`, `Popover.tsx`, `Dashboard/Show.tsx`, `FilterChip.tsx`, `DataTable.tsx`, `Skeleton`, `ActivityFeed.test.tsx`, `motion`, `FilterPopover.test.tsx`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._