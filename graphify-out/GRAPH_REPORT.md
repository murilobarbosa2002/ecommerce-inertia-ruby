# Graph Report - ecommerce-inertia-ruby  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4572 nodes · 9821 edges · 436 communities (213 shown, 223 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 232 edges (avg confidence: 0.69)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `62c701b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- useErrorSuggestions.ts
- StoreSettingsEditForm.tsx
- with
- Sidebar.test.tsx
- v0.2.0-preview: Autenticação do admin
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
- zod
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- DESIGN.md
- browser_helpers_spec.rb
- AuditTimeline::Presenter
- surfaceEffects.test.tsx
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
- Backend Conventions
- AdminPanel::RolesController
- deploy.yml
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- PanelLayout.tsx
- Avatar.tsx
- usePrismScene.ts
- workers
- FilterPopover.tsx
- ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção
- ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio
- AuditEventFilters.tsx
- Tooltip.tsx
- AdminPanel::PasswordsController
- useSidebarState.ts
- Timeline.tsx
- Estados de carregamento seguem DESIGN.md seção 9
- RoleDraft
- CardBody.tsx
- records.ts
- production
- useCommandPaletteBody.ts
- CommandPaletteBody.tsx
- Registro de bugs (README)
- two_factors
- ADR 0055 - Atalhos de teclado personalizados e guardados por conta
- quickActions.ts
- AdminPanel::AdminsController
- cache.yml
- useDeleteRoleForm.ts
- useTwoFactorRecoveryCodes.ts
- command_merge
- useTheme.ts
- compilerOptions
- AdminPanel::Authentication
- AdminDrafts::Save
- DesignSystemGallery.tsx
- scripts
- useIsVisible.test.tsx
- CLAUDE.md
- StatCard.tsx
- SegmentedControl.tsx
- ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto
- Tabs.tsx
- GradientBlob.test.tsx
- Animação sempre por primitivo de components/motion
- updates
- usePasswordGenerator.ts
- ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- PasswordGenerator
- docs/bugs/code-structure.md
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
- isHoverPointer
- EcommerceInertiaRuby
- CreateActiveStorageTables
- ActivityFilter.tsx
- CommandPalette::Search
- Grafo de conhecimento (graphify) - guia
- shortcuts.ts
- usePanelLayout.ts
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
- Dialog.tsx
- ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados
- ADR 0021 - Modelo de RBAC: Role com permissões configuráveis
- ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página
- BrowserHelpers
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- create
- pnpm-workspace.yaml
- LightRibbons.tsx
- success
- ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova
- ADR 0042 - Papel owner sempre tem toda permissão existente
- admin_credentials.rb
- DateRangePicker.tsx
- Select.tsx
- DataTable.test.tsx
- GlassEntry.tsx
- Checkbox
- Switch.tsx
- Odometer.tsx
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
- ADR 0062 - Rascunhos de papel guardados no servidor
- useAdminsEditForm.ts
- useMotionDisabled
- setup.ts
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- activityWhen.ts
- Topbar.tsx
- react-i18next
- fonts.test.ts
- react
- Popover.tsx
- Current
- development
- v0.23.0-preview: Páginas 404 e 403
- code-style-and-architecture
- Dashboard/Show.tsx
- vitest
- i18n
- Scaffold do Inertia Rails nunca removido, root_url dependia dele
- Badge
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
- RolesIndex
- roles
- rails_helper.rb
- destroy
- vite.config.ts
- security
- Skeleton
- v0.24.0-preview: Páginas 500 e sessão expirada
- models
- motion
- ActivityFeed.test.tsx
- ErrorPage.tsx
- usePasswordNewForm.ts
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- attributes
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- docs/bugs/accessibility.md
- AdminPanel::DesignSystemsController
- docs/contributing/frontend-conventions.md
- useKeyboardShortcuts.test.tsx
- 0025 - Tipo de prop de página em arquivo próprio, página só compõe
- System specs do CI estouravam prazo do login por WebGL em software
- RoleDrafts::Save
- AdminSession
- AdminDrafts::Search
- Páginas de erro do painel (ErrorPage)
- SkipLink em layout com navegação
- InertiaHelpers
- docs/adr/README.md - Índice de ADRs
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- Itens já existentes para religar à interface nova
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco
- Contraste sobre vidro no pior caso, com fallback sólido
- .call
- RoleDrafts::Search
- ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- AuditEvents/Index.tsx
- application.html
- DateField.tsx
- SkipLink.tsx
- v0.31.0 Adicionado: detalhe do papel com permissões agrupadas e admins, owner imutável
- support/rack_attack.rb
- Label
- Comentário ERB com tag de saída aninhada quebrava o script de tema
- v0.5.0-preview: Tokens de design e novo shell do painel
- EmptyState
- AdminPanel::ErrorPages
- prism.test.tsx
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- Ordenação por nome só aplicava a direção na segunda coluna
- Rake task com exit/abort derrubava o RSpec
- Lacuna: código só pela estrutura; DSL do Rails (has_many, validates, routes) não vira conexão
- disable_two_factor
- AdminPanel::TwoFactorAuthenticationsController
- NormalizeAdrsTest
- on
- Nome do admin logado não chegava ao menu da conta nem ao avatar
- ErrorsController
- ADR 0023 - Aplicação real da obrigatoriedade do 2FA
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- Banner.tsx
- AuthBrand.tsx
- formatPhone.test.ts
- CreateAdminDrafts
- v0.29.0-preview (changelog)
- TiltSurface.tsx
- Animação sempre por primitivo de components/motion
- audit_event
- CardFooter.tsx
- CreateRoleDrafts
- lucide-react
- CardHeader.tsx
- Admins/Index.types.ts
- quickActions.types.ts
- PasswordsMailer
- v0.31.0 Alterado: lista de papéis deixa de ser tabela; admins do papel só com permissão de gerenciar admins
- verification_admin
- useRoleEditor.ts
- useAdminFilters
- PasswordEditForm.tsx
- useTwoFactorAuthenticationNewForm.ts
- Abrir um rascunho o regravava na hora
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- request.get? sozinho trata HEAD como mutação
- roles
- ApplicationController
- Teste da galeria estourava 5s só na suíte completa
- AdminDrafts::Remove
- admin
- admins
- markdownlint MD024 falso positivo no template de docs/bugs
- update
- Rascunho de admin: phone criptografado, senha nunca guardada, auditoria só com id e tipo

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

