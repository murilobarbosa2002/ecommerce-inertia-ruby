# Graph Report - ecommerce-inertia-ruby  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4573 nodes · 9821 edges · 421 communities (198 shown, 223 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 232 edges (avg confidence: 0.69)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a6fd185`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- CommandPalette.test.tsx
- StoreSettingsEditForm.tsx
- with
- Sidebar.test.tsx
- v0.4.0-preview: Painel de administração v1
- QuickActions.tsx
- cable
- ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha
- eslint.config.mjs
- ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário
- package.json
- admin_routes_spec
- Convenções de frontend (React/TypeScript)
- UserMenu.tsx
- Convenção dizia que layouts persistem, mas remontam a cada página
- steps
- ADR 0010
- Profile/Show.test.tsx
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- DESIGN.md
- browser_helpers_spec.rb
- AuditTimeline::Presenter
- ADR 0053 - PanelLayout como layout persistente do Inertia
- ErrorPage.tsx
- .call
- docs/bugs/testing-and-tooling.md
- CustomCursor.tsx
- compilerOptions
- Dialog.tsx
- Admin
- Current
- ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor
- Animação sempre por primitivo de components/motion
- Backend Conventions
- AdminPanel::RolesController
- deploy.yml
- react
- Toast.tsx
- tailwind-variants
- usePrismScene.ts
- workers
- ADR 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste
- ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- AuditEventFilters.tsx
- v0.2.0-preview: Autenticação do admin
- AdminPanel::PasswordsController
- useMotionDisabled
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
- AdminSecurity.tsx
- AdminPanel::AdminsController
- cache.yml
- ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`
- useTwoFactorRecoveryCodes.ts
- command_merge
- useTheme.ts
- compilerOptions
- usePanelLayout.ts
- AdminPanel::AdminDraftsController
- Card
- scripts
- Tooltip.tsx
- CLAUDE.md
- docs/adr/README.md - Índice de ADRs
- DateRangePicker.tsx
- ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto
- Tabs.tsx
- GradientBlob.test.tsx
- ADR 0062 - Rascunhos de papel guardados no servidor
- updates
- usePasswordGenerator.ts
- ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- PasswordGenerator
- AuditEvents/Index.tsx
- admin_shortcut_preferences_spec.rb
- Roles/Index.types.ts
- lucide-react
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Drawer.tsx
- ADR 0054 - Releases versionadas com tag no Git e release no GitHub
- clear_solid_queue_finished_jobs
- StatCard.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- ActivityFilter.tsx
- CommandPalette::Search
- Grafo de conhecimento (graphify) - guia
- v0.26.0-preview: Atividade recente igual ao protótipo
- Dashboard/Show.tsx
- ActivityFeed.tsx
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
- ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI
- ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados
- ADR 0021 - Modelo de RBAC: Role com permissões configuráveis
- CHANGELOG.md
- BrowserHelpers
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- pnpm-workspace.yaml
- docs/bugs/accessibility.md
- success
- ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova
- FilterPopover.tsx
- admin_credentials.rb
- ADR 0033 - Partes de componente composto ficam na pasta do componente pai
- Select.tsx
- NavigationProgress.tsx
- GlassEntry.tsx
- Checkbox
- Switch.tsx
- Popover.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- graphify_sync_docs_test.py
- admin_tabs_and_segmented_spec.rb
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- Role
- AuditTimeline::Search
- TimeInput.tsx
- useAdminsEditForm.ts
- CustomCursor.test.tsx
- setup.ts
- audit-logging
- activityWhen.ts
- PanelLayout.tsx
- react-i18next
- barAction.test.tsx
- AdminTwoFactor::GenerateSecret
- Componentes Input, Button, Label, FieldError
- AdminPanel::Authentication
- development
- v0.21.0-preview: Busca de registros na paleta
- code-style-and-architecture
- 0001 - Registrar decisões de arquitetura em ADRs
- vitest
- i18n
- Scaffold do Inertia Rails nunca removido, root_url dependia dele
- AdminPanel::SearchesController
- infrastructure
- 0004 - Clean Code, Clean Architecture e SOLID como baseline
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
- v0.29.0-preview (changelog)
- roles
- rails_helper.rb
- destroy
- vite.config.ts
- security
- Nome do admin logado não chegava ao menu da conta nem ao avatar
- v0.24.0-preview: Páginas 500 e sessão expirada
- docs/contributing/frontend-conventions.md
- DataTable.tsx
- ActivityFeed.test.tsx
- fonts.test.ts
- 0028 - Acessibilidade como baseline obrigatório
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- attributes
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable
- AdminPanel::DesignSystemsController
- docs/bugs/code-structure.md
- 0048 - Telas de acesso e de erro do painel são exclusivas do admin
- 0025 - Tipo de prop de página em arquivo próprio, página só compõe
- System specs do CI estouravam prazo do login por WebGL em software
- RoleDrafts::Save
- AdminTwoFactor::GenerateRecoveryCodes
- AdminDrafts::Search
- Páginas de erro do painel (ErrorPage)
- SkipLink em layout com navegação
- InertiaHelpers
- ADR 0013 - Autenticação de admin e audit logging
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- *.test.tsx em app/frontend/pages vazava pro build
- 0031 - Tokens de design semânticos para o painel admin
- roles
- Contraste sobre vidro no pior caso, com fallback sólido
- .call
- RoleDrafts::Search
- i18n
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- AuditEvents/Index.tsx
- application.html
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- useCopyToClipboard
- v0.31.0 Adicionado: detalhe do papel com permissões agrupadas e admins, owner imutável
- usePasswordNewForm.ts
- Label
- Comentário ERB com tag de saída aninhada quebrava o script de tema
- v0.5.0-preview: Tokens de design e novo shell do painel
- EmptyState
- AdminPanel::ErrorPages
- useSessionNewForm.ts
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- Ordenação por nome só aplicava a direção na segunda coluna
- Rake task com exit/abort derrubava o RSpec
- Lacuna: código só pela estrutura; DSL do Rails (has_many, validates, routes) não vira conexão
- Rascunho do autosave reaplicado por cima do Descartar
- admin
- Busca da DataTable fazia requisição e histórico por tecla
- on
- persistentLayout.test.tsx
- ErrorsController
- update
- @commitlint/cli@^21.2.4
- registry.ts
- AuthLayout.tsx
- formatPhone.test.ts
- CreateAdminDrafts
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- @testing-library/jest-dom
- Animação sempre por primitivo de components/motion
- audit_event
- CreateRoleDrafts
- Admins/Index.tsx
- Badge
- PasswordsMailer
- v0.31.0 Alterado: lista de papéis deixa de ser tabela; admins do papel só com permissão de gerenciar admins
- create
- useRoleEditor.ts
- request.get? sozinho trata HEAD como mutação
- ApplicationController
- admins

## God Nodes (most connected - your core abstractions)
1. `react` - 170 edges
2. `vitest` - 168 edges
3. `Convenções de frontend (React/TypeScript)` - 156 edges
4. `react-i18next` - 142 edges
5. `@testing-library/react` - 123 edges
6. `Button()` - 104 edges
7. `lucide-react` - 90 edges
8. `docs/adr/README.md - Índice de ADRs` - 86 edges
9. `testing` - 74 edges
10. `DESIGN.md` - 66 edges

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

## Communities (421 total, 223 thin omitted)

### Community 0 - "Button"
Cohesion: 0.09
Nodes (31): Button(), AdminDraftBanner(), DataTableEntry(), DemoRow, DialogEntry(), DrawerEntry(), DropdownMenuEntry(), PageHeaderEntry() (+23 more)

### Community 1 - "CommandPalette.test.tsx"
Cohesion: 0.12
Nodes (22): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), BackdropFade() (+14 more)

### Community 2 - "StoreSettingsEditForm.tsx"
Cohesion: 0.15
Nodes (15): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+7 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.19
Nodes (14): SidebarItem, MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch() (+6 more)

### Community 5 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.18
Nodes (11): bin/rails admin:disable_two_factor, v0.4.0-preview: Painel de administração v1, Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável, Permissões padrão do papel owner, Reset de 2FA de outro admin (reset_two_factor) (+3 more)

### Community 6 - "QuickActions.tsx"
Cohesion: 0.06
Nodes (55): KeyboardShortcuts(), QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, ShortcutHint(), ShortcutHintProps (+47 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha"
Cohesion: 0.11
Nodes (21): Eventos de auditoria admin_draft_created/discarded/published, Autosave após 1,5 s por partial reload do Inertia (prop draft), on_delete cascade no admin e nullify no autor, Celular do rascunho criptografado (encrypts :phone), Editor concorrente sobrescreve rascunho (último grava), Selo Rascunho e aba Rascunhos na lista de admins, manage_admins vê, continua e descarta qualquer rascunho, Senha nunca guardada no rascunho (+13 more)

### Community 9 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 10 - "ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.20
Nodes (11): Calendário do campo de data mudava de altura entre meses, Corrigido: calendário não muda de altura entre meses, Data personalizada desmarca o período rápido, DateField: campo de data do design system com calendário em popover, Manutenção: grafo de conhecimento regenerado com todos os ADRs, Atividade recente: 6 eventos por página com paginação, Dia selecionado com fundo arredondado na cor de destaque, DateField (+3 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (28): devDependencies, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0, prettier@^3.9.10 (+20 more)

### Community 13 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.03
Nodes (61): ADR 0017 - Motion para animações componentizadas no frontend, ADR 0025 - Tipo de prop de página em arquivo próprio, página só compõe, sources, Lista de papéis estourava a largura a 320px, BaseController, ConfirmDialog, DataTable, DeleteAdminDialog (+53 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.11
Nodes (23): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+15 more)

### Community 15 - "Convenção dizia que layouts persistem, mas remontam a cada página"
Cohesion: 0.47
Nodes (5): Trocar de página leva foco ao main, Convenção dizia que layouts persistem, mas remontam a cada página, Espera de requisição por digitação precisa de wait: explícito, Ciclo de vida do Inertia exige system spec, não só unitário, useFocusOnPageChange

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.18
Nodes (13): Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController (+5 more)

### Community 18 - "Profile/Show.test.tsx"
Cohesion: 0.16
Nodes (7): DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema, TwoFactorNewFormValues, twoFactorNewSchema, { routerPatchMock, routerDeleteMock }

### Community 19 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @hookform/resolvers@^7.0.1, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, react@^19.3.1, react-dom@^19.3.1 (+12 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (52): ADR 0005 - Ambiente de desenvolvimento nativo no WSL (sem Docker), ADR 0008 - Docker permitido para ferramentas auxiliares, fora do ambiente de dev da aplicação, ADR 0009 - pnpm como gerenciador de pacotes Node, ADR 0011 - Tidewave como MCP server de debugging em desenvolvimento, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+44 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.16
Nodes (5): AdminPanel, AdminPanel::DashboardsController, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result

### Community 22 - "DESIGN.md"
Cohesion: 0.05
Nodes (56): Acessibilidade é baseline obrigatório, Separator decorativo e Skeleton aria-hidden, docs/roadmap/admin-redesign-pending-features.md, ADR 0019 - Hierarquia de componentes e organização de arquivo no frontend, ADR 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação (+48 more)

### Community 23 - "browser_helpers_spec.rb"
Cohesion: 0.18
Nodes (8): Exemplo de CPU lenta estourava o timeout de 5s do Ferrum, Specs de login à mão caíam no CI sem o prazo largo, Login nos system specs estourava 2s com a cena WebGL, Cuprite com timeout de 30s; exemplos de CPU lenta só fora do CI, all(minimum:) do Capybara para no primeiro elemento; usar count: com stagger, Login dos system specs espera SIGN_IN_WAIT de 30s, submit_login_form, Helpers de system spec (browser_helpers)

### Community 25 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.12
Nodes (14): BarActionContext, PageHeader, QuickActions, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto (+6 more)

### Community 26 - "ErrorPage.tsx"
Cohesion: 0.08
Nodes (25): ErrorCode(), ErrorMeta(), ErrorPage(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, ErrorPageSuggestion, errorPage (+17 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.09
Nodes (24): .markdownlint.json, .vscode/settings.json, AdminPanel::DashboardsController, AuditEvents::RecentActivity, GALLERY_LOAD_TIMEOUT, Show.test.tsx, Teste da galeria estourava 5s só na suíte completa, Array vazio via router.reload nunca chegava nos params do Rails (+16 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.19
Nodes (11): CustomCursor(), useMediaQuery(), CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep() (+3 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (22): Checagem de tipos é pnpm check, não tsc --noEmit, compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module (+14 more)

### Community 31 - "Dialog.tsx"
Cohesion: 0.26
Nodes (9): BlurPop(), BlurPopSide, ENTER_EASE, EXIT_EASE, offsetFor(), Dialog(), DialogProps, dialogContent (+1 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (11): Admin, ChangeReasonRequired, Admins, Admins::Search, Admins::Search::Result, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências (+3 more)

### Community 33 - "Current"
Cohesion: 0.06
Nodes (13): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::RequireTwoFactor (+5 more)

### Community 34 - "ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor"
Cohesion: 0.16
Nodes (16): ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor, Excluir papel comum com motivo e auditoria; barrado se há admins, Edição e criação de papel no painel de detalhe (Drawer no celular), Confirmação ao sair com alterações não salvas, owner não aceita rascunho de edição, 0.32.0-preview: papéis editados na lista, owner protegido no servidor, Excluir papel com motivo na auditoria; desabilitado se há admins, Novo papel abre o mesmo editor vazio na lista (+8 more)

### Community 35 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.12
Nodes (16): admin-redesign-pending-features.md, GlowSurface, Magnetic, MotionProvider, Odometer, Reveal, ShineSweep, Sparkline (+8 more)

### Community 36 - "Backend Conventions"
Cohesion: 0.09
Nodes (15): AdminPanel, Um event_type de AuditEvent por fato, Erro do painel vira página Inertia (AdminPanel::ErrorPages), Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco, Namespace não colide com model (AdminPanel vs Admin), PaperTrail só rastreia campo editorial, has_many through com dependent: :destroy para auditar revogação, desc de rake task nunca usa I18n.t (+7 more)

### Community 37 - "AdminPanel::RolesController"
Cohesion: 0.15
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "react"
Cohesion: 0.06
Nodes (27): ENTER_EASE, EXIT_EASE, MotionProvider(), EASE, PageTransition(), ScaleFade(), StaggerElement, StaggerGroup() (+19 more)

### Community 40 - "Toast.tsx"
Cohesion: 0.47
Nodes (5): Toast(), ToastProvider(), ToastProps, toast, renderToast()

### Community 41 - "tailwind-variants"
Cohesion: 0.52
Nodes (4): Avatar: contêiner é a imagem acessível, AvatarProps, avatarRoot, tailwind-variants

### Community 42 - "usePrismScene.ts"
Cohesion: 0.13
Nodes (12): SceneBackground(), readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms (+4 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste"
Cohesion: 0.12
Nodes (21): ADR 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste, ADR 0050 - Galeria de design disponível também em produção, docs/adapting-to-a-new-niche.md, Galeria de design acompanha o front, Galeria em produção exige admin autenticado com 2FA, somente leitura, Galeria exige admin autenticado, sem permissão própria, Galeria só em dev/teste, rota ausente em produção (substituída pelo 0050), Código da galeria carregado sob demanda (lazy) em chunk à parte (+13 more)

### Community 45 - "ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção"
Cohesion: 0.13
Nodes (15): ADR 0001 - Registrar decisões de arquitetura em ADRs, ADR 0018 - js-routes para helpers de rota tipados no frontend, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, Dependabot PR não recebe secrets: CI falha com ActiveRecord::Encryption::Errors::Configuration, routes.js, config/credentials/test.key, config/credentials/test.yml.enc, docs/bugs/infrastructure.md (+7 more)

### Community 46 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 47 - "AuditEventFilters.tsx"
Cohesion: 0.20
Nodes (13): ActivityFeed, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, AuditEventFiltersProps, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors() (+5 more)

### Community 48 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.07
Nodes (27): bin/rails admin:create, bin/rails db:seed, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants (+19 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "useMotionDisabled"
Cohesion: 0.09
Nodes (28): GlowSurface(), follow(), GlowSurfaceProps, HOVER, IconNudgeProps, LEAVE, PRESS, SELECT (+20 more)

### Community 52 - "Timeline.tsx"
Cohesion: 0.16
Nodes (14): dayFormat, timeFormat, Timeline(), TimelineRow(), TimelineItem, TimelineProps, DayGroup, dayKey() (+6 more)

### Community 53 - "Estados de carregamento seguem DESIGN.md seção 9"
Cohesion: 0.12
Nodes (15): sources, _boot_screen.html.erb, boot.css, Button, DESIGN.md, navigation-progress, scrollbar.css, Spinner (+7 more)

### Community 54 - "RoleDraft"
Cohesion: 0.11
Nodes (6): AdminPanel, AdminPanel::RoleDraftsController, RoleDraft, RoleDrafts, RoleDrafts::Remove, wait_for_draft()

### Community 55 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 56 - "records.ts"
Cohesion: 0.16
Nodes (15): INITIAL, RecordsState, RecordsStatus, useCommandPaletteRecords(), canSearchRecords(), EMPTY_RECORDS, fetchPaletteRecords(), MIN_RECORD_QUERY_LENGTH (+7 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "useCommandPaletteBody.ts"
Cohesion: 0.11
Nodes (23): Entry, EntryGroup, GROUPS, isMoveKey(), MOVES, useCommandPaletteBody(), onKeyDown(), ACTION_ORDER (+15 more)

### Community 59 - "CommandPaletteBody.tsx"
Cohesion: 0.19
Nodes (11): CommandPaletteBody(), CommandPaletteBodyGroup, CommandPaletteBodyOption, CommandPaletteBodyProps, commandPaletteBody, CommandPaletteGroup(), CommandPaletteGroupProps, commandPaletteGroup (+3 more)

### Community 60 - "Registro de bugs (README)"
Cohesion: 0.12
Nodes (17): Trocar o papel de um admin não gerava nenhum registro de auditoria, Bug: trocar senha com password em branco passava sem trocar, Bug: dois campos de senha atual com o mesmo label, Bug: gerador de senha não validava quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste de tradução tautológico com I18n.t() (+9 more)

### Community 61 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 62 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.11
Nodes (21): DESIGN.md, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear, Cartões do tema escuro usavam a sombra do tema claro (+13 more)

### Community 63 - "AdminSecurity.tsx"
Cohesion: 0.13
Nodes (15): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, AdminSecurity(), DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues (+7 more)

### Community 64 - "AdminPanel::AdminsController"
Cohesion: 0.11
Nodes (5): AdminPanel, AdminPanel::AdminsController, AdminDraft, AdminDrafts, AdminDrafts::Remove

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`"
Cohesion: 0.38
Nodes (4): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`, Regra: PR com mudança visível ganha entrada em unreleased.md, Estrutura docs/bugs e docs/changelog

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "command_merge"
Cohesion: 0.13
Nodes (4): ci.yml job knowledge_graph, Passo 1: bin/graphify-sync-docs pending lista docs sem extração (mesmo comando do CI), Passo 2: reuse reaproveita extração quando o conteúdo não mudou; na dúvida, extrair, CI bloqueia PR com doc/imagem sem extração; versão do graphify fixada no job

### Community 69 - "useTheme.ts"
Cohesion: 0.17
Nodes (19): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+11 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - "usePanelLayout.ts"
Cohesion: 0.06
Nodes (32): AdminPanel, AdminPanel::StoreSettingsController, MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount (+24 more)

### Community 72 - "AdminPanel::AdminDraftsController"
Cohesion: 0.19
Nodes (4): AdminPanel, AdminPanel::AdminDraftsController, AdminDrafts, AdminDrafts::Save

### Community 73 - "Card"
Cohesion: 0.16
Nodes (16): Card(), CardProps, DesignSystemGallery(), GalleryControls(), GalleryControlsProps, GalleryEntry(), GalleryNav(), GalleryNavProps (+8 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "Tooltip.tsx"
Cohesion: 0.17
Nodes (13): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, SidebarSearchProps, IconNudge(), Tooltip() (+5 more)

### Community 76 - "CLAUDE.md"
Cohesion: 0.05
Nodes (49): docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Categoria de bugs: Acessibilidade, Categoria de bugs: Audit logging, Categoria de bugs: Autenticação, Categoria de bugs: I18n e validação, Categoria de bugs: Infraestrutura (+41 more)

### Community 77 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.12
Nodes (23): Adapting to a new niche, ADR 0002 - Instância única configurável, não multi-tenant, ADR 0003 - Admin/CMS 100% codado, sem gem de scaffolding e sem page builder, ADR 0004 - Clean Code, Clean Architecture e SOLID como baseline, ADR 0006 - Licença open source MIT, ADR 0007 - Escopo: e-commerce de produtos digitais apenas, Grafo de conhecimento graphify versionado, MCP server e CI, docs/adr/README.md - Índice de ADRs (+15 more)

### Community 78 - "DateRangePicker.tsx"
Cohesion: 0.16
Nodes (14): DateField(), DateFieldProps, dayPickerClassNames, DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, DateFieldEntry() (+6 more)

### Community 79 - "ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto"
Cohesion: 0.08
Nodes (35): AdminPanel::BaseController, AdminPanel::ErrorPages, AdminPanel::TwoFactorsController, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, 2FA aplicado em dois níveis: servidor bloqueia mutação, cliente mostra Dialog não-fechável, ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto, 403 mostra só a chave da permissão e vem antes da busca do registro, Rota catch-all sob /admin renderiza o 404 e herda a autenticação (+27 more)

### Community 80 - "Tabs.tsx"
Cohesion: 0.11
Nodes (27): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, Tabs, TabsContent() (+19 more)

### Community 81 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 82 - "ADR 0062 - Rascunhos de papel guardados no servidor"
Cohesion: 0.12
Nodes (19): ADR 0062 - Rascunhos de papel guardados no servidor, Autosave 1,5 s via partial reload da prop draft, Permissões nulas = intocada, vazia = desmarcou todas, Um rascunho de edição por papel e um de papel novo por autor, Eventos de auditoria role_draft_created/discarded/published, Cascade na exclusão do papel e nullify na do autor, Aba Rascunhos na lista de papéis, Tabela role_drafts (+11 more)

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

### Community 88 - "AuditEvents/Index.tsx"
Cohesion: 0.21
Nodes (13): AuditFieldChange, getAuditEventBadgeTone(), emailOrFallback(), getAuditEventDescription(), AuditDiff(), fieldLabel(), AuditEntryDetail(), fullDate (+5 more)

### Community 91 - "Roles/Index.types.ts"
Cohesion: 0.07
Nodes (32): DataTableSearchInput(), DataTableSearchInputProps, GROUP_KEYS, GROUP_ORDER, groupOf(), groupPermissions(), PermissionGroup, PermissionGroupId (+24 more)

### Community 92 - "lucide-react"
Cohesion: 0.11
Nodes (26): PageHeader(), PageHeaderMetric, PageHeaderProps, PageHeaderVariant, pageHeader, useBarAction(), withPanelLayout(), directionOffset (+18 more)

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
Cohesion: 0.08
Nodes (27): AdminAuthentication::VerifyTwoFactorCode, FileDropzone, PasswordsMailer, StoreSetting, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec (+19 more)

### Community 98 - "Drawer.tsx"
Cohesion: 0.20
Nodes (11): offsetFor(), SlideFade(), SlideFadeDirection, Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay (+3 more)

### Community 100 - "ADR 0054 - Releases versionadas com tag no Git e release no GitHub"
Cohesion: 0.09
Nodes (29): ADR 0054 - Releases versionadas com tag no Git e release no GitHub, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro), System specs com marcação fine_pointer: true (Chromium headless sem apontador) (+21 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "StatCard.tsx"
Cohesion: 0.06
Nodes (34): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, LightRibbons(), LightRibbonsProps, Odometer() (+26 more)

### Community 105 - "ActivityFilter.tsx"
Cohesion: 0.16
Nodes (14): NO_FILTERS, PRESETS, ActivityFilterProps, ActivityFilterValue, NO_FILTERS, useActivityFeed(), changeFilters(), localTimestamp() (+6 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.11
Nodes (46): AdminsController, ADR 0043 - Grafo de conhecimento do repositório com graphify, versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, Ids canônicos (adrNNNN com rótulo do H1, doc_*, graphify ids), Regras: confidence EXTRACTED/INFERRED/AMBIGUOUS, sem inventar aresta, sem segredos, source_file da lista, Saída: só JSON válido, validado com python3, resposta de uma linha, Ler arquivos do disco, nunca de cópia em contexto (CLAUDE.md pode estar desatualizado), O que extrair: convenções, ADRs, bugs, changelog, imagens, arquivos de código citados (+38 more)

### Community 108 - "v0.26.0-preview: Atividade recente igual ao protótipo"
Cohesion: 0.12
Nodes (18): ActivityFilter, Timeline, ActivityList, v0.25.0-preview: Atividade recente do painel, docs/bugs/testing-and-tooling.md, v0.26.0-preview: Atividade recente igual ao protótipo, lib/activity (periodPreset, localTimestamp), Checklist: nenhum *.test.tsx em pages/ (+10 more)

### Community 109 - "Dashboard/Show.tsx"
Cohesion: 0.22
Nodes (11): ShortcutKey(), useShortcutSequence(), formatLongDate(), GreetingPeriod, greetingPeriod(), DashboardShow(), @inertiajs/core, InertiaConfig (+3 more)

### Community 110 - "ActivityFeed.tsx"
Cohesion: 0.15
Nodes (14): ActivityList(), ActivityFeed(), FILTERABLE_EVENT_TYPES, Pagination(), PaginationProps, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES (+6 more)

### Community 131 - "ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI"
Cohesion: 0.12
Nodes (17): ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, BackdropFade, dayPickerClassNames, DropdownMenu, FilterPopover, Popover, Select (+9 more)

### Community 132 - "ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados"
Cohesion: 0.08
Nodes (29): ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados, Admins::Search, BackdropFade, BlurPop, DirectionalSwap, glass-surface, isModalOpen, login_succeeded (AuditEvent) (+21 more)

### Community 134 - "ADR 0021 - Modelo de RBAC: Role com permissões configuráveis"
Cohesion: 0.09
Nodes (18): ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0024 - AuditEvent distingue quem agiu de quem é o evento, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0042 - Papel owner sempre tem toda permissão existente, Owner imutável no servidor (update/destroy recusam, before_destroy), AuditEvent, Dado de bootstrap em db/seeds.rb idempotente, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb` (+10 more)

