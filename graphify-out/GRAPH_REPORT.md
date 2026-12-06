# Graph Report - ecommerce-inertia-ruby  (2026-12-06)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3951 nodes · 8477 edges · 435 communities (196 shown, 239 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 207 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `63f6f856`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- eslint.config.mjs
- ErrorPage.tsx
- Label
- with
- Sidebar.test.tsx
- v0.2.0-preview: Autenticação do admin
- Reformulação do painel admin: plano de implementação
- cable
- v0.20.0-preview: Paleta de comandos
- QuickActions.tsx
- DESIGN.md
- package.json
- admin_routes_spec
- useDisableTwoFactorForm.ts
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable
- Specs de login feito à mão caíam no CI: só sign_in_as_admin tinha prazo largo
- DateRangePicker.tsx
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- navigation.types.ts
- .call
- ErrorPage.tsx
- useMotionDisabled
- compilerOptions
- vite.config.ts
- Admin
- Current
- docs/bugs/accessibility.md
- CommandPalette.tsx
- prism.test.tsx
- AdminPanel::TwoFactorsController
- deploy.yml
- ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app
- AdminPanel::Authentication
- PasswordEditForm.tsx
- Convenções de frontend (React/TypeScript)
- workers
- ADR 0021 RBAC role and permission model
- verification_admin
- NavigationProgress.tsx
- DataTable.tsx
- Bugs: testing e tooling
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- Button.tsx
- .mcp.json
- Magnetic.tsx
- Card.test.tsx
- useRolesEditForm.ts
- production
- useCommandPaletteBody.ts
- StatCard.tsx
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- records.ts
- Card
- react-hook-form
- Popover.tsx
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- command_merge
- useTheme.ts
- compilerOptions
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
- ADR 0022 Test environment credentials committed
- Bugs: estrutura de código
- scripts
- .update
- docs/adr/README.md - Índice de ADRs
- DesignSystemGallery.tsx
- Admins/Index.tsx
- Sparkline.tsx
- Timeline.tsx
- Tabs.tsx
- ADR 0054 - Releases versionadas e tags git
- updates
- Reformulação do painel admin: funcionalidades pendentes
- LightRibbons.tsx
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- auditEventColumns.tsx
- CommandPaletteBody.tsx
- Telas de erro (seção 14): 404, 403, 500, sessão expirada
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- i18n
- v0.1.0-preview: Fundação do projeto e identidade do admin
- clear_solid_queue_finished_jobs
- v0.24.0-preview: Páginas 500 e sessão expirada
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
- SkipLink.tsx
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
- pr-self-review skill
- useSidebarState.ts
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- graphify_sync_docs_test.py
- dataEffects.test.tsx
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- 0017 - Motion para animações componentizadas no frontend
- AdminPanel::AuditEventsController
- 0018 - js-routes para helpers de rota tipados no frontend
- fonts.test.ts
- 0026 - Componente `FormField` pro trio label/input/erro repetido
- Checkbox
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- useFocusOnPageChange.test.tsx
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
- Registro de bugs (README)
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
- app_frontend_routes
- disable_two_factor
- Drawer.tsx
- react
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- ActivityFeed.tsx
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- tailwind-variants
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- ADR 0042
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- AuditEventFilters.tsx
- AdminPanel::DesignSystemsController
- i18next
- admin_tabs_and_segmented_spec.rb
- useAuditEventFilters.ts
- v0.4.0-preview: Painel de administração v1
- zod
- ref_entrypoints_application_css_raw
- lucide-react
- v0.14.0-preview: Fundo do painel e vidro
- SkipLink em layout com navegação
- InertiaHelpers
- Badge
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- app/frontend/test/setup.ts
- PanelLayout.tsx
- Contraste sobre vidro no pior caso, com fallback sólido
- Ciclo de vida do Inertia exige system spec
- Permission
- Changelog: Não lançado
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
- CustomCursor.test.tsx
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- usePasswordGenerator.ts
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- adminNavigation.ts
- Separator.tsx
- rake.rb
- Tooltip do botão da sidebar preso ou reabrindo em flash (#71)
- Admins/Edit.test.tsx
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Banner.tsx
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- request.get? sozinho trata HEAD como mutação (#51)
- ErrorsController
- useRowDrawer
- admin_error_pages_spec.rb
- on
- DataTable.test.tsx
- v0.21.0-preview: Busca de registros na paleta
- Chromium headless sem mouse; fine_pointer: true
- Helpers de system spec (browser_helpers)
- DeleteAdminDialog.tsx
- ActivityFeed.test.tsx
- .call
- CSS novo com ?raw entra em test.css.include
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- AdminPanel::ErrorPages
- ErrorMeta
- ExceptionsApp
- useCopyToClipboard
- useReload
- admin_tabs_and_segmented_spec.rb
- ApplicationController
- usePasswordEditForm.ts
- usePasswordNewForm.ts
- useTwoFactorAuthenticationNewForm.ts
- Roles/Edit.test.tsx
- PageHeader.types.ts
- useAdminsEditForm.ts
- useAdminsNewForm.ts
- useRolesEditForm.ts
- useRolesNewForm.ts
- useSessionNewForm.ts
- FilterPopover.test.tsx
- persistentLayout.test.tsx
- Dashboard/Show.test.tsx
- StoreSetting
- interactiveEntries.test.tsx
- Spec de auditoria PaperTrail deve checar whodunnit
- Teste de componente lazy() precisa de timeout próprio no it
- Gesto real vira função pura testada isolada
- userEvent.upload filtra por accept; use fireEvent.drop
- Código TOTP igual na janela de 30s (travel_to)
- Capybara all(minimum:) pega lista animada pela metade; use count:
- System spec do card Atalhos: seletores e escopo
- no-hardcoded-palette.test.ts
- jsdom sem IntersectionObserver nem inert
- Request spec do Inertia 3 lê script data-page
- markdownlint MD024 com siblings_only
- import.meta.glob resolve da raiz do Vitest; asserção de sanidade

## God Nodes (most connected - your core abstractions)
1. `vitest` - 156 edges
2. `react` - 148 edges
3. `react-i18next` - 132 edges
4. `@testing-library/react` - 117 edges
5. `Button()` - 100 edges
6. `Convenções de frontend (React/TypeScript)` - 100 edges
7. `DESIGN.md` - 86 edges
8. `lucide-react` - 84 edges
9. `testing` - 72 edges
10. `@testing-library/user-event` - 61 edges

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

## Communities (435 total, 239 thin omitted)

### Community 0 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 1 - "ErrorPage.tsx"
Cohesion: 0.15
Nodes (14): ErrorCode(), ErrorMeta(), ErrorAction(), ErrorPage(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, ErrorPageSuggestion (+6 more)

### Community 2 - "Label"
Cohesion: 0.10
Nodes (31): Checkbox(), CheckboxProps, checkbox, FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps (+23 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.14
Nodes (17): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps (+9 more)

### Community 5 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.11
Nodes (18): bin/rails db:seed, v0.2.0-preview: Autenticação do admin, Bloqueio de conta após 5 tentativas, 15 min, Eventos password_verified/login_succeeded/reauthentication_failed, Log de auditoria de eventos de negócio, Correção: verificação de 2FA respeita bloqueio de conta, Correção: desativar 2FA com senha errada conta no limite, Mensagem de erro genérica contra enumeração de contas (+10 more)

### Community 6 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.10
Nodes (26): ADR 0039 - Admin session expiration, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, AuthLayout, v0.15.0-preview: fundo 3D Prisma (#147), v0.22.0-preview: telas de acesso (#157) (+18 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "v0.20.0-preview: Paleta de comandos"
Cohesion: 0.29
Nodes (7): docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design, Busca da paleta sem acento/maiúscula, navegação só por teclado, aviso a leitor de tela, Botão de busca da barra lateral passa a abrir a paleta, v0.20.0-preview: Paleta de comandos

### Community 9 - "QuickActions.tsx"
Cohesion: 0.06
Nodes (57): KeyboardShortcuts(), QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, ShortcutHint(), ShortcutHintProps (+49 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.07
Nodes (47): Acessibilidade é baseline obrigatório, Separator decorativo e Skeleton aria-hidden, ADR 0003: Fully custom admin, no page builder, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0017, ADR 0019 - Frontend component hierarchy and file organization, ADR 0020, ADR 0025 - Page logic extraction (+39 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0, prettier@^3.9.10 (+22 more)

### Community 13 - "useDisableTwoFactorForm.ts"
Cohesion: 0.27
Nodes (6): DisableTwoFactorFormValues, disableTwoFactorSchema, TwoFactorNewFormValues, twoFactorNewSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 14 - "UserMenu.tsx"
Cohesion: 0.14
Nodes (23): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+15 more)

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
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.08
Nodes (35): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ResizeObserverStub, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+27 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Um event_type de AuditEvent por fato

### Community 22 - "ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable"
Cohesion: 0.10
Nodes (24): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria (+16 more)

### Community 23 - "Specs de login feito à mão caíam no CI: só sign_in_as_admin tinha prazo largo"
Cohesion: 0.15
Nodes (12): CI, Cuprite com timeout de 30s; exemplos de CPU lenta só fora do CI, Cuprite, Ferrum::TimeoutError, pre-push, sign_in_as_admin, SIGN_IN_WAIT, submit_login_form (+4 more)

### Community 24 - "DateRangePicker.tsx"
Cohesion: 0.38
Nodes (5): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry()

### Community 25 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.14
Nodes (18): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Entrada 'Páginas de erro' na galeria de design, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Galeria de design renderiza componentes reais, Conta de verificação no navegador (Playwright MCP), Galeria em produção exige admin autenticado com 2FA, somente leitura (+10 more)

### Community 26 - "navigation.types.ts"
Cohesion: 0.21
Nodes (13): MobileNavProps, SidebarNavProps, SidebarAccount, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf() (+5 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "ErrorPage.tsx"
Cohesion: 0.15
Nodes (9): ErrorScreen(), errorScreen, useReload(), ErrorsInternalServerError(), ErrorsInternalServerErrorProps, ErrorsSessionExpired(), { visitMock, pageProps }, { visitMock, pageProps } (+1 more)

### Community 29 - "useMotionDisabled"
Cohesion: 0.12
Nodes (14): CustomCursor(), Magnetic(), MagneticProps, useMediaQuery(), useMotionDisabled(), CLICKABLE_SELECTOR, CursorPoint, CursorTarget (+6 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "vite.config.ts"
Cohesion: 0.13
Nodes (17): Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, eslint@9.39.5, @testing-library/jest-dom@^7.0.1, vite-plugin-ruby@^5.2.6, packageManager (+9 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Current"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel (+2 more)

### Community 34 - "docs/bugs/accessibility.md"
Cohesion: 0.12
Nodes (13): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56), Bug: borda de campo inválido com contraste insuficiente (#56) (+5 more)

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
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 41 - "PasswordEditForm.tsx"
Cohesion: 0.57
Nodes (4): PasswordEditForm(), PasswordEdit(), PasswordEditProps, usePasswordEditForm()

### Community 42 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.06
Nodes (31): BarActionContext, PageHeader, SceneBackground, ADR 0018 - js-routes typed path helpers, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Teste de fonte impede página de renderizar PanelLayout direto (+23 more)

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
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 47 - "DataTable.tsx"
Cohesion: 0.21
Nodes (10): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableProps, DataTableSortDirection, dataTable, isRowActivation() (+2 more)

### Community 48 - "Bugs: testing e tooling"
Cohesion: 0.08
Nodes (22): Bugs: testing e tooling, Rack::Attack, admin_with(), travel_to, Specs do cursor: flags do Chromium só valem na primeira sessão, Teste da galeria de design estourava 5s na suíte completa, params com array vazio chega como [""], Throttle de login do Rack::Attack acumulava entre system specs (+14 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.18
Nodes (11): ADR 0021 - permissoes no backend, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap em db/seeds.rb idempotente, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+3 more)

### Community 52 - "Button.tsx"
Cohesion: 0.12
Nodes (14): ShineSweep(), ShineSweepProps, ButtonProps, ShineSweepEntry(), PasswordNewForm(), usePasswordNewForm(), ChangePasswordForm(), DisableTwoFactorForm() (+6 more)

### Community 53 - ".mcp.json"
Cohesion: 0.13
Nodes (17): ADR 0011: Tidewave MCP for debugging, MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm (+9 more)

### Community 54 - "Magnetic.tsx"
Cohesion: 0.16
Nodes (14): follow(), pull(), Parallax(), ParallaxProps, TiltSurface(), tilt(), TiltSurfaceProps, isHoverPointer() (+6 more)

### Community 55 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 56 - "useRolesEditForm.ts"
Cohesion: 0.21
Nodes (10): AdminToEdit, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Contexto (+2 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.10
Nodes (25): CommandPaletteBodyGroup, CommandPaletteBodyProps, Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody() (+17 more)

### Community 59 - "StatCard.tsx"
Cohesion: 0.15
Nodes (13): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, GlowSurface(), GlowSurfaceProps, SparklineTone (+5 more)

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "records.ts"
Cohesion: 0.18
Nodes (14): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+6 more)

### Community 62 - "Card"
Cohesion: 0.09
Nodes (35): Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), PageHeader(), pageHeader, useBarAction(), withPanelLayout(), directionOffset, Reveal(), RevealDirection (+27 more)

### Community 63 - "react-hook-form"
Cohesion: 0.16
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+6 more)

### Community 64 - "Popover.tsx"
Cohesion: 0.20
Nodes (10): Popover(), PopoverProps, popoverContent, popoverScrollArea, HOURS, MINUTES, parseValue(), TimeInput() (+2 more)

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
Nodes (8): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, name, on, pull_request, push, branches, CI bloqueia PR com doc sem extração; versão do graphify fixada

### Community 69 - "useTheme.ts"
Cohesion: 0.18
Nodes (18): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+10 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.07
Nodes (33): CommandPalette, DESIGN.md, ADR 0030 - Store settings logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado (+25 more)

### Community 72 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 73 - "Bugs: estrutura de código"
Cohesion: 0.13
Nodes (13): DESIGN.md, New.test.tsx, SEARCH_DEBOUNCE_MS, SidebarNav, useAdminsNewForm, useDataTable, Cartões do tema escuro usavam a sombra do tema claro (--shadow-card em @theme) (#146), Cartão mobile da DataTable aninhava div dentro de p (#81) (+5 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.07
Nodes (39): Adapting to a new niche, docs/roadmap/admin-redesign-pending-features.md, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer (+31 more)

### Community 77 - "DesignSystemGallery.tsx"
Cohesion: 0.26
Nodes (10): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemEntry (+2 more)

### Community 78 - "Admins/Index.tsx"
Cohesion: 0.09
Nodes (27): Pagination(), PaginationProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), ExtraParams, SEARCH_DEBOUNCE_MS (+19 more)

### Community 79 - "Sparkline.tsx"
Cohesion: 0.16
Nodes (10): Sparkline(), SparklineProps, toneClass, useIsVisible(), buildSparkline(), SparklineGeometry, SparklineOptions, disconnect (+2 more)

### Community 80 - "Timeline.tsx"
Cohesion: 0.13
Nodes (17): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, EmptyState(), EmptyStateProps, emptyState (+9 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.25
Nodes (15): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+7 more)

### Community 82 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.11
Nodes (23): ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro), System specs com marcação fine_pointer: true (Chromium headless sem apontador), Entrada Cursor personalizado na galeria de design (+15 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Reformulação do painel admin: funcionalidades pendentes"
Cohesion: 0.14
Nodes (14): ActivityFeed, ADR 0041 - Auditoria de evento sem admin, ADR 0042 - owner imutavel, AuditEventFilters, DeleteAdminDialog, Reformulação do painel admin: funcionalidades pendentes, FileDropzone, PasswordGenerator (+6 more)

### Community 85 - "LightRibbons.tsx"
Cohesion: 0.23
Nodes (10): LightRibbons(), LightRibbonsProps, drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec (+2 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "auditEventColumns.tsx"
Cohesion: 0.23
Nodes (10): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventsIndexProps (+2 more)

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.22
Nodes (9): CommandPaletteBody(), CommandPaletteBodyOption, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup, CommandPaletteOption(), CommandPaletteOptionProps (+1 more)

### Community 92 - "Telas de erro (seção 14): 404, 403, 500, sessão expirada"
Cohesion: 0.24
Nodes (10): v0.23.0-preview: páginas 404 e 403 (#158), ErrorsController, ErrorScreen, Erro 403: mostra a chave da permissão, nunca revela se o registro existe, Erro 404: no painel, com sugestões de telas, Sessão expirada (419): tela cheia, Entrar de novo preservando destino, Erro 500: tela cheia, request_id copiável, Tentar de novo, Em produção nenhuma página de erro mostra detalhe técnico além do código (+2 more)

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
Cohesion: 0.10
Nodes (19): PasswordsMailer, admin_keyboard_shortcuts_spec.rb, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test, testing (+11 more)

### Community 98 - "i18n"
Cohesion: 0.22
Nodes (8): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero

### Community 100 - "v0.1.0-preview: Fundação do projeto e identidade do admin"
Cohesion: 0.22
Nodes (9): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+1 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "v0.24.0-preview: Páginas 500 e sessão expirada"
Cohesion: 0.16
Nodes (14): v0.20.0-preview: paleta de comandos ⌘K (#155), CHANGELOG.md (índice de versões), docs/changelog/unreleased.md, v0.24.0-preview: Páginas 500 e sessão expirada, 500 passa da página estática para a página do painel, Entrada da página 500 na galeria de design, Página 500 em tela cheia com código de erro copiável, Página de sessão expirada (CSRF vencido) com retorno pós-login (+6 more)

### Community 105 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "graphify-sync-docs"
Cohesion: 0.15
Nodes (35): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Regra: consultar o grafo antes de mudança não trivial, Regra: nunca commitar com o grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote (+27 more)

### Community 108 - "Topbar.tsx"
Cohesion: 0.24
Nodes (8): Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "inertia.tsx"
Cohesion: 0.20
Nodes (6): MotionProvider(), withApp(), dismissBootScreen(), { createInertiaApp, on, dismissBootScreen }, InertiaOptions, WithApp

### Community 132 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 134 - "Backend Conventions"
Cohesion: 0.05
Nodes (27): ErrorPage, ErrorScreen, Parallax, ADR 0013, AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::ErrorPages (+19 more)

### Community 135 - "vitest"
Cohesion: 0.07
Nodes (15): designSystemEntries, defaultProps, fakeRegister, options, mockMobileViewport(), options, { routerReloadMock }, { routerPatchMock } (+7 more)

### Community 143 - "Avatar.tsx"
Cohesion: 0.26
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
Cohesion: 0.09
Nodes (29): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+21 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "pr-self-review skill"
Cohesion: 0.14
Nodes (15): pr-self-review skill, docs/bugs/testing-and-tooling.md, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Checklist: arquitetura, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/ (+7 more)

### Community 180 - "useSidebarState.ts"
Cohesion: 0.21
Nodes (10): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed(), 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto (+2 more)

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 194 - "dataEffects.test.tsx"
Cohesion: 0.20
Nodes (7): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), FakeIntersectionObserver, renderInHost()

### Community 214 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 220 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 233 - "fonts.test.ts"
Cohesion: 0.33
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 234 - "0026 - Componente `FormField` pro trio label/input/erro repetido"
Cohesion: 0.33
Nodes (5): 0026 - Componente `FormField` pro trio label/input/erro repetido, Consequências, Contexto, Decisão, Status

### Community 235 - "Checkbox"
Cohesion: 0.26
Nodes (8): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry()

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.14
Nodes (18): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession (+10 more)

### Community 239 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 241 - "react-i18next"
Cohesion: 0.08
Nodes (46): Button(), Skeleton(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes (+38 more)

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

### Community 253 - "Registro de bugs (README)"
Cohesion: 0.23
Nodes (9): ADR 0015 - Organização de registro de bugs e changelog, ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, docs/bugs/testing-and-tooling.md, Registro de bugs (README), Categorias de bugs (authentication, 2FA, audit-logging, testing-and-tooling, infrastructure, code-structure, i18n, accessibility), Template de entrada de bug (O que aconteceu / Causa raiz / Como foi encontrado / Impacto / Correção / Verificação), Ler o índice de bugs antes de trabalho não trivial (+1 more)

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
Cohesion: 0.27
Nodes (11): ADR 0010: Security practices as baseline, generatePassword, CommandPalette::Search, security, Busca entre tipos checa permissão no servidor e devolve vazio, dangerouslySetInnerHTML só com conteúdo do servidor, Valor aleatório sensível usa fonte criptográfica, Validação sempre no servidor (+3 more)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.32
Nodes (4): center_of(), current_center_of(), mouse(), wait_until()

### Community 275 - "app_frontend_routes"
Cohesion: 0.08
Nodes (23): TWO_FACTOR_SETUP_PAGES, ERROR_SUGGESTIONS, useErrorSuggestions(), useFocusOnPageChange(), useGoBack(), useAdminRowActions(), AdminsEditProps, ResetTwoFactorButtonProps (+15 more)

### Community 276 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 278 - "Drawer.tsx"
Cohesion: 0.09
Nodes (23): ScaleFade(), offsetFor(), SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+15 more)

### Community 279 - "react"
Cohesion: 0.16
Nodes (13): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, Input(), InputProps, input, FieldEntry() (+5 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "ActivityFeed.tsx"
Cohesion: 0.21
Nodes (11): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+3 more)

### Community 283 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.12
Nodes (18): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, AppVersion (selo), PanelLayout (+10 more)

### Community 284 - "tailwind-variants"
Cohesion: 0.31
Nodes (6): SkeletonProps, skeleton, Spinner(), SpinnerProps, spinner, tailwind-variants

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "AuditEventFilters.tsx"
Cohesion: 0.31
Nodes (5): MultiSelect(), AuditEventFilters(), AuditEventFiltersProps, AuditActor, actors

### Community 322 - "i18next"
Cohesion: 0.33
Nodes (6): ptBR, i18next, CustomTypeOptions, docs/bugs/i18n-and-data-validation.md, Gotcha: valor novo de enum exige atualizar todos os mapeamentos, Convenção: i18next com chave literal, sem sintaxe de seletor

### Community 324 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 325 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 326 - "zod"
Cohesion: 0.47
Nodes (4): ProfileShowFormValues, profileShowSchema, zod@^4.6.7, zod

### Community 328 - "lucide-react"
Cohesion: 0.09
Nodes (27): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, StaggerElement, StaggerGroup() (+19 more)

### Community 330 - "v0.14.0-preview: Fundo do painel e vidro"
Cohesion: 0.20
Nodes (10): PageHeader, Cabeçalho do Painel: saudação, data, logins com falha, Novo admin, v0.11.0-preview: Cabeçalho de página, v0.12.0-preview: Fundo animado no cabeçalho, v0.14.0-preview: Fundo do painel e vidro, Correção: sombra de cartões/popovers no tema escuro, Fundo animado do cabeçalho (aurora, grão, fitas) e ação condensada na barra, Fitas de luz e aurora de três cores nos cabeçalhos (+2 more)

### Community 333 - "Badge"
Cohesion: 0.23
Nodes (10): Badge(), BadgeProps, badge, DataTableColumn, DataTableSort, UseDataTableOptions, DemoRow, at() (+2 more)

### Community 334 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.40
Nodes (5): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (16): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+8 more)

### Community 340 - "app/frontend/test/setup.ts"
Cohesion: 0.22
Nodes (9): CommandPalette.test.tsx, admin_command_palette_spec.rb, admin_scene_background_spec.rb, prism.test.tsx, ribbons.ts, app/frontend/test/setup.ts, jsdom sem HTMLCanvasElement.getContext (stub 2d), jsdom sem scrollIntoView; portal Radix não zera body (+1 more)

### Community 341 - "PanelLayout.tsx"
Cohesion: 0.13
Nodes (15): Layout recebe titleKey (chave de I18n tipada) em vez de title, PanelLayout(), useFlashToast(), usePanelLayout(), Toast(), ToastProvider(), ToastProps, toast (+7 more)

### Community 344 - "Ciclo de vida do Inertia exige system spec"
Cohesion: 0.22
Nodes (9): PanelLayout.tsx, admin_keyboard_navigation_spec.rb, admin_persistent_layout_spec.rb, docs/bugs/code-structure.md, click_button não acha botão só com aria-label, Espera por debounce precisa de wait: explícito no CI, react/prop-types confunde variável local props, Ciclo de vida do Inertia exige system spec (+1 more)

### Community 345 - "Permission"
Cohesion: 0.12
Nodes (7): Permission, Role, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with()

### Community 346 - "Changelog: Não lançado"
Cohesion: 0.28
Nodes (9): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, unreleased.md acumula e esvazia ao fechar versão, Regra: PR com mudança visível ganha entrada em unreleased.md, websocket-driver, Changelog: Não lançado, v0.16.0-preview: Cabeçalho do Painel, Corrigido: borda da busca da barra lateral, Checklist: bugs e changelog (+1 more)

### Community 350 - "auditEventTypes.ts"
Cohesion: 0.28
Nodes (10): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+2 more)

### Community 353 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 355 - "SegmentedControl.tsx"
Cohesion: 0.35
Nodes (7): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator()

### Community 356 - ".call"
Cohesion: 0.33
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 357 - "Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)"
Cohesion: 0.22
Nodes (10): Trocar de página leva foco ao main, v0.17.0-preview: cursor personalizado (#152), AdminsController, AuthLayout, PanelLayout, SharedProps, Cursor personalizado de ponto e anel (só painel), usePage().props.flash sempre undefined; flash é campo da página (#39) (+2 more)

### Community 358 - "PanelLayout.test.tsx"
Cohesion: 0.17
Nodes (5): defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }, { routerPatchMock, routerDeleteMock }

### Community 362 - "CustomCursor.test.tsx"
Cohesion: 0.22
Nodes (3): NATIVE_CURSOR_HIDDEN_ATTRIBUTE, FINE, mockMedia()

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
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.36
Nodes (6): keyboard(), open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

### Community 372 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 374 - "Tooltip do botão da sidebar preso ou reabrindo em flash (#71)"
Cohesion: 0.50
Nodes (4): Sidebar, SidebarItem, Tooltip, Tooltip do botão da sidebar preso ou reabrindo em flash (#71)

### Community 375 - "Admins/Edit.test.tsx"
Cohesion: 0.22
Nodes (6): renderDialog(), { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 376 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)"
Cohesion: 0.22
Nodes (8): AdminPanel::SessionsController, app/frontend/assets, InertiaExampleController, spec/requests/root_spec.rb, Namespace Admin:: colidia com o model Admin (#28), namespace com as: prefixa admin_ antes do nome do helper (#39), Remoção do scaffold não incluiu assets estáticos (#57), Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)

### Community 377 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 378 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 379 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 382 - "useRowDrawer"
Cohesion: 0.29
Nodes (3): useRowDrawer(), Row, rows

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 386 - "DataTable.test.tsx"
Cohesion: 0.29
Nodes (7): columns, desktopTable(), firstRow(), renderTable(), Row, rows, Drawer de detalhe da DataTable repetia a primeira coluna (#81)

### Community 387 - "v0.21.0-preview: Busca de registros na paleta"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 388 - "Chromium headless sem mouse; fine_pointer: true"
Cohesion: 0.29
Nodes (7): admin_custom_cursor_spec.rb, docs/bugs/testing-and-tooling.md, spec/support/rack_attack.rb, Chromium headless sem mouse; fine_pointer: true, cache_store null_store torna rack-attack no-op nos testes, Cache do Rack::Attack zerado antes de cada exemplo, Spec de rate limit congela o relógio no começo da janela

### Community 389 - "Helpers de system spec (browser_helpers)"
Cohesion: 0.29
Nodes (7): admin_login_flow_spec.rb, spec/support/browser_helpers.rb, browser_helpers_spec.rb, spec/rails_helper.rb, Helpers de system spec (browser_helpers), Opção do Cuprite vai em driven_by options, não register_driver, Login de system spec espera SIGN_IN_WAIT; CPU lenta só fora do CI

### Community 390 - "DeleteAdminDialog.tsx"
Cohesion: 0.48
Nodes (4): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema

### Community 391 - "ActivityFeed.test.tsx"
Cohesion: 0.38
Nodes (5): activity(), event(), openFilters(), openTypeFilter(), { routerReloadMock }

### Community 393 - "CSS novo com ?raw entra em test.css.include"
Cohesion: 0.33
Nodes (6): styles/cursor.css, CSS novo com ?raw entra em test.css.include, cleanup global em afterEach do Testing Library, Vitest devolve string vazia para import .css (test.css.include), tokens.test.ts, vite.config.ts

### Community 394 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 403 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.40
Nodes (5): admin_tabs_and_segmented_spec.rb, jsdom não calcula layout (offsetLeft/Width = 0), Radix RadioGroup/Tabs: seta precisa estar pressionada (hold_key), System spec de posição pós-transição não usa sleep fixo, useSlidingIndicator

### Community 408 - "Roles/Edit.test.tsx"
Cohesion: 0.40
Nodes (3): permissions, role, { routerPatchMock }

### Community 409 - "PageHeader.types.ts"
Cohesion: 0.50
Nodes (3): PageHeaderMetric, PageHeaderProps, PageHeaderVariant

### Community 418 - "StoreSetting"
Cohesion: 0.67
Nodes (3): StoreSetting, attach reidentifica content_type; use identify: false, Dublê parcial de has_one_attached falha; anexe arquivo real

## Knowledge Gaps
- **412 isolated node(s):** `CommandPalette.test.tsx`, `admin_command_palette_spec.rb`, `admin_scene_background_spec.rb`, `prism.test.tsx`, `ribbons.ts` (+407 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1418 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **239 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `eslint.config.mjs`, `Label`, `inertia.tsx`, `Reformulação do painel admin: plano de implementação`, `vitest`, `Backend Conventions`, `QuickActions.tsx`, `DESIGN.md`, `app_frontend_routes`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `ActivityFeed.tsx`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `useMotionDisabled`, `Tooltip.tsx`, `docs/bugs/accessibility.md`, `ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app`, `GlassEntry.tsx`, `ADR 0021 RBAC role and permission model`, `no-hardcoded-palette.test.ts`, `pr-self-review skill`, `DataTable.tsx`, `Card`, `Popover.tsx`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `lucide-react`, `ref_entrypoints_application_css_raw`, `Bugs: estrutura de código`, `docs/adr/README.md - Índice de ADRs`, `Timeline.tsx`, `PanelLayout.tsx`, `auditEventColumns.tsx`, `Changelog: Não lançado`, `testing`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `fonts.test.ts`, `Topbar.tsx`, `adminNavigation.ts`, `Tooltip do botão da sidebar preso ou reabrindo em flash (#71)`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **What connects `CommandPalette.test.tsx`, `admin_command_palette_spec.rb`, `admin_scene_background_spec.rb` to the rest of the system?**
  _412 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `eslint.config.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09956709956709957 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ErrorPage.tsx`, `DataTable.test.tsx`, `inertia.tsx`, `Sidebar.test.tsx`, `ActivityFeed.test.tsx`, `QuickActions.tsx`, `DESIGN.md`, `package.json`, `UserMenu.tsx`, `Avatar.tsx`, `app_frontend_routes`, `docs/environment-setup.md`, `Drawer.tsx`, `react`, `DateRangePicker.tsx`, `Roles/Edit.test.tsx`, `navigation.types.ts`, `ErrorPage.tsx`, `tailwind-variants`, `useMotionDisabled`, `FilterPopover.test.tsx`, `persistentLayout.test.tsx`, `Dashboard/Show.test.tsx`, `vite.config.ts`, `CommandPalette.tsx`, `prism.test.tsx`, `interactiveEntries.test.tsx`, `GradientBlob.test.tsx`, `GlassEntry.tsx`, `Convenções de frontend (React/TypeScript)`, `no-hardcoded-palette.test.ts`, `NavigationProgress.tsx`, `DataTable.tsx`, `useSidebarState.ts`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `StatCard.tsx`, `Card`, `AuditEventFilters.tsx`, `dataEffects.test.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `ref_entrypoints_application_css_raw`, `lucide-react`, `DesignSystemGallery.tsx`, `Admins/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `PanelLayout.tsx`, `LightRibbons.tsx`, `auditEventColumns.tsx`, `auditEventTypes.ts`, `PanelLayout.test.tsx`, `fonts.test.ts`, `CustomCursor.test.tsx`, `Topbar.tsx`, `usePasswordGenerator.ts`, `useFocusOnPageChange.test.tsx`, `adminNavigation.ts`, `Separator.tsx`, `Admins/Edit.test.tsx`, `useRowDrawer`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `Label` be split into smaller, more focused modules?**
  _Cohesion score 0.1013277428371768 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ErrorPage.tsx`, `Label`, `inertia.tsx`, `Sidebar.test.tsx`, `SkipLink.tsx`, `vitest`, `QuickActions.tsx`, `UserMenu.tsx`, `app_frontend_routes`, `dependencies`, `Drawer.tsx`, `DateRangePicker.tsx`, `PageHeader.types.ts`, `ActivityFeed.tsx`, `ErrorPage.tsx`, `useMotionDisabled`, `tailwind-variants`, `Tooltip.tsx`, `FilterPopover.test.tsx`, `persistentLayout.test.tsx`, `vite.config.ts`, `CommandPalette.tsx`, `prism.test.tsx`, `interactiveEntries.test.tsx`, `NavigationProgress.tsx`, `DataTable.tsx`, `Button.tsx`, `useSidebarState.ts`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `StatCard.tsx`, `records.ts`, `Card`, `react-hook-form`, `Popover.tsx`, `dataEffects.test.tsx`, `Select.tsx`, `useAuditEventFilters.ts`, `useTheme.ts`, `useTwoFactorRecoveryCodes.ts`, `lucide-react`, `Badge`, `Admins/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `DesignSystemGallery.tsx`, `PanelLayout.tsx`, `LightRibbons.tsx`, `SegmentedControl.tsx`, `Checkbox`, `Topbar.tsx`, `usePasswordGenerator.ts`, `useFocusOnPageChange.test.tsx`, `react-i18next`, `Separator.tsx`, `Banner.tsx`, `useRowDrawer`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._