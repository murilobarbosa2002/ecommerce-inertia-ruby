# Graph Report - ecommerce-inertia-ruby  (2026-11-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3141 nodes · 6710 edges · 334 communities (146 shown, 188 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 193 edges (avg confidence: 0.69)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `96a5c85c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Changelog: Não lançado
- Reformulação do painel admin: plano de implementação
- Roles/Index.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- ADR 0017
- Popover.tsx
- vitest
- package.json
- admin_routes_spec
- admin-redesign-pending-features.md
- radix-ui
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- CLAUDE.md
- vite.config.ts
- Bugs: estrutura de código
- ActivityFeed.tsx
- docs/bugs/testing-and-tooling.md
- .call
- Tabs.tsx
- auditEventColumns.tsx
- compilerOptions
- Card.test.tsx
- Admin
- DataTable.tsx
- Admins/Index.tsx
- AuditEventFilters.tsx
- audit-logging
- AdminPanel::TwoFactorsController
- deploy.yml
- ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio
- Current
- AdminPanel::Authentication
- Sparkline.tsx
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- eslint.config.mjs
- Toast.tsx
- Drawer.tsx
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- useAuditEventFilters.ts
- react-i18next
- SessionNewForm.tsx
- Registro de bugs (README)
- production
- useTheme.ts
- .call
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- tailwind-variants
- @inertiajs/react
- Button
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- react
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- DateRangePicker.tsx
- Bug: borda de campo abaixo do contraste 3:1 (token field)
- scripts
- .update
- CONTRIBUTING.md
- FilterPopoverEntry.tsx
- DESIGN.md
- create
- useDataTable.ts
- pr-self-review skill
- motion
- updates
- MultiSelect.tsx
- AdminPanel::TwoFactorAuthenticationsController
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- usePanelLayout.ts
- auditEventTypes.ts
- inertia.tsx
- ConfirmDialog.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- DesignSystemGallery.tsx
- .call
- clear_solid_queue_finished_jobs
- i18n.ts
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Odometer.tsx
- fonts.test.ts
- graphify-sync-docs
- Password/New.tsx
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
- .call
- Agentes do projeto (README)
- react-hook-form
- SkipLink.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useFocusOnPageChange
- tailwind-variants
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- GlassEntry.tsx
- ADR 0010
- accessibility
- Backend Conventions
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- admin_responsive_layout_spec.rb
- admin
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- SwitchEntry.tsx
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- admins
- lucide-react
- Label
- graph
- registry.ts
- Bug: dois campos 'Senha atual' com o mesmo label
- 0027 - Ícones agrupados em `components/shared/icons/`
- errors
- desc de rake task nunca usa I18n.t
- development
- 0028 - Acessibilidade como baseline obrigatório
- code-style-and-architecture
- 0031 - Tokens de design semânticos para o painel admin
- 0032 - lucide-react como fonte de ícones da interface
- abas (Tabs)
- 0033 - Partes de componente composto ficam na pasta do componente pai
- infrastructure
- 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- registry.ts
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
- usePasswordGenerator.ts
- roles
- two_factors
- Mapa do desenho para o código
- 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile
- Topbar.test.tsx
- Separator.tsx
- Banner.tsx
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- app_frontend_routes
- Nunca usar tag ERB de saída dentro de comentário ERB
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- AuthLayout.tsx
- AdminPanel::DesignSystemsController
- Badge
- SkeletonLayoutEntry.tsx
- destroy
- ApplicationController
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- FileDropzone
- passwords
- store_setting
- graphify-sync-docs

## God Nodes (most connected - your core abstractions)
1. `vitest` - 120 edges
2. `react` - 119 edges
3. `react-i18next` - 109 edges
4. `Convenções de frontend (React/TypeScript)` - 99 edges
5. `@testing-library/react` - 94 edges
6. `Button()` - 90 edges
7. `docs/environment-setup.md` - 59 edges
8. `DESIGN.md` - 59 edges
9. `@testing-library/user-event` - 55 edges
10. `lucide-react` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Decisão` --references--> `AuditEvent`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/audit_event.rb
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Contexto` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts
- `Consequências` --references--> `useTheme()`  [INFERRED]
  docs/adr/0020-dark-mode-class-strategy.md → app/frontend/hooks/useTheme.ts

