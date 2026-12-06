# Graph Report - ecommerce-inertia-ruby  (2026-12-06)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3931 nodes · 8495 edges · 391 communities (184 shown, 207 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 207 edges (avg confidence: 0.71)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `30b111af`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- eslint.config.mjs
- ErrorPage.tsx
- customCursorEntry.test.tsx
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
- useDisableTwoFactorForm.ts
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- Bugs: i18n e validação de dado
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- v0.23.0-preview: Páginas 404 e 403
- Specs de login feito à mão caíam no CI: só sign_in_as_admin tinha o prazo largo
- DateRangePicker.tsx
- ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste
- navigation.types.ts
- .call
- ErrorPage.tsx
- CustomCursor.tsx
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
- v0.24.0-preview: Páginas 500 e sessão expirada
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- react-i18next
- .mcp.json
- Magnetic.tsx
- Card.test.tsx
- useRolesEditForm.ts
- production
- useCommandPaletteBody.ts
- setup.ts
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- tailwind-variants
- Card
- react-hook-form
- Admins/Edit.types.ts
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
- usePrismScene.ts
- Admins/Index.tsx
- Sparkline.tsx
- Timeline.tsx
- Tabs.tsx
- ADR 0054 - Releases versionadas e tags git
- updates
- Reformulação do painel admin: funcionalidades pendentes
- LightRibbons.tsx
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- SwitchEntry.tsx
- admin_shortcut_preferences_spec.rb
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
- CHANGELOG.md (índice de versões)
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
- v0.22.0-preview: Telas de acesso
- call
- call
- admin_credentials.rb
- Tooltip.tsx
- GradientBlob.test.tsx
- GlassEntry.tsx
- v0.19.0-preview: Atalhos de teclado
- skill close-step
- useSidebarState.ts
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- graphify_sync_docs_test.py
- ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação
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
- react
- AdminPanel::SearchesController
- react-i18next
- AdminPanel::RolesController
- 0027 - Ícones agrupados em `components/shared/icons/`
- disable_two_factor
- AdminPanel::TwoFactorsController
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
- 500 via config.exceptions_app e ErrorsController sem auth, sessão ou banco
- roles
- admin_custom_cursor_spec.rb
- AdminPanel::TwoFactorAuthenticationsController
- @inertiajs/react
- ActivityFeed
- ConfirmDialog.tsx
- Label
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- ActivityFeed.tsx
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- Spinner.tsx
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
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- lucide-react
- AdminPanel::ErrorPages
- SkipLink em layout com navegação
- InertiaHelpers
- Badge
- Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- attributes
- E-mail longo no feed de atividade estourava a largura do Painel no celular (#115)
- PanelLayout.tsx
- Contraste sobre vidro no pior caso, com fallback sólido
- Linha divisória do drawer mobile parava antes do botão de fechar (#69)
- Permission
- Select (Radix) uncontrolled to controlled por falta de defaultValues (#48)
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
- Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- Ordenação por nome só aplicava a direção na segunda coluna (#81)
- 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- Separator.tsx
- rake.rb
- Tooltip do botão da sidebar preso ou reabrindo em flash (#71)
- Scaffold do Inertia Rails nunca removido; root_url dependia dele (#41)
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- request.get? sozinho trata HEAD como mutação (#51)
- ErrorsController
- admin_error_pages_spec.rb
- on
- v0.21.0-preview: Busca de registros na paleta
- Trocar o papel de um admin não gerava nenhum registro de auditoria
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
9. `testing` - 73 edges
10. `@testing-library/user-event` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Decisão` --references--> `AuditEvent`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/audit_event.rb
- `Consequências` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Contexto` --references--> `Admin`  [INFERRED]
  docs/adr/0041-admin-account-deletion.md → app/models/admin.rb
- `Decisão` --references--> `useSidebarState()`  [INFERRED]
  docs/adr/0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md → app/frontend/hooks/useSidebarState.ts
- `Consequências` --references--> `usePasswordGenerator()`  [INFERRED]
  docs/adr/0029-component-local-state-extracted-to-sibling-hook.md → app/frontend/components/shared/password-generator/usePasswordGenerator.ts

## Import Cycles
- None detected.

## Communities (391 total, 207 thin omitted)

### Community 0 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 1 - "ErrorPage.tsx"
Cohesion: 0.19
Nodes (10): ErrorCode(), ErrorMeta(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, ErrorPageSuggestion, errorPage, useAutoFocus() (+2 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.18
Nodes (13): MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch(), SidebarSearchProps (+5 more)

### Community 5 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.11
Nodes (18): ADR 0015 - Organização de registro de bugs e changelog, bin/rails db:seed, v0.2.0-preview: Autenticação do admin, Bloqueio de conta após 5 tentativas, 15 min, Eventos password_verified/login_succeeded/reauthentication_failed, Log de auditoria de eventos de negócio, Correção: verificação de 2FA respeita bloqueio de conta, Correção: desativar 2FA com senha errada conta no limite (+10 more)

### Community 6 - "ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página"
Cohesion: 0.11
Nodes (19): ADR 0013, ADR 0039 - Admin session expiration, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, AuthLayout, Nenhuma tela de acesso exibe o e-mail da conta (+11 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.12
Nodes (18): CommandPalette, ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara (+10 more)

### Community 9 - "QuickActions.tsx"
Cohesion: 0.05
Nodes (56): KeyboardShortcuts(), QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, ShortcutHint(), ShortcutHintProps (+48 more)

### Community 10 - "DESIGN.md"
Cohesion: 0.04
Nodes (74): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, ScaleFade, SlideFade, Acessibilidade é baseline obrigatório (+66 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "useDisableTwoFactorForm.ts"
Cohesion: 0.21
Nodes (6): DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm(), TwoFactorNewFormValues, twoFactorNewSchema, { routerPatchMock, routerDeleteMock }

### Community 14 - "UserMenu.tsx"
Cohesion: 0.16
Nodes (21): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuLabelProps (+13 more)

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
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1, react@^19.3.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.10
Nodes (28): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API), CLI standalone do Claude Code (+20 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.14
Nodes (8): AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search, AuditEvents::Search::Result, Um event_type de AuditEvent por fato

### Community 22 - "v0.23.0-preview: Páginas 404 e 403"
Cohesion: 0.18
Nodes (13): v0.23.0-preview: Páginas 404 e 403, Página 403 mostra a chave da permissão exigida e não revela existência do registro, Página 404 do painel no visual novo, com numeral em gradiente e telas sugeridas por permissão, Permissão negada deixa de redirecionar ao dashboard e mostra a página 403, Título da página de erro recebe foco; movimento reduzido para o numeral; status HTTP real, Concern AdminPanel::ErrorPages, ErrorsController, rota catch-all /admin/* e primitivo Parallax, Manutenção: specs de login à mão esperam o prazo largo (submit_login_form), Manutenção: spec de limite de buscas congela o relógio; specs de rotas conferem a página 404 (+5 more)

### Community 23 - "Specs de login feito à mão caíam no CI: só sign_in_as_admin tinha o prazo largo"
Cohesion: 0.08
Nodes (27): Opções do Cuprite nunca valiam: driven_by re-registra o driver; Chromium frio estourava 10s do Ferrum, Login nos system specs estourava os 2s do Capybara com a cena WebGL, Specs de login feito à mão caíam no CI: só sign_in_as_admin tinha o prazo largo, Exemplo de CPU lenta estourava o timeout de 5s dos comandos do navegador, docs/bugs/testing-and-tooling.md, Cuprite espera até 30s por comando (antes 5s); exemplo de CPU lenta devolve limite a 1x, Capybara (prazo padrão de 2s), Cuprite (timeout: 30) (+19 more)

### Community 24 - "DateRangePicker.tsx"
Cohesion: 0.19
Nodes (10): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+2 more)

### Community 25 - "ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste"
Cohesion: 0.16
Nodes (16): ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste, ADR 0050 - Galeria de design disponível também em produção, Entrada 'Páginas de erro' na galeria de design, Galeria de design renderiza componentes reais, docs/adapting-to-a-new-niche.md, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050) (+8 more)

### Community 26 - "navigation.types.ts"
Cohesion: 0.14
Nodes (18): MobileNavProps, SidebarNavProps, SidebarAccount, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf() (+10 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "ErrorPage.tsx"
Cohesion: 0.15
Nodes (14): ErrorPage(), ErrorScreen(), errorScreen, useErrorSuggestions(), useGoBack(), useReload(), ErrorPageEntry(), ErrorsForbidden() (+6 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.09
Nodes (18): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, useMediaQuery() (+10 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "vite.config.ts"
Cohesion: 0.15
Nodes (12): styles/cursor.css, CSS novo com ?raw entra em test.css.include, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version (+4 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::AdminsController, Admin, ChangeReasonRequired, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências, Contexto (+2 more)

### Community 33 - "Current"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, ApplicationController, AdminPanel, AdminPanel::RequireTwoFactor, InertiaController (+1 more)

### Community 34 - "docs/bugs/accessibility.md"
Cohesion: 0.10
Nodes (16): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Bug: Dialog sem aria-describedby (#56), Bug: Drawer de detalhe não devolvia o foco (#139), Bug: html sem atributo lang (#56) (+8 more)

### Community 35 - "CommandPalette.tsx"
Cohesion: 0.13
Nodes (19): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), ScaleFade() (+11 more)

### Community 36 - "prism.test.tsx"
Cohesion: 0.21
Nodes (5): SceneBackground(), canvas(), FakeGl, host(), originalGetContext

### Community 37 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app"
Cohesion: 0.20
Nodes (16): AdminPanel::BaseController, AdminPanel::ErrorPages, ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app, 403 mostra só a chave da permissão e vem antes da busca do registro, Rota catch-all sob /admin renderiza o 404 e herda a autenticação, Destino do login vem do Referer só se for caminho do próprio painel, Em produção, páginas de erro sem detalhe técnico (só request_id no 500), request_id como código do erro copiável e no log (+8 more)

### Community 40 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 41 - "PasswordEditForm.tsx"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 42 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.04
Nodes (38): BarActionContext, PageHeader, SceneBackground, ADR 0018 - js-routes typed path helpers, ADR 0019 - Frontend component hierarchy and file organization, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext) (+30 more)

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
Cohesion: 0.14
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 47 - "DataTable.tsx"
Cohesion: 0.16
Nodes (9): dataTable, useRowDrawer(), SkeletonProps, skeleton, isRowActivation(), isRowKeyActivation(), Row, rows (+1 more)

### Community 48 - "v0.24.0-preview: Páginas 500 e sessão expirada"
Cohesion: 0.30
Nodes (12): v0.24.0-preview: Páginas 500 e sessão expirada, Erro 500 deixa de usar página estática e usa a página do painel, Página 500 em tela cheia com código de erro copiável e sem expor mensagem/exceção/caminho, Página de sessão expirada (CSRF vencido) com Entrar de novo e retorno ao destino do painel, AdminPanel::ErrorPages, ErrorMeta, ErrorsController, ErrorScreen (+4 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.18
Nodes (11): ADR 0021 - permissoes no backend, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, Dado de bootstrap em db/seeds.rb idempotente, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+3 more)

### Community 52 - "react-i18next"
Cohesion: 0.10
Nodes (26): Button(), FormField(), DeleteAdminDialog(), useDeleteAdminForm(), DataTableEntry(), DemoRow, DialogEntry(), DrawerEntry() (+18 more)

### Community 53 - ".mcp.json"
Cohesion: 0.12
Nodes (19): ADR 0011: Tidewave MCP for debugging, Playwright/Chrome DevTools MCP: --executable-path chromium e --no-sandbox, headed, MCP servers: configuração do .mcp.json, MCP GitHub via Docker com GITHUB_PAT, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave, Rails Dev MCP tentado e descartado (bug na gem com fast-mcp), Tidewave: endpoint /tidewave/mcp, só conecta com bin/dev rodando, toolbar mantida, GITHUB_PERSONAL_ACCESS_TOKEN (+11 more)

### Community 54 - "Magnetic.tsx"
Cohesion: 0.10
Nodes (25): GlowSurface(), follow(), GlowSurfaceProps, Magnetic(), pull(), MagneticProps, Parallax(), ParallaxProps (+17 more)

### Community 55 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 56 - "useRolesEditForm.ts"
Cohesion: 0.16
Nodes (12): AdminToEdit, RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, 0025 - Tipo de prop de página em arquivo próprio, página só compõe (+4 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.06
Nodes (40): CommandPaletteBodyGroup, CommandPaletteBodyProps, Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody() (+32 more)

### Community 59 - "setup.ts"
Cohesion: 0.20
Nodes (7): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ResizeObserverStub, jsdom sem HTMLCanvasElement.getContext, jsdom sem scrollIntoView; portal Radix não zera body, Testing Library cleanup global em test/setup.ts, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 60 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, auditEventTypes, getAuditEventDescription, useAuditEventFilters

### Community 61 - "tailwind-variants"
Cohesion: 0.28
Nodes (7): Dialog(), DialogProps, dialogContent, dialogOverlay, DropdownMenuItemProps, dropdownMenuItem, tailwind-variants

### Community 62 - "Card"
Cohesion: 0.09
Nodes (36): PageHeader(), pageHeader, useBarAction(), withPanelLayout(), deltaTone, StatCard(), directionOffset, Reveal() (+28 more)

### Community 63 - "react-hook-form"
Cohesion: 0.13
Nodes (17): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FormFieldProps, FileDropzoneEntry() (+9 more)

### Community 64 - "Admins/Edit.types.ts"
Cohesion: 0.48
Nodes (4): AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.15
Nodes (16): FieldError(), FieldErrorProps, fieldError, Select(), SelectOption, SelectProps, selectContent, selectItem (+8 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "command_merge"
Cohesion: 0.13
Nodes (8): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, name, on, pull_request, push, branches, CI bloqueia PR com doc sem extração; versão do graphify fixada

### Community 69 - "useTheme.ts"
Cohesion: 0.08
Nodes (36): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+28 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.12
Nodes (20): DESIGN.md, ADR 0030 - Store settings logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear (+12 more)

### Community 72 - "ADR 0022 Test environment credentials committed"
Cohesion: 0.17
Nodes (7): ADR 0022 Test environment credentials committed, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, require_two_factor_spec, Require 2FA blocks viewing

### Community 73 - "Bugs: estrutura de código"
Cohesion: 0.22
Nodes (9): AdminPanel::SessionsController, DESIGN.md, SidebarNav, Namespace Admin:: colidia com o model Admin (#28), Cartões do tema escuro usavam a sombra do tema claro (--shadow-card em @theme) (#146), Cartão mobile da DataTable aninhava div dentro de p (#81), Bugs: estrutura de código, namespace com as: prefixa admin_ antes do nome do helper (#39) (+1 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - ".update"
Cohesion: 0.18
Nodes (3): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting

### Community 76 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.05
Nodes (60): Adapting to a new niche, docs/roadmap/admin-redesign-pending-features.md, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope (+52 more)

### Community 77 - "usePrismScene.ts"
Cohesion: 0.27
Nodes (7): readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 78 - "Admins/Index.tsx"
Cohesion: 0.05
Nodes (48): aria-sort=none em coluna ordenável, Pagination(), PaginationProps, ButtonProps, button, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell (+40 more)

### Community 79 - "Sparkline.tsx"
Cohesion: 0.12
Nodes (14): StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone, toneClass, useIsVisible() (+6 more)

### Community 80 - "Timeline.tsx"
Cohesion: 0.17
Nodes (13): dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps, DayGroup, dayKey(), DayRelation (+5 more)

### Community 81 - "Tabs.tsx"
Cohesion: 0.20
Nodes (18): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+10 more)

### Community 82 - "ADR 0054 - Releases versionadas e tags git"
Cohesion: 0.13
Nodes (21): ADR 0054 - Releases versionadas e tags git, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro), System specs com marcação fine_pointer: true (Chromium headless sem apontador) (+13 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Reformulação do painel admin: funcionalidades pendentes"
Cohesion: 0.08
Nodes (30): ActivityFeed, ADR 0010: Security practices as baseline, ADR 0041 - Auditoria de evento sem admin, ADR 0042 - owner imutavel, generatePassword(), GeneratePasswordOptions, AuditEventFilters, generatePassword (+22 more)

### Community 85 - "LightRibbons.tsx"
Cohesion: 0.11
Nodes (17): LightRibbons(), LightRibbonsProps, Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer(), drawRibbons() (+9 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "SwitchEntry.tsx"
Cohesion: 0.36
Nodes (6): Switch(), SwitchProps, switchRoot, switchThumb, states, SwitchEntry()

### Community 91 - "CommandPaletteBody.tsx"
Cohesion: 0.22
Nodes (9): CommandPaletteBody(), CommandPaletteBodyOption, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup, CommandPaletteOption(), CommandPaletteOptionProps (+1 more)

### Community 92 - "Telas de erro (seção 14): 404, 403, 500, sessão expirada"
Cohesion: 0.24
Nodes (10): v0.23.0-preview: páginas 404 e 403 (#158), Entrada da página 500 na galeria de design, ErrorsController, ErrorScreen, Erro 403: mostra a chave da permissão, nunca revela se o registro existe, Erro 404: no painel, com sugestões de telas, Erro 500: tela cheia, request_id copiável, Tentar de novo, Em produção nenhuma página de erro mostra detalhe técnico além do código (+2 more)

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
Nodes (37): Show.test.tsx (DesignSystem), FileDropzone, PasswordsMailer, StoreSetting, AdminAuthentication::VerifyTwoFactorCode, Trocar de página leva foco ao main, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec (+29 more)

### Community 98 - "i18n"
Cohesion: 0.20
Nodes (9): ADR 0014 pt-BR default locale and I18n content separation, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Telas de login, 2FA e reset de senha (Zod + RHF + i18next) (+1 more)

### Community 100 - "v0.1.0-preview: Fundação do projeto e identidade do admin"
Cohesion: 0.22
Nodes (9): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+1 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "CHANGELOG.md (índice de versões)"
Cohesion: 0.20
Nodes (11): v0.15.0-preview: fundo 3D Prisma (#147), v0.17.0-preview: cursor personalizado (#152), v0.20.0-preview: paleta de comandos ⌘K (#155), v0.22.0-preview: telas de acesso (#157), CHANGELOG.md (índice de versões), docs/changelog/unreleased.md, SceneBackground, usePrismScene (+3 more)

### Community 105 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "graphify-sync-docs"
Cohesion: 0.14
Nodes (37): ADR 0043 - Grafo de conhecimento com graphify versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, graphify-extractor agent, graphify-out/cache/semantic, Grafo de conhecimento graphify versionado, MCP server e CI, Regra: consultar o grafo antes de mudança não trivial, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote (+29 more)

### Community 108 - "Topbar.tsx"
Cohesion: 0.24
Nodes (8): Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 131 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.12
Nodes (19): Specs do cursor falhavam na suíte completa: flags do Chromium só valem na primeira sessão, `params: { chave: [] }` chega no controller como [""], Array vazio via router.reload (Inertia, GET) nunca chegava nos params do Rails, Teste da galeria de design estourava o limite de 5s só na suíte completa, `markdownlint` falso positivo de heading duplicado no template de docs/bugs, `window.matchMedia` ausente no jsdom quebrava testes com Popover, `react/prop-types` falso positivo com usePage().props desestruturado, Throttle de login do Rack::Attack acumulava entre system specs (Retry later) (+11 more)

### Community 132 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 134 - "Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco"
Cohesion: 0.12
Nodes (13): ErrorPage, ErrorScreen, Parallax, AdminPanel, Erro do painel vira página Inertia (AdminPanel::ErrorPages), Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco, errors_controller.rb, Copiar via useCopyToClipboard e erro em tela cheia via ErrorScreen (+5 more)

### Community 135 - "vitest"
Cohesion: 0.05
Nodes (27): options, { visitMock, pageProps }, sections, defaultProps, options, mockMobileViewport(), options, admin (+19 more)

### Community 143 - "Avatar.tsx"
Cohesion: 0.35
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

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
Cohesion: 0.06
Nodes (34): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+26 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "skill close-step"
Cohesion: 0.25
Nodes (8): skill close-step, close-step: esperar checks aparecerem e terminarem (gh pr checks --watch responde cedo demais), close-step: merge squash e limpeza de branches (gh api DELETE evita pre-push), close-step: corpo do PR com Resumo, Arquivos, Bug, Changelog, Verificações, close-step: passo 1 antes do commit (graphify pending vazio, próximo número de PR, confirmar mensagem), Gotcha: pre-push barrado se investiga, nunca pular o hook; estado compartilhado entre testes, docs/bugs/testing-and-tooling.md, skill pr-self-review

### Community 180 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 194 - "ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação"
Cohesion: 0.47
Nodes (5): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), Teste de navegador é system spec, não Playwright Test, Pendente: Playwright como dependência de dev em testes reais, Conta de verificação no navegador (Playwright MCP)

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
Cohesion: 0.15
Nodes (14): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, Checkbox() (+6 more)

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 239 - "react"
Cohesion: 0.07
Nodes (19): FormSectionProps, PageHeaderMetric, PageHeaderProps, PageHeaderVariant, StaggerElement, StaggerItemEffect, StaggerItemElement, adminsLayout (+11 more)

### Community 241 - "react-i18next"
Cohesion: 0.09
Nodes (38): Skeleton(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+30 more)

### Community 242 - "AdminPanel::RolesController"
Cohesion: 0.21
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 243 - "0027 - Ícones agrupados em `components/shared/icons/`"
Cohesion: 0.33
Nodes (5): 0027 - Ícones agrupados em `components/shared/icons/`, Consequências, Contexto, Decisão, Status

### Community 244 - "disable_two_factor"
Cohesion: 0.12
Nodes (12): ADR 0014 - Locale padrão e separação de conteúdo, desc de rake task nunca usa I18n.t, Bug: descrições das rake tasks de admin como Translation missing, disable_two_factor, admin, description, not_enabled, not_found (+4 more)

### Community 245 - "AdminPanel::TwoFactorsController"
Cohesion: 0.18
Nodes (4): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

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

### Community 269 - "500 via config.exceptions_app e ErrorsController sem auth, sessão ou banco"
Cohesion: 0.40
Nodes (5): 500 via config.exceptions_app e ErrorsController sem auth, sessão ou banco, ExceptionsApp, Admin/Errors/InternalServerError, public/500.html, PR-20B páginas 500 e sessão expirada em tela cheia (em revisão)

### Community 271 - "admin_custom_cursor_spec.rb"
Cohesion: 0.32
Nodes (4): center_of(), current_center_of(), mouse(), wait_until()

### Community 275 - "@inertiajs/react"
Cohesion: 0.10
Nodes (15): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), adminNavigation, ERROR_SUGGESTIONS, quickActions, useFocusOnPageChange(), admin (+7 more)

### Community 276 - "ActivityFeed"
Cohesion: 0.60
Nodes (5): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), toTimestamp()

### Community 278 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 279 - "Label"
Cohesion: 0.10
Nodes (24): FormSection(), SaveBar(), SaveBarProps, Input(), InputProps, input, Label(), LabelProps (+16 more)

### Community 280 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 281 - "ActivityFeed.tsx"
Cohesion: 0.17
Nodes (12): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity() (+4 more)

### Community 283 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.10
Nodes (22): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, AppVersion (selo), PageHeader, PanelLayout, Cabeçalho do Painel: saudação, data, logins com falha, Novo admin, v0.10.0-preview: Barra superior com versão, v0.11.0-preview: Cabeçalho de página, v0.12.0-preview: Fundo animado no cabeçalho (+14 more)

### Community 284 - "Spinner.tsx"
Cohesion: 0.67
Nodes (3): Spinner(), SpinnerProps, spinner

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "AuditEventFilters.tsx"
Cohesion: 0.16
Nodes (12): MultiSelect(), MultiSelectOption, MultiSelectProps, Popover(), PopoverProps, popoverContent, popoverScrollArea, AuditEventFilters() (+4 more)

### Community 322 - "i18next"
Cohesion: 0.29
Nodes (5): ptBR, t, i18next, CustomTypeOptions, Convenção: i18next com chave literal, sem sintaxe de seletor

### Community 323 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.29
Nodes (6): jsdom não calcula layout (offsetLeft/Width = 0), Radix RadioGroup/Tabs: seta exige tecla pressionada (hold_key), System spec após transição não usa sleep fixo, box(), wait_until_aligned(), useSlidingIndicator

### Community 324 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 325 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 326 - "zod"
Cohesion: 0.09
Nodes (20): DeleteAdminFormValues, deleteAdminSchema, AdminsEditFormValues, adminsEditSchema, AdminsNewFormValues, adminsNewSchema, PasswordRequestFormValues, passwordRequestSchema (+12 more)

### Community 327 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.40
Nodes (5): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo

### Community 328 - "lucide-react"
Cohesion: 0.09
Nodes (22): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, ErrorAction(), Banner() (+14 more)

### Community 330 - "AdminPanel::ErrorPages"
Cohesion: 0.15
Nodes (6): AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel::ErrorPages

### Community 333 - "Badge"
Cohesion: 0.44
Nodes (5): Badge(), BadgeProps, badge, at(), TimelineEntry()

### Community 334 - "Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)"
Cohesion: 0.40
Nodes (5): Avatar, current_admin_json, UserMenu, Avatar com delayMs fixo atrasava iniciais sem foto (#68), Nome/sobrenome do admin logado não chegavam ao menu da conta nem ao avatar (#80)

### Community 339 - "attributes"
Cohesion: 0.12
Nodes (16): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+8 more)

### Community 341 - "PanelLayout.tsx"
Cohesion: 0.12
Nodes (16): PanelLayout(), offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast (+8 more)

### Community 344 - "Linha divisória do drawer mobile parava antes do botão de fechar (#69)"
Cohesion: 0.67
Nodes (3): MobileNav, SidebarBrand, Linha divisória do drawer mobile parava antes do botão de fechar (#69)

### Community 345 - "Permission"
Cohesion: 0.10
Nodes (7): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 346 - "Select (Radix) uncontrolled to controlled por falta de defaultValues (#48)"
Cohesion: 0.67
Nodes (3): New.test.tsx, useAdminsNewForm, Select (Radix) uncontrolled to controlled por falta de defaultValues (#48)

### Community 350 - "auditEventColumns.tsx"
Cohesion: 0.17
Nodes (20): FILTERABLE_EVENT_TYPES, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon() (+12 more)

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
Cohesion: 0.47
Nodes (6): AuthLayout, PanelLayout, SharedProps, usePage().props.flash sempre undefined; flash é campo da página (#39), Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107), PanelLayout não exibia flash de notice/alert (#48)

### Community 358 - "PanelLayout.test.tsx"
Cohesion: 0.18
Nodes (6): LoginFormValues, loginSchema, defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }

### Community 362 - "Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)"
Cohesion: 0.67
Nodes (3): SEARCH_DEBOUNCE_MS, useDataTable, Busca da DataTable: uma requisição e entrada de histórico por tecla (#116)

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

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.31
Nodes (7): Paleta de comandos: simular fetch e usar waitFor, keyboard(), open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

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

### Community 379 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 385 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 387 - "v0.21.0-preview: Busca de registros na paleta"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 390 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.40
Nodes (5): Trocar o papel de um admin não gerava nenhum registro de auditoria, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

## Knowledge Gaps
- **394 isolated node(s):** `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp` (+389 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1395 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **207 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `eslint.config.mjs`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `QuickActions.tsx`, `DESIGN.md`, `@inertiajs/react`, `Label`, `ADR 0049 - Galeria de design como rota própria do painel, só em dev e teste`, `CustomCursor.tsx`, `Tooltip.tsx`, `docs/bugs/accessibility.md`, `ADR 0058 - Páginas de erro do painel: rescue_from por tipo e exceptions_app`, `GlassEntry.tsx`, `ADR 0021 RBAC role and permission model`, `NavigationProgress.tsx`, `DataTable.tsx`, `setup.ts`, `Card`, `AuditEventFilters.tsx`, `ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `Bugs: estrutura de código`, `docs/adr/README.md - Índice de ADRs`, `Timeline.tsx`, `ADR 0054 - Releases versionadas e tags git`, `E-mail longo no feed de atividade estourava a largura do Painel no celular (#115)`, `Select (Radix) uncontrolled to controlled por falta de defaultValues (#48)`, `auditEventColumns.tsx`, `testing`, `Convenção afirmava layouts persistentes, mas PanelLayout/AuthLayout remontam (#107)`, `fonts.test.ts`, `Topbar.tsx`, `Tooltip do botão da sidebar preso ou reabrindo em flash (#71)`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **What connects `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker` to the rest of the system?**
  _394 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `eslint.config.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09956709956709957 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ErrorPage.tsx`, `customCursorEntry.test.tsx`, `Sidebar.test.tsx`, `QuickActions.tsx`, `DESIGN.md`, `package.json`, `useDisableTwoFactorForm.ts`, `UserMenu.tsx`, `Avatar.tsx`, `@inertiajs/react`, `ConfirmDialog.tsx`, `Label`, `DateRangePicker.tsx`, `ActivityFeed.tsx`, `navigation.types.ts`, `ErrorPage.tsx`, `CustomCursor.tsx`, `vite.config.ts`, `CommandPalette.tsx`, `prism.test.tsx`, `GradientBlob.test.tsx`, `GlassEntry.tsx`, `Convenções de frontend (React/TypeScript)`, `NavigationProgress.tsx`, `DataTable.tsx`, `react-i18next`, `useSidebarState.ts`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `setup.ts`, `Card`, `AuditEventFilters.tsx`, `Select.tsx`, `i18next`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `lucide-react`, `Admins/Index.tsx`, `Sparkline.tsx`, `Timeline.tsx`, `Tabs.tsx`, `Reformulação do painel admin: funcionalidades pendentes`, `PanelLayout.tsx`, `LightRibbons.tsx`, `auditEventColumns.tsx`, `PanelLayout.test.tsx`, `fonts.test.ts`, `Topbar.tsx`, `react`, `Separator.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ErrorPage.tsx`, `Sidebar.test.tsx`, `SkipLink.tsx`, `vitest`, `QuickActions.tsx`, `package.json`, `UserMenu.tsx`, `@inertiajs/react`, `dependencies`, `Label`, `DateRangePicker.tsx`, `ErrorPage.tsx`, `CustomCursor.tsx`, `Tooltip.tsx`, `CommandPalette.tsx`, `prism.test.tsx`, `NavigationProgress.tsx`, `DataTable.tsx`, `react-i18next`, `useSidebarState.ts`, `Magnetic.tsx`, `Card.test.tsx`, `useCommandPaletteBody.ts`, `tailwind-variants`, `Card`, `react-hook-form`, `AuditEventFilters.tsx`, `Select.tsx`, `useTwoFactorRecoveryCodes.ts`, `useAuditEventFilters.ts`, `useTheme.ts`, `lucide-react`, `usePrismScene.ts`, `Badge`, `Sparkline.tsx`, `Timeline.tsx`, `Admins/Index.tsx`, `Tabs.tsx`, `LightRibbons.tsx`, `PanelLayout.tsx`, `SwitchEntry.tsx`, `auditEventColumns.tsx`, `SegmentedControl.tsx`, `Checkbox`, `Topbar.tsx`, `react-i18next`, `Separator.tsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `v0.2.0-preview: Autenticação do admin` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._