### Community 135 - "CHANGELOG.md"
Cohesion: 0.10
Nodes (21): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, v0.22.0-preview: Telas de acesso, ADR 0057 registra marca da loja e que nenhuma tela de acesso expõe o e-mail, Telas de login, 2FA, esqueci senha e nova senha com visual novo (fundo 3D, cartão de vidro), FormField ganha hint e --beam-duration, Aviso do Lembrar de mim muda com a marcação (24h / 30 dias), Login dos system specs espera com prazo largo (+13 more)

### Community 141 - "ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.13
Nodes (16): ADR 0026 - Componente `FormField` pro trio label/input/erro repetido, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, fakeRegister, AuthLayout, AuthBrand, AuthLayout, FormField, PasswordGenerator (+8 more)

### Community 143 - "docs/bugs/accessibility.md"
Cohesion: 0.12
Nodes (14): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Barra de rolagem temática só em quatro contêineres e regras mortas no Chromium, Bug: Dialog sem aria-describedby (#56), Bug: borda de campo abaixo de 3:1 (#120) (+6 more)

### Community 145 - "success"
Cohesion: 0.29
Nodes (7): quick_actions, update, update, update, failure, invalid, success

### Community 148 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.10
Nodes (22): ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design (+14 more)

### Community 149 - "FilterPopover.tsx"
Cohesion: 0.24
Nodes (8): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, FilterPopoverEntry()

### Community 159 - "ADR 0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.18
Nodes (14): ADR 0027 - Ícones agrupados em `components/shared/icons/`, ADR 0032 - lucide-react como fonte de ícones da interface, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Card, CardBody, CardFooter, CardHeader (+6 more)

### Community 160 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 167 - "NavigationProgress.tsx"
Cohesion: 0.29
Nodes (8): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), { on }

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.07
Nodes (31): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+23 more)

