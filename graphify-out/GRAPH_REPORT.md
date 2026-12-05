# Graph Report - ecommerce-inertia-ruby  (2026-12-05)

## Corpus Check
- 862 files · ~238,707 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3520 nodes · 7512 edges · 384 communities (176 shown, 208 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 186 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bc9667b4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- docs/bugs/accessibility.md
- Reformulação do painel admin: plano de implementação
- Sidebar.test.tsx
- with
- Role
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
- eslint.config.mjs
- Link
- package.json
- admin_routes_spec
- MobileNav.tsx
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- ADR 0054 - Releases versionadas e tags git
- useAdminsEditForm.ts
- CustomCursor.tsx
- ConfirmDialog.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- Sparkline.tsx
- compilerOptions
- tailwind-variants
- Admin
- Changelog: Não lançado
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Registro de bugs (README)
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- QuickActions.tsx
- Current
- AdminPanel::Authentication
- ADR 0053 - PanelLayout como layout persistente do Inertia
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- v0.2.0-preview: Autenticação do admin
- Plano de implementação da reformulação do painel admin
- useSessionNewForm.ts
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Label
- usePanelLayout.ts
- README.md
- app_frontend_routes
- react-hook-form
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- docs/bugs/code-structure.md
- Card
- Drawer.tsx
- ActivityFeed.tsx
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- LightRibbons.tsx
- useRolesEditForm.ts
- compilerOptions
- .mcp.json
- Toast.tsx
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
- CONTRIBUTING.md
- Dashboard/Show.tsx
- Roles/Index.tsx
- AdminPanel::DashboardsController
- inertia.tsx
- DesignSystemGallery.tsx
- admin
- updates
- pr-self-review skill
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- v0.1.0-preview: Fundação do projeto e identidade do admin
- admin_shortcut_preferences_spec.rb
- Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)
- app_frontend_routes
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- clear_solid_queue_finished_jobs
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- EcommerceInertiaRuby
- CreateActiveStorageTables
- admins
- Odometer.tsx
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
- zod
- skill release-version
- vitest
- Componentes Input, Button, Label, FieldError
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- PanelLayout
- two_factors
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- call
- call
- admin_credentials.rb
- Tooltip.tsx
- tokens.test.ts
- ADR 0015 Bug tracking and changelog organization
- DESIGN.md
- PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Admins/Edit.test.tsx
- errors
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- DataTable.test.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- FilterChip.tsx
- SegmentedControl.tsx
- fonts.test.ts
- graph
- registry.ts
- GlowSurface.tsx
- 0027 - Ícones agrupados em `components/shared/icons/`
- ActivityFeed.test.tsx
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- v0.18.0-preview: Atalhos por conta
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- react-i18next
- audit_event
- Spec de auditoria deve checar whodunnit além de change_reason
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
- no-hardcoded-palette.test.ts
- vite.config.ts
- ADR 0022 Test environment credentials committed
- MD024 com siblings_only para docs com subtítulos repetidos
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- v0.3.0-preview: Auditoria de alterações, telas de acesso e RBAC
- Backend Conventions
- destroy
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- ActivityFeed
- AdminPanel::DesignSystemsController
- useProfileShowForm.ts
- request.get? sozinho trata HEAD como mutação (#51)
- Permission
- .call
- Admins/Edit.types.ts
- Role
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- audit-logging
- SkipLink em layout com navegação
- usePasswordEditForm.ts
- Helpers de system spec em browser_helpers.rb
- passwords
- AuditEventFilters
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- FileDropzone
- Stub de getContext só devolve 2d; webgl2 devolve null
- .update
- Contraste sobre vidro no pior caso, com fallback sólido
- ADR 0022 Test environment credentials committed
- CardFooter.tsx
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- AuditEventFilters.tsx
- application.html
- CardHeader.tsx
- v0.4.0-preview: Painel de administração v1
- setup.ts
- @hookform/resolvers
- Bugs: estrutura de código
- create
- admin_tabs_and_segmented_spec.rb
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- i18n.ts
- usePasswordNewForm.ts
- useTwoFactorAuthenticationNewForm.ts
- v0.7.0-preview: Acesso, sessão e entrada animada
- AddRoleToAdmins
- .call
- disable_two_factor
- Skeleton
- AdminSession
- ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação
- useDisableTwoFactorForm.ts
- useRolesNewForm.ts
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Rake task com exit/abort derrubava o RSpec
- Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos
- Tooltip do botão da sidebar preso ou reabrindo em flash (#71)
- useRolesEditForm.ts
- Capybara all(minimum:) com lista em stagger: usar count:
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
- on
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste

## God Nodes (most connected - your core abstractions)
1. `vitest` - 140 edges
2. `react` - 133 edges
3. `react-i18next` - 120 edges
4. `Convenções de frontend (React/TypeScript)` - 110 edges
5. `@testing-library/react` - 104 edges
6. `Button()` - 94 edges
7. `DESIGN.md` - 69 edges
8. `lucide-react` - 65 edges
9. `testing` - 61 edges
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
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb

## Import Cycles
- None detected.

## Communities (384 total, 208 thin omitted)

### Community 0 - "docs/bugs/accessibility.md"
Cohesion: 0.13
Nodes (12): MultiSelect, ScaleFade, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56), Bug: borda de campo inválido com contraste insuficiente (#56) (+4 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.16
Nodes (17): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, docs/adapting-to-a-new-niche.md, Galeria de design acompanha o front no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050), Código da galeria carregado sob demanda (lazy) em chunk à parte (+9 more)

### Community 2 - "Sidebar.test.tsx"
Cohesion: 0.17
Nodes (14): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, SidebarNav() (+6 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, update, forbidden, invalid_credentials (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (32): PageHeader, SaveBar, SceneBackground, Sidebar, ADR 0018 - js-routes typed path helpers, ADR 0026 - FormField component, ADR 0027 - Icons, ADR 0029 - Component hook extraction (+24 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.11
Nodes (23): DESIGN.md, QuickActions, Admin (model), ADR 0030 - Store settings logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito (+15 more)

### Community 9 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 10 - "Link"
Cohesion: 0.11
Nodes (17): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), BannerProps, banner, TwoFactorAuthenticationNew() (+9 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "MobileNav.tsx"
Cohesion: 0.20
Nodes (12): MobileNav(), MobileNavProps, mobileNav, SidebarNavProps, SidebarAccount, SidebarProps, ActiveNavItem, NavCountKey (+4 more)

### Community 14 - "radix-ui"
Cohesion: 0.06
Nodes (42): Avatar: contêiner é a imagem acessível, UserMenuProps, UserMenu(), Avatar(), AvatarProps, avatarRoot, Dialog(), DialogProps (+34 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.12
Nodes (4): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, code-style-and-architecture

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.22
Nodes (10): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, two_factors_spec, TwoFactorsController (+2 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.14
Nodes (17): Bug: trocar senha com password em branco não trocava nada, Bug: dois campos 'Senha atual' com o mesmo label, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model) (+9 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.08
Nodes (39): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0010: Security practices as baseline, rails_helper, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql) (+31 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.17
Nodes (14): ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro), System specs com marcação fine_pointer: true (Chromium headless sem apontador), Entrada Cursor personalizado na galeria de design (+6 more)

### Community 24 - "CustomCursor.tsx"
Cohesion: 0.15
Nodes (11): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep() (+3 more)

### Community 25 - "ConfirmDialog.tsx"
Cohesion: 0.28
Nodes (7): ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, mockUseReducedMotion, renderConfirmDialog()

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.08
Nodes (25): Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, params chave: [] chega como [""], react/prop-types falso positivo com usePage().props, Rails.application.routes.append num spec causava 404 só em CI, *.test.tsx em app/frontend/pages vazava pro build, Todo Tree sem o binário ripgrep (+17 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.25
Nodes (15): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+7 more)

### Community 29 - "Sparkline.tsx"
Cohesion: 0.13
Nodes (12): deltaTone, StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone, toneClass (+4 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "tailwind-variants"
Cohesion: 0.29
Nodes (6): CardBody(), CardBodyProps, cardBody, SpinnerProps, spinner, tailwind-variants

### Community 32 - "Admin"
Cohesion: 0.09
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Changelog: Não lançado"
Cohesion: 0.27
Nodes (10): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, unreleased.md acumula e esvazia ao fechar versão, CHANGELOG.md, Regra: PR com mudança visível ganha entrada em unreleased.md, websocket-driver, Cabeçalho do Painel: saudação, data, logins com falha, Novo admin, Changelog: Não lançado, v0.16.0-preview: Cabeçalho do Painel (+2 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.09
Nodes (27): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+19 more)

### Community 35 - "Registro de bugs (README)"
Cohesion: 0.16
Nodes (13): ADR 0015 - Organização de registro de bugs e changelog, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md, docs/bugs/two-factor-authentication.md (+5 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.13
Nodes (12): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms (+4 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.21
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::GenerateSecret

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "QuickActions.tsx"
Cohesion: 0.06
Nodes (44): QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, dayFormat, timeFormat, Timeline() (+36 more)

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel, AdminPanel::RequireTwoFactor (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.15
Nodes (12): BarActionContext, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto, Layout recebe titleKey (chave de I18n tipada) em vez de title, entries (+4 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.22
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 46 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.20
Nodes (10): v0.2.0-preview: Autenticação do admin, Bloqueio de conta após 5 tentativas, 15 min, Eventos password_verified/login_succeeded/reauthentication_failed, Log de auditoria de eventos de negócio, Correção: verificação de 2FA respeita bloqueio de conta, Correção: desativar 2FA com senha errada conta no limite, Rate limiting no login por IP e e-mail (rack-attack), Reset de senha por link assinado de 15 min (+2 more)

### Community 47 - "Plano de implementação da reformulação do painel admin"
Cohesion: 0.06
Nodes (45): ADR 0035, ADR 0039 - Admin session expiration, ADR 0041 - Auditoria de evento sem admin, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, ADR 0048, Galeria de design no painel, QuickActions, AdminSession (+37 more)

### Community 48 - "useSessionNewForm.ts"
Cohesion: 0.47
Nodes (4): LoginFormValues, loginSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "Label"
Cohesion: 0.08
Nodes (35): Checkbox(), CheckboxProps, checkbox, FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps (+27 more)

### Community 53 - "usePanelLayout.ts"
Cohesion: 0.10
Nodes (22): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), listeners, readCollapsed(), subscribe(), useSidebarState() (+14 more)

### Community 54 - "README.md"
Cohesion: 0.22
Nodes (10): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, README.md, docs/roadmap/ (+2 more)

### Community 55 - "app_frontend_routes"
Cohesion: 0.07
Nodes (14): adminNavigation, quickActions, PasswordNew(), defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }, roles (+6 more)

### Community 56 - "react-hook-form"
Cohesion: 0.14
Nodes (15): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+7 more)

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

### Community 61 - "docs/bugs/code-structure.md"
Cohesion: 0.29
Nodes (4): wrap-anywhere, E-mail longo no feed de atividade estourava a largura do Painel no celular (#115), PanelLayout, PR-14A Layout persistente do painel

### Community 62 - "Card"
Cohesion: 0.08
Nodes (38): PageHeader(), pageHeader, BarActionContext, BarActionContextValue, useBarAction(), PanelLayout(), withPanelLayout(), directionOffset (+30 more)

### Community 63 - "Drawer.tsx"
Cohesion: 0.17
Nodes (12): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, Popover(), PopoverProps, popoverContent (+4 more)

### Community 64 - "ActivityFeed.tsx"
Cohesion: 0.17
Nodes (22): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES (+14 more)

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
Cohesion: 0.21
Nodes (10): AdminToEdit, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Contexto (+2 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 72 - "Toast.tsx"
Cohesion: 0.24
Nodes (10): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, renderToast() (+2 more)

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

### Community 77 - "Dashboard/Show.tsx"
Cohesion: 0.20
Nodes (11): StatCard(), StaggerElement, StaggerGroup(), formatLongDate(), GreetingPeriod, greetingPeriod(), DashboardShow(), mockUseReducedMotion (+3 more)

### Community 78 - "Roles/Index.tsx"
Cohesion: 0.10
Nodes (22): PageHeaderMetric, PageHeaderProps, PageHeaderVariant, Pagination(), PaginationProps, DataTableSearchInput(), DataTableSearchInputProps, useDataTable() (+14 more)

### Community 80 - "inertia.tsx"
Cohesion: 0.12
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 81 - "DesignSystemGallery.tsx"
Cohesion: 0.30
Nodes (9): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), DesignSystemEntry, DesignSystemGroup (+1 more)

### Community 82 - "admin"
Cohesion: 0.25
Nodes (8): change_reason, email_address, first_name, last_name, password, password_confirmation, phone, admin

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "pr-self-review skill"
Cohesion: 0.17
Nodes (12): pr-self-review skill, docs/bugs/testing-and-tooling.md, Array vazio some da query string no GET, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/, Checklist: nomes e strings mágicas, Checklist: nada pela metade (+4 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "v0.1.0-preview: Fundação do projeto e identidade do admin"
Cohesion: 0.25
Nodes (8): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI, ESLint, Prettier, RSpec, Vitest e CI

### Community 91 - "Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)"
Cohesion: 0.23
Nodes (11): Trocar de página leva foco ao main, AuthLayout, PanelLayout, SharedProps, useFocusOnPageChange, usePage().props.flash sempre undefined; flash é campo da página (#39), Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107), PanelLayout não exibia flash de notice/alert (#48) (+3 more)

### Community 92 - "app_frontend_routes"
Cohesion: 0.14
Nodes (12): ButtonProps, button, formatPhone(), getAdminColumns(), AdminRowActionsButtons(), useAdminRowActions(), AdminsIndex(), AdminRow (+4 more)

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
Cohesion: 0.09
Nodes (20): Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, AdminAuthentication::VerifyTwoFactorCode, cursor.css, FileDropzone, @inertiajs/vite, PasswordsMailer, rack_attack (+12 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.32
Nodes (6): Breadcrumbs(), BreadcrumbsProps, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 100 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.29
Nodes (7): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, Grafo de conhecimento graphify versionado, MCP server e CI, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, usePanelLayout

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.13
Nodes (22): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, 0.18.0-preview (2026-12-05, #153): atalhos por conta, AppVersion (selo), PageHeader, PanelLayout, v0.10.0-preview: Barra superior com versão, v0.11.0-preview: Cabeçalho de página, v0.12.0-preview: Fundo animado no cabeçalho (+14 more)

### Community 105 - "admins"
Cohesion: 0.20
Nodes (10): admins, roles, create, reset_two_factor, success, cannot_reset_self, not_enabled, success (+2 more)

### Community 106 - "Odometer.tsx"
Cohesion: 0.33
Nodes (6): Odometer(), OdometerProps, useMotionDisabled(), ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 107 - "graphify-sync-docs"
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

### Community 134 - "skill release-version"
Cohesion: 0.22
Nodes (9): skill close-step, close-step: esperar checks aparecerem e terminarem (gh pr checks --watch responde cedo demais), close-step: merge squash e limpeza de branches (gh api DELETE evita pre-push), close-step: corpo do PR com Resumo, Arquivos, Bug, Changelog, Verificações, close-step: passo 1 antes do commit (graphify pending vazio, próximo número de PR, confirmar mensagem), Gotcha: pre-push barrado se investiga, nunca pular o hook; estado compartilhado entre testes, close-step: seção Versão e release, docs/bugs/testing-and-tooling.md (+1 more)

### Community 135 - "vitest"
Cohesion: 0.06
Nodes (20): adminsLayout, rolesLayout, mockUseReducedMotion, mockUseReducedMotion, mockUseReducedMotion, options, mockMobileViewport(), options (+12 more)

### Community 143 - "PanelLayout"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 148 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 159 - "Tooltip.tsx"
Cohesion: 0.47
Nodes (3): Tooltip só complementa nome acessível, TooltipProps, tooltipContent

### Community 168 - "tokens.test.ts"
Cohesion: 0.06
Nodes (31): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, formatRatio() (+23 more)

### Community 174 - "DESIGN.md"
Cohesion: 0.12
Nodes (28): Acessibilidade é baseline obrigatório, Separator decorativo e Skeleton aria-hidden, ADR 0003: Fully custom admin, no page builder, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017, ADR 0019 - Frontend component hierarchy and file organization, ADR 0020, ADR 0023 - Aplicação real da obrigatoriedade do 2FA (+20 more)

### Community 180 - "PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model"
Cohesion: 0.29
Nodes (7): Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, docs/bugs/audit-logging.md, Role / RolePermission, StoreSetting

### Community 193 - "Admins/Edit.test.tsx"
Cohesion: 0.33
Nodes (4): admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 194 - "errors"
Cohesion: 0.25
Nodes (8): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, attributes

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "DataTable.test.tsx"
Cohesion: 0.07
Nodes (30): aria-sort=none em coluna ordenável, StaggerItem(), StaggerItemEffect, StaggerItemElement, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable() (+22 more)

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "FilterChip.tsx"
Cohesion: 0.19
Nodes (10): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry() (+2 more)

### Community 238 - "SegmentedControl.tsx"
Cohesion: 0.35
Nodes (7): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator()

### Community 239 - "fonts.test.ts"
Cohesion: 0.33
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.06
Nodes (52): Badge(), BadgeProps, badge, Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps (+44 more)

### Community 242 - "GlowSurface.tsx"
Cohesion: 0.12
Nodes (19): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, TiltSurface(), tilt() (+11 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "ActivityFeed.test.tsx"
Cohesion: 0.21
Nodes (10): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), event(), openFilters() (+2 more)

### Community 245 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 247 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 249 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 250 - "0032 - lucide-react como fonte de ícones da interface"
Cohesion: 0.33
Nodes (5): 0032 - lucide-react como fonte de ícones da interface, Consequências, Contexto, Decisão, Status

### Community 253 - "v0.18.0-preview: Atalhos por conta"
Cohesion: 0.40
Nodes (5): v0.18.0-preview: Atalhos por conta, Mais páginas fixáveis no card: Painel, Admins, Papéis, Auditoria, Meu perfil, Novo admin, Novo papel, Configurações da loja, Atalhos personalizados por conta no diálogo Configurar atalhos (G/N mais tecla), Interruptor Atalhos de teclado (teclas ainda não disparam navegação), Card Atalhos segue o visual do protótipo

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "react-i18next"
Cohesion: 0.09
Nodes (29): ShineSweep(), ShineSweepProps, Button(), DialogEntry(), DrawerEntry(), PopoverEntry(), SkeletonLayoutEntry(), STATS (+21 more)

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.32
Nodes (4): center_of(), current_center_of(), mouse(), wait_until()

### Community 275 - "vite.config.ts"
Cohesion: 0.20
Nodes (9): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+1 more)

### Community 276 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 278 - "MD024 com siblings_only para docs com subtítulos repetidos"
Cohesion: 0.67
Nodes (3): docs/bugs, .markdownlint.json, MD024 com siblings_only para docs com subtítulos repetidos

### Community 279 - "Input"
Cohesion: 0.17
Nodes (12): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, Input(), InputProps, input, FormSectionEntry() (+4 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "v0.3.0-preview: Auditoria de alterações, telas de acesso e RBAC"
Cohesion: 0.15
Nodes (13): bin/rails db:seed, auditEventTypes, cli.pt-BR, i18n, i18next.d, i18n, Locale padrão pt-BR com rails-i18n, v0.3.0-preview: Auditoria de alterações, telas de acesso e RBAC (+5 more)

### Community 283 - "Backend Conventions"
Cohesion: 0.13
Nodes (13): Dado de bootstrap vai em db/seeds.rb idempotente, não só em migration, URL de ação de entrada sem /new; namespace prefixa as: com admin_, Nunca usar tag ERB de saída dentro de comentário ERB, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), desc de rake task nunca usa I18n.t, docs/bugs/code-structure.md, docs/bugs/i18n-and-data-validation.md, AdminPanel::SessionsController (+5 more)

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 324 - "Permission"
Cohesion: 0.29
Nodes (3): Permission, admin_with_audit_permission(), role_with()

### Community 325 - ".call"
Cohesion: 0.14
Nodes (5): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, admin_with_two_factor()

### Community 326 - "Admins/Edit.types.ts"
Cohesion: 0.48
Nodes (4): AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 328 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.25
Nodes (6): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, Opções do Cuprite em driven_by, não em register_driver, Chromium headless sem mouse: fine_pointer: true

### Community 330 - "audit-logging"
Cohesion: 0.17
Nodes (15): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, AdminSession, authenticate_with_password_spec, AuthenticateWithPassword (+7 more)

### Community 333 - "Helpers de system spec em browser_helpers.rb"
Cohesion: 0.18
Nodes (6): rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, docs/bugs/testing-and-tooling.md, Helpers de system spec em browser_helpers.rb, cache_store null_store neutraliza rack-attack em teste, Cache do Rack::Attack zerado em request e system specs

### Community 334 - "passwords"
Cohesion: 0.29
Nodes (7): passwords, instructions_sent, invalid_or_expired, create, edit, update, failure

### Community 339 - "attributes"
Cohesion: 0.22
Nodes (9): attributes, role, store_setting, activerecord, change_reason, name, change_reason, logo (+1 more)

### Community 345 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 350 - "AuditEventFilters.tsx"
Cohesion: 0.14
Nodes (17): AuditEventRecord, AUDIT_EVENT_TYPES, AuditEventFilters(), AuditEventFiltersProps, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra() (+9 more)

### Community 352 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 353 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 354 - "setup.ts"
Cohesion: 0.17
Nodes (9): ResizeObserverStub, window.matchMedia ausente no jsdom quebrava Popover, @testing-library/react não limpava o DOM entre exemplos, Popover, useMediaQuery, jsdom sem canvas getContext: contexto falso e função pura de desenho, cleanup() global em afterEach no setup.ts, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup (+1 more)

### Community 355 - "@hookform/resolvers"
Cohesion: 0.47
Nodes (4): AdminsNewFormValues, adminsNewSchema, zod@^4.6.7, zod

### Community 357 - "Bugs: estrutura de código"
Cohesion: 0.12
Nodes (16): DESIGN.md, MobileNav, New.test.tsx, SEARCH_DEBOUNCE_MS, SidebarBrand, SidebarNav, useAdminsNewForm, useDataTable (+8 more)

### Community 361 - "create"
Cohesion: 0.11
Nodes (15): Bug: descrições das rake tasks de admin como Translation missing, create, admin, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name (+7 more)

### Community 362 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.29
Nodes (6): useSlidingIndicator, jsdom sem layout: offsetLeft/Top/Width são 0, System spec que mede posição não usa sleep fixo, Radix RadioGroup/Tabs: seta só marca com a tecla pressionada, box(), wait_until_aligned()

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "i18n.ts"
Cohesion: 0.28
Nodes (4): ptBR, t, i18next, CustomTypeOptions

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "AddRoleToAdmins"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 371 - "disable_two_factor"
Cohesion: 0.40
Nodes (5): disable_two_factor, description, not_enabled, not_found, success

### Community 372 - "Skeleton"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 374 - "ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação"
Cohesion: 0.38
Nodes (6): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Playwright MCP, Teste de navegador é system spec, não Playwright Test, Pendente: Playwright como dependência de dev em testes reais, Conta de verificação no navegador (Playwright MCP)

### Community 377 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 378 - "Rake task com exit/abort derrubava o RSpec"
Cohesion: 0.40
Nodes (3): Rake task com exit/abort derrubava o RSpec, Rake task com exit derruba o RSpec: stub RakeTaskExited, RakeTaskExited

### Community 379 - "Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos"
Cohesion: 0.67
Nodes (3): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, admin_spec, ChangeReasonRequired

### Community 380 - "Tooltip do botão da sidebar preso ou reabrindo em flash (#71)"
Cohesion: 0.50
Nodes (4): Sidebar, SidebarItem, Tooltip, Tooltip do botão da sidebar preso ou reabrindo em flash (#71)

### Community 383 - "Capybara all(minimum:) com lista em stagger: usar count:"
Cohesion: 0.50
Nodes (3): StaggerGroup, StaggerItem, Capybara all(minimum:) com lista em stagger: usar count:

### Community 384 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.40
Nodes (5): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 386 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.67
Nodes (3): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, authentication

## Knowledge Gaps
- **337 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+332 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1274 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **208 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `docs/bugs/accessibility.md`, `Reformulação do painel admin: plano de implementação`, `Componentes Input, Button, Label, FieldError`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `Link`, `eslint.config.mjs`, `no-hardcoded-palette.test.ts`, `docs/environment-setup.md`, `CustomCursor.tsx`, `Tooltip.tsx`, `Changelog: Não lançado`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `QuickActions.tsx`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `DESIGN.md`, `Plano de implementação da reformulação do painel admin`, `Label`, `app_frontend_routes`, `docs/bugs/code-structure.md`, `Card`, `Drawer.tsx`, `ActivityFeed.tsx`, `CONTRIBUTING.md`, `Dashboard/Show.tsx`, `inertia.tsx`, `pr-self-review skill`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `testing`, `Topbar.tsx`, `Bugs: estrutura de código`, `DataTable.test.tsx`, `fonts.test.ts`, `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação`, `Tooltip do botão da sidebar preso ou reabrindo em flash (#71)`?**
  _High betweenness centrality (0.188) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _337 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `docs/bugs/accessibility.md` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react-i18next`, `Sidebar.test.tsx`, `Convenções de frontend (React/TypeScript)`, `Link`, `package.json`, `MobileNav.tsx`, `radix-ui`, `PasswordGenerator.tsx`, `no-hardcoded-palette.test.ts`, `vite.config.ts`, `Input`, `CustomCursor.tsx`, `ConfirmDialog.tsx`, `Tabs.tsx`, `Sparkline.tsx`, `prism.test.tsx`, `QuickActions.tsx`, `tokens.test.ts`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `DESIGN.md`, `Label`, `usePanelLayout.ts`, `app_frontend_routes`, `react-hook-form`, `useTheme.ts`, `Card`, `Drawer.tsx`, `ActivityFeed.tsx`, `Admins/Edit.test.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `LightRibbons.tsx`, `Toast.tsx`, `Dashboard/Show.tsx`, `Roles/Index.tsx`, `inertia.tsx`, `DesignSystemGallery.tsx`, `app_frontend_routes`, `AuditEventFilters.tsx`, `Topbar.tsx`, `setup.ts`, `DataTable.test.tsx`, `Odometer.tsx`, `FilterChip.tsx`, `i18n.ts`, `fonts.test.ts`, `registry.ts`, `GlowSurface.tsx`, `ActivityFeed.test.tsx`, `Skeleton`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `testing` connect `testing` to `Spec de auditoria deve checar whodunnit além de change_reason`, `Convenções de frontend (React/TypeScript)`, `no-hardcoded-palette.test.ts`, `docs/environment-setup.md`, `MD024 com siblings_only para docs com subtítulos repetidos`, `docs/bugs/testing-and-tooling.md`, `Registro de bugs (README)`, `tokens.test.ts`, `v0.2.0-preview: Autenticação do admin`, `DESIGN.md`, `Plano de implementação da reformulação do painel admin`, `Card`, `Drawer.tsx`, `Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum`, `CONTRIBUTING.md`, `Helpers de system spec em browser_helpers.rb`, `pr-self-review skill`, `Stub de getContext só devolve 2d; webgl2 devolve null`, `v0.1.0-preview: Fundação do projeto e identidade do admin`, `admin_shortcut_preferences_spec.rb`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `setup.ts`, `admin_tabs_and_segmented_spec.rb`, `Trocar o papel de um admin não gerava nenhum registro de auditoria`, `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação`, `Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo`, `Rake task com exit/abort derrubava o RSpec`, `Capybara all(minimum:) com lista em stagger: usar count:`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._