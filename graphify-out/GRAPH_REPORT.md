# Graph Report - ecommerce-inertia-ruby  (2026-12-07)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4586 nodes · 9834 edges · 436 communities (210 shown, 226 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 229 edges (avg confidence: 0.69)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2fa67cda`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- Dashboard/Show.tsx
- SaveBar.test.tsx
- with
- Sidebar.test.tsx
- v0.2.0-preview: Autenticação do admin
- shortcuts.ts
- cable
- ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha
- eslint.config.mjs
- ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- package.json
- admin_routes_spec
- Convenções de frontend (React/TypeScript)
- UserMenu.tsx
- ADR 0053 - PanelLayout como layout persistente do Inertia
- steps
- ADR 0010
- zod
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- DESIGN.md
- browser_helpers_spec.rb
- Reformulação do painel admin: funcionalidades pendentes
- useMotionDisabled
- ErrorPage.tsx
- .call
- docs/bugs/testing-and-tooling.md
- CustomCursor.tsx
- compilerOptions
- CommandPalette.test.tsx
- Admin
- AdminPanel::TwoFactorsController
- ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor
- Animação sempre por primitivo de components/motion
- ADR 0013 - Autenticação de admin e audit logging
- AdminPanel::RolesController
- deploy.yml
- PanelLayout.test.tsx
- PanelLayout.tsx
- Avatar.tsx
- prism.test.tsx
- workers
- FilterPopover.tsx
- ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção
- Scaffold do Inertia Rails nunca removido, root_url dependia dele
- Reformulação do painel admin: plano de implementação
- Tooltip.tsx
- AdminPanel::PasswordsController
- useSidebarState.ts
- Timeline.tsx
- Estados de carregamento seguem DESIGN.md seção 9
- RoleDraft
- Card.test.tsx
- records.ts
- production
- useCommandPaletteBody.ts
- CommandPaletteBody.tsx
- Registro de bugs (README)
- two_factors
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
- Popover.tsx
- AdminPanel::AdminsController
- cache.yml
- Roles/Index.test.tsx
- useTwoFactorRecoveryCodes.ts
- command_merge
- useTheme.ts
- compilerOptions
- AdminPanel::Authentication
- AdminPanel::AdminDraftsController
- DesignSystemGallery.tsx
- scripts
- auditEventColumns.tsx
- CLAUDE.md
- StatCard.tsx
- SegmentedControl.tsx
- ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto
- Tabs.tsx
- react
- DateField.tsx
- updates
- usePasswordGenerator.ts
- ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- PasswordGenerator
- docs/bugs/code-structure.md
- admin_shortcut_preferences_spec.rb
- Roles/Index.tsx
- lucide-react
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Drawer.tsx
- ADR 0054 - Releases versionadas com tag no Git e release no GitHub
- clear_solid_queue_finished_jobs
- DateRangePicker.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- useActivityFeed.ts
- CommandPalette::Search
- Grafo de conhecimento (graphify) - guia
- TimeInput.tsx
- navigation.types.ts
- auditEventTypes.ts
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
- QuickActions.tsx
- ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados
- QuickActions
- CHANGELOG.md
- BrowserHelpers
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- create
- pnpm-workspace.yaml
- LightRibbons.tsx
- success
- ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova
- admin_credentials.rb
- AdminPanel::RoleDraftsController
- Select.tsx
- useRowDrawer
- GlassEntry.tsx
- fonts.test.ts
- KeyboardShortcuts.tsx
- Admins/Edit.test.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- graphify_sync_docs_test.py
- Changelog: Não lançado
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- Role
- AdminPanel::AuditEventsController
- usePanelLayout.ts
- useAdminsEditForm.ts
- Toast.tsx
- setup.ts
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- v0.26.0-preview: Atividade recente igual ao protótipo
- Topbar.tsx
- react-i18next
- GradientBlob.test.tsx
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Comentário ERB com tag de saída aninhada quebrava o script de tema
- Current
- development
- pr-self-review skill
- code-style-and-architecture
- Backend Conventions
- vitest
- i18n
- AuthLayout.test.tsx
- quickActions.ts
- infrastructure
- tailwind-variants
- Separator.tsx
- passwords
- Spec de auditoria deve checar whodunnit alem de change_reason
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- layout_spec
- auditEventTypes.test
- profiles_spec
- RoleDrafts.test.tsx
- roles
- rails_helper.rb
- destroy
- vite.config.ts
- security
- i18n
- v0.24.0-preview: Páginas 500 e sessão expirada
- models
- AuthLayout.tsx
- ActivityFeed.test.tsx
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- disable_two_factor
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- attributes
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable
- AdminPanel::DesignSystemsController
- ActivityFeed.types.ts
- v0.23.0-preview: Páginas 404 e 403
- 0025 - Tipo de prop de página em arquivo próprio, página só compõe
- v0.4.0-preview: Painel de administração v1
- RoleDrafts::Save
- AdminSession
- AdminDrafts::Search
- Páginas de erro do painel (ErrorPage)
- SkipLink em layout com navegação
- InertiaHelpers
- docs/adr/README.md - Índice de ADRs
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- Button
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- support/rack_attack.rb
- Contraste sobre vidro no pior caso, com fallback sólido
- .call
- RoleDrafts::Search
- ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- useAuditEventFilters.ts
- application.html
- AdminPanel::TwoFactorAuthenticationsController
- admin_scene_background_spec.rb
- v0.31.0 Adicionado: detalhe do papel com permissões agrupadas e admins, owner imutável
- AuthBrand.tsx
- FormField
- useKeyboardShortcuts.test.tsx
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- AdminPanel::ErrorPages
- useErrorSuggestions.ts
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- Ordenação por nome só aplicava a direção na segunda coluna
- Rake task com exit/abort derrubava o RSpec
- Lacuna: código só pela estrutura; DSL do Rails (has_many, validates, routes) não vira conexão
- admin_responsive_layout_spec.rb
- v0.19.0-preview: Atalhos de teclado
- 0031 - Tokens de design semânticos para o painel admin
- on
- dataTableRow.ts
- ErrorsController
- useReload
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Banner.tsx
- lastAccessLabel.test.ts
- formatPhone.test.ts
- CreateAdminDrafts
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão
- Animação sempre por primitivo de components/motion
- audit_event
- Convenção dizia que layouts persistem, mas remontam a cada página
- CreateRoleDrafts
- useAdminFilters
- Busca da DataTable fazia requisição e histórico por tecla
- AdminDraft
- useDataTable.test.ts
- PasswordsMailer
- v0.31.0 Alterado: lista de papéis deixa de ser tabela; admins do papel só com permissão de gerenciar admins
- verification_admin
- useRoleEditor.ts
- request.get? sozinho trata HEAD como mutação
- AdminPanel::SearchesController
- useFocusOnPageChange.test.tsx
- useSidebarState.ts
- customCursorEntry.test.tsx
- v0.21.0-preview: Busca de registros na paleta
- roles
- ApplicationController
- useProfileShowForm.ts
- QuickActions.test.tsx
- admin
- admins
- AdminDrafts::Remove
- update
- store_setting

