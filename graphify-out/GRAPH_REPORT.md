# Graph Report - ecommerce-inertia-ruby  (2026-12-01)

## Corpus Check
- 820 files · ~223,101 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 44 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 7)

## Summary
- 3419 nodes · 7363 edges · 352 communities (164 shown, 188 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 175 edges (avg confidence: 0.72)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a659fef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Reformulação do painel admin: plano de implementação
- Admins/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- DESIGN.md
- Roles/Index.tsx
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
- Changelog: Não lançado
- motion
- routes.rb
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- StatCard.tsx
- compilerOptions
- CardBody.tsx
- Admin
- react-hook-form
- ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Registro de bugs (README)
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- Timeline.tsx
- Current
- AdminPanel::Authentication
- ADR 0053 - PanelLayout como layout persistente do Inertia
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- Bug: Drawer de detalhe não devolvia o foco (#139)
- Plano de implementação da reformulação do painel admin
- app_frontend_routes
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Label
- useAuditEventFilters.ts
- README.md
- lucide-react
- ADR 0015 Bug tracking and changelog organization
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- vite.config.ts
- @inertiajs/react
- zod
- AuditEventFilters.tsx
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- ribbons.ts
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- eslint.config.mjs
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- scripts
- .update
- CONTRIBUTING.md
- DataTable.tsx
- FileDropzone.tsx
- ActivityFeed.tsx
- inertia.tsx
- DesignSystemGallery.tsx
- admin
- updates
- ADR 0022 Test environment credentials committed
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- Separator.tsx
- ActivityFeed.tsx
- Bugs: estrutura de código
- DeleteAdminDialog.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Topbar.tsx
- usePanelLayout.ts
- clear_solid_queue_finished_jobs
- ActivityFeed.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- admins
- dataEffects.test.tsx
- graphify-sync-docs
- loadingStyles.test.ts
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
- Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido
- LightRibbons.tsx
- vitest
- PanelLayout.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)
- two_factors
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- call
- call
- admin_credentials.rb
- docs/adr/README.md - Índice de ADRs
- GlassEntry.tsx
- Drawer.tsx
- ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- Avatar.tsx
- errors
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- tailwind-variants
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- AdminPanel::TwoFactorsController
- Switch.tsx
- FilterPopover.tsx
- graph
- react
- useMotionDisabled
- 0027 - Ícones agrupados em `components/shared/icons/`
- ADR 0022 Test environment credentials committed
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
- useDataTable.ts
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
- PasswordGenerator.tsx
- roles
- SaveBar sticky, nunca fixed
- useProfileShowForm.ts
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
- Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-
- adminNavigation.ts
- Input
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Tooltip do botão da sidebar preso ou reabrindo em flash (#71)
- Linha divisória do drawer mobile parava antes do botão de fechar (#69)
- destroy
- Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- create
- Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)
- AdminPanel::DesignSystemsController
- theme-transition.css
- request.get? sozinho trata HEAD como mutação (#51)
- useIsVisible.test.tsx
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- audit-logging
- SkipLink em layout com navegação
- PasswordEditForm.tsx
- useTwoFactorAuthenticationNewForm.ts
- passwords
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- store_setting
- FileDropzone
- disable_two_factor
- Nunca usar tag ERB de saída dentro de comentário ERB
- Contraste sobre vidro no pior caso, com fallback sólido
- Card
- CardFooter.tsx
- graphify-sync-docs
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- application.html
- CardHeader.tsx
- usePasswordNewForm.ts
- Bug: dois campos 'Senha atual' com o mesmo label
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- on

## God Nodes (most connected - your core abstractions)
1. `vitest` - 133 edges
2. `react` - 130 edges
3. `react-i18next` - 119 edges
4. `@testing-library/react` - 101 edges
5. `Convenções de frontend (React/TypeScript)` - 98 edges
6. `Button()` - 94 edges
7. `DESIGN.md` - 82 edges
8. `lucide-react` - 64 edges
9. `docs/environment-setup.md` - 59 edges
10. `Plano de implementação da reformulação do painel admin` - 57 edges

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

## Communities (352 total, 188 thin omitted)

### Community 0 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.09
Nodes (31): Acessibilidade é baseline obrigatório, ADR 0017, ADR 0020, ADR 0028, ADR 0031, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, ADR 0048, FIELD_CONTROLS (+23 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.11
Nodes (23): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Checkbox, FilterPopover, Label, Popover, Galeria de design (referência viva) (+15 more)

### Community 2 - "Admins/Index.tsx"
Cohesion: 0.16
Nodes (10): DataTableSearchInput(), DataTableSearchInputProps, formatPhone(), getAdminColumns(), AdminRowActionsButtons(), useAdminRowActions(), AdminsIndex(), AdminRow (+2 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.05
Nodes (19): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+11 more)

### Community 5 - "admin"
Cohesion: 0.13
Nodes (17): authorization, profiles, quick_actions, sessions, store_settings, forbidden, invalid_credentials, update (+9 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (47): ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, ADR 0025 - Page logic extraction, ADR 0026 - FormField component, ADR 0027 - Icons, ADR 0029 - Component hook extraction, ADR 0032 - lucide-react icons, ADR 0033 - Composite component parts (+39 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "DESIGN.md"
Cohesion: 0.11
Nodes (27): Paleta renovada com acento violeta único e contraste testado, Barra de rolagem do painel unificada, Troca de tema com revelação circular, DESIGN.md, tokens.css, DESIGN.md, glass.css, scrollbar.css (+19 more)

### Community 9 - "Roles/Index.tsx"
Cohesion: 0.23
Nodes (8): ButtonProps, button, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps, getRoleColumns(), { routerReloadMock }

### Community 10 - "app_frontend_routes"
Cohesion: 0.10
Nodes (18): GradientBackdrop(), GradientBlob(), GradientBlobProps, Banner(), BannerProps, banner, AdminsEditProps, ResetTwoFactorButtonProps (+10 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.07
Nodes (33): AdminSession, StoreSetting, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Fundo do painel em CSS com massas de cor, feixes, grão e vinheta, scene.css, SceneBackground, Fallback de perda de contexto WebGL (webglcontextlost/restored), Fundo Prisma (cena 3D WebGL2, 7 objetos de vidro) (+25 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.14
Nodes (23): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+15 more)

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
Cohesion: 0.18
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (23): dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+15 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (50): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+42 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "Changelog: Não lançado"
Cohesion: 0.08
Nodes (39): Não lançado: PRs #24–#117, painel admin completo, 2FA obrigatório com efeito real (bloqueio das demais telas), Log de auditoria completo com filtros, Atualizações de segurança (Puma, Ruby, Rails, net-ssh, Brakeman), Controles com visual novo (botão, campo, tag, interruptor), Correção: cartões do tema escuro usavam a sombra do tema claro, Tipografia Geist e Geist Mono hospedadas pelo projeto, Superfícies de vidro com fallback sólido (+31 more)

### Community 23 - "motion"
Cohesion: 0.20
Nodes (12): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+4 more)

### Community 24 - "routes.rb"
Cohesion: 0.25
Nodes (7): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Rails.application.routes.append num spec causava 404 só em CI, AdminPanel::AuthorizationTestController, AdminPanel::SessionsController, spec/controllers/concerns/admin_panel/authorization_spec.rb, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.23
Nodes (9): ActivityData, ActivityEvent, DashboardShowProps, DashboardStats, activity(), event(), openFilters(), openTypeFilter() (+1 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.05
Nodes (35): ResizeObserverStub, Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, window.matchMedia ausente no jsdom quebrava Popover, params chave: [] chega como [""], Rake task com exit/abort derrubava o RSpec, react/prop-types falso positivo com usePage().props (+27 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.11
Nodes (28): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+20 more)

### Community 29 - "StatCard.tsx"
Cohesion: 0.14
Nodes (14): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone (+6 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 32 - "Admin"
Cohesion: 0.09
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "react-hook-form"
Cohesion: 0.10
Nodes (24): AdminsEditFormValues, adminsEditSchema, AdminsNewFormValues, adminsNewSchema, DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm() (+16 more)

### Community 34 - "ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.11
Nodes (24): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+16 more)

### Community 35 - "Registro de bugs (README)"
Cohesion: 0.15
Nodes (13): ADR 0015 - Organização de registro de bugs e changelog, docs/bugs/accessibility.md, docs/bugs/audit-logging.md, docs/bugs/authentication.md, docs/bugs/i18n-and-data-validation.md, docs/bugs/infrastructure.md, docs/bugs/testing-and-tooling.md, docs/bugs/two-factor-authentication.md (+5 more)

### Community 36 - "audit-logging"
Cohesion: 0.28
Nodes (9): Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, AdminSession, authenticate_with_password_spec, AuthenticateWithPassword, RecordAuditEvent, SessionsController (+1 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "Timeline.tsx"
Cohesion: 0.13
Nodes (17): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, EmptyState(), EmptyStateProps, emptyState (+9 more)

### Community 40 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission() (+4 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.13
Nodes (16): BarActionContext, PageHeader, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto, Layout recebe titleKey (chave de I18n tipada) em vez de title (+8 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.18
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 46 - "Bug: Drawer de detalhe não devolvia o foco (#139)"
Cohesion: 0.18
Nodes (6): useRowDrawer(), Row, rows, Bug: Drawer de detalhe não devolvia o foco (#139), onCloseAutoFocus, useRowDrawer.restoreFocus

### Community 47 - "Plano de implementação da reformulação do painel admin"
Cohesion: 0.08
Nodes (36): Separator decorativo e Skeleton aria-hidden, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, ADR 0035 - react-day-picker exceção ao radix, ADR 0041 - Auditoria de evento sem admin, Chip de filtro com popover de opções marcáveis, Seções de formulário em vidro e barra de salvar, Estados de carregamento com visual do sistema (+28 more)

### Community 48 - "app_frontend_routes"
Cohesion: 0.09
Nodes (15): AuthLayout(), PasswordNew(), SessionNew(), TwoFactorAuthenticationNew(), renderDialog(), { routerDeleteMock }, admin, { routerPostMock, usePageMock } (+7 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.25
Nodes (8): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo, ADR 0042 Owner role always has every permission

### Community 52 - "Label"
Cohesion: 0.10
Nodes (29): Checkbox(), CheckboxProps, checkbox, FormField(), FormFieldProps, Label(), LabelProps, label (+21 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.24
Nodes (11): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+3 more)

### Community 54 - "README.md"
Cohesion: 0.22
Nodes (10): Adapting to a new niche, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, docs/adapting-to-a-new-niche.md, README.md (+2 more)

### Community 55 - "lucide-react"
Cohesion: 0.16
Nodes (11): PageHeaderMetric, PageHeaderProps, PageHeaderVariant, Pagination(), PaginationProps, QuickActionsProps, quickActions, filterQuickActions() (+3 more)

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
Cohesion: 0.20
Nodes (9): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+1 more)

### Community 62 - "@inertiajs/react"
Cohesion: 0.14
Nodes (25): PageHeader(), pageHeader, useBarAction(), withPanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement (+17 more)

### Community 63 - "zod"
Cohesion: 0.48
Nodes (4): TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, useTwoFactorNewForm()

### Community 64 - "AuditEventFilters.tsx"
Cohesion: 0.27
Nodes (6): AuditEventRecord, AuditEventFilters(), AuditEventFiltersProps, AuditActor, AuditEventsIndexProps, actors

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "ribbons.ts"
Cohesion: 0.29
Nodes (7): drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec, ribbonY()

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.16
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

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
Cohesion: 0.06
Nodes (45): ADR 0001 - Record architecture decisions, Todo ADR novo ou com Status alterado ganha linha na tabela no mesmo commit, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README), Skill close-step (fechar uma etapa), Skill create-adr (+37 more)

### Community 77 - "DataTable.tsx"
Cohesion: 0.11
Nodes (23): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+15 more)

### Community 78 - "FileDropzone.tsx"
Cohesion: 0.12
Nodes (16): FileDropzone role=presentation, FieldError(), FieldErrorProps, fieldError, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps (+8 more)

### Community 79 - "ActivityFeed.tsx"
Cohesion: 0.31
Nodes (8): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityFeedProps, Hora em branco cai em padrão sensato no filtro de período

### Community 80 - "inertia.tsx"
Cohesion: 0.13
Nodes (13): NavigationProgress(), NavigationProgressState, NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider(), withApp() (+5 more)

### Community 81 - "DesignSystemGallery.tsx"
Cohesion: 0.23
Nodes (11): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemEntries, designSystemGroups (+3 more)

### Community 82 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.33
Nodes (5): ADR 0036 - Nome, sobrenome e celular na conta de admin, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 90 - "ActivityFeed.tsx"
Cohesion: 0.23
Nodes (13): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType() (+5 more)

### Community 91 - "Bugs: estrutura de código"
Cohesion: 0.25
Nodes (9): DataTable, New.test.tsx, SidebarNav, useAdminsNewForm, Cartão mobile da DataTable aninhava div dentro de p (#81), Bugs: estrutura de código, Drawer de detalhe da DataTable repetia a primeira coluna (#81), Nav da sidebar com barra de rolagem horizontal ao expandir (#71) (+1 more)

### Community 92 - "DeleteAdminDialog.tsx"
Cohesion: 0.43
Nodes (5): Dialog(), DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema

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
Cohesion: 0.04
Nodes (46): Trocar de página leva foco ao main, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, @inertiajs/vite, AdminAuthentication::VerifyTwoFactorCode, FileDropzone, PanelLayout (+38 more)

### Community 98 - "Topbar.tsx"
Cohesion: 0.32
Nodes (6): Breadcrumbs(), BreadcrumbsProps, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 100 - "usePanelLayout.ts"
Cohesion: 0.05
Nodes (48): MobileNav(), MobileNavProps, mobileNav, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarBrand(), SidebarBrandProps (+40 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "ActivityFeed.tsx"
Cohesion: 0.19
Nodes (9): emailOrFallback(), getAuditEventDescription(), ptBR, t, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo, i18next@^26.7.2 (+1 more)

### Community 105 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 106 - "dataEffects.test.tsx"
Cohesion: 0.39
Nodes (5): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 107 - "graphify-sync-docs"
Cohesion: 0.17
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+26 more)

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "DateRangePicker.tsx"
Cohesion: 0.27
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), date-fns@^4.4.0, react-day-picker@^10.0.2, date-fns (+1 more)

### Community 132 - "Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido"
Cohesion: 0.12
Nodes (16): GlowSurface, Magnetic, MotionProvider, Odometer, ShineSweep, Sparkline, StatCard, TiltSurface (+8 more)

### Community 134 - "LightRibbons.tsx"
Cohesion: 0.15
Nodes (13): follow(), LightRibbons(), LightRibbonsProps, pull(), tilt(), TiltSurfaceProps, isHoverPointer(), pointerOffset() (+5 more)

### Community 135 - "vitest"
Cohesion: 0.05
Nodes (25): Harness(), options, { on }, adminsLayout, rolesLayout, { routerPatchMock }, mockUseReducedMotion, mockUseReducedMotion (+17 more)

### Community 136 - "PanelLayout.tsx"
Cohesion: 0.07
Nodes (20): BarActionContext, BarActionContextValue, PanelLayout(), SceneBackground(), SkipLink(), SkipLinkProps, skipLink, Callback (+12 more)

### Community 143 - "Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)"
Cohesion: 0.38
Nodes (7): AuthLayout, PanelLayout, SharedProps, useFocusOnPageChange, usePage().props.flash sempre undefined; flash é campo da página (#39), Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107), PanelLayout não exibia flash de notice/alert (#48)

### Community 145 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 148 - "Ordenação por nome só aplicava a direção na segunda coluna (#81)"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna (#81), call()

### Community 159 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.18
Nodes (17): ADR 0003: Fully custom admin, no page builder, ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Versão única em package.json injetada como __APP_VERSION__ pelo Vite, Versão 0.x-preview sobe um menor por PR do plano de reformulação, Linha do ADR 0053 no índice (Aceito), CHANGELOG.md (+9 more)

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.10
Nodes (26): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+18 more)

### Community 172 - "Drawer.tsx"
Cohesion: 0.06
Nodes (33): Tooltip só complementa nome acessível, ScaleFade(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, DialogProps, dialogContent (+25 more)

### Community 174 - "ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação"
Cohesion: 0.10
Nodes (18): AuditEventFilters, DeleteAdminDialog, MultiSelect, ScaleFade, Toast, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb (+10 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.19
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "Avatar.tsx"
Cohesion: 0.35
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 194 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "tailwind-variants"
Cohesion: 0.25
Nodes (7): BadgeProps, badge, SkeletonProps, skeleton, SpinnerProps, spinner, tailwind-variants

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "AdminPanel::TwoFactorsController"
Cohesion: 0.18
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 238 - "Switch.tsx"
Cohesion: 0.36
Nodes (6): Switch(), SwitchProps, switchRoot, switchThumb, states, SwitchEntry()

### Community 239 - "FilterPopover.tsx"
Cohesion: 0.26
Nodes (8): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry()

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "react"
Cohesion: 0.08
Nodes (48): NavigationProgressBar(), Badge(), Button(), Skeleton(), Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant() (+40 more)

### Community 242 - "useMotionDisabled"
Cohesion: 0.16
Nodes (11): GlowSurface(), GlowSurfaceProps, Magnetic(), MagneticProps, ShineSweep(), ShineSweepProps, useMotionDisabled(), buttonWrapper() (+3 more)

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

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
Cohesion: 0.11
Nodes (20): ADR 0010: Security practices as baseline, pr-self-review skill, Nunca pular o hook pre-push; investigar falha, docs/bugs/testing-and-tooling.md, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Exportar com permissão e auditoria (+12 more)

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 269 - "PasswordGenerator.tsx"
Cohesion: 0.24
Nodes (7): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, Consequências

### Community 271 - "SaveBar sticky, nunca fixed"
Cohesion: 0.33
Nodes (4): FormSection, SaveBar, Toast, SaveBar sticky, nunca fixed

### Community 274 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 275 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.40
Nodes (5): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)

### Community 276 - "Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-"
Cohesion: 0.22
Nodes (8): Skeleton, Button, Spinner, _boot_screen.html.erb, boot.css, navigation-progress, Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-, Carregamento e troca de tema

### Community 278 - "adminNavigation.ts"
Cohesion: 0.17
Nodes (4): adminNavigation, roles, { routerPostMock }, { routerPatchMock }

### Community 279 - "Input"
Cohesion: 0.16
Nodes (11): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, Input(), InputProps, input, FormSectionEntry() (+3 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Tooltip do botão da sidebar preso ou reabrindo em flash (#71)"
Cohesion: 0.50
Nodes (4): Sidebar, SidebarItem, Tooltip, Tooltip do botão da sidebar preso ou reabrindo em flash (#71)

### Community 283 - "Linha divisória do drawer mobile parava antes do botão de fechar (#69)"
Cohesion: 0.67
Nodes (3): MobileNav, SidebarBrand, Linha divisória do drawer mobile parava antes do botão de fechar (#69)

### Community 284 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 287 - "Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum"
Cohesion: 0.09
Nodes (12): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, rack-attack é no-op em teste por :null_store, Throttle de login acumulava entre system specs, Capybara.register_driver, docs/bugs/testing-and-tooling.md, driven_by :cuprite, Ferrum process_timeout, Array vazio some da query string do Inertia (+4 more)

### Community 319 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 320 - "Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)"
Cohesion: 0.67
Nodes (3): SEARCH_DEBOUNCE_MS, useDataTable, Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)

### Community 326 - "useIsVisible.test.tsx"
Cohesion: 0.32
Nodes (4): useIsVisible(), disconnect, FakeIntersectionObserver, Probe()

### Community 327 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 330 - "audit-logging"
Cohesion: 0.14
Nodes (14): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, admin_spec, BigDecimal, ChangeReasonRequired, paper_trail (+6 more)

### Community 332 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 333 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.39
Nodes (4): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, useTwoFactorAuthenticationNewForm()

### Community 334 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 339 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 341 - "disable_two_factor"
Cohesion: 0.29
Nodes (7): disable_two_factor, admin, description, not_enabled, not_found, success, cli

### Community 344 - "Card"
Cohesion: 0.11
Nodes (20): QuickActions(), StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement, Card(), CardProps (+12 more)

### Community 345 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 352 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 355 - "usePasswordNewForm.ts"
Cohesion: 0.39
Nodes (4): PasswordNewForm(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 356 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 358 - "0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.40
Nodes (4): 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Contexto, Decisão, Status

### Community 359 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

## Knowledge Gaps
- **314 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+309 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1201 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **188 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido`, `DESIGN.md`, `PanelLayout.tsx`, `admin-redesign-pending-features.md`, `SaveBar sticky, nunca fixed`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-`, `Changelog: Não lançado`, `adminNavigation.ts`, `Tooltip do botão da sidebar preso ou reabrindo em flash (#71)`, `docs/adr/README.md - Índice de ADRs`, `Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0021 RBAC role and permission model`, `Drawer.tsx`, `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Plano de implementação da reformulação do painel admin`, `Label`, `@inertiajs/react`, `eslint.config.mjs`, `CONTRIBUTING.md`, `DataTable.tsx`, `FileDropzone.tsx`, `ActivityFeed.tsx`, `inertia.tsx`, `ActivityFeed.tsx`, `Bugs: estrutura de código`, `testing`, `Topbar.tsx`, `pr-self-review skill`?**
  _High betweenness centrality (0.181) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _314 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação` be split into smaller, more focused modules?**
  _Cohesion score 0.08571428571428572 - nodes in this community are weakly interconnected._
- **Why does `DESIGN.md` connect `DESIGN.md` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `Reformulação do painel admin: plano de implementação`, `Animação por primitivo de components/motion; efeitos de ponteiro e movimento reduzido`, `Convenções de frontend (React/TypeScript)`, `LightRibbons.tsx`, `PanelLayout.tsx`, `app_frontend_routes`, `package.json`, `admin-redesign-pending-features.md`, `Estados de carregamento seguem DESIGN.md seção 9; ids da galeria com prefixo gallery-`, `adminNavigation.ts`, `Changelog: Não lançado`, `docs/adr/README.md - Índice de ADRs`, `ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile`, `GlassEntry.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Plano de implementação da reformulação do painel admin`, `useTheme.ts`, `CONTRIBUTING.md`, `Bugs: estrutura de código`, `Topbar.tsx`, `useMotionDisabled`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.11231884057971014 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação`, `useDataTable.ts`, `Admins/Index.tsx`, `LightRibbons.tsx`, `Convenções de frontend (React/TypeScript)`, `PanelLayout.tsx`, `Roles/Index.tsx`, `app_frontend_routes`, `package.json`, `PasswordGenerator.tsx`, `UserMenu.tsx`, `dependencies`, `adminNavigation.ts`, `motion`, `Input`, `ActivityFeed.tsx`, `docs/bugs/testing-and-tooling.md`, `Tabs.tsx`, `StatCard.tsx`, `Timeline.tsx`, `GlassEntry.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Drawer.tsx`, `Bug: Drawer de detalhe não devolvia o foco (#139)`, `app_frontend_routes`, `Label`, `useAuditEventFilters.ts`, `lucide-react`, `useTheme.ts`, `vite.config.ts`, `AuditEventFilters.tsx`, `Avatar.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `ribbons.ts`, `useIsVisible.test.tsx`, `DataTable.tsx`, `FileDropzone.tsx`, `inertia.tsx`, `DesignSystemGallery.tsx`, `Separator.tsx`, `Card`, `ActivityFeed.tsx`, `Topbar.tsx`, `usePanelLayout.ts`, `ActivityFeed.tsx`, `dataEffects.test.tsx`, `loadingStyles.test.ts`, `react`, `useMotionDisabled`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._