### Community 172 - "Checkbox"
Cohesion: 0.16
Nodes (12): ActivityFilter(), Checkbox(), CheckboxProps, checkbox, MultiSelect(), MultiSelectOption, MultiSelectProps, CheckboxEntry() (+4 more)

### Community 174 - "Switch.tsx"
Cohesion: 0.36
Nodes (6): Switch(), SwitchProps, switchRoot, switchThumb, states, SwitchEntry()

### Community 180 - "Popover.tsx"
Cohesion: 0.31
Nodes (6): Popover(), PopoverProps, popoverContent, popoverScrollArea, Controlled(), Rolagem interna em wrapper, não no Content com padding

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.14
Nodes (8): adr_graph(), AdrFilesTest, AdrProblemsTest, edge(), graph(), MergeFragmentsTest, node(), NormalizeAdrsTest

### Community 194 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.29
Nodes (6): jsdom não calcula layout (offsetLeft/offsetWidth zero), Radix RadioGroup/Tabs marcam opção por seta só com tecla pressionada, System spec que mede após transição não usa sleep fixo, box(), wait_until_aligned(), useSlidingIndicator

### Community 214 - "Role"
Cohesion: 0.10
Nodes (7): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 215 - "AuditTimeline::Search"
Cohesion: 0.09
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditTimeline, AuditTimeline::Search, AuditTimeline::Search::Entry, AuditTimeline::Search::Result, entry_for() (+1 more)