## God Nodes (most connected - your core abstractions)
1. `react` - 170 edges
2. `vitest` - 168 edges
3. `Convenções de frontend (React/TypeScript)` - 159 edges
4. `react-i18next` - 140 edges
5. `@testing-library/react` - 123 edges
6. `Button()` - 104 edges
7. `DESIGN.md` - 97 edges
8. `lucide-react` - 90 edges
9. `docs/adr/README.md - Índice de ADRs` - 85 edges
10. `testing` - 74 edges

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

## Communities (436 total, 226 thin omitted)

### Community 0 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.09
Nodes (30): AdminsController, ADR 0011 - Tidewave como MCP server de debugging em desenvolvimento, ADR 0044 - graphify como MCP server do grafo de conhecimento, AuditEvent, Grafo com ADRs faltando, rótulos divergentes e ids duplicados, Regra: consultar o grafo antes de mudança não trivial, graphify MCP server via stdio (python3 -m graphify.serve), MCP servers: configuração do .mcp.json (+22 more)

### Community 1 - "Dashboard/Show.tsx"
Cohesion: 0.09
Nodes (27): aria-sort=none em coluna ordenável, ActivityFilter(), ActivityFeed(), FILTERABLE_EVENT_TYPES, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect (+19 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.12
Nodes (21): SidebarItem, MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps (+13 more)

### Community 5 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.11
Nodes (19): bin/rails admin:create, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants, Bloqueio de atribuição de IA por hook e CI (+11 more)

### Community 6 - "shortcuts.ts"
Cohesion: 0.21
Nodes (15): useKeyboardShortcuts(), ShortcutBindings, EDITABLE_SELECTOR, findTarget(), isEditableTarget(), isModalOpen(), isPrefix(), SEQUENCE_TIMEOUT_MS (+7 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha"
Cohesion: 0.05
Nodes (45): Eventos de auditoria admin_draft_created/discarded/published, Autosave após 1,5 s por partial reload do Inertia (prop draft), on_delete cascade no admin e nullify no autor, Celular do rascunho criptografado (encrypts :phone), Editor concorrente sobrescreve rascunho (último grava), Selo Rascunho e aba Rascunhos na lista de admins, manage_admins vê, continua e descarta qualquer rascunho, Senha nunca guardada no rascunho (+37 more)

### Community 9 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 10 - "ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.20
Nodes (11): Calendário do campo de data mudava de altura entre meses, Corrigido: calendário não muda de altura entre meses, Data personalizada desmarca o período rápido, DateField: campo de data do design system com calendário em popover, Manutenção: grafo de conhecimento regenerado com todos os ADRs, Atividade recente: 6 eventos por página com paginação, Dia selecionado com fundo arredondado na cor de destaque, DateField (+3 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.03
Nodes (75): ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI, ADR 0017 - Motion para animações componentizadas no frontend, ADR 0018 - js-routes para helpers de rota tipados no frontend, ADR 0025 - Tipo de prop de página em arquivo próprio, página só compõe, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, sources, BackdropFade, BaseController (+67 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.12
Nodes (22): UserMenuProps, CheckboxProps, DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+14 more)

### Community 15 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.13
Nodes (14): BarActionContext, PageHeader, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto, entries (+6 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.16
Nodes (15): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Obrigatoriedade do 2FA não bloqueava visualização, só mutação (+7 more)

### Community 18 - "zod"
Cohesion: 0.14
Nodes (11): DeleteAdminFormValues, deleteAdminSchema, PasswordResetFormValues, passwordResetSchema, PasswordRequestFormValues, passwordRequestSchema, TwoFactorFormValues, twoFactorSchema (+3 more)

### Community 19 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @hookform/resolvers@^7.0.1, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0 (+15 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.09
Nodes (37): ADR 0005 - Ambiente de desenvolvimento nativo no WSL (sem Docker), ADR 0008 - Docker permitido para ferramentas auxiliares, fora do ambiente de dev da aplicação, ADR 0009 - pnpm como gerenciador de pacotes Node, rails_helper, Code Style and Architecture, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+29 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (10): AdminPanel, AdminPanel::DashboardsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+2 more)

### Community 22 - "DESIGN.md"
Cohesion: 0.06
Nodes (44): Acessibilidade é baseline obrigatório, ADR 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, FIELD_CONTROLS, sources, sources, REQUIRED_PAIRS (+36 more)

### Community 23 - "browser_helpers_spec.rb"
Cohesion: 0.20
Nodes (7): Exemplo de CPU lenta estourava o timeout de 5s do Ferrum, Specs de login à mão caíam no CI sem o prazo largo, Login nos system specs estourava 2s com a cena WebGL, all(minimum:) do Capybara para no primeiro elemento; usar count: com stagger, Login dos system specs espera SIGN_IN_WAIT de 30s, submit_login_form, Helpers de system spec (browser_helpers)

### Community 24 - "Reformulação do painel admin: funcionalidades pendentes"
Cohesion: 0.11
Nodes (19): CommandPalette::Search, DESIGN.md, DataTable, ErrorsController, PageHeader, QuickActions, SceneBackground, Skeleton (+11 more)

### Community 25 - "useMotionDisabled"
Cohesion: 0.09
Nodes (29): GlowSurface(), follow(), GlowSurfaceProps, HOVER, IconNudge(), IconNudgeProps, LEAVE, PRESS (+21 more)

### Community 26 - "ErrorPage.tsx"
Cohesion: 0.12
Nodes (17): ErrorCode(), ErrorMeta(), ErrorPage(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, ErrorPageSuggestion, errorPage (+9 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.09
Nodes (22): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AdminPanel::DashboardsController, AuditEvents::RecentActivity, GALLERY_LOAD_TIMEOUT, Show.test.tsx, app/frontend/pages/ (+14 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.13
Nodes (13): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep() (+5 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (22): Checagem de tipos é pnpm check, não tsc --noEmit, compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module (+14 more)

### Community 31 - "CommandPalette.test.tsx"
Cohesion: 0.11
Nodes (23): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), BackdropFade() (+15 more)

### Community 32 - "Admin"
Cohesion: 0.09
Nodes (12): Admin, ChangeReasonRequired, Admins, Admins::Search, Admins::Search::Result, PaperTrail só rastreia campo editorial, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin (+4 more)

### Community 33 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 34 - "ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor"
Cohesion: 0.08
Nodes (29): ADR 0042 - Papel owner sempre tem toda permissão existente, ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor, Owner imutável no servidor (update/destroy recusam, before_destroy), Excluir papel comum com motivo e auditoria; barrado se há admins, Edição e criação de papel no painel de detalhe (Drawer no celular), Editor novo por ?roles_open=new e redirect para ?roles_open=<id>, Confirmação ao sair com alterações não salvas, owner não aceita rascunho de edição (+21 more)

### Community 35 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.06
Nodes (38): Separator decorativo e Skeleton aria-hidden, NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress() (+30 more)

### Community 36 - "ADR 0013 - Autenticação de admin e audit logging"
Cohesion: 0.07
Nodes (15): Admin, Admin::PHONE_FORMAT, ADR 0003 - Admin/CMS 100% codado, sem gem de scaffolding e sem page builder, ADR 0013 - Autenticação de admin e audit logging, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0024 - AuditEvent distingue quem agiu de quem é o evento, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0036 - Nome, sobrenome e celular na conta de admin (+7 more)

### Community 37 - "AdminPanel::RolesController"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "PanelLayout.test.tsx"
Cohesion: 0.15
Nodes (8): AdminsController, LoginFormValues, loginSchema, defaultPage, MockPage, mockPointer(), { routerDeleteMock, usePageMock }, PanelLayout não exibia flash de notice/alert

### Community 40 - "PanelLayout.tsx"
Cohesion: 0.10
Nodes (18): Layout recebe titleKey (chave de I18n tipada) em vez de title, BarActionContext, BarActionContextValue, BarActionState, PanelLayout(), usePanelLayout(), TopbarProps, PageTransition() (+10 more)

### Community 41 - "Avatar.tsx"
Cohesion: 0.39
Nodes (4): Avatar: contêiner é a imagem acessível, AvatarProps, avatarRoot, getInitials()

### Community 42 - "prism.test.tsx"
Cohesion: 0.13
Nodes (12): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms (+4 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "FilterPopover.tsx"
Cohesion: 0.23
Nodes (9): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry() (+1 more)

### Community 45 - "ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção"
Cohesion: 0.17
Nodes (12): ADR 0001 - Registrar decisões de arquitetura em ADRs, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, Dependabot PR não recebe secrets: CI falha com ActiveRecord::Encryption::Errors::Configuration, config/credentials/test.key, config/credentials/test.yml.enc, docs/bugs/infrastructure.md, name, on (+4 more)

### Community 46 - "Scaffold do Inertia Rails nunca removido, root_url dependia dele"
Cohesion: 0.18
Nodes (9): AdminPanel::Authentication, AdminPanel::AuthorizationTestController, AdminPanel::TwoFactorsController, InertiaExampleController, namespace com as: prefixa admin_ antes do nome, quebrando helper, Scaffold do Inertia Rails nunca removido, root_url dependia dele, Rails.application.routes.append num spec causava 404 só em CI, spec/controllers/concerns/admin_panel/authorization_spec.rb (+1 more)

### Community 47 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.06
Nodes (53): ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, ADR 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, ADR 0048 - Telas de acesso e de erro do painel são exclusivas do admin, ADR 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste, ADR 0050 - Galeria de design disponível também em produção, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma (+45 more)

### Community 48 - "Tooltip.tsx"
Cohesion: 0.19
Nodes (12): Tooltip só complementa nome acessível, BlurPop(), BlurPopSide, ENTER_EASE, EXIT_EASE, offsetFor(), Tooltip(), TooltipProps (+4 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "useSidebarState.ts"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 52 - "Timeline.tsx"
Cohesion: 0.09
Nodes (26): ActivityList(), ActivityListItem, ActivityListProps, dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps (+18 more)

### Community 53 - "Estados de carregamento seguem DESIGN.md seção 9"
Cohesion: 0.10
Nodes (21): _boot_screen.html.erb, AuthBrand, AuthLayout, boot.css, Button, DESIGN.md, FormField, navigation-progress (+13 more)

### Community 54 - "RoleDraft"
Cohesion: 0.14
Nodes (4): RoleDraft, RoleDrafts, RoleDrafts::Remove, wait_for_draft()

### Community 55 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 56 - "records.ts"
Cohesion: 0.15
Nodes (16): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+8 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.11
Nodes (22): Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), ACTION_ORDER (+14 more)

### Community 59 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

### Community 60 - "Registro de bugs (README)"
Cohesion: 0.10
Nodes (19): Bug: trocar senha com password em branco passava sem trocar, Bug: dois campos de senha atual com o mesmo label, Bug: gerador de senha não validava quantidade de caracteres, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste de tradução tautológico com I18n.t(), Categoria de bugs: Acessibilidade, Categoria de bugs: Audit logging, Categoria de bugs: Autenticação (+11 more)

### Community 61 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 62 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.13
Nodes (16): DESIGN.md, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear, Cartões do tema escuro usavam a sombra do tema claro (+8 more)

### Community 63 - "Popover.tsx"
Cohesion: 0.22
Nodes (7): Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery(), Controlled(), Rolagem interna em wrapper, não no Content com padding

### Community 64 - "AdminPanel::AdminsController"
Cohesion: 0.14
Nodes (3): AdminPanel, AdminPanel::AdminsController, AdminDraft

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Roles/Index.test.tsx"
Cohesion: 0.14
Nodes (10): DeleteRoleFormValues, deleteRoleSchema, RolesIndexProps, baseProps, BeforeListener, owner, permissions, renderIndex() (+2 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "command_merge"
Cohesion: 0.14
Nodes (3): ci.yml job knowledge_graph, Passo 1: bin/graphify-sync-docs pending lista docs sem extração (mesmo comando do CI), CI bloqueia PR com doc/imagem sem extração; versão do graphify fixada no job

### Community 69 - "useTheme.ts"
Cohesion: 0.17
Nodes (19): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+11 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - "AdminPanel::Authentication"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 72 - "AdminPanel::AdminDraftsController"
Cohesion: 0.19
Nodes (4): AdminPanel, AdminPanel::AdminDraftsController, AdminDrafts, AdminDrafts::Save

### Community 73 - "DesignSystemGallery.tsx"
Cohesion: 0.26
Nodes (10): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemEntry (+2 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "auditEventColumns.tsx"
Cohesion: 0.18
Nodes (12): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventFiltersProps (+4 more)

### Community 76 - "CLAUDE.md"
Cohesion: 0.07
Nodes (40): Adapting to a new niche, docs/roadmap/admin-redesign-pending-features.md, ADR 0002 - Instância única configurável, não multi-tenant, ADR 0004 - Clean Code, Clean Architecture e SOLID como baseline, ADR 0006 - Licença open source MIT, ADR 0007 - Escopo: e-commerce de produtos digitais apenas, Todo ADR novo ou alterado ganha linha na tabela do índice, docs-writer (+32 more)

### Community 77 - "StatCard.tsx"
Cohesion: 0.09
Nodes (19): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Odometer(), OdometerProps, Sparkline() (+11 more)

### Community 78 - "SegmentedControl.tsx"
Cohesion: 0.42
Nodes (6): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb

### Community 79 - "ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto"
Cohesion: 0.10
Nodes (27): AdminPanel::BaseController, AdminPanel::ErrorPages, AdminPanel::TwoFactorsController, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, 2FA aplicado em dois níveis: servidor bloqueia mutação, cliente mostra Dialog não-fechável, ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto, 403 mostra só a chave da permissão e vem antes da busca do registro, Rota catch-all sob /admin renderiza o 404 e herda a autenticação (+19 more)

### Community 80 - "Tabs.tsx"
Cohesion: 0.17
Nodes (20): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+12 more)

### Community 81 - "react"
Cohesion: 0.08
Nodes (15): DirectionalSwap(), ENTER_EASE, EXIT_EASE, EASE, ScaleFade(), adminsLayout, rolesLayout, mockUseReducedMotion (+7 more)

### Community 82 - "DateField.tsx"
Cohesion: 0.23
Nodes (8): DateField(), DateFieldProps, dayPickerClassNames, input, DateFieldEntry(), Harness(), date-fns@^4.4.0, date-fns

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "usePasswordGenerator.ts"
Cohesion: 0.19
Nodes (9): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, crypto.getRandomValues, SecureRandom (+1 more)

### Community 85 - "ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização"
Cohesion: 0.22
Nodes (9): AdminPanel::RequireTwoFactor, ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização, ConfirmDialog, DashboardsController, Dialog, PanelLayout, ProfilesController, Toast (+1 more)

### Community 86 - "0019 - Hierarquia de componentes e organização de arquivo no frontend"
Cohesion: 0.20
Nodes (9): 0019 - Hierarquia de componentes e organização de arquivo no frontend, 1. Primitivo de UI reutilizável (usado por mais de um contexto) vira componente em `components/shared/<nome-do-componente>/`, 2. Componente específico de uma página (não reutilizável fora dela) vive em `pages/<Segmento>/components/`, 3. Responsabilidade do arquivo da página (`New.tsx`, `Edit.tsx`) é só compor o layout, 4. Schema, hook de formulário e componente de formulário — cada um no seu arquivo, hook fora de `components/`, Consequências, Contexto, Decisão (+1 more)

### Community 87 - "PasswordGenerator"
Cohesion: 0.24
Nodes (7): Bug: opções do gerador de senha sem fieldset (#56), find(body).send_keys clicava no centro da página, userEvent.setup substitui navigator.clipboard, docs/contributing/testing.md, Tela de gerenciar admins com gerador de senha, find(body).send_keys clica no centro; usar page.send_keys, userEvent.setup substitui navigator.clipboard

### Community 88 - "docs/bugs/code-structure.md"
Cohesion: 0.09
Nodes (21): MobileNav, SidebarBrand, app/frontend/assets/, columns, desktopTable(), firstRow(), renderTable(), Row (+13 more)

### Community 91 - "Roles/Index.tsx"
Cohesion: 0.08
Nodes (41): Avatar(), Badge(), BadgeProps, badge, DataTableHeaderCellProps, DataTableColumn, DataTableSort, DataTableSortDirection (+33 more)

### Community 92 - "lucide-react"
Cohesion: 0.07
Nodes (43): PageHeader(), PageHeaderMetric, PageHeaderProps, PageHeaderVariant, pageHeader, useBarAction(), withPanelLayout(), directionOffset (+35 more)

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
Cohesion: 0.07
Nodes (27): AdminAuthentication::VerifyTwoFactorCode, FileDropzone, PasswordsMailer, StoreSetting, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, admin_enable_two_factor_flow_spec, rack_attack, test (+19 more)

### Community 98 - "Drawer.tsx"
Cohesion: 0.28
Nodes (7): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, DrawerEntry(), mockViewport()

### Community 100 - "ADR 0054 - Releases versionadas com tag no Git e release no GitHub"
Cohesion: 0.11
Nodes (23): ADR 0054 - Releases versionadas com tag no Git e release no GitHub, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro), System specs com marcação fine_pointer: true (Chromium headless sem apontador), Entrada Cursor personalizado na galeria de design (+15 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "DateRangePicker.tsx"
Cohesion: 0.29
Nodes (7): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateRangePickerEntry(), react-day-picker@^10.0.2, react-day-picker

### Community 105 - "useActivityFeed.ts"
Cohesion: 0.16
Nodes (14): NO_FILTERS, PRESETS, ActivityFilterProps, ActivityFilterValue, NO_FILTERS, useActivityFeed(), changeFilters(), localTimestamp() (+6 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.14
Nodes (34): ADR 0043 - Grafo de conhecimento do repositório com graphify, versionado no git, Ids canônicos (adrNNNN com rótulo do H1, doc_*, graphify ids), Regras: confidence EXTRACTED/INFERRED/AMBIGUOUS, sem inventar aresta, sem segredos, source_file da lista, Saída: só JSON válido, validado com python3, resposta de uma linha, Ler arquivos do disco, nunca de cópia em contexto (CLAUDE.md pode estar desatualizado), O que extrair: convenções, ADRs, bugs, changelog, imagens, arquivos de código citados, graphify-out/cache/semantic, Agent graphify-extractor (+26 more)

### Community 108 - "TimeInput.tsx"
Cohesion: 0.29
Nodes (6): HOURS, MINUTES, parseValue(), TimeInput(), TimeInputProps, TimeInputEntry()

### Community 109 - "navigation.types.ts"
Cohesion: 0.21
Nodes (13): MobileNavProps, SidebarNavProps, SidebarAccount, SidebarProps, filterNavigation(), findActiveNavItem(), matches(), pathOf() (+5 more)

### Community 110 - "auditEventTypes.ts"
Cohesion: 0.36
Nodes (8): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone(), isAuditEventType()

### Community 131 - "QuickActions.tsx"
Cohesion: 0.16
Nodes (12): QuickActionsProps, Dialog(), DialogProps, dialogContent, dialogOverlay, Switch(), SwitchProps, switchRoot (+4 more)

### Community 132 - "ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados"
Cohesion: 0.08
Nodes (29): ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados, Admins::Search, BackdropFade, BlurPop, DirectionalSwap, glass-surface, isModalOpen, login_succeeded (AuditEvent) (+21 more)

### Community 134 - "QuickActions"
Cohesion: 0.20
Nodes (16): QuickActions(), changeLetter(), openDialog(), save(), buildSequence(), conflictingKeys(), effectiveBindings(), formatSequence() (+8 more)

### Community 135 - "CHANGELOG.md"
Cohesion: 0.12
Nodes (16): 0.30.0-preview: rascunhos de admin no servidor, 0.31.0-preview: lista de papéis com detalhe ao lado, 0.32.0-preview: papéis editados, criados e excluídos na lista, owner protegido, v0.18.0-preview: Atalhos por conta, Mais páginas fixáveis no card: Painel, Admins, Papéis, Auditoria, Meu perfil, Novo admin, Novo papel, Configurações da loja, Atalhos personalizados por conta no diálogo Configurar atalhos (G/N mais tecla), Interruptor Atalhos de teclado (teclas ainda não disparam navegação), Card Atalhos segue o visual do protótipo (+8 more)

### Community 141 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 143 - "LightRibbons.tsx"
Cohesion: 0.13
Nodes (15): LightRibbons(), LightRibbonsProps, useIsVisible(), drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS (+7 more)

### Community 145 - "success"
Cohesion: 0.29
Nodes (7): quick_actions, update, update, update, failure, invalid, success

### Community 148 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.09
Nodes (25): ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design (+17 more)

### Community 160 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 167 - "useRowDrawer"
Cohesion: 0.25
Nodes (4): RowKey, useRowDrawer(), Row, rows

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.08
Nodes (31): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+23 more)

### Community 172 - "fonts.test.ts"
Cohesion: 0.12
Nodes (5): sources, application.css, theme-transition.css, Fontes Geist e Geist Mono self-hosted, Troca de tema por View Transitions

### Community 174 - "KeyboardShortcuts.tsx"
Cohesion: 0.33
Nodes (9): KeyboardShortcuts(), ShortcutHint(), quickActions, activeShortcuts(), optionsFor(), ALL_PERMISSIONS, KeyboardShortcutsEntry(), shortcuts (+1 more)

### Community 180 - "Admins/Edit.test.tsx"
Cohesion: 0.14
Nodes (8): renderDialog(), { routerDeleteMock }, admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.14
Nodes (8): adr_graph(), AdrFilesTest, AdrProblemsTest, edge(), graph(), MergeFragmentsTest, node(), NormalizeAdrsTest

### Community 194 - "Changelog: Não lançado"
Cohesion: 0.23
Nodes (9): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`, unreleased.md acumula e esvazia ao fechar versão, Regra: PR com mudança visível ganha entrada em unreleased.md, websocket-driver, Changelog: Não lançado, v0.16.0-preview: Cabeçalho do Painel, Corrigido: borda da busca da barra lateral (+1 more)

### Community 214 - "Role"
Cohesion: 0.10
Nodes (7): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 220 - "usePanelLayout.ts"
Cohesion: 0.27
Nodes (6): TWO_FACTOR_SETUP_PAGES, useFlashToast(), @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 233 - "useAdminsEditForm.ts"
Cohesion: 0.14
Nodes (19): DRAFT_AUTOSAVE_DELAY_MS, DraftSaveStatus, Payload, useDraftAutosave(), AdminsEditFormValues, adminsEditSchema, AdminsNewFormValues, adminsNewSchema (+11 more)

### Community 234 - "Toast.tsx"
Cohesion: 0.21
Nodes (11): offsetFor(), SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+3 more)

### Community 235 - "setup.ts"
Cohesion: 0.22
Nodes (7): Popover, ResizeObserverStub, window.matchMedia ausente no jsdom quebrava testes do Popover, Testing Library não limpava o DOM entre exemplos, afterEach cleanup global do Testing Library, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.21
Nodes (13): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec, AuthenticateWithPassword (+5 more)

### Community 239 - "v0.26.0-preview: Atividade recente igual ao protótipo"
Cohesion: 0.15
Nodes (15): ActivityFilter, Timeline, ActivityList, v0.25.0-preview: Atividade recente do painel, v0.26.0-preview: Atividade recente igual ao protótipo, lib/activity (periodPreset, localTimestamp), presetRange, useActivityFeed (+7 more)

### Community 240 - "Topbar.tsx"
Cohesion: 0.38
Nodes (5): Breadcrumbs(), BreadcrumbsProps, Topbar(), formatVersion(), Responsividade com dado real longo

### Community 241 - "react-i18next"
Cohesion: 0.05
Nodes (65): Card(), CardProps, Checkbox(), checkbox, Input(), InputProps, Label(), LabelProps (+57 more)

### Community 242 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 243 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.33
Nodes (6): Trocar o papel de um admin não gerava nenhum registro de auditoria, Bug: atributos de Role sem tradução pt-BR, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, change_reason_required

### Community 244 - "Comentário ERB com tag de saída aninhada quebrava o script de tema"
Cohesion: 0.25
Nodes (7): AdminPanel::QuickActionsController, AdminPanel::SessionsController, CONTRIBUTING.md, app/views/layouts/application.html.erb, Namespace Admin:: colidia com o model Admin, Comentário ERB com tag de saída aninhada quebrava o script de tema, params com array vazio chega como [""] no controller

### Community 245 - "Current"
Cohesion: 0.07
Nodes (14): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::Authorization (+6 more)

### Community 247 - "pr-self-review skill"
Cohesion: 0.17
Nodes (12): pr-self-review skill, docs/bugs/testing-and-tooling.md, Checklist: bugs e changelog, Checklist: comentários, Checklist: nenhum *.test.tsx em pages/, Checklist: nomes e strings mágicas, Checklist: nada pela metade, Checklist: teste é regressão de verdade (+4 more)

### Community 249 - "Backend Conventions"
Cohesion: 0.18
Nodes (10): application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Namespace não colide com model (AdminPanel vs Admin), has_many through com dependent: :destroy para auditar revogação, URL de entrada sem /new (scope em vez de namespace), Limite explícito de tamanho em coluna string, Bug: html sem atributo lang (#56), Backend Conventions (+2 more)

### Community 250 - "vitest"
Cohesion: 0.05
Nodes (23): designSystemEntries, base, options, { visitMock, pageProps }, sections, renderConfirmDialog(), defaultProps, fakeRegister (+15 more)

### Community 252 - "i18n"
Cohesion: 0.25
Nodes (8): ADR 0041 - Exclusão de conta de admin, ptBR, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo, docs/bugs/i18n-and-data-validation.md, Gotcha: valor novo de enum exige atualizar todos os mapeamentos, Convenção: i18next com chave literal, sem sintaxe de seletor

### Community 253 - "AuthLayout.test.tsx"
Cohesion: 0.20
Nodes (9): AdminPanel::BaseController, Avatar, SharedProps, UserMenu, MockPage, usePageMock, Avatar com delayMs fixo atrasava as iniciais, Nome do admin logado não chegava ao menu da conta nem ao avatar (+1 more)

### Community 254 - "quickActions.ts"
Cohesion: 0.25
Nodes (3): adminNavigation, QuickActions, Card Atalhos e teclas por conta

### Community 255 - "infrastructure"
Cohesion: 0.15
Nodes (13): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825) (+5 more)

### Community 256 - "tailwind-variants"
Cohesion: 0.33
Nodes (6): SkeletonProps, skeleton, Spinner(), SpinnerProps, spinner, tailwind-variants

### Community 257 - "Separator.tsx"
Cohesion: 0.43
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 258 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 269 - "RoleDrafts.test.tsx"
Cohesion: 0.18
Nodes (6): baseProps, BeforeListener, permissions, { reloadMock, postMock, patchMock, deleteMock, onMock }, renderIndex(), suporte

### Community 271 - "rails_helper.rb"
Cohesion: 0.20
Nodes (7): Opções do Cuprite nunca valiam: driven_by re-registra o driver, Specs do cursor falhavam na suíte completa: flags do Chromium só valem na primeira sessão, Opção do Cuprite vai em driven_by options, não em register_driver, Cursor personalizado exige fine_pointer: true em sessão própria, center_of(), current_center_of(), wait_until()

### Community 272 - "destroy"
Cohesion: 0.33
Nodes (7): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy, destroy

### Community 274 - "vite.config.ts"
Cohesion: 0.15
Nodes (13): CSS novo testado com ?raw entra em test.css.include, Vitest devolve string vazia para import de .css; liberar em test.css.include, Gotcha: testes dentro de app/frontend/pages vazam pro build (glob do @inertiajs/vite), @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version (+5 more)

### Community 275 - "security"
Cohesion: 0.09
Nodes (22): ADR 0010 - Práticas de segurança como baseline obrigatório, ActiveRecord, config.filter_parameters, dangerouslySetInnerHTML, generatePassword, RQRCode::QRCode, sanitize_sql_like, z.infer (+14 more)

### Community 276 - "i18n"
Cohesion: 0.18
Nodes (10): Bug: rails-i18n não traduz password_too_long, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n, Gotcha: pt-BR usa plural _one para zero (+2 more)

### Community 278 - "v0.24.0-preview: Páginas 500 e sessão expirada"
Cohesion: 0.22
Nodes (11): v0.24.0-preview: Páginas 500 e sessão expirada, 500 passa da página estática para a página do painel, Entrada da página 500 na galeria de design, Cuprite com timeout de 30s; exemplos de CPU lenta só fora do CI, Página 500 em tela cheia com código de erro copiável, ErrorMeta, ErrorScreen, AdminPanel::ErrorsController (+3 more)

### Community 279 - "models"
Cohesion: 0.25
Nodes (8): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, attributes

### Community 280 - "AuthLayout.tsx"
Cohesion: 0.16
Nodes (13): AuthLayout(), AuthLayoutProps, authLayout, PasswordEditForm(), PasswordNewForm(), PasswordEdit(), PasswordEditProps, PasswordNew() (+5 more)

### Community 281 - "ActivityFeed.test.tsx"
Cohesion: 0.15
Nodes (10): activity(), currentMonthDay(), event(), lastReloadData(), lastReloadPage(), localDay(), localTime(), openFilters() (+2 more)

### Community 283 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.29
Nodes (7): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, Grafo de conhecimento graphify versionado, MCP server e CI, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, usePanelLayout

### Community 284 - "disable_two_factor"
Cohesion: 0.18
Nodes (11): disable_two_factor, admin, dev, verification_otp, description, not_enabled, not_found, success (+3 more)

### Community 311 - "attributes"
Cohesion: 0.15
Nodes (13): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+5 more)

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable"
Cohesion: 0.07
Nodes (33): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, MultiSelect, ScaleFade, SlideFade (+25 more)

### Community 322 - "ActivityFeed.types.ts"
Cohesion: 0.38
Nodes (5): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats

### Community 323 - "v0.23.0-preview: Páginas 404 e 403"
Cohesion: 0.18
Nodes (13): v0.23.0-preview: Páginas 404 e 403, Página 403 mostra a chave da permissão exigida e não revela existência do registro, Página 404 do painel no visual novo, com numeral em gradiente e telas sugeridas por permissão, Permissão negada deixa de redirecionar ao dashboard e mostra a página 403, Título da página de erro recebe foco; movimento reduzido para o numeral; status HTTP real, Entrada 'Páginas de erro' na galeria de design, Concern AdminPanel::ErrorPages, ErrorsController, rota catch-all /admin/* e primitivo Parallax, Manutenção: specs de login à mão esperam o prazo largo (submit_login_form) (+5 more)

### Community 324 - "0025 - Tipo de prop de página em arquivo próprio, página só compõe"
Cohesion: 0.33
Nodes (6): AdminToEdit, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Contexto, Decisão, Status

### Community 325 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.09
Nodes (21): bin/rails admin:disable_two_factor, bin/rails db:seed, v0.3.0-preview: Auditoria de alterações, telas de acesso e RBAC, Telas de login, 2FA e reset de senha (Zod + RHF + i18next), Auditoria de mudança de registro com motivo e reversão, Estrutura docs/bugs e docs/changelog, Componentes Input, Button, Label, FieldError, Motion, js-routes e tema claro/escuro (+13 more)

### Community 328 - "AdminDrafts::Search"
Cohesion: 0.33
Nodes (3): AdminDrafts, AdminDrafts::Search, AdminDrafts::Search::Result

### Community 330 - "Páginas de erro do painel (ErrorPage)"
Cohesion: 0.18
Nodes (11): ErrorPage, ErrorScreen, Forbidden, NotFound, Parallax, useAutoFocus, useCopyToClipboard, useFocusOnPageChange (+3 more)

### Community 333 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.04
Nodes (55): ADR 0019 - Hierarquia de componentes e organização de arquivo no frontend, ADR 0026 - Componente `FormField` pro trio label/input/erro repetido, ADR 0027 - Ícones agrupados em `components/shared/icons/`, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0032 - lucide-react como fonte de ícones da interface, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, AuthLayout (+47 more)

### Community 334 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.29
Nodes (7): ActivityFeed, Admins::Search, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, AuditEvents::RecentActivity, AuditEvents::Search, Roles::Search, useDataTable

### Community 339 - "Button"
Cohesion: 0.07
Nodes (39): ErrorAction(), Pagination(), PaginationProps, Button(), ButtonProps, button, ConfirmDialog(), ConfirmDialogProps (+31 more)

### Community 340 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 341 - "support/rack_attack.rb"
Cohesion: 0.33
Nodes (7): Spec de limite de requisições falhava por janela de relógio do Rack::Attack, rack-attack no-op em teste por null_store, Throttle de login do Rack::Attack acumulava entre system specs, cache_store null_store torna rack-attack no-op, Cache do Rack::Attack zerado antes de cada exemplo (request e system), Spec de throttle congela o relógio no começo da janela, spec/requests/searches_spec.rb

### Community 344 - ".call"
Cohesion: 0.32
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 345 - "RoleDrafts::Search"
Cohesion: 0.33
Nodes (3): RoleDrafts, RoleDrafts::Search, RoleDrafts::Search::Result

### Community 346 - "ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n"
Cohesion: 0.22
Nodes (5): ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, desc de rake task nunca usa I18n.t, Bug: descrições de rake tasks admin como Translation missing, pt-BR, Convenção: todo texto visível passa por chave de I18n

### Community 350 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): AUDIT_EVENT_TYPES, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod() (+2 more)

### Community 353 - "admin_scene_background_spec.rb"
Cohesion: 0.24
Nodes (4): SceneBackground, System specs do CI estouravam prazo do login por WebGL em software, Stub de getContext devolve contexto só para 2d, System specs rodam com WebGL desligado; webgl: true para a cena

### Community 358 - "AuthBrand.tsx"
Cohesion: 0.53
Nodes (3): AuthBrand(), AuthBrandProps, authBrand

### Community 361 - "FormField"
Cohesion: 0.06
Nodes (41): FileDropzone role=presentation, FormSection(), FormSectionProps, SaveBar(), card, FieldError(), FieldErrorProps, fieldError (+33 more)

### Community 362 - "useKeyboardShortcuts.test.tsx"
Cohesion: 0.24
Nodes (7): ShortcutHintProps, ShortcutTarget, onNavigate, press(), Probe(), targets, type()

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "AdminPanel::ErrorPages"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::ErrorPages, Erro do painel vira página Inertia (AdminPanel::ErrorPages), Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco, errors_controller.rb, ExceptionsApp

### Community 366 - "useErrorSuggestions.ts"
Cohesion: 0.36
Nodes (5): ERROR_SUGGESTIONS, useErrorSuggestions(), filterQuickActions(), QuickAction, actions

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.23
Nodes (8): AdminRecoveryCode, ApplicationRecord, RolePermission, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission, AddRoleToAdmins::MigrationRole, AddRoleToAdmins::MigrationRolePermission

### Community 370 - "admin_command_palette_spec.rb"
Cohesion: 0.31
Nodes (6): jsdom sem scrollIntoView; não zerar body em teste com portal Radix, open_palette(), option_names(), palette(), press_ctrl_k(), type_in_palette()

### Community 371 - "Ordenação por nome só aplicava a direção na segunda coluna"
Cohesion: 0.33
Nodes (3): Admins::Search, Roles::Search, Ordenação por nome só aplicava a direção na segunda coluna

### Community 373 - "Rake task com exit/abort derrubava o RSpec"
Cohesion: 0.40
Nodes (4): RakeTaskExited, Rake task com exit/abort derrubava o RSpec, Rake task com exit/abort derruba o RSpec; stub RakeTaskExited, RakeTaskExited

### Community 374 - "Lacuna: código só pela estrutura; DSL do Rails (has_many, validates, routes) não vira conexão"
Cohesion: 0.50
Nodes (4): Lacuna: código só pela estrutura; DSL do Rails (has_many, validates, routes) não vira conexão, Permission, Role, RolesController

### Community 376 - "admin_responsive_layout_spec.rb"
Cohesion: 0.22
Nodes (6): SidebarNav, E-mail longo no feed de atividade estourava a largura a 320px, Lista de papéis estourava a largura a 320px, Nav da sidebar desenhava barra de rolagem horizontal ao expandir, docs/contributing/frontend-conventions.md, Item de grid/flex com truncate leva min-w-0

### Community 377 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 378 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 379 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 380 - "dataTableRow.ts"
Cohesion: 0.48
Nodes (5): isRowActivation(), isRowKeyActivation(), Row(), react-dom@^19.3.1, react-dom

### Community 384 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 385 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 389 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.07
Nodes (30): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Barra de salvar volta a Nenhuma alteração pendente após Descartar, Cabeçalho do editar com e-mail, nome e nota de própria conta, Dica do formato do celular nos formulários, Resetar 2FA fica visível e desabilitado com o motivo, Barra de salvar fixa nos formulários de admin, Seção Segurança no editar admin (Resetar 2FA e Excluir), AppVersion (selo) (+22 more)

### Community 396 - "PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão"
Cohesion: 0.67
Nodes (3): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, BigDecimal, paper_trail

### Community 398 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.27
Nodes (10): BlurPop, DropdownMenu, PageTransition, Tooltip, Tooltip não animava a saída, Clique durante a animação de entrada errava o botão, click_button_when_stable, components/motion (+2 more)

### Community 403 - "Convenção dizia que layouts persistem, mas remontam a cada página"
Cohesion: 0.47
Nodes (5): Trocar de página leva foco ao main, Convenção dizia que layouts persistem, mas remontam a cada página, Espera de requisição por digitação precisa de wait: explícito, Ciclo de vida do Inertia exige system spec, não só unitário, useFocusOnPageChange

### Community 408 - "Busca da DataTable fazia requisição e histórico por tecla"
Cohesion: 0.50
Nodes (4): Admins, Roles, Busca da DataTable fazia requisição e histórico por tecla, useDataTable

### Community 409 - "AdminDraft"
Cohesion: 0.57
Nodes (4): AdminsEditProps, AdminsNewProps, AdminDraft, RoleOption

### Community 412 - "PasswordsMailer"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 414 - "verification_admin"
Cohesion: 0.25
Nodes (8): verification_admin, change_reason, description, email, not_development, otp, password, ready

### Community 418 - "useRoleEditor.ts"
Cohesion: 0.32
Nodes (9): useUnsavedChangesGuard(), RoleFormValues, roleSchema, mergeRoleDraftValues(), pickRoleDraftValues(), RoleDraftValues, defaultsFor(), useRoleEditor() (+1 more)

### Community 423 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.33
Nodes (4): useFocusOnPageChange(), Hook, Layout(), { usePageMock }

### Community 424 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 426 - "v0.21.0-preview: Busca de registros na paleta"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 427 - "roles"
Cohesion: 0.33
Nodes (6): roles, create, success, create, owner_immutable, update

### Community 430 - "QuickActions.test.tsx"
Cohesion: 0.40
Nodes (3): defaultShortcuts, renderActions(), { routerPatchMock }

### Community 431 - "admin"
Cohesion: 0.40
Nodes (5): sessions, store_settings, invalid_credentials, admin, create

### Community 432 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

### Community 434 - "update"
Cohesion: 0.50
Nodes (4): profiles, update, blank_password, invalid_current_password

### Community 435 - "store_setting"
Cohesion: 0.50
Nodes (4): store_setting, change_reason, logo, name

## Knowledge Gaps
- **550 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `AdminsController` (+545 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1651 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **226 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `Dashboard/Show.tsx`, `QuickActions.tsx`, `shortcuts.ts`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `eslint.config.mjs`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `docs/environment-setup.md`, `DESIGN.md`, `CustomCursor.tsx`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `Animação sempre por primitivo de components/motion`, `PanelLayout.tsx`, `GlassEntry.tsx`, `fonts.test.ts`, `Reformulação do painel admin: plano de implementação`, `Tooltip.tsx`, `Timeline.tsx`, `Estados de carregamento seguem DESIGN.md seção 9`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `Popover.tsx`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `Changelog: Não lançado`, `v0.4.0-preview: Painel de administração v1`, `useTheme.ts`, `Páginas de erro do painel (ErrorPage)`, `auditEventColumns.tsx`, `CLAUDE.md`, `docs/adr/README.md - Índice de ADRs`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `PasswordGenerator`, `docs/bugs/code-structure.md`, `Roles/Index.tsx`, `lucide-react`, `testing`, `useActivityFeed.ts`, `Topbar.tsx`, `react-i18next`, `admin_responsive_layout_spec.rb`, `dataTableRow.ts`, `quickActions.ts`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _550 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ADR 0044 - graphify como MCP server do grafo de conhecimento` be split into smaller, more focused modules?**
  _Cohesion score 0.08669354838709678 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `tailwind-variants`, `Dashboard/Show.tsx`, `Banner.tsx`, `QuickActions.tsx`, `Sidebar.test.tsx`, `Separator.tsx`, `shortcuts.ts`, `package.json`, `UserMenu.tsx`, `LightRibbons.tsx`, `dependencies`, `AuthLayout.tsx`, `useMotionDisabled`, `ErrorPage.tsx`, `CustomCursor.tsx`, `CommandPalette.test.tsx`, `Select.tsx`, `useRoleEditor.ts`, `Animação sempre por primitivo de components/motion`, `useRowDrawer`, `PanelLayout.tsx`, `useFocusOnPageChange.test.tsx`, `prism.test.tsx`, `useSidebarState.ts`, `FilterPopover.tsx`, `KeyboardShortcuts.tsx`, `Tooltip.tsx`, `Timeline.tsx`, `Card.test.tsx`, `records.ts`, `useCommandPaletteBody.ts`, `Popover.tsx`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `DesignSystemGallery.tsx`, `StatCard.tsx`, `SegmentedControl.tsx`, `Tabs.tsx`, `DateField.tsx`, `Button`, `usePasswordGenerator.ts`, `Roles/Index.tsx`, `usePanelLayout.ts`, `lucide-react`, `useAuditEventFilters.ts`, `Drawer.tsx`, `AuthBrand.tsx`, `DateRangePicker.tsx`, `useActivityFeed.ts`, `FormField`, `Toast.tsx`, `useAdminsEditForm.ts`, `TimeInput.tsx`, `react-i18next`, `vitest`, `dataTableRow.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `Dashboard/Show.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `docs/adr/README.md - Índice de ADRs` connect `docs/adr/README.md - Índice de ADRs` to `ADR 0044 - graphify como MCP server do grafo de conhecimento`, `ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados`, `ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `Convenções de frontend (React/TypeScript)`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `security`, `docs/environment-setup.md`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `DESIGN.md`, `v0.8.0-preview: Acessibilidade e fechamento do painel admin`, `Admin`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `ADR 0013 - Autenticação de admin e audit logging`, `ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção`, `Reformulação do painel admin: plano de implementação`, `useSidebarState.ts`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `Changelog: Não lançado`, `0025 - Tipo de prop de página em arquivo próprio, página só compõe`, `CLAUDE.md`, `ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `0020 - Tema claro/escuro via classe, não só `prefers-color-scheme``, `ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização`, `0019 - Hierarquia de componentes e organização de arquivo no frontend`, `ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n`, `ADR 0054 - Releases versionadas com tag no Git e release no GitHub`, `Grafo de conhecimento (graphify) - guia`, `0031 - Tokens de design semânticos para o painel admin`, `i18n`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._