## Import Cycles
- None detected.

## Communities (334 total, 188 thin omitted)

### Community 0 - "Changelog: Não lançado"
Cohesion: 0.09
Nodes (27): _boot_screen.html.erb, Button, Botões com novo visual e variantes, Controles com visual novo (botão, campo, tag, caixa, interruptor), Foco no conteúdo ao trocar de página, Tipografia Geist, Painel com novo layout (menu lateral, barra superior), Estados de carregamento do painel (+19 more)

### Community 1 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.10
Nodes (25): ADR 0023 - Aplicação real da obrigatoriedade do 2FA, ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização, ADR 0041 - Exclusão de conta de admin, ADR 0048, StatCard, Telas de acesso do painel, Reformulação do painel admin: plano de implementação, PR-19 a PR-26 Telas do painel (+17 more)

### Community 2 - "Roles/Index.tsx"
Cohesion: 0.23
Nodes (8): ButtonProps, button, RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps, getRoleColumns(), { routerReloadMock }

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
Cohesion: 0.07
Nodes (34): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0018 - js-routes, ADR 0019 - Frontend component hierarchy and file organization, ADR 0025 - Page logic extraction, ADR 0026 - FormField, ADR 0027 - Ícones SVG estáticos, ADR 0029 - Hook por componente, ADR 0032 - Ícones lucide-react (+26 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0017"
Cohesion: 0.18
Nodes (12): ADR 0017, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, Odômetro, mini-gráfico, fitas de luz e entrada com desfoque, Correção: animações respeitam movimento reduzido, Entrada animada em cascata nas listas, Movimento: durações, curvas e primitivos reutilizáveis, Animação sempre por primitivo de components/motion/, Lista em cascata exige key que muda com o conjunto de itens (+4 more)

### Community 9 - "Popover.tsx"
Cohesion: 0.22
Nodes (8): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery(), PopoverEntry(), Primitivo Radix com saída animada: open controlado e forceMount, overflow-y-auto em wrapper interno do popover

### Community 10 - "vitest"
Cohesion: 0.04
Nodes (28): Harness(), options, defaultPage, MockPage, { routerDeleteMock, usePageMock }, { routerPatchMock }, defaultProps, fakeRegister (+20 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (41): tailwindcss@^4.3.3, devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3 (+33 more)

### Community 13 - "admin-redesign-pending-features.md"
Cohesion: 0.07
Nodes (34): AdminSession, AuditEventFilters, DeleteAdminDialog, Skeleton, StoreSetting, Toast, ADR 0030 - StoreSetting como singleton garantido no banco, com Active Storage pro logo, ADR 0039 - Expiração de sessão do admin e "lembrar de mim" (+26 more)

### Community 14 - "radix-ui"
Cohesion: 0.13
Nodes (24): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+16 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (9): ADR 0013 Admin auth and audit logging, ADR 0014 pt-BR default locale and I18n content separation, ADR 0024 AuditEvent actor distinct from subject, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me, code-style-and-architecture, Detalhe de evento de auditoria; diff não garantido, Card Logins com falha (+1 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.20
Nodes (12): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, RecordFailedLoginAttempt (+4 more)

### Community 18 - "Bugs: i18n e validação de dado"
Cohesion: 0.18
Nodes (14): Bug: trocar senha com password em branco não trocava nada, Bug: gerador de senha não validava a quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste I18n tautológico com I18n.t(), Admin (model), ChangeReasonRequired (+6 more)

### Community 19 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, date-fns@^4.4.0, @hookform/resolvers@^7.0.1, i18next@^26.7.2, @inertiajs/react@^3.11.0, @inertiajs/vite@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0 (+21 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (48): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0011: Tidewave MCP for debugging, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+40 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Cada event_type de AuditEvent representa um único fato

### Community 22 - "CLAUDE.md"
Cohesion: 0.10
Nodes (34): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0015 - Organização de registro de bugs e changelog (+26 more)

### Community 23 - "vite.config.ts"
Cohesion: 0.16
Nodes (11): Chromium frio do CI estourava o process_timeout padrão de 10s do Ferrum, Capybara.register_driver, driven_by :cuprite, Ferrum process_timeout, rails_helper, Vitest devolve string vazia para import de .css (liberar em test.css.include), Navegador Chromium (snap) pro Chrome DevTools MCP, Playwright/Chrome DevTools MCP: --executable-path chromium e --no-sandbox, headed (+3 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.11
Nodes (21): URL de ação de entrada sem /new; namespace prefixa as: com admin_, Namespace Admin:: colidia com o model Admin (#28), Avatar com delayMs fixo atrasava as iniciais (#68), Nome/sobrenome do admin logado não chegavam ao menu e ao avatar (#80), Drawer de detalhe repetia a primeira coluna (#81), Comentário ERB com tag de saída aninhada vazava texto e quebrava script de tema (#62), usePage().props.flash sempre undefined; flash é campo da página (#39), request.get? trata HEAD como mutação (#51) (+13 more)

### Community 25 - "ActivityFeed.tsx"
Cohesion: 0.15
Nodes (16): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+8 more)

### Community 26 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.05
Nodes (35): MockPage, usePageMock, ResizeObserverStub, Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload some dos params (qs), markdownlint MD024 falso positivo no template de docs/bugs, window.matchMedia ausente no jsdom quebrava Popover, params chave: [] chega como [""] (+27 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "Tabs.tsx"
Cohesion: 0.15
Nodes (21): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+13 more)

### Community 29 - "auditEventColumns.tsx"
Cohesion: 0.25
Nodes (9): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, t (+1 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "DataTable.tsx"
Cohesion: 0.12
Nodes (15): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSortDirection (+7 more)

### Community 34 - "Admins/Index.tsx"
Cohesion: 0.22
Nodes (6): DataTableSearchInput(), DataTableSearchInputProps, AdminRowActionsButtons(), AdminsIndex(), AdminsIndexProps, { routerReloadMock, routerPostMock, usePageMock }

### Community 35 - "AuditEventFilters.tsx"
Cohesion: 0.30
Nodes (7): Pagination(), PaginationProps, AuditEventFilters(), AuditEventFiltersProps, AuditEventsIndex(), AuditActor, AuditEventsIndexProps

### Community 36 - "audit-logging"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio"
Cohesion: 0.18
Nodes (15): ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, Troca de tema com revelação circular, SceneBackground, Fundo Prisma (WebGL2 raymarching) com fallbacks, Troca de tema por revelação circular (View Transitions), Fallback obrigatório para perda de contexto WebGL, Troca de tema ignora clique durante a transição; anel animado na thread principal, Fundo WebGL precisa tratar perda de contexto (+7 more)

### Community 40 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "Sparkline.tsx"
Cohesion: 0.16
Nodes (10): Sparkline(), SparklineProps, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions, disconnect (+2 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 45 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 46 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 47 - "Toast.tsx"
Cohesion: 0.20
Nodes (11): directionOffset, SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+3 more)

### Community 48 - "Drawer.tsx"
Cohesion: 0.36
Nodes (6): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, DrawerEntry()

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.22
Nodes (9): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec, Active Storage logo (+1 more)

### Community 52 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.15
Nodes (19): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design (/admin/design-system), docs/adapting-to-a-new-niche.md, Galeria acompanha o front no mesmo PR, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria (+11 more)

### Community 53 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 54 - "react-i18next"
Cohesion: 0.11
Nodes (21): QuickActions(), QuickActionsProps, StatCard(), StatCardProps, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect (+13 more)

### Community 55 - "SessionNewForm.tsx"
Cohesion: 0.33
Nodes (5): SessionNewForm(), LoginFormValues, loginSchema, SessionNew(), useSessionNewForm()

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

### Community 61 - "tailwind-variants"
Cohesion: 0.24
Nodes (8): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns(), tailwind-variants

### Community 62 - "@inertiajs/react"
Cohesion: 0.11
Nodes (29): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, Link() (+21 more)

### Community 63 - "Button"
Cohesion: 0.09
Nodes (28): Button(), FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps, Input(), InputProps (+20 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "react"
Cohesion: 0.09
Nodes (29): GlowSurface(), follow(), GlowSurfaceProps, LightRibbons(), LightRibbonsProps, RibbonLayer(), RIBBONS, Magnetic() (+21 more)

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.17
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "DateRangePicker.tsx"
Cohesion: 0.20
Nodes (11): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+3 more)

### Community 73 - "Bug: borda de campo abaixo do contraste 3:1 (token field)"
Cohesion: 0.10
Nodes (16): FileDropzone, ScaleFade, Select, TimeInput, FIELD_CONTROLS, sources, Bug: Dialog sem aria-describedby, Bug: borda de campo abaixo do contraste 3:1 (token field) (+8 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 76 - "CONTRIBUTING.md"
Cohesion: 0.08
Nodes (29): Skill close-step (fechar uma etapa), Limpeza de branches via gh api DELETE (evita pre-push), gh pr checks --watch responde 'no checks reported' antes do CI registrar, Numero de PR compartilhado com issues: confirmar antes de citar, Nunca pular o hook pre-push; investigar falha, auditEventTypes, cli.pt-BR, i18n (+21 more)

### Community 77 - "FilterPopoverEntry.tsx"
Cohesion: 0.42
Nodes (5): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopoverEntry()

### Community 78 - "DESIGN.md"
Cohesion: 0.08
Nodes (43): Acessibilidade é baseline obrigatório, ADR 0020, ADR 0028, ADR 0031, ADR 0034 - Navegação como dado, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0046 - Sistema de design do painel admin e DESIGN.md como especificação, REQUIRED_PAIRS (+35 more)

### Community 79 - "create"
Cohesion: 0.11
Nodes (18): create, disable_two_factor, admin, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name (+10 more)

### Community 80 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 81 - "pr-self-review skill"
Cohesion: 0.13
Nodes (15): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, SecureRandom, security, Exportar com permissão e auditoria, Checklist: bugs e changelog, Checklist: comentários (+7 more)

### Community 82 - "motion"
Cohesion: 0.09
Nodes (21): GradientBlob(), GradientBlobProps, ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, Tooltip() (+13 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "MultiSelect.tsx"
Cohesion: 0.36
Nodes (4): MultiSelect(), MultiSelectOption, MultiSelectProps, MultiSelectEntry()

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "usePanelLayout.ts"
Cohesion: 0.06
Nodes (38): MobileNav(), MobileNavProps, mobileNav, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarBrand(), SidebarBrandProps (+30 more)

### Community 90 - "auditEventTypes.ts"
Cohesion: 0.22
Nodes (11): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+3 more)

### Community 91 - "inertia.tsx"
Cohesion: 0.12
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 92 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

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
Nodes (23): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, sources, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec, PasswordsMailer (+15 more)

### Community 98 - "DesignSystemGallery.tsx"
Cohesion: 0.30
Nodes (9): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), DesignSystemEntry, DesignSystemGroup (+1 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "i18n.ts"
Cohesion: 0.47
Nodes (3): ptBR, i18next, CustomTypeOptions

### Community 105 - "Odometer.tsx"
Cohesion: 0.43
Nodes (4): OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 106 - "fonts.test.ts"
Cohesion: 0.33
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 107 - "graphify-sync-docs"
Cohesion: 0.17
Nodes (34): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+26 more)

### Community 108 - "Password/New.tsx"
Cohesion: 0.33
Nodes (5): PasswordNewForm(), PasswordNew(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 134 - "Agentes do projeto (README)"
Cohesion: 0.50
Nodes (4): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Agentes do projeto (README)

### Community 135 - "react-hook-form"
Cohesion: 0.09
Nodes (24): AdminsNewFormValues, adminsNewSchema, PasswordResetFormValues, passwordResetSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema (+16 more)

### Community 136 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 145 - "tailwind-variants"
Cohesion: 0.38
Nodes (5): Spinner(), SpinnerProps, spinner, sizes, SpinnerEntry()

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.09
Nodes (22): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+14 more)

### Community 172 - "ADR 0010"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 174 - "accessibility"
Cohesion: 0.08
Nodes (26): Carregamento por aria-busy, role=status e texto, Contraste calculado; borda de estado 3:1, Separator decorativo e Skeleton aria-hidden, FileDropzone role=presentation, Trocar de página leva foco ao main, forced-colors desliga efeito decorativo, Contraste sobre vidro no pior caso, com fallback sólido, Campo de usuário oculto em formulário de senha (+18 more)

### Community 180 - "Backend Conventions"
Cohesion: 0.16
Nodes (13): Admin (model), Anexo ActiveStorage aciona touch e cria versão PaperTrail vazia, has_many through com PaperTrail exige dependent: :destroy na through, Namespace de controller não pode colidir com classe existente (AdminPanel vs Admin), PaperTrail só rastreia campo editorial; create/destroy incondicionais; tradução por model, PaperTrail YAML safe_load exige yaml_column_permitted_classes, Coluna string do PostgreSQL sem limite: exigir length maximum, docs/bugs/audit-logging.md (+5 more)

### Community 193 - "admin_responsive_layout_spec.rb"
Cohesion: 0.25
Nodes (5): react/prop-types falso positivo com usePage().props, Correção: rolagem horizontal com e-mail longo no celular, PanelLayout, Responsividade com dado real longo (wrap-anywhere, truncate), PR-14 PanelLayout com vidro

### Community 194 - "admin"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "SwitchEntry.tsx"
Cohesion: 0.36
Nodes (6): Switch(), SwitchProps, switchRoot, switchThumb, states, SwitchEntry()

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "admins"
Cohesion: 0.18
Nodes (11): admins, roles, create, reset_two_factor, update, success, cannot_reset_self, not_enabled (+3 more)

### Community 238 - "lucide-react"
Cohesion: 0.20
Nodes (9): EmptyState(), EmptyStateProps, emptyState, quickActions, filterQuickActions(), QuickAction, EmptyStateEntry(), actions (+1 more)

### Community 239 - "Label"
Cohesion: 0.13
Nodes (20): FilterPopover(), FilterOption, FilterPopoverProps, Checkbox(), CheckboxProps, checkbox, Label(), LabelProps (+12 more)

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "registry.ts"
Cohesion: 0.13
Nodes (24): SparklineTone, GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+16 more)

### Community 242 - "Bug: dois campos 'Senha atual' com o mesmo label"
Cohesion: 0.67
Nodes (3): Bug: dois campos 'Senha atual' com o mesmo label, Admin/Profile/Show, Show.test.tsx

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "errors"
Cohesion: 0.40
Nodes (5): errors, logo, models, store_setting, attributes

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

### Community 254 - "0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.33
Nodes (5): 0033 - Partes de componente composto ficam na pasta do componente pai, Consequências, Contexto, Decisão, Status

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 256 - "0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.33
Nodes (5): 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Consequências, Contexto, Decisão, Status

### Community 257 - "registry.ts"
Cohesion: 0.15
Nodes (11): Odometer(), DataTableEntry(), DemoRow, PERIODS, SegmentedControlEntry(), BootScreenEntry(), OdometerEntry(), VALUES (+3 more)

### Community 269 - "usePasswordGenerator.ts"
Cohesion: 0.15
Nodes (11): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, Consequências (+3 more)

### Community 271 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 273 - "Mapa do desenho para o código"
Cohesion: 0.16
Nodes (17): Chip de filtro e popover de opções marcáveis (galeria), Superfícies de vidro em cartão, popover, menu, diálogo e gaveta, Abas com traço deslizante e controle segmentado, Mapa do desenho para o código, Chip de filtro tracejado/sólido com contagem que abre popover, Vidro só nos contêineres principais, com fallback sólido, Padrão de tela de lista: busca, chips de filtro, tabela, drawer, Popover de vidro com Limpar, Esc, clique fora e retorno de foco (+9 more)

### Community 274 - "0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile"
Cohesion: 0.33
Nodes (5): 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, Consequências, Contexto, Decisão, Status

### Community 276 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 278 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 279 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 284 - "app_frontend_routes"
Cohesion: 0.12
Nodes (13): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, AdminRow, admin (+5 more)

### Community 287 - "Nunca usar tag ERB de saída dentro de comentário ERB"
Cohesion: 0.50
Nodes (3): Nunca usar tag ERB de saída dentro de comentário ERB, Bug: <html> sem atributo lang, docs/bugs/code-structure.md

### Community 319 - "AuthLayout.tsx"
Cohesion: 0.11
Nodes (19): AuthLayout(), GradientBackdrop(), PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm(), TwoFactorAuthenticationNewForm(), TwoFactorFormValues (+11 more)

### Community 327 - "Badge"
Cohesion: 0.67
Nodes (3): Badge(), BadgeProps, badge

### Community 328 - "SkeletonLayoutEntry.tsx"
Cohesion: 0.42
Nodes (5): Skeleton(), SkeletonProps, skeleton, SkeletonLayoutEntry(), STATS

### Community 333 - "destroy"
Cohesion: 0.40
Nodes (6): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy

### Community 339 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 341 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 344 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

### Community 346 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

## Knowledge Gaps
- **235 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `ADR-0029` (+230 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1095 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **188 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Changelog: Não lançado`, `Reformulação do painel admin: plano de implementação`, `ADR 0017`, `Popover.tsx`, `admin-redesign-pending-features.md`, `Mapa do desenho para o código`, `Topbar.test.tsx`, `docs/environment-setup.md`, `CLAUDE.md`, `Bugs: estrutura de código`, `ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio`, `ADR 0021 RBAC role and permission model`, `accessibility`, `eslint.config.mjs`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `@inertiajs/react`, `AuthLayout.tsx`, `admin_responsive_layout_spec.rb`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `CONTRIBUTING.md`, `DESIGN.md`, `motion`, `usePanelLayout.ts`, `inertia.tsx`, `testing`, `Label`?**
  _High betweenness centrality (0.214) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `accessibility`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _235 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Changelog: Não lançado` be split into smaller, more focused modules?**
  _Cohesion score 0.08831908831908832 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `registry.ts`, `Roles/Index.tsx`, `react-hook-form`, `SkipLink.tsx`, `package.json`, `usePasswordGenerator.ts`, `radix-ui`, `tailwind-variants`, `Topbar.test.tsx`, `Separator.tsx`, `vite.config.ts`, `ActivityFeed.tsx`, `docs/bugs/testing-and-tooling.md`, `Tabs.tsx`, `auditEventColumns.tsx`, `app_frontend_routes`, `Card.test.tsx`, `DataTable.tsx`, `Admins/Index.tsx`, `GlassEntry.tsx`, `Sparkline.tsx`, `Toast.tsx`, `Drawer.tsx`, `useTheme.ts`, `tailwind-variants`, `@inertiajs/react`, `Button`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `react`, `Bug: borda de campo abaixo do contraste 3:1 (token field)`, `DESIGN.md`, `useDataTable.ts`, `motion`, `usePanelLayout.ts`, `auditEventTypes.ts`, `inertia.tsx`, `ConfirmDialog.tsx`, `testing`, `DesignSystemGallery.tsx`, `Odometer.tsx`, `fonts.test.ts`, `lucide-react`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `Reformulação do painel admin: plano de implementação` be split into smaller, more focused modules?**
  _Cohesion score 0.10333333333333333 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `registry.ts`, `Roles/Index.tsx`, `SkipLink.tsx`, `Popover.tsx`, `vitest`, `package.json`, `usePasswordGenerator.ts`, `radix-ui`, `dependencies`, `Topbar.test.tsx`, `Separator.tsx`, `Banner.tsx`, `ActivityFeed.tsx`, `Tabs.tsx`, `app_frontend_routes`, `Card.test.tsx`, `DataTable.tsx`, `Sparkline.tsx`, `accessibility`, `Toast.tsx`, `Drawer.tsx`, `useAuditEventFilters.ts`, `react-i18next`, `useTheme.ts`, `@inertiajs/react`, `Button`, `AuthLayout.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `Badge`, `SkeletonLayoutEntry.tsx`, `DateRangePicker.tsx`, `FilterPopoverEntry.tsx`, `useDataTable.ts`, `motion`, `MultiSelect.tsx`, `usePanelLayout.ts`, `inertia.tsx`, `DesignSystemGallery.tsx`, `Odometer.tsx`, `SwitchEntry.tsx`, `lucide-react`, `Label`, `registry.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._