### Community 220 - "TimeInput.tsx"
Cohesion: 0.29
Nodes (6): HOURS, MINUTES, parseValue(), TimeInput(), TimeInputProps, TimeInputEntry()

### Community 233 - "useAdminsEditForm.ts"
Cohesion: 0.10
Nodes (26): DRAFT_AUTOSAVE_DELAY_MS, DraftSaveStatus, Payload, AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminsNewFormValues, adminsNewSchema (+18 more)

### Community 234 - "CustomCursor.test.tsx"
Cohesion: 0.22
Nodes (3): NATIVE_CURSOR_HIDDEN_ATTRIBUTE, FINE, mockMedia()

### Community 235 - "setup.ts"
Cohesion: 0.20
Nodes (8): Popover, ResizeObserverStub, window.matchMedia ausente no jsdom quebrava testes do Popover, Testing Library não limpava o DOM entre exemplos, afterEach cleanup global do Testing Library, jsdom sem HTMLCanvasElement.getContext, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 238 - "audit-logging"
Cohesion: 0.12
Nodes (20): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, AdminSession, authenticate_with_password_spec (+12 more)

### Community 239 - "activityWhen.ts"
Cohesion: 0.20
Nodes (10): ActivityListItem, ActivityListProps, activityWhen(), dayFormat, splitActor(), timeFormat, AdminActivity(), AdminActivityEvent (+2 more)