## Communities (436 total, 223 thin omitted)

### Community 0 - "Button"
Cohesion: 0.09
Nodes (27): Button(), ButtonProps, button, lastAccessLabel(), AdminDraftBanner(), AdminRowActionsButtons(), AdminSecurity(), DeleteAdminDialog() (+19 more)

### Community 1 - "useErrorSuggestions.ts"
Cohesion: 0.33
Nodes (5): ERROR_SUGGESTIONS, @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 2 - "StoreSettingsEditForm.tsx"
Cohesion: 0.15
Nodes (14): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+6 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.16
Nodes (15): SidebarItem, MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch() (+7 more)

### Community 5 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.05
Nodes (39): bin/rails admin:create, bin/rails admin:disable_two_factor, bin/rails db:seed, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React (+31 more)

### Community 6 - "QuickActions.tsx"
Cohesion: 0.12
Nodes (24): QuickActions(), changeLetter(), openDialog(), save(), QuickActionsProps, DirectionalSwap(), ENTER_EASE, EXIT_EASE (+16 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha"
Cohesion: 0.12
Nodes (19): Eventos de auditoria admin_draft_created/discarded/published, Autosave após 1,5 s por partial reload do Inertia (prop draft), on_delete cascade no admin e nullify no autor, Celular do rascunho criptografado (encrypts :phone), Editor concorrente sobrescreve rascunho (último grava), Selo Rascunho e aba Rascunhos na lista de admins, manage_admins vê, continua e descarta qualquer rascunho, Senha nunca guardada no rascunho (+11 more)

### Community 9 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 10 - "ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.20
Nodes (11): Calendário do campo de data mudava de altura entre meses, Corrigido: calendário não muda de altura entre meses, Data personalizada desmarca o período rápido, DateField: campo de data do design system com calendário em popover, Manutenção: grafo de conhecimento regenerado com todos os ADRs, Atividade recente: 6 eventos por página com paginação, Dia selecionado com fundo arredondado na cor de destaque, DateField (+3 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (38): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+30 more)

### Community 13 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.03
Nodes (84): ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI, ADR 0017 - Motion para animações componentizadas no frontend, ADR 0018 - js-routes para helpers de rota tipados no frontend, ADR 0025 - Tipo de prop de página em arquivo próprio, página só compõe, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, sources, Lista de papéis estourava a largura a 320px, BackdropFade (+76 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.15
Nodes (20): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuLabelProps (+12 more)

### Community 15 - "Convenção dizia que layouts persistem, mas remontam a cada página"
Cohesion: 0.47
Nodes (5): Trocar de página leva foco ao main, Convenção dizia que layouts persistem, mas remontam a cada página, Espera de requisição por digitação precisa de wait: explícito, Ciclo de vida do Inertia exige system spec, não só unitário, useFocusOnPageChange

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.16
Nodes (15): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Obrigatoriedade do 2FA não bloqueava visualização, só mutação (+7 more)

### Community 18 - "zod"
Cohesion: 0.12
Nodes (15): DeleteAdminFormValues, deleteAdminSchema, PasswordResetFormValues, passwordResetSchema, DisableTwoFactorFormValues, disableTwoFactorSchema, ProfileShowFormValues, profileShowSchema (+7 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, date-fns@^4.4.0, @hookform/resolvers@^7.0.1, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+17 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.09
Nodes (36): ADR 0005 - Ambiente de desenvolvimento nativo no WSL (sem Docker), ADR 0008 - Docker permitido para ferramentas auxiliares, fora do ambiente de dev da aplicação, ADR 0009 - pnpm como gerenciador de pacotes Node, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials), Proteção da branch main (ruleset via API) (+28 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.12
Nodes (7): AdminPanel, AdminPanel::DashboardsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, call()

### Community 22 - "DESIGN.md"
Cohesion: 0.04
Nodes (75): BarActionContext, PageHeader, Acessibilidade é baseline obrigatório, Separator decorativo e Skeleton aria-hidden, docs/roadmap/admin-redesign-pending-features.md, ADR 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin (+67 more)

### Community 23 - "browser_helpers_spec.rb"
Cohesion: 0.20
Nodes (7): Specs de login à mão caíam no CI sem o prazo largo, Login nos system specs estourava 2s com a cena WebGL, Cuprite com timeout de 30s; exemplos de CPU lenta só fora do CI, all(minimum:) do Capybara para no primeiro elemento; usar count: com stagger, Login dos system specs espera SIGN_IN_WAIT de 30s, submit_login_form, Helpers de system spec (browser_helpers)

### Community 25 - "surfaceEffects.test.tsx"
Cohesion: 0.29
Nodes (6): GlowSurface(), GlowSurfaceProps, GlowSurfaceEntry(), buttonWrapper(), RECT, withRect()

### Community 26 - "ErrorPage.tsx"
Cohesion: 0.10
Nodes (20): ErrorPage(), ErrorScreen(), errorScreen, useErrorSuggestions(), useGoBack(), useReload(), useAdminRowActions(), ErrorPageEntry() (+12 more)

### Community 27 - ".call"
Cohesion: 0.08
Nodes (10): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor (+2 more)

### Community 28 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.11
Nodes (20): .vscode/settings.json, @inertiajs/vite, AdminPanel::DashboardsController, AuditEvents::RecentActivity, app/frontend/pages/, app/frontend/test/pages/, Exemplo de CPU lenta estourava o timeout de 5s do Ferrum, Opções do Cuprite nunca valiam: driven_by re-registra o driver (+12 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.13
Nodes (13): CustomCursor(), NATIVE_CURSOR_HIDDEN_ATTRIBUTE, CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep() (+5 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (22): Checagem de tipos é pnpm check, não tsc --noEmit, compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module (+14 more)

### Community 31 - "CommandPalette.test.tsx"
Cohesion: 0.07
Nodes (33): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), BackdropFade() (+25 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (11): Admin, ChangeReasonRequired, Admins, Admins::Search, Admins::Search::Result, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências (+3 more)

### Community 33 - "AdminPanel::TwoFactorsController"
Cohesion: 0.09
Nodes (9): AdminPanel, AdminPanel::TwoFactorsController, AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret (+1 more)

### Community 34 - "ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor"
Cohesion: 0.19
Nodes (14): ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor, Excluir papel comum com motivo e auditoria; barrado se há admins, Edição e criação de papel no painel de detalhe (Drawer no celular), Confirmação ao sair com alterações não salvas, Excluir papel com motivo na auditoria; desabilitado se há admins, Novo papel abre o mesmo editor vazio na lista, Cadeado do owner na lista, Owner recusado no servidor para editar/excluir (+6 more)

### Community 35 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.12
Nodes (14): NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS, useNavigationProgress(), MotionProvider() (+6 more)

### Community 36 - "Backend Conventions"
Cohesion: 0.15
Nodes (9): Um event_type de AuditEvent por fato, Namespace não colide com model (AdminPanel vs Admin), PaperTrail só rastreia campo editorial, has_many through com dependent: :destroy para auditar revogação, URL de entrada sem /new (scope em vez de namespace), Limite explícito de tamanho em coluna string, Backend Conventions, inherit_gem (+1 more)

### Community 37 - "AdminPanel::RolesController"
Cohesion: 0.15
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.10
Nodes (27): AdminsController, ADR 0011 - Tidewave como MCP server de debugging em desenvolvimento, ADR 0044 - graphify como MCP server do grafo de conhecimento, AuditEvent, Regra: consultar o grafo antes de mudança não trivial, graphify MCP server via stdio (python3 -m graphify.serve), MCP servers: configuração do .mcp.json, Bug: Procfile.dev com vite antes de web desloca Rails pra porta 3100 e quebra Tidewave (+19 more)

### Community 40 - "PanelLayout.tsx"
Cohesion: 0.06
Nodes (29): AdminsController, BarActionContext, BarActionContextValue, PanelLayout(), EASE, PageTransition(), offsetFor(), SlideFade() (+21 more)

### Community 41 - "Avatar.tsx"
Cohesion: 0.35
Nodes (5): Avatar: contêiner é a imagem acessível, Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 42 - "usePrismScene.ts"
Cohesion: 0.27
Nodes (7): readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "FilterPopover.tsx"
Cohesion: 0.18
Nodes (11): FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover(), FilterOption, FilterPopoverProps, AdminFilters() (+3 more)

### Community 45 - "ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção"
Cohesion: 0.17
Nodes (12): ADR 0001 - Registrar decisões de arquitetura em ADRs, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção, Dependabot PR não recebe secrets: CI falha com ActiveRecord::Encryption::Errors::Configuration, config/credentials/test.key, config/credentials/test.yml.enc, docs/bugs/infrastructure.md, name, on (+4 more)

### Community 46 - "ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio"
Cohesion: 0.06
Nodes (38): ADR 0019 - Hierarquia de componentes e organização de arquivo no frontend, ADR 0026 - Componente `FormField` pro trio label/input/erro repetido, ADR 0027 - Ícones agrupados em `components/shared/icons/`, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0032 - lucide-react como fonte de ícones da interface, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, fakeRegister (+30 more)

### Community 47 - "AuditEventFilters.tsx"
Cohesion: 0.16
Nodes (15): MultiSelect(), AUDIT_EVENT_TYPES, AuditEventFilters(), AuditEventFiltersProps, ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra() (+7 more)

### Community 48 - "Tooltip.tsx"
Cohesion: 0.23
Nodes (10): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, IconNudge(), Tooltip(), TooltipProps (+2 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "useSidebarState.ts"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 52 - "Timeline.tsx"
Cohesion: 0.15
Nodes (16): dayFormat, timeFormat, Timeline(), TimelineRow(), TimelineItem, TimelineProps, DayGroup, dayKey() (+8 more)

### Community 53 - "Estados de carregamento seguem DESIGN.md seção 9"
Cohesion: 0.12
Nodes (15): sources, _boot_screen.html.erb, boot.css, Button, DESIGN.md, navigation-progress, scrollbar.css, Spinner (+7 more)

### Community 54 - "RoleDraft"
Cohesion: 0.11
Nodes (6): AdminPanel, AdminPanel::RoleDraftsController, RoleDraft, RoleDrafts, RoleDrafts::Remove, wait_for_draft()

### Community 55 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 56 - "records.ts"
Cohesion: 0.14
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
Cohesion: 0.12
Nodes (16): Trocar o papel de um admin não gerava nenhum registro de auditoria, Bug: trocar senha com password em branco passava sem trocar, Bug: dois campos de senha atual com o mesmo label, Bug: gerador de senha não validava quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: atributos de Role sem tradução pt-BR, Bug: coluna :string do Postgres sem limite (e-mail do Admin), Bug: teste de tradução tautológico com I18n.t() (+8 more)

### Community 61 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 62 - "ADR 0055 - Atalhos de teclado personalizados e guardados por conta"
Cohesion: 0.08
Nodes (31): DESIGN.md, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear (+23 more)

### Community 63 - "quickActions.ts"
Cohesion: 0.21
Nodes (13): KeyboardShortcuts(), ShortcutHint(), ShortcutKey(), quickActions, useShortcutSequence(), activeShortcuts(), optionsFor(), ALL_PERMISSIONS (+5 more)

### Community 64 - "AdminPanel::AdminsController"
Cohesion: 0.13
Nodes (3): AdminPanel, AdminPanel::AdminsController, AdminDraft

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "command_merge"
Cohesion: 0.14
Nodes (3): ci.yml job knowledge_graph, Passo 1: bin/graphify-sync-docs pending lista docs sem extração (mesmo comando do CI), CI bloqueia PR com doc/imagem sem extração; versão do graphify fixada no job

### Community 69 - "useTheme.ts"
Cohesion: 0.19
Nodes (17): applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme(), centerOf(), createRing() (+9 more)

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 71 - "AdminPanel::Authentication"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 73 - "DesignSystemGallery.tsx"
Cohesion: 0.22
Nodes (12): DesignSystemGallery(), GalleryControls(), GalleryControlsProps, GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor() (+4 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "useIsVisible.test.tsx"
Cohesion: 0.32
Nodes (4): useIsVisible(), disconnect, FakeIntersectionObserver, Probe()

### Community 76 - "CLAUDE.md"
Cohesion: 0.05
Nodes (58): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês, Categoria de bugs: Acessibilidade, Categoria de bugs: Audit logging, Categoria de bugs: Autenticação (+50 more)

### Community 77 - "StatCard.tsx"
Cohesion: 0.16
Nodes (13): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, Sparkline(), SparklineProps, SparklineTone (+5 more)

### Community 78 - "SegmentedControl.tsx"
Cohesion: 0.25
Nodes (8): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator(), options

### Community 79 - "ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto"
Cohesion: 0.16
Nodes (17): AdminPanel::ErrorPages, ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto, 403 mostra só a chave da permissão e vem antes da busca do registro, Rota catch-all sob /admin renderiza o 404 e herda a autenticação, 500 via config.exceptions_app e ErrorsController sem auth, sessão ou banco, Destino do login vem do Referer só se for caminho do próprio painel, Em produção, páginas de erro sem detalhe técnico (só request_id no 500), request_id como código do erro copiável e no log (+9 more)

### Community 80 - "Tabs.tsx"
Cohesion: 0.20
Nodes (18): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+10 more)

### Community 81 - "GradientBlob.test.tsx"
Cohesion: 0.36
Nodes (5): GradientBackdrop(), GradientBlob(), GradientBlobProps, mockUseReducedMotion, movement

### Community 82 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.12
Nodes (16): admin-redesign-pending-features.md, GlowSurface, Magnetic, MotionProvider, Odometer, Reveal, ShineSweep, Sparkline (+8 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "usePasswordGenerator.ts"
Cohesion: 0.20
Nodes (8): PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, PasswordGeneratorEntry()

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
Cohesion: 0.18
Nodes (11): DataTable, MobileNav, SidebarBrand, app/frontend/assets/, Ctrl+K ignorado durante a animação de saída do diálogo, Cartão mobile da DataTable aninhava div dentro de p, Drawer de detalhe da DataTable repetia a primeira coluna, Linha divisória do drawer mobile parava antes do botão de fechar (+3 more)

### Community 91 - "Roles/Index.types.ts"
Cohesion: 0.14
Nodes (16): GROUP_KEYS, GROUP_ORDER, groupOf(), groupPermissions(), PermissionGroup, PermissionGroupId, RoleAdmins(), RoleDetail() (+8 more)

### Community 92 - "lucide-react"
Cohesion: 0.07
Nodes (35): PageHeader(), pageHeader, useBarAction(), withPanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement (+27 more)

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
Nodes (25): AdminAuthentication::VerifyTwoFactorCode, PasswordsMailer, StoreSetting, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec, rack_attack (+17 more)

### Community 98 - "Drawer.tsx"
Cohesion: 0.19
Nodes (9): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay, useMediaQuery(), mockViewport(), Gesto real do jsdom vira função pura exportada (+1 more)

### Community 100 - "ADR 0054 - Releases versionadas com tag no Git e release no GitHub"
Cohesion: 0.03
Nodes (84): ActivityFilter, Timeline, ActivityList, ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, ADR 0054 - Releases versionadas com tag no Git e release no GitHub, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão (+76 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "isHoverPointer"
Cohesion: 0.17
Nodes (13): follow(), Magnetic(), pull(), MagneticProps, Parallax(), ParallaxProps, tilt(), isHoverPointer() (+5 more)

### Community 105 - "ActivityFilter.tsx"
Cohesion: 0.16
Nodes (14): NO_FILTERS, PRESETS, ActivityFilterProps, ActivityFilterValue, NO_FILTERS, useActivityFeed(), changeFilters(), localTimestamp() (+6 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.17
Nodes (5): AdminPanel, AdminPanel::SearchesController, CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.14
Nodes (35): ADR 0043 - Grafo de conhecimento do repositório com graphify, versionado no git, Ids canônicos (adrNNNN com rótulo do H1, doc_*, graphify ids), Regras: confidence EXTRACTED/INFERRED/AMBIGUOUS, sem inventar aresta, sem segredos, source_file da lista, Saída: só JSON válido, validado com python3, resposta de uma linha, Ler arquivos do disco, nunca de cópia em contexto (CLAUDE.md pode estar desatualizado), O que extrair: convenções, ADRs, bugs, changelog, imagens, arquivos de código citados, graphify-out/cache/semantic, Agent graphify-extractor (+27 more)

### Community 108 - "shortcuts.ts"
Cohesion: 0.21
Nodes (15): useKeyboardShortcuts(), ShortcutBindings, EDITABLE_SELECTOR, findTarget(), isEditableTarget(), isModalOpen(), isPrefix(), SEQUENCE_TIMEOUT_MS (+7 more)

### Community 109 - "usePanelLayout.ts"
Cohesion: 0.08
Nodes (26): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount, SidebarProps, adminNavigation (+18 more)

### Community 110 - "ActivityFeed.tsx"
Cohesion: 0.19
Nodes (13): ActivityFilter(), ActivityList(), ActivityFeed(), FILTERABLE_EVENT_TYPES, Pagination(), PaginationProps, AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES (+5 more)

### Community 131 - "Dialog.tsx"
Cohesion: 0.42
Nodes (5): Dialog(), DialogProps, dialogContent, dialogOverlay, DialogEntry()

### Community 132 - "ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados"
Cohesion: 0.05
Nodes (51): AdminRowActionsButtons, AdminRowActionsMenu, data-table-header-cell, Drawer, ScaleFade, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+43 more)

### Community 134 - "ADR 0021 - Modelo de RBAC: Role com permissões configuráveis"
Cohesion: 0.19
Nodes (5): ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0024 - AuditEvent distingue quem agiu de quem é o evento, AuditEvent, Current, AuditEvents::RecordAuditEvent

### Community 135 - "ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página"
Cohesion: 0.12
Nodes (19): ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, Nenhuma tela de acesso exibe o e-mail da conta, v0.22.0-preview: Telas de acesso, ADR 0057 registra marca da loja e que nenhuma tela de acesso expõe o e-mail, Telas de login, 2FA, esqueci senha e nova senha com visual novo (fundo 3D, cartão de vidro) (+11 more)

### Community 141 - "create"
Cohesion: 0.18
Nodes (11): create, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name, prompt_last_name, prompt_password (+3 more)

### Community 143 - "LightRibbons.tsx"
Cohesion: 0.15
Nodes (12): LightRibbons(), LightRibbonsProps, drawRibbons(), POINTER_MEMORY_MS, Rgb, RibbonPointer, RIBBONS, RibbonSpec (+4 more)

### Community 145 - "success"
Cohesion: 0.29
Nodes (7): quick_actions, update, update, update, failure, invalid, success

### Community 148 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.08
Nodes (25): ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design (+17 more)

### Community 149 - "ADR 0042 - Papel owner sempre tem toda permissão existente"
Cohesion: 0.20
Nodes (10): ADR 0042 - Papel owner sempre tem toda permissão existente, Owner imutável no servidor (update/destroy recusam, before_destroy), Dado de bootstrap em db/seeds.rb idempotente, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec (+2 more)

### Community 159 - "DateRangePicker.tsx"
Cohesion: 0.20
Nodes (11): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+3 more)

### Community 160 - "Select.tsx"
Cohesion: 0.27
Nodes (9): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, SelectEntry() (+1 more)

### Community 167 - "DataTable.test.tsx"
Cohesion: 0.11
Nodes (18): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection (+10 more)

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.06
Nodes (35): channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap, ColorTokensEntry() (+27 more)

### Community 172 - "Checkbox"
Cohesion: 0.21
Nodes (9): Checkbox(), CheckboxProps, checkbox, MultiSelectOption, MultiSelectProps, CheckboxEntry(), states, SessionNewForm() (+1 more)

### Community 174 - "Switch.tsx"
Cohesion: 0.52
Nodes (4): Switch(), SwitchProps, switchRoot, switchThumb

### Community 180 - "Odometer.tsx"
Cohesion: 0.39
Nodes (5): Odometer(), OdometerProps, ODOMETER_DIGITS, OdometerToken, tokenizeOdometer()

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.16
Nodes (10): Grafo com ADRs faltando, rótulos divergentes e ids duplicados, graph.json, graphify-extractor, adr_graph(), AdrFilesTest, AdrProblemsTest, edge(), graph() (+2 more)

### Community 194 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.29
Nodes (6): jsdom não calcula layout (offsetLeft/offsetWidth zero), Radix RadioGroup/Tabs marcam opção por seta só com tecla pressionada, System spec que mede após transição não usa sleep fixo, box(), wait_until_aligned(), useSlidingIndicator

### Community 214 - "Role"
Cohesion: 0.10
Nodes (7): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 215 - "AuditTimeline::Search"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::AuditEventsController, AuditTimeline, AuditTimeline::Search, AuditTimeline::Search::Entry, AuditTimeline::Search::Result, entry_for()

### Community 220 - "ADR 0062 - Rascunhos de papel guardados no servidor"
Cohesion: 0.17
Nodes (15): ADR 0062 - Rascunhos de papel guardados no servidor, Permissões nulas = intocada, vazia = desmarcou todas, Um rascunho de edição por papel e um de papel novo por autor, owner não aceita rascunho de edição, Eventos de auditoria role_draft_created/discarded/published, Cascade na exclusão do papel e nullify na do autor, Aba Rascunhos na lista de papéis, Tabela role_drafts (+7 more)

### Community 233 - "useAdminsEditForm.ts"
Cohesion: 0.14
Nodes (19): DRAFT_AUTOSAVE_DELAY_MS, DraftSaveStatus, Payload, useDraftAutosave(), AdminsEditFormValues, adminsEditSchema, AdminsNewFormValues, adminsNewSchema (+11 more)

### Community 234 - "useMotionDisabled"
Cohesion: 0.18
Nodes (8): SceneBackground(), HOVER, IconNudgeProps, LEAVE, PRESS, SELECT, useMotionDisabled(), { reducedMock }

### Community 235 - "setup.ts"
Cohesion: 0.20
Nodes (8): Popover, ResizeObserverStub, window.matchMedia ausente no jsdom quebrava testes do Popover, Testing Library não limpava o DOM entre exemplos, afterEach cleanup global do Testing Library, jsdom sem HTMLCanvasElement.getContext, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.16
Nodes (16): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+8 more)

### Community 239 - "activityWhen.ts"
Cohesion: 0.20
Nodes (10): ActivityListItem, ActivityListProps, activityWhen(), dayFormat, splitActor(), timeFormat, AdminActivity(), AdminActivityEvent (+2 more)

### Community 240 - "Topbar.tsx"
Cohesion: 0.32
Nodes (6): Breadcrumbs(), BreadcrumbsProps, BarActionState, Topbar(), TopbarProps, formatVersion()

### Community 241 - "react-i18next"
Cohesion: 0.08
Nodes (44): Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes, BadgeEntry() (+36 more)

### Community 242 - "fonts.test.ts"
Cohesion: 0.25
Nodes (6): application.css, Fontes Geist e Geist Mono self-hosted, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @fontsource-variable/geist, @fontsource-variable/geist-mono

### Community 243 - "react"
Cohesion: 0.20
Nodes (7): FormSectionProps, ShineSweep(), ShineSweepProps, InputProps, input, ShineSweepEntry(), react

### Community 244 - "Popover.tsx"
Cohesion: 0.24
Nodes (7): Popover(), PopoverProps, popoverContent, popoverScrollArea, Controlled(), mockMobileViewport(), Rolagem interna em wrapper, não no Content com padding

### Community 245 - "Current"
Cohesion: 0.08
Nodes (12): AdminPanel, AdminPanel::AdminDraftsController, AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::Authorization (+4 more)

### Community 247 - "v0.23.0-preview: Páginas 404 e 403"
Cohesion: 0.18
Nodes (13): v0.23.0-preview: Páginas 404 e 403, Página 403 mostra a chave da permissão exigida e não revela existência do registro, Página 404 do painel no visual novo, com numeral em gradiente e telas sugeridas por permissão, Permissão negada deixa de redirecionar ao dashboard e mostra a página 403, Título da página de erro recebe foco; movimento reduzido para o numeral; status HTTP real, Entrada 'Páginas de erro' na galeria de design, Concern AdminPanel::ErrorPages, ErrorsController, rota catch-all /admin/* e primitivo Parallax, Manutenção: specs de login à mão esperam o prazo largo (submit_login_form) (+5 more)

### Community 249 - "Dashboard/Show.tsx"
Cohesion: 0.30
Nodes (7): formatLongDate(), GreetingPeriod, greetingPeriod(), DashboardShow(), baseProps, { routerPatchMock, pageProps }, Texto dependente de hora calculado no navegador

### Community 250 - "vitest"
Cohesion: 0.05
Nodes (23): designSystemEntries, base, { visitMock, pageProps }, sections, animateMock, mockUseReducedMotion, defaultProps, options (+15 more)

### Community 252 - "i18n"
Cohesion: 0.19
Nodes (9): ADR 0041 - Exclusão de conta de admin, ptBR, t, i18next, CustomTypeOptions, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo, docs/bugs/i18n-and-data-validation.md, Gotcha: valor novo de enum exige atualizar todos os mapeamentos (+1 more)

### Community 253 - "Scaffold do Inertia Rails nunca removido, root_url dependia dele"
Cohesion: 0.18
Nodes (9): AdminPanel::Authentication, AdminPanel::AuthorizationTestController, AdminPanel::TwoFactorsController, InertiaExampleController, namespace com as: prefixa admin_ antes do nome, quebrando helper, Scaffold do Inertia Rails nunca removido, root_url dependia dele, Rails.application.routes.append num spec causava 404 só em CI, spec/controllers/concerns/admin_panel/authorization_spec.rb (+1 more)

### Community 254 - "Badge"
Cohesion: 0.28
Nodes (8): Badge(), BadgeProps, badge, getAdminColumns(), draftName(), getAdminDraftColumns(), AdminDraftRow, AdminRow

### Community 255 - "infrastructure"
Cohesion: 0.15
Nodes (13): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825) (+5 more)

### Community 256 - "tailwind-variants"
Cohesion: 0.36
Nodes (5): DropdownMenuItemProps, dropdownMenuItem, SpinnerProps, spinner, tailwind-variants

### Community 257 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 258 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 269 - "RolesIndex"
Cohesion: 0.09
Nodes (14): RolesIndex(), baseProps, BeforeListener, owner, permissions, renderIndex(), {
  routerReloadMock,
  routerPatchMock,
  routerPostMock,
  routerDeleteMock,
  routerOnMock,
  pageProps,
}, suporte (+6 more)

### Community 271 - "rails_helper.rb"
Cohesion: 0.32
Nodes (3): center_of(), current_center_of(), wait_until()

### Community 272 - "destroy"
Cohesion: 0.33
Nodes (7): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy, destroy

### Community 274 - "vite.config.ts"
Cohesion: 0.20
Nodes (9): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby (+1 more)

### Community 275 - "security"
Cohesion: 0.08
Nodes (29): ADR 0010 - Práticas de segurança como baseline obrigatório, ADR 0063 - Auditoria em linha do tempo unificada com as mudanças de registro, Detalhe na URL via audit_open, Celular mascarado no servidor na auditoria, Tipos record_created, record_updated, record_destroyed, AuditTimeline::Presenter, v0.34.0-preview: Auditoria em linha do tempo, ActiveRecord (+21 more)

### Community 276 - "Skeleton"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 278 - "v0.24.0-preview: Páginas 500 e sessão expirada"
Cohesion: 0.29
Nodes (8): 500 passa da página estática para a página do painel, Página 500 em tela cheia com código de erro copiável, ErrorMeta, ErrorScreen, AdminPanel::ErrorsController, ExceptionsApp, useCopyToClipboard, useReload

### Community 279 - "models"
Cohesion: 0.25
Nodes (8): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, attributes

### Community 280 - "motion"
Cohesion: 0.06
Nodes (30): AuthLayout(), AuthLayoutProps, authLayout, ScaleFade(), StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect (+22 more)

### Community 281 - "ActivityFeed.test.tsx"
Cohesion: 0.11
Nodes (15): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), currentMonthDay(), event() (+7 more)

### Community 283 - "ErrorPage.tsx"
Cohesion: 0.17
Nodes (11): ErrorCode(), ErrorMeta(), ErrorAction(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, ErrorPageSuggestion, errorPage (+3 more)

### Community 311 - "attributes"
Cohesion: 0.12
Nodes (17): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+9 more)

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "docs/bugs/accessibility.md"
Cohesion: 0.17
Nodes (10): MultiSelect, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Bug: Dialog sem aria-describedby (#56), Bug: html sem atributo lang (#56), Bug: borda de campo inválido com contraste insuficiente (#56) (+2 more)

### Community 322 - "docs/contributing/frontend-conventions.md"
Cohesion: 0.18
Nodes (9): SidebarNav, Rascunho do autosave reaplicado por cima do Descartar, Formulário de editar admin ficava não salvo depois de Descartar, E-mail longo no feed de atividade estourava a largura a 320px, Select (Radix) uncontrolled to controlled por falta de defaultValues, Nav da sidebar desenhava barra de rolagem horizontal ao expandir, docs/contributing/frontend-conventions.md, useAdminsEditForm (+1 more)

### Community 323 - "useKeyboardShortcuts.test.tsx"
Cohesion: 0.24
Nodes (7): ShortcutHintProps, ShortcutTarget, onNavigate, press(), Probe(), targets, type()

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

### Community 333 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.03
Nodes (53): Adapting to a new niche, Admin, Admin::PHONE_FORMAT, ADR 0002 - Instância única configurável, não multi-tenant, ADR 0003 - Admin/CMS 100% codado, sem gem de scaffolding e sem page builder, ADR 0004 - Clean Code, Clean Architecture e SOLID como baseline, ADR 0006 - Licença open source MIT, ADR 0007 - Escopo: e-commerce de produtos digitais apenas (+45 more)

### Community 339 - "Itens já existentes para religar à interface nova"
Cohesion: 0.22
Nodes (8): Admins, FileDropzone, QuickActions, Roles, Busca da DataTable fazia requisição e histórico por tecla, userEvent.upload filtra por accept; usar fireEvent.drop, Itens já existentes para religar à interface nova, useDataTable

### Community 340 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 341 - "Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco"
Cohesion: 0.22
Nodes (5): AdminPanel, Erro do painel vira página Inertia (AdminPanel::ErrorPages), Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco, errors_controller.rb, ExceptionsApp

### Community 344 - ".call"
Cohesion: 0.32
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 345 - "RoleDrafts::Search"
Cohesion: 0.33
Nodes (3): RoleDrafts, RoleDrafts::Search, RoleDrafts::Search::Result

### Community 346 - "ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n"
Cohesion: 0.12
Nodes (13): ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, desc de rake task nunca usa I18n.t, Bug: descrições de rake tasks admin como Translation missing, auditEventTypes, cli.pt-BR, i18n, i18next.d, shared.commandPalette.empty (+5 more)

### Community 350 - "AuditEvents/Index.tsx"
Cohesion: 0.14
Nodes (22): AuditEntry, AuditEntryDetail, AuditEventRecord, AuditFieldChange, AuditRecordSummary, getAuditEventBadgeTone(), emailOrFallback(), getAuditEventDescription() (+14 more)

### Community 352 - "DateField.tsx"
Cohesion: 0.33
Nodes (5): DateField(), DateFieldProps, dayPickerClassNames, DateFieldEntry(), Harness()

### Community 353 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 358 - "support/rack_attack.rb"
Cohesion: 0.33
Nodes (7): Spec de limite de requisições falhava por janela de relógio do Rack::Attack, rack-attack no-op em teste por null_store, Throttle de login do Rack::Attack acumulava entre system specs, cache_store null_store torna rack-attack no-op, Cache do Rack::Attack zerado antes de cada exemplo (request e system), Spec de throttle congela o relógio no começo da janela, spec/requests/searches_spec.rb

### Community 361 - "Label"
Cohesion: 0.12
Nodes (27): FormSection(), SaveBar(), SaveBarProps, FieldError(), FieldErrorProps, fieldError, FormField(), FormFieldProps (+19 more)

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
Cohesion: 0.24
Nodes (3): AdminPanel, AdminPanel::ErrorsController, AdminPanel::ErrorPages

### Community 366 - "prism.test.tsx"
Cohesion: 0.29
Nodes (4): canvas(), FakeGl, host(), originalGetContext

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

### Community 376 - "disable_two_factor"
Cohesion: 0.25
Nodes (8): disable_two_factor, admin, description, not_enabled, not_found, success, pt-BR, cli

### Community 379 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, types, branches

### Community 380 - "Nome do admin logado não chegava ao menu da conta nem ao avatar"
Cohesion: 0.33
Nodes (6): AdminPanel::BaseController, Avatar, SharedProps, UserMenu, Avatar com delayMs fixo atrasava as iniciais, Nome do admin logado não chegava ao menu da conta nem ao avatar

### Community 382 - "ADR 0023 - Aplicação real da obrigatoriedade do 2FA"
Cohesion: 0.53
Nodes (6): AdminPanel::BaseController, AdminPanel::TwoFactorsController, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, 2FA aplicado em dois níveis: servidor bloqueia mutação, cliente mostra Dialog não-fechável, Dialog, AdminPanel::RequireTwoFactor

### Community 384 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 385 - "Banner.tsx"
Cohesion: 0.43
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 386 - "AuthBrand.tsx"
Cohesion: 0.53
Nodes (3): AuthBrand(), AuthBrandProps, authBrand

### Community 389 - "v0.29.0-preview (changelog)"
Cohesion: 0.29
Nodes (7): Barra de salvar volta a Nenhuma alteração pendente após Descartar, Cabeçalho do editar com e-mail, nome e nota de própria conta, Dica do formato do celular nos formulários, Resetar 2FA fica visível e desabilitado com o motivo, Barra de salvar fixa nos formulários de admin, Seção Segurança no editar admin (Resetar 2FA e Excluir), v0.29.0-preview (changelog)

### Community 396 - "TiltSurface.tsx"
Cohesion: 0.47
Nodes (3): TiltSurface(), TiltSurfaceProps, TiltSurfaceEntry()

### Community 398 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.32
Nodes (8): BlurPop, DropdownMenu, PageTransition, Tooltip, Tooltip não animava a saída, Clique durante a animação de entrada errava o botão, click_button_when_stable, click_button_when_stable depois de animação de entrada

### Community 403 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 407 - "lucide-react"
Cohesion: 0.13
Nodes (17): PageHeaderMetric, PageHeaderProps, PageHeaderVariant, DataTableSearchInput(), DataTableSearchInputProps, useDataTable(), cancelPendingSearch(), changePage() (+9 more)

### Community 408 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 409 - "Admins/Index.types.ts"
Cohesion: 0.25
Nodes (10): ReloadFn, AdminsEditProps, AdminCounts, AdminsIndexProps, AdminsPage, AdminStatus, Page, AdminsNewProps (+2 more)

### Community 410 - "quickActions.types.ts"
Cohesion: 0.60
Nodes (3): filterQuickActions(), QuickAction, actions

### Community 412 - "PasswordsMailer"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 414 - "verification_admin"
Cohesion: 0.17
Nodes (12): dev, verification_admin, verification_otp, change_reason, description, email, not_development, otp (+4 more)

### Community 418 - "useRoleEditor.ts"
Cohesion: 0.30
Nodes (10): useUnsavedChangesGuard(), RoleDraft, RoleFormValues, roleSchema, mergeRoleDraftValues(), pickRoleDraftValues(), RoleDraftValues, defaultsFor() (+2 more)

### Community 422 - "PasswordEditForm.tsx"
Cohesion: 0.60
Nodes (3): PasswordEditForm(), PasswordEditProps, usePasswordEditForm()

### Community 424 - "Abrir um rascunho o regravava na hora"
Cohesion: 0.40
Nodes (4): Abrir um rascunho o regravava na hora, mergeDraftValues, wait_for_draft(), useDraftAutosave

### Community 425 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.50
Nodes (4): ActivityFeed, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, AuditEvents::Search, AuditTimeline::Search

### Community 427 - "roles"
Cohesion: 0.33
Nodes (6): roles, create, success, create, owner_immutable, update

### Community 429 - "Teste da galeria estourava 5s só na suíte completa"
Cohesion: 0.50
Nodes (4): GALLERY_LOAD_TIMEOUT, Show.test.tsx, Teste da galeria estourava 5s só na suíte completa, Teste de componente lazy() precisa de timeout próprio no it

### Community 431 - "admin"
Cohesion: 0.40
Nodes (5): sessions, store_settings, invalid_credentials, admin, create

### Community 432 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

### Community 433 - "markdownlint MD024 falso positivo no template de docs/bugs"
Cohesion: 1.00
Nodes (3): .markdownlint.json, markdownlint MD024 falso positivo no template de docs/bugs, Markdown: MD024 siblings_only para docs repetidos por seção

### Community 434 - "update"
Cohesion: 0.50
Nodes (4): profiles, update, blank_password, invalid_current_password

### Community 435 - "Rascunho de admin: phone criptografado, senha nunca guardada, auditoria só com id e tipo"
Cohesion: 0.67
Nodes (3): encrypts :phone, manage_admins, Rascunho de admin: phone criptografado, senha nunca guardada, auditoria só com id e tipo

## Knowledge Gaps
- **521 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `Data personalizada desmarca o período rápido` (+516 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1634 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **223 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados`, `QuickActions.tsx`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `eslint.config.mjs`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `DESIGN.md`, `motion`, `CustomCursor.tsx`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `Animação sempre por primitivo de components/motion`, `PanelLayout.tsx`, `GlassEntry.tsx`, `ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio`, `Tooltip.tsx`, `Timeline.tsx`, `Estados de carregamento seguem DESIGN.md seção 9`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `quickActions.ts`, `docs/contributing/frontend-conventions.md`, `useTheme.ts`, `Páginas de erro do painel (ErrorPage)`, `CLAUDE.md`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `Animação sempre por primitivo de components/motion`, `Itens já existentes para religar à interface nova`, `PasswordGenerator`, `docs/bugs/code-structure.md`, `Roles/Index.types.ts`, `ADR 0062 - Rascunhos de papel guardados no servidor`, `lucide-react`, `testing`, `ADR 0054 - Releases versionadas com tag no Git e release no GitHub`, `Label`, `ActivityFilter.tsx`, `shortcuts.ts`, `usePanelLayout.ts`, `ActivityFeed.tsx`, `Topbar.tsx`, `fonts.test.ts`, `Popover.tsx`, `Dashboard/Show.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _521 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.0935374149659864 - nodes in this community are weakly interconnected._
- **Why does `docs/adr/README.md - Índice de ADRs` connect `docs/adr/README.md - Índice de ADRs` to `ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados`, `ADR 0021 - Modelo de RBAC: Role com permissões configuráveis`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `Convenções de frontend (React/TypeScript)`, `security`, `docs/environment-setup.md`, `ADR 0042 - Papel owner sempre tem toda permissão existente`, `DESIGN.md`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `Admin`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `ADR 0044 - graphify como MCP server do grafo de conhecimento`, `ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento`, `ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção`, `ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio`, `useSidebarState.ts`, `ADR 0055 - Atalhos de teclado personalizados e guardados por conta`, `0025 - Tipo de prop de página em arquivo próprio, página só compõe`, `CLAUDE.md`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `0020 - Tema claro/escuro via classe, não só `prefers-color-scheme``, `ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização`, `0019 - Hierarquia de componentes e organização de arquivo no frontend`, `ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n`, `ADR 0062 - Rascunhos de papel guardados no servidor`, `testing`, `ADR 0054 - Releases versionadas com tag no Git e release no GitHub`, `Grafo de conhecimento (graphify) - guia`, `i18n`, `ADR 0023 - Aplicação real da obrigatoriedade do 2FA`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `StoreSettingsEditForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._
- **Why does `testing` connect `testing` to `Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo`, `Spec de auditoria deve checar whodunnit alem de change_reason`, `v0.2.0-preview: Autenticação do admin`, `Convenções de frontend (React/TypeScript)`, `Animação sempre por primitivo de components/motion`, `Convenção dizia que layouts persistem, mas remontam a cada página`, `docs/environment-setup.md`, `DESIGN.md`, `browser_helpers_spec.rb`, `docs/bugs/testing-and-tooling.md`, `PasswordsMailer`, `compilerOptions`, `CommandPalette.test.tsx`, `PanelLayout.tsx`, `Teste da galeria estourava 5s só na suíte completa`, `markdownlint MD024 falso positivo no template de docs/bugs`, `Registro de bugs (README)`, `admin_tabs_and_segmented_spec.rb`, `System specs do CI estouravam prazo do login por WebGL em software`, `CLAUDE.md`, `InertiaHelpers`, `admin_keyboard_shortcuts_spec.rb`, `Itens já existentes para religar à interface nova`, `PasswordGenerator`, `admin_shortcut_preferences_spec.rb`, `Drawer.tsx`, `support/rack_attack.rb`, `setup.ts`, `admin_command_palette_spec.rb`, `Rake task com exit/abort derrubava o RSpec`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._