### Community 240 - "PanelLayout.tsx"
Cohesion: 0.09
Nodes (21): AdminsController, Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, PanelLayout(), Topbar() (+13 more)

### Community 241 - "react-i18next"
Cohesion: 0.09
Nodes (33): Skeleton(), Spinner(), SpinnerProps, spinner, GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps (+25 more)

### Community 242 - "barAction.test.tsx"
Cohesion: 0.25
Nodes (4): Callback, FakeIntersectionObserver, observers, jsdom sem IntersectionObserver nem inert

### Community 243 - "AdminTwoFactor::GenerateSecret"
Cohesion: 0.25
Nodes (3): AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 245 - "AdminPanel::Authentication"
Cohesion: 0.10
Nodes (6): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::TwoFactorAuthenticationsController, AdminPanel, AdminPanel::Authentication

### Community 247 - "v0.21.0-preview: Busca de registros na paleta"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 249 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 250 - "vitest"
Cohesion: 0.05
Nodes (24): base, Harness(), options, { visitMock, pageProps }, sections, mockUseReducedMotion, mockUseReducedMotion, renderConfirmDialog() (+16 more)

### Community 252 - "i18n"
Cohesion: 0.25
Nodes (8): ADR 0041 - Exclusão de conta de admin, ptBR, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo, docs/bugs/i18n-and-data-validation.md, Gotcha: valor novo de enum exige atualizar todos os mapeamentos, Convenção: i18next com chave literal, sem sintaxe de seletor

### Community 253 - "Scaffold do Inertia Rails nunca removido, root_url dependia dele"
Cohesion: 0.18
Nodes (9): AdminPanel::Authentication, AdminPanel::AuthorizationTestController, AdminPanel::TwoFactorsController, InertiaExampleController, namespace com as: prefixa admin_ antes do nome, quebrando helper, Scaffold do Inertia Rails nunca removido, root_url dependia dele, Rails.application.routes.append num spec causava 404 só em CI, spec/controllers/concerns/admin_panel/authorization_spec.rb (+1 more)

### Community 255 - "infrastructure"
Cohesion: 0.15
Nodes (13): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825) (+5 more)

### Community 256 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 257 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 258 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 269 - "v0.29.0-preview (changelog)"
Cohesion: 0.29
Nodes (7): Barra de salvar volta a Nenhuma alteração pendente após Descartar, Cabeçalho do editar com e-mail, nome e nota de própria conta, Dica do formato do celular nos formulários, Resetar 2FA fica visível e desabilitado com o motivo, Barra de salvar fixa nos formulários de admin, Seção Segurança no editar admin (Resetar 2FA e Excluir), v0.29.0-preview (changelog)

### Community 271 - "rails_helper.rb"
Cohesion: 0.20
Nodes (7): Opções do Cuprite nunca valiam: driven_by re-registra o driver, Specs do cursor falhavam na suíte completa: flags do Chromium só valem na primeira sessão, Opção do Cuprite vai em driven_by options, não em register_driver, Cursor personalizado exige fine_pointer: true em sessão própria, center_of(), current_center_of(), wait_until()

### Community 272 - "destroy"
Cohesion: 0.33
Nodes (7): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy, destroy

### Community 274 - "vite.config.ts"
Cohesion: 0.17
Nodes (14): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite@^8.3.5, vite-plugin-ruby@^5.2.6, packageManager, private, type (+6 more)

### Community 275 - "security"
Cohesion: 0.07
Nodes (29): ADR 0010 - Práticas de segurança como baseline obrigatório, ADR 0063 - Auditoria em linha do tempo unificada com as mudanças de registro, Detalhe na URL via audit_open, Celular mascarado no servidor na auditoria, Tipos record_created, record_updated, record_destroyed, AuditEvents::Search, AuditTimeline::Presenter, AuditTimeline::Search (+21 more)

### Community 276 - "Nome do admin logado não chegava ao menu da conta nem ao avatar"
Cohesion: 0.33
Nodes (6): AdminPanel::BaseController, Avatar, SharedProps, UserMenu, Avatar com delayMs fixo atrasava as iniciais, Nome do admin logado não chegava ao menu da conta nem ao avatar

### Community 278 - "v0.24.0-preview: Páginas 500 e sessão expirada"
Cohesion: 0.22
Nodes (11): v0.24.0-preview: Páginas 500 e sessão expirada, 500 passa da página estática para a página do painel, Entrada da página 500 na galeria de design, Página 500 em tela cheia com código de erro copiável, Página de sessão expirada (CSRF vencido) com retorno pós-login, ErrorMeta, ErrorScreen, AdminPanel::ErrorsController (+3 more)

### Community 279 - "docs/contributing/frontend-conventions.md"
Cohesion: 0.33
Nodes (6): SidebarNav, E-mail longo no feed de atividade estourava a largura a 320px, Select (Radix) uncontrolled to controlled por falta de defaultValues, Nav da sidebar desenhava barra de rolagem horizontal ao expandir, docs/contributing/frontend-conventions.md, useAdminsNewForm

### Community 280 - "DataTable.tsx"
Cohesion: 0.06
Nodes (35): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableProps, DataTableSort, DataTableSortDirection (+27 more)

### Community 281 - "ActivityFeed.test.tsx"
Cohesion: 0.11
Nodes (15): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), currentMonthDay(), event() (+7 more)

### Community 283 - "fonts.test.ts"
Cohesion: 0.33
Nodes (4): @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 284 - "0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.33
Nodes (5): 0028 - Acessibilidade como baseline obrigatório, Consequências, Contexto, Decisão, Status

### Community 311 - "attributes"
Cohesion: 0.08
Nodes (25): attributes, errors, attributes, change_reason, email_address, first_name, last_name, password (+17 more)

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable"
Cohesion: 0.11
Nodes (22): AdminRowActionsButtons, AdminRowActionsMenu, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+14 more)

### Community 322 - "docs/bugs/code-structure.md"
Cohesion: 0.18
Nodes (11): DataTable, MobileNav, SidebarBrand, app/frontend/assets/, Ctrl+K ignorado durante a animação de saída do diálogo, Cartão mobile da DataTable aninhava div dentro de p, Drawer de detalhe da DataTable repetia a primeira coluna, Linha divisória do drawer mobile parava antes do botão de fechar (+3 more)

### Community 323 - "0048 - Telas de acesso e de erro do painel são exclusivas do admin"
Cohesion: 0.33
Nodes (5): 0048 - Telas de acesso e de erro do painel são exclusivas do admin, Consequências, Contexto, Decisão, Status

### Community 324 - "0025 - Tipo de prop de página em arquivo próprio, página só compõe"
Cohesion: 0.33
Nodes (6): AdminToEdit, 0025 - Tipo de prop de página em arquivo próprio, página só compõe, Consequências, Contexto, Decisão, Status

### Community 325 - "System specs do CI estouravam prazo do login por WebGL em software"
Cohesion: 0.24
Nodes (4): SceneBackground, System specs do CI estouravam prazo do login por WebGL em software, Stub de getContext devolve contexto só para 2d, System specs rodam com WebGL desligado; webgl: true para a cena

### Community 328 - "AdminDrafts::Search"
Cohesion: 0.33
Nodes (3): AdminDrafts, AdminDrafts::Search, AdminDrafts::Search::Result

### Community 330 - "Páginas de erro do painel (ErrorPage)"
Cohesion: 0.18
Nodes (11): ErrorPage, ErrorScreen, Forbidden, NotFound, Parallax, useAutoFocus, useCopyToClipboard, useFocusOnPageChange (+3 more)

### Community 333 - "ADR 0013 - Autenticação de admin e audit logging"
Cohesion: 0.11
Nodes (10): Admin, Admin::PHONE_FORMAT, ADR 0013 - Autenticação de admin e audit logging, ADR 0036 - Nome, sobrenome e celular na conta de admin, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, admin_spec, ChangeReasonRequired (+2 more)

### Community 339 - "*.test.tsx em app/frontend/pages vazava pro build"
Cohesion: 0.50
Nodes (5): @inertiajs/vite, app/frontend/pages/, app/frontend/test/pages/, *.test.tsx em app/frontend/pages vazava pro build, Nunca colocar *.test.tsx em app/frontend/pages

### Community 340 - "0031 - Tokens de design semânticos para o painel admin"
Cohesion: 0.33
Nodes (5): 0031 - Tokens de design semânticos para o painel admin, Consequências, Contexto, Decisão, Status

### Community 341 - "roles"
Cohesion: 0.33
Nodes (6): roles, create, success, create, owner_immutable, update

### Community 344 - ".call"
Cohesion: 0.32
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 345 - "RoleDrafts::Search"
Cohesion: 0.33
Nodes (3): RoleDrafts, RoleDrafts::Search, RoleDrafts::Search::Result

### Community 346 - "i18n"
Cohesion: 0.14
Nodes (12): ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, Bug: descrições de rake tasks admin como Translation missing, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty, i18n (+4 more)

### Community 350 - "AuditEvents/Index.tsx"
Cohesion: 0.22
Nodes (11): AuditEntry, AuditEntryDetail, AuditEventRecord, AuditRecordSummary, AuditEventsIndexProps, actors, baseEntry, entries (+3 more)

### Community 352 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 361 - "Label"
Cohesion: 0.10
Nodes (27): FormSection(), FormSectionProps, SaveBar(), SaveBarProps, card, FieldError(), FieldErrorProps, fieldError (+19 more)

### Community 362 - "Comentário ERB com tag de saída aninhada quebrava o script de tema"
Cohesion: 0.25
Nodes (7): AdminPanel::QuickActionsController, AdminPanel::SessionsController, CONTRIBUTING.md, app/views/layouts/application.html.erb, Namespace Admin:: colidia com o model Admin, Comentário ERB com tag de saída aninhada quebrava o script de tema, params com array vazio chega como [""] no controller

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "EmptyState"
Cohesion: 0.43
Nodes (4): EmptyState(), EmptyStateProps, emptyState, EmptyStateEntry()

### Community 365 - "AdminPanel::ErrorPages"
Cohesion: 0.15
Nodes (6): AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel::ErrorPages

### Community 368 - "v0.7.0-preview: Acesso, sessão e entrada animada"
Cohesion: 0.29
Nodes (8): Telas de acesso em duas colunas com painel de marca, Exclusão de admin com permissão delete_admin, Primeiro spec de sistema e CONTRIBUTING dividido por área, Corrigido: admin sem 2FA via telas além de dashboard e perfil, Papel owner sempre com toda permissão, v0.7.0-preview: Acesso, sessão e entrada animada, Expiração de sessão: 24h ou 30 dias com Lembrar de mim, delete_admin

### Community 369 - "ApplicationRecord"
Cohesion: 0.11
Nodes (11): AdminRecoveryCode, AdminSession, ApplicationRecord, RolePermission, StoreSetting, AddRoleToAdmins, AddRoleToAdmins::MigrationAdmin, AddRoleToAdmins::MigrationPermission (+3 more)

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

### Community 376 - "Rascunho do autosave reaplicado por cima do Descartar"
Cohesion: 0.40
Nodes (3): Rascunho do autosave reaplicado por cima do Descartar, Formulário de editar admin ficava não salvo depois de Descartar, useAdminsEditForm

### Community 377 - "admin"
Cohesion: 0.40
Nodes (5): sessions, store_settings, invalid_credentials, admin, create

### Community 378 - "Busca da DataTable fazia requisição e histórico por tecla"
Cohesion: 0.50
Nodes (4): Admins, Roles, Busca da DataTable fazia requisição e histórico por tecla, useDataTable

### Community 379 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 382 - "update"
Cohesion: 0.50
Nodes (4): profiles, update, blank_password, invalid_current_password

### Community 385 - "registry.ts"
Cohesion: 0.17
Nodes (10): BannerEntry(), ErrorPageEntry(), DemoValues, FormFieldEntry(), LinkEntry(), BootScreenEntry(), CustomCursorEntry(), STATES (+2 more)

### Community 386 - "AuthLayout.tsx"
Cohesion: 0.10
Nodes (19): AuthBrand(), AuthBrandProps, authBrand, AuthLayout(), AuthLayoutProps, authLayout, Banner(), BannerProps (+11 more)

### Community 389 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.08
Nodes (27): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, AppVersion (selo), PageHeader (+19 more)

### Community 398 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.32
Nodes (8): BlurPop, DropdownMenu, PageTransition, Tooltip, Tooltip não animava a saída, Clique durante a animação de entrada errava o botão, click_button_when_stable, click_button_when_stable depois de animação de entrada

### Community 407 - "Admins/Index.tsx"
Cohesion: 0.09
Nodes (22): ErrorAction(), ButtonProps, button, AdminDraftRowActions(), AdminFilters(), AdminRowActionsButtons(), ReloadFn, useAdminFilters() (+14 more)

### Community 409 - "Badge"
Cohesion: 0.17
Nodes (15): Avatar(), Badge(), BadgeProps, badge, DataTableColumn, lastAccessLabel(), getAdminColumns(), draftName() (+7 more)

### Community 412 - "PasswordsMailer"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 414 - "create"
Cohesion: 0.06
Nodes (31): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+23 more)

### Community 418 - "useRoleEditor.ts"
Cohesion: 0.11
Nodes (19): useDraftAutosave(), useUnsavedChangesGuard(), PasswordResetFormValues, passwordResetSchema, DeleteRoleFormValues, deleteRoleSchema, RoleDraft, RoleFormValues (+11 more)

### Community 432 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

## Knowledge Gaps
- **521 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `Data personalizada desmarca o período rápido` (+516 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1634 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **223 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI`, `QuickActions.tsx`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `eslint.config.mjs`, `ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `DESIGN.md`, `docs/contributing/frontend-conventions.md`, `DataTable.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ErrorPage.tsx`, `fonts.test.ts`, `CustomCursor.tsx`, `ADR 0033 - Partes de componente composto ficam na pasta do componente pai`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `Animação sempre por primitivo de components/motion`, `react`, `GlassEntry.tsx`, `ADR 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste`, `ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção`, `Popover.tsx`, `Timeline.tsx`, `Estados de carregamento seguem DESIGN.md seção 9`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `docs/bugs/code-structure.md`, `useTheme.ts`, `Páginas de erro do painel (ErrorPage)`, `Tooltip.tsx`, `CLAUDE.md`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `ADR 0062 - Rascunhos de papel guardados no servidor`, `PasswordGenerator`, `Roles/Index.types.ts`, `lucide-react`, `testing`, `ADR 0054 - Releases versionadas com tag no Git e release no GitHub`, `Label`, `ActivityFilter.tsx`, `Dashboard/Show.tsx`, `ActivityFeed.tsx`, `PanelLayout.tsx`, `Componentes Input, Button, Label, FieldError`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _521 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.0899854862119013 - nodes in this community are weakly interconnected._
- **Why does `docs/adr/README.md - Índice de ADRs` connect `docs/adr/README.md - Índice de ADRs` to `0004 - Clean Code, Clean Architecture e SOLID como baseline`, `ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI`, `ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados`, `ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior`, `ADR 0021 - Modelo de RBAC: Role com permissões configuráveis`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `Convenções de frontend (React/TypeScript)`, `ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio`, `security`, `docs/environment-setup.md`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `DESIGN.md`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `0028 - Acessibilidade como baseline obrigatório`, `ADR 0033 - Partes de componente composto ficam na pasta do componente pai`, `Admin`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `ADR 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste`, `ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção`, `AuditEventFilters.tsx`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/``, `0048 - Telas de acesso e de erro do painel são exclusivas do admin`, `0025 - Tipo de prop de página em arquivo próprio, página só compõe`, `usePanelLayout.ts`, `CLAUDE.md`, `ADR 0013 - Autenticação de admin e audit logging`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `ADR 0062 - Rascunhos de papel guardados no servidor`, `0031 - Tokens de design semânticos para o painel admin`, `ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização`, `0019 - Hierarquia de componentes e organização de arquivo no frontend`, `i18n`, `0020 - Tema claro/escuro via classe, não só `prefers-color-scheme``, `testing`, `ADR 0054 - Releases versionadas com tag no Git e release no GitHub`, `Grafo de conhecimento (graphify) - guia`, `0001 - Registrar decisões de arquitetura em ADRs`, `i18n`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `CommandPalette.test.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11553030303030302 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `CommandPalette.test.tsx`, `AuthLayout.tsx`, `Separator.tsx`, `Sidebar.test.tsx`, `formatPhone.test.ts`, `QuickActions.tsx`, `registry.ts`, `package.json`, `ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio`, `UserMenu.tsx`, `Convenções de frontend (React/TypeScript)`, `Profile/Show.test.tsx`, `vite.config.ts`, `DESIGN.md`, `Admins/Index.tsx`, `DataTable.tsx`, `ActivityFeed.test.tsx`, `ErrorPage.tsx`, `Badge`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `CustomCursor.tsx`, `fonts.test.ts`, `Select.tsx`, `NavigationProgress.tsx`, `react`, `Toast.tsx`, `usePrismScene.ts`, `GlassEntry.tsx`, `useMotionDisabled`, `Timeline.tsx`, `Estados de carregamento seguem DESIGN.md seção 9`, `Card.test.tsx`, `records.ts`, `useCommandPaletteBody.ts`, `AdminSecurity.tsx`, `useTwoFactorRecoveryCodes.ts`, `useTheme.ts`, `usePanelLayout.ts`, `Card`, `Tabs.tsx`, `GradientBlob.test.tsx`, `usePasswordGenerator.ts`, `AuditEvents/Index.tsx`, `Roles/Index.types.ts`, `lucide-react`, `AuditEvents/Index.tsx`, `useCopyToClipboard`, `Drawer.tsx`, `StatCard.tsx`, `Label`, `CustomCursor.test.tsx`, `ActivityFilter.tsx`, `useAdminsEditForm.ts`, `Dashboard/Show.tsx`, `ActivityFeed.tsx`, `activityWhen.ts`, `PanelLayout.tsx`, `setup.ts`, `barAction.test.tsx`, `persistentLayout.test.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._