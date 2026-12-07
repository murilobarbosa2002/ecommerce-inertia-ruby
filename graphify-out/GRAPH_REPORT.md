# Graph Report - ecommerce-inertia-ruby  (2026-12-07)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4509 nodes · 9629 edges · 427 communities (205 shown, 222 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 240 edges (avg confidence: 0.69)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a6418844`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Grafo com ADRs faltando, rótulos divergentes e ids duplicados
- Badge
- SaveBar.test.tsx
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
- ADR 0053 - PanelLayout como layout persistente do Inertia
- steps
- ADR 0010
- zod
- dependencies
- docs/environment-setup.md
- AdminPanel::AuditEventsController
- DESIGN.md
- browser_helpers_spec.rb
- usePasswordEditForm.ts
- react
- shortcuts.ts
- .call
- docs/bugs/testing-and-tooling.md
- CustomCursor.tsx
- compilerOptions
- CommandPalette.test.tsx
- Admin
- AdminPanel::TwoFactorsController
- ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor
- Animação sempre por primitivo de components/motion/
- ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página
- AdminPanel::RolesController
- deploy.yml
- PanelLayout.tsx
- Topbar.tsx
- tailwind-variants
- usePrismScene.ts
- workers
- ActivityFilter.tsx
- docs/adr/README.md - Índice de ADRs
- Scaffold do Inertia Rails nunca removido, root_url dependia dele
- ADR 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação
- Tooltip.tsx
- AdminPanel::PasswordsController
- useSidebarState.ts
- Timeline.tsx
- docs/bugs/accessibility.md
- ActivityFeed.tsx
- Card.test.tsx
- records.ts
- production
- useCommandPaletteBody.ts
- CommandPaletteBody.tsx
- docs/bugs/i18n-and-data-validation.md
- two_factors
- Reformulação do painel admin: plano de implementação
- Abrir um rascunho o regravava na hora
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
- admin_responsive_layout_spec.rb
- SegmentedControl.tsx
- ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto
- Tabs.tsx
- motion
- Hierarquia fixa de componente/arquivo no frontend
- updates
- sparkline.ts
- ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização
- 0019 - Hierarquia de componentes e organização de arquivo no frontend
- PasswordGenerator
- docs/bugs/code-structure.md
- admin_shortcut_preferences_spec.rb
- RoleDetail.tsx
- Button.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- testing
- Drawer.tsx
- Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco
- clear_solid_queue_finished_jobs
- quickActions.ts
- EcommerceInertiaRuby
- CreateActiveStorageTables
- useActivityFeed.ts
- CommandPalette::Search
- Grafo de conhecimento (graphify) - guia
- KeyboardShortcuts.tsx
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
- inertia.tsx
- ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados
- ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior
- CustomCursor.test.tsx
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
- useKeyboardShortcuts.test.tsx
- Select.tsx
- useRowDrawer
- GlassEntry.tsx
- v0.19.0-preview: Atalhos de teclado
- SkipLink.tsx
- Admins/Edit.test.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- graphify_sync_docs_test.py
- prism.test.tsx
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- Role
- AdminPanel::AuditEventsController
- useShortcutSequence.ts
- useAdminsEditForm.ts
- DesignSystem/Show.tsx
- DataTable.test.tsx
- `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`
- v0.26.0-preview: Atividade recente igual ao protótipo
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- react-i18next
- setup.ts
- Trocar o papel de um admin não gerava nenhum registro de auditoria
- Comentário ERB com tag de saída aninhada quebrava o script de tema
- Current
- development
- pr-self-review skill
- code-style-and-architecture
- Backend Conventions
- vitest
- i18n
- ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`
- react
- infrastructure
- DataTableHeaderCell.tsx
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
- Banner.tsx
- roles
- rails_helper.rb
- destroy
- vite.config.ts
- security
- StoreSettingsEditForm.tsx
- v0.20.0-preview: Paleta de comandos
- models
- DataTable.tsx
- ActivityFeed.test.tsx
- v0.8.0-preview: Acessibilidade e fechamento do painel admin
- barAction.test.tsx
- AddShortcutPreferencesToAdmins
- Gotcha: botão só de ícone tem nome em aria-label, click_button não enxerga
- attributes
- Passo 2: olhar capturas nos dois temas e animação quadro a quadro
- v0.9.0-preview: Galeria de design e componentes do redesign
- ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable
- AdminPanel::DesignSystemsController
- Select (Radix) uncontrolled to controlled por falta de defaultValues
- v0.24.0-preview: Páginas 500 e sessão expirada
- Switch.tsx
- v0.4.0-preview: Painel de administração v1
- admin_tabs_and_segmented_spec.rb
- AdminSession
- AdminDrafts::Search
- Páginas de erro do painel (ErrorPage)
- SkipLink em layout com navegação
- InertiaHelpers
- 0017 - Motion para animações componentizadas no frontend
- ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento
- admin_keyboard_shortcuts_spec.rb
- Carregamento por aria-busy, role=status e texto
- forced-colors desliga efeito decorativo
- ConfirmDialog.tsx
- 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`
- support/rack_attack.rb
- Contraste sobre vidro no pior caso, com fallback sólido
- .call
- v0.29.0-preview (changelog)
- AdminPanel::SearchesController
- Campo de usuário oculto em formulário de senha
- prefers-reduced-motion em duas camadas
- Atalhos de uma tecla exigem desativar/remapear (WCAG 2.1.4)
- useAuditEventFilters.ts
- application.html
- AdminPanel::TwoFactorAuthenticationsController
- admin_scene_background_spec.rb
- CHANGELOG.md
- AuthBrand.tsx
- Label
- @hookform/resolvers
- v0.5.0-preview: Tokens de design e novo shell do painel
- v0.6.0-preview: Dashboard, auditoria completa e listas com busca
- AdminPanel::ErrorPages
- roles
- v0.7.0-preview: Acesso, sessão e entrada animada
- ApplicationRecord
- admin_command_palette_spec.rb
- Ordenação por nome só aplicava a direção na segunda coluna
- Rake task com exit/abort derrubava o RSpec
- Lacuna: código só pela estrutura; DSL do Rails (has_many, validates, routes) não vira conexão
- v0.21.0-preview: Busca de registros na paleta
- ApplicationController
- AdminDrafts::Remove
- StoreSetting
- dataTableRow.ts
- ErrorsController
- ErrorPage.tsx
- Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo
- useDeleteRoleForm.ts
- useSessionNewForm.ts
- formatPhone.test.ts
- CreateAdminDrafts
- ADR 0054 - Releases versionadas com tag no Git e release no GitHub
- useTwoFactorAuthenticationNewForm.ts
- Animação sempre por primitivo de components/motion
- audit_event
- Convenção dizia que layouts persistem, mas remontam a cada página
- Bug: Drawer de detalhe não devolvia o foco (#139)
- admin
- useAdminFilters
- Busca da DataTable fazia requisição e histórico por tecla
- 0018 - js-routes para helpers de rota tipados no frontend
- useDataTable.test.ts
- PasswordsMailer
- useDeleteAdminForm.ts
- *.test.tsx em app/frontend/pages vazava pro build
- update
- usePasswordNewForm.ts
- markdownlint MD024 falso positivo no template de docs/bugs
- useRoleEditor.ts
- Linha divisória do drawer mobile parava antes do botão de fechar
- request.get? sozinho trata HEAD como mutação
- change_reason_required.rb
- application.html.erb
- Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos
- customCursorEntry.test.tsx
- persistentLayout.test.tsx
- admins

## God Nodes (most connected - your core abstractions)
1. `react` - 169 edges
2. `vitest` - 167 edges
3. `Convenções de frontend (React/TypeScript)` - 145 edges
4. `react-i18next` - 138 edges
5. `@testing-library/react` - 122 edges
6. `Button()` - 100 edges
7. `DESIGN.md` - 95 edges
8. `lucide-react` - 89 edges
9. `docs/adr/README.md - Índice de ADRs` - 83 edges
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

## Communities (427 total, 222 thin omitted)

### Community 0 - "Grafo com ADRs faltando, rótulos divergentes e ids duplicados"
Cohesion: 0.67
Nodes (3): Grafo com ADRs faltando, rótulos divergentes e ids duplicados, graph.json, graphify-extractor

### Community 1 - "Badge"
Cohesion: 0.13
Nodes (19): Avatar(), Badge(), BadgeProps, badge, DataTableColumn, DataTableProps, lastAccessLabel(), getAdminColumns() (+11 more)

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "Sidebar.test.tsx"
Cohesion: 0.17
Nodes (15): SidebarItem, MobileNav(), mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarNav(), SidebarSearch() (+7 more)

### Community 5 - "v0.2.0-preview: Autenticação do admin"
Cohesion: 0.08
Nodes (26): bin/rails admin:create, bin/rails db:seed, v0.1.0-preview: Fundação do projeto e identidade do admin, Conta de admin login-only via bin/rails admin:create, Senha de admin com has_secure_password/bcrypt, Locale padrão pt-BR com rails-i18n, Ambiente WSL com mise e esqueleto Rails+Inertia+React, Zod, React Hook Form, Radix UI, tailwind-variants (+18 more)

### Community 6 - "QuickActions.tsx"
Cohesion: 0.13
Nodes (21): QuickActions(), changeLetter(), save(), QuickActionsProps, DirectionalSwap(), ENTER_EASE, EXIT_EASE, buildSequence() (+13 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha"
Cohesion: 0.10
Nodes (23): Eventos de auditoria admin_draft_created/discarded/published, Autosave após 1,5 s por partial reload do Inertia (prop draft), on_delete cascade no admin e nullify no autor, Celular do rascunho criptografado (encrypts :phone), Editor concorrente sobrescreve rascunho (último grava), Selo Rascunho e aba Rascunhos na lista de admins, manage_admins vê, continua e descarta qualquer rascunho, Senha nunca guardada no rascunho (+15 more)

### Community 9 - "eslint.config.mjs"
Cohesion: 0.10
Nodes (21): Gotcha: ESLint fixado em 9.39.5 (10.x quebra plugins react/jsx-a11y), ESLint + Prettier, Gotcha: regras de formatação do better-tailwindcss brigam com Prettier, Markdown e config Ruby fora do Prettier (.prettierignore), Gotcha: TypeScript fixado em 6.0.3 (typescript-eslint não suporta TS 7), eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0 (+13 more)

### Community 10 - "ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário"
Cohesion: 0.17
Nodes (13): Calendário do campo de data mudava de altura entre meses, Corrigido: calendário não muda de altura entre meses, Data personalizada desmarca o período rápido, DateField: campo de data do design system com calendário em popover, Manutenção: grafo de conhecimento regenerado com todos os ADRs, Atividade recente: 6 eventos por página com paginação, Dia selecionado com fundo arredondado na cor de destaque, DateField (+5 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (38): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+30 more)

### Community 13 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.03
Nodes (59): ADR 0017 - Motion para animações componentizadas no frontend, sources, sources, AuthBrand, AuthLayout, BackdropFade, BlurPop, DeleteAdminDialog (+51 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.12
Nodes (23): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuItemProps, dropdownMenuItem (+15 more)

### Community 15 - "ADR 0053 - PanelLayout como layout persistente do Inertia"
Cohesion: 0.08
Nodes (24): BarActionContext, LightRibbons, PageHeader, ADR 0053 - PanelLayout como layout persistente do Inertia, Inertia 3: função em Page.layout é chamada como componente com props da página; só tupla/componente/array são seguros, Estado de layout agora persiste e precisa de reset explícito (BarActionContext), Layout precisa ser o mesmo componente em todas as páginas (senão React remonta), Teste de fonte impede página de renderizar PanelLayout direto (+16 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.16
Nodes (15): `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Obrigatoriedade do 2FA não bloqueava visualização, só mutação (+7 more)

### Community 18 - "zod"
Cohesion: 0.27
Nodes (6): DisableTwoFactorFormValues, disableTwoFactorSchema, TwoFactorNewFormValues, twoFactorNewSchema, zod@^4.6.7, zod

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, date-fns@^4.4.0, @fontsource-variable/geist@^5.3.0, @fontsource-variable/geist-mono@^5.3.0, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+16 more)

### Community 20 - "docs/environment-setup.md"
Cohesion: 0.06
Nodes (49): ADR 0005 - Ambiente de desenvolvimento nativo no WSL (sem Docker), ADR 0008 - Docker permitido para ferramentas auxiliares, fora do ambiente de dev da aplicação, ADR 0009 - pnpm como gerenciador de pacotes Node, ADR 0011 - Tidewave como MCP server de debugging em desenvolvimento, rails_helper, docs/environment-setup.md, Pacotes de sistema apt (build-essential, libpq-dev, postgresql), Active Record Encryption (otp_secret do 2FA, credentials) (+41 more)

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::DashboardsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "DESIGN.md"
Cohesion: 0.09
Nodes (32): Acessibilidade é baseline obrigatório, docs/roadmap/admin-redesign-pending-features.md, admin-redesign-implementation-plan.md, ADR 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, FIELD_CONTROLS, sources (+24 more)

### Community 23 - "browser_helpers_spec.rb"
Cohesion: 0.20
Nodes (7): Specs de login à mão caíam no CI sem o prazo largo, Login nos system specs estourava 2s com a cena WebGL, Cuprite com timeout de 30s; exemplos de CPU lenta só fora do CI, all(minimum:) do Capybara para no primeiro elemento; usar count: com stagger, Login dos system specs espera SIGN_IN_WAIT de 30s, submit_login_form, Helpers de system spec (browser_helpers)

### Community 25 - "react"
Cohesion: 0.06
Nodes (42): deltaTone, StatCard(), StatCardDelta, StatCardProps, StatCardTrend, GlowSurface(), GlowSurfaceProps, LightRibbons() (+34 more)

### Community 26 - "shortcuts.ts"
Cohesion: 0.21
Nodes (15): useKeyboardShortcuts(), ShortcutBindings, EDITABLE_SELECTOR, findTarget(), isEditableTarget(), isModalOpen(), isPrefix(), SEQUENCE_TIMEOUT_MS (+7 more)

### Community 27 - ".call"
Cohesion: 0.11
Nodes (8): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.11
Nodes (19): .vscode/settings.json, AdminPanel::DashboardsController, AuditEvents::RecentActivity, GALLERY_LOAD_TIMEOUT, Show.test.tsx, Exemplo de CPU lenta estourava o timeout de 5s do Ferrum, Opções do Cuprite nunca valiam: driven_by re-registra o driver, Specs do cursor falhavam na suíte completa: flags do Chromium só valem na primeira sessão (+11 more)

### Community 29 - "CustomCursor.tsx"
Cohesion: 0.25
Nodes (10): CustomCursor(), CLICKABLE_SELECTOR, CursorPoint, CursorTarget, cursorTargetFor(), RING_INERTIA, ringStep(), TEXT_FIELD_SELECTOR (+2 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (22): Checagem de tipos é pnpm check, não tsc --noEmit, compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module (+14 more)

### Community 31 - "CommandPalette.test.tsx"
Cohesion: 0.14
Nodes (18): CommandPalette(), commandPalette, CommandPaletteContext, CommandPaletteContextValue, useCommandPalette(), CommandPaletteProvider(), useCommandPaletteState(), answerWith() (+10 more)

### Community 32 - "Admin"
Cohesion: 0.10
Nodes (11): Admin, ChangeReasonRequired, Admins, Admins::Search, Admins::Search::Result, AddNameAndPhoneToAdmins, 0041 - Exclusão de conta de admin, Consequências (+3 more)

### Community 33 - "AdminPanel::TwoFactorsController"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 34 - "ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor"
Cohesion: 0.06
Nodes (37): ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0024 - AuditEvent distingue quem agiu de quem é o evento, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0042 - Papel owner sempre tem toda permissão existente, ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor, Owner imutável no servidor (update/destroy recusam, before_destroy), Excluir papel comum com motivo e auditoria; barrado se há admins, Edição e criação de papel no painel de detalhe (Drawer no celular) (+29 more)

### Community 35 - "Animação sempre por primitivo de components/motion/"
Cohesion: 0.12
Nodes (17): GlowSurface, Magnetic, MotionProvider, Odometer, Reveal, ScaleFade, ShineSweep, SlideFade (+9 more)

### Community 36 - "ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página"
Cohesion: 0.09
Nodes (28): SceneBackground, ADR 0047 - Fundo 3D do painel em WebGL2 com shader próprio, ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página, Telas de acesso usam fundo 3D Prisma, Ancestral com filter desliga backdrop-filter do vidro, Marca da loja visível nas telas de acesso, Nenhuma tela de acesso exibe o e-mail da conta, System specs do CI estouravam prazo do login por WebGL em software (+20 more)

### Community 37 - "AdminPanel::RolesController"
Cohesion: 0.19
Nodes (3): AdminPanel, AdminPanel::RolesController, Role

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "PanelLayout.tsx"
Cohesion: 0.09
Nodes (21): AdminsController, Layout recebe titleKey (chave de I18n tipada) em vez de title, PanelLayout(), EASE, PageTransition(), Toast(), ToastProvider(), ToastProps (+13 more)

### Community 40 - "Topbar.tsx"
Cohesion: 0.22
Nodes (9): Breadcrumbs(), BreadcrumbsProps, BarActionContext, BarActionContextValue, BarActionState, Topbar(), TopbarProps, formatVersion() (+1 more)

### Community 41 - "tailwind-variants"
Cohesion: 0.32
Nodes (6): Avatar: contêiner é a imagem acessível, AvatarProps, avatarRoot, SpinnerProps, spinner, tailwind-variants

### Community 42 - "usePrismScene.ts"
Cohesion: 0.27
Nodes (7): readIntensity(), SCENE_ACTIVE_ATTRIBUTE, usePrismScene(), compile(), createSceneProgram(), SceneProgram, SceneUniforms

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ActivityFilter.tsx"
Cohesion: 0.06
Nodes (38): ActivityFilter(), NO_FILTERS, PRESETS, FilterChip(), FilterChipProps, filterChip, filterChipCount, FilterPopover() (+30 more)

### Community 45 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.04
Nodes (49): Admin, Admin::PHONE_FORMAT, ADR 0001 - Registrar decisões de arquitetura em ADRs, ADR 0003 - Admin/CMS 100% codado, sem gem de scaffolding e sem page builder, ADR 0010 - Práticas de segurança como baseline obrigatório, ADR 0012 - Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI, ADR 0013 - Autenticação de admin e audit logging, ADR 0018 - js-routes para helpers de rota tipados no frontend (+41 more)

### Community 46 - "Scaffold do Inertia Rails nunca removido, root_url dependia dele"
Cohesion: 0.18
Nodes (9): AdminPanel::Authentication, AdminPanel::AuthorizationTestController, AdminPanel::TwoFactorsController, InertiaExampleController, namespace com as: prefixa admin_ antes do nome, quebrando helper, Scaffold do Inertia Rails nunca removido, root_url dependia dele, Rails.application.routes.append num spec causava 404 só em CI, spec/controllers/concerns/admin_panel/authorization_spec.rb (+1 more)

### Community 47 - "ADR 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação"
Cohesion: 0.10
Nodes (25): ADR 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação, ADR 0048 - Telas de acesso e de erro do painel são exclusivas do admin, ADR 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste, ADR 0050 - Galeria de design disponível também em produção, Galeria de design no painel, Galeria de design com componentes reais, 0031 - Tokens de design semânticos para o painel admin, Consequências (+17 more)

### Community 48 - "Tooltip.tsx"
Cohesion: 0.18
Nodes (12): Tooltip só complementa nome acessível, SidebarItem(), SidebarItemProps, sidebarItem, sidebarItemCount, SidebarSearchProps, IconNudge(), Tooltip() (+4 more)

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "useSidebarState.ts"
Cohesion: 0.12
Nodes (8): AdminPanel, AdminPanel::StoreSettingsController, StoreSetting, 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, Consequências, Contexto, Decisão, Status

### Community 52 - "Timeline.tsx"
Cohesion: 0.09
Nodes (24): ActivityList(), ActivityListItem, ActivityListProps, dayFormat, timeFormat, Timeline(), TimelineItem, TimelineProps (+16 more)

### Community 53 - "docs/bugs/accessibility.md"
Cohesion: 0.20
Nodes (8): MultiSelect, ScaleFade, Contraste calculado; borda de estado 3:1, label for sobrescreve nome de controle custom, Bug: Dialog sem aria-describedby (#56), Bug: borda de campo inválido com contraste insuficiente (#56), Bug: label for sobrescrevia nome acessível do combobox (#72), Bug: animações ignoravam prefers-reduced-motion (#76)

### Community 54 - "ActivityFeed.tsx"
Cohesion: 0.27
Nodes (6): FILTERABLE_EVENT_TYPES, EmptyState(), EmptyStateProps, emptyState, EmptyStateEntry(), Lista em cascata exige key que muda com o conjunto

### Community 55 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 56 - "records.ts"
Cohesion: 0.15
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

### Community 60 - "docs/bugs/i18n-and-data-validation.md"
Cohesion: 0.10
Nodes (17): ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, Bug: novo AuditEvent#event_type sem rótulo do badge Tipo, Bug: trocar senha com password em branco passava sem trocar, Bug: dois campos de senha atual com o mesmo label, Bug: gerador de senha não validava quantidade de caracteres, Bug: rails-i18n não traduz password_too_long, Bug: descrições de rake tasks admin como Translation missing, Bug: coluna :string do Postgres sem limite (e-mail do Admin) (+9 more)

### Community 61 - "two_factors"
Cohesion: 0.20
Nodes (10): two_factor_authentications, two_factors, invalid_code, already_enabled, qr_code_alt, create, expired, create (+2 more)

### Community 62 - "Reformulação do painel admin: plano de implementação"
Cohesion: 0.05
Nodes (46): ADR 0041 - Exclusão de conta de admin, ADR 0055 - Atalhos de teclado personalizados e guardados por conta, Backend valida só o formato; significado da página fica no frontend, Atalhos, páginas fixadas e interruptor guardados por conta (sem localStorage), Prefixo fixo G (páginas) ou N (criações) mais letra/dígito, Entrega em dois PRs: preferência, depois motor do teclado, WCAG 2.1.4: atalho de tecla de caractere precisa de desativar/remapear, Colunas shortcut_bindings e keyboard_shortcuts_enabled em admins; prop keyboard_shortcuts (+38 more)

### Community 63 - "Abrir um rascunho o regravava na hora"
Cohesion: 0.40
Nodes (4): Abrir um rascunho o regravava na hora, mergeDraftValues, wait_for_draft(), useDraftAutosave

### Community 64 - "AdminPanel::AdminsController"
Cohesion: 0.14
Nodes (3): AdminPanel, AdminPanel::AdminsController, AdminDraft

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Roles/Index.test.tsx"
Cohesion: 0.20
Nodes (7): baseProps, BeforeListener, owner, permissions, renderIndex(), {
  routerReloadMock,
  routerPatchMock,
  routerPostMock,
  routerDeleteMock,
  routerOnMock,
  pageProps,
}, suporte

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "command_merge"
Cohesion: 0.13
Nodes (4): ci.yml job knowledge_graph, Passo 1: bin/graphify-sync-docs pending lista docs sem extração (mesmo comando do CI), Passo 2: reuse reaproveita extração quando o conteúdo não mudou; na dúvida, extrair, CI bloqueia PR com doc/imagem sem extração; versão do graphify fixada no job

### Community 69 - "useTheme.ts"
Cohesion: 0.18
Nodes (18): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+10 more)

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
Cohesion: 0.30
Nodes (9): DesignSystemGallery(), GalleryEntry(), GalleryNav(), GalleryNavProps, useDesignSystemGallery(), entryAnchor(), designSystemGroups, DesignSystemEntry (+1 more)

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "auditEventColumns.tsx"
Cohesion: 0.16
Nodes (14): AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES, AuditEventFiltersProps (+6 more)

### Community 76 - "CLAUDE.md"
Cohesion: 0.05
Nodes (53): Adapting to a new niche, ADR 0002 - Instância única configurável, não multi-tenant, ADR 0004 - Clean Code, Clean Architecture e SOLID como baseline, ADR 0006 - Licença open source MIT, ADR 0007 - Escopo: e-commerce de produtos digitais apenas, docs-writer, Agente novo só com workflow repetitivo real, Nome de agente/skill sempre em inglês (+45 more)

### Community 77 - "admin_responsive_layout_spec.rb"
Cohesion: 0.22
Nodes (6): SidebarNav, E-mail longo no feed de atividade estourava a largura a 320px, Lista de papéis estourava a largura a 320px, Nav da sidebar desenhava barra de rolagem horizontal ao expandir, docs/contributing/frontend-conventions.md, Item de grid/flex com truncate leva min-w-0

### Community 78 - "SegmentedControl.tsx"
Cohesion: 0.35
Nodes (7): SegmentedControl(), SegmentedControlOption, SegmentedControlProps, segmentedItem, segmentedRoot, segmentedThumb, useSlidingIndicator()

### Community 79 - "ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto"
Cohesion: 0.07
Nodes (42): ErrorPage, ErrorScreen, Parallax, AdminPanel::BaseController, AdminPanel::ErrorPages, AdminPanel::TwoFactorsController, ADR 0023 - Aplicação real da obrigatoriedade do 2FA, 2FA aplicado em dois níveis: servidor bloqueia mutação, cliente mostra Dialog não-fechável (+34 more)

### Community 80 - "Tabs.tsx"
Cohesion: 0.19
Nodes (19): Tabs, TabsContent(), TabsList(), TabsListProps, TabsTrigger(), TabsTriggerProps, tabsContent, tabsCount (+11 more)

### Community 81 - "motion"
Cohesion: 0.08
Nodes (14): GradientBackdrop(), GradientBlob(), GradientBlobProps, ScaleFade(), mockUseReducedMotion, mockUseReducedMotion, movement, animateMock (+6 more)

### Community 82 - "Hierarquia fixa de componente/arquivo no frontend"
Cohesion: 0.11
Nodes (27): ADR 0019 - Hierarquia de componentes e organização de arquivo no frontend, ADR 0025 - Tipo de prop de página em arquivo próprio, página só compõe, ADR 0026 - Componente `FormField` pro trio label/input/erro repetido, ADR 0027 - Ícones agrupados em `components/shared/icons/`, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0032 - lucide-react como fonte de ícones da interface, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível (+19 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "sparkline.ts"
Cohesion: 0.40
Nodes (3): buildSparkline(), SparklineGeometry, SparklineOptions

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
Cohesion: 0.14
Nodes (15): AdminPanel::BaseController, Avatar, SharedProps, UserMenu, app/frontend/assets/, Avatar com delayMs fixo atrasava as iniciais, Ctrl+K ignorado durante a animação de saída do diálogo, Nome do admin logado não chegava ao menu da conta nem ao avatar (+7 more)

### Community 91 - "RoleDetail.tsx"
Cohesion: 0.17
Nodes (14): GROUP_KEYS, GROUP_ORDER, groupOf(), groupPermissions(), PermissionGroup, PermissionGroupId, RoleAdmins(), RoleDetail() (+6 more)

### Community 92 - "Button.tsx"
Cohesion: 0.07
Nodes (37): Pagination(), PaginationProps, ButtonProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTableSort, ExtraParams (+29 more)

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
Nodes (25): AdminAuthentication::VerifyTwoFactorCode, FileDropzone, PasswordsMailer, StoreSetting, ADR 0045 - System specs pros testes de navegador, Playwright MCP pra verificação, Passo 3: comportamento que pode regredir vira system spec permanente em spec/system/, Dois caminhos de verificação: Playwright MCP (dados de dev) vs spec descartável (dados controlados), admin_enable_two_factor_flow_spec (+17 more)

### Community 98 - "Drawer.tsx"
Cohesion: 0.12
Nodes (16): BackdropFade(), ENTER_EASE, EXIT_EASE, offsetFor(), SlideFade(), SlideFadeDirection, DialogProps, dialogContent (+8 more)

### Community 100 - "Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco"
Cohesion: 0.22
Nodes (5): AdminPanel, Erro do painel vira página Inertia (AdminPanel::ErrorPages), Erro 500 via config.exceptions_app e ErrorsController sem dependência de banco, errors_controller.rb, ExceptionsApp

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "quickActions.ts"
Cohesion: 0.23
Nodes (8): ERROR_SUGGESTIONS, quickActions, filterQuickActions(), QuickAction, actions, QuickActions, Catálogo inteiro no payload pagina no cliente, Card Atalhos e teclas por conta

### Community 105 - "useActivityFeed.ts"
Cohesion: 0.17
Nodes (12): ActivityFilterProps, ActivityFilterValue, NO_FILTERS, useActivityFeed(), changeFilters(), localTimestamp(), PeriodPreset, PeriodRange (+4 more)

### Community 106 - "CommandPalette::Search"
Cohesion: 0.33
Nodes (3): CommandPalette, CommandPalette::Search, CommandPalette::Search::Result

### Community 107 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.11
Nodes (44): AdminsController, ADR 0043 - Grafo de conhecimento do repositório com graphify, versionado no git, ADR 0044 - graphify como MCP server do grafo de conhecimento, Ids canônicos (adrNNNN com rótulo do H1, doc_*, graphify ids), Regras: confidence EXTRACTED/INFERRED/AMBIGUOUS, sem inventar aresta, sem segredos, source_file da lista, Saída: só JSON válido, validado com python3, resposta de uma linha, Ler arquivos do disco, nunca de cópia em contexto (CLAUDE.md pode estar desatualizado), O que extrair: convenções, ADRs, bugs, changelog, imagens, arquivos de código citados (+36 more)

### Community 108 - "KeyboardShortcuts.tsx"
Cohesion: 0.29
Nodes (10): KeyboardShortcuts(), openDialog(), ShortcutHint(), keyOfSequence(), activeShortcuts(), optionsFor(), ALL_PERMISSIONS, KeyboardShortcutsEntry() (+2 more)

### Community 109 - "navigation.types.ts"
Cohesion: 0.08
Nodes (26): MobileNavProps, TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), SidebarNavProps, SidebarAccount, SidebarProps, adminNavigation (+18 more)

### Community 110 - "auditEventTypes.ts"
Cohesion: 0.22
Nodes (12): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+4 more)

### Community 131 - "inertia.tsx"
Cohesion: 0.08
Nodes (26): _boot_screen.html.erb, Separator decorativo e Skeleton aria-hidden, NavigationProgress(), NavigationProgressState, NavigationProgressBar(), NavigationProgressBarProps, IDLE, SHOW_DELAY_MS (+18 more)

### Community 132 - "ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados"
Cohesion: 0.07
Nodes (31): ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados, Admins::Search, BackdropFade, BlurPop, DirectionalSwap, glass-surface, isModalOpen, login_succeeded (AuditEvent) (+23 more)

### Community 134 - "ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior"
Cohesion: 0.10
Nodes (23): ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior, 0.10.0-preview (#142): barra superior com versão, AppVersion (selo), PageHeader, PanelLayout, Cabeçalho do Painel: saudação, data, logins com falha, Novo admin, Versão do app no selo da barra superior e releases com tag, v0.10.0-preview: Barra superior com versão (+15 more)

### Community 135 - "CustomCursor.test.tsx"
Cohesion: 0.22
Nodes (3): NATIVE_CURSOR_HIDDEN_ATTRIBUTE, FINE, mockMedia()

### Community 141 - "create"
Cohesion: 0.06
Nodes (31): create, disable_two_factor, admin, dev, description, missing_owner_role, prompt_change_reason, prompt_email (+23 more)

### Community 143 - "LightRibbons.tsx"
Cohesion: 0.08
Nodes (28): follow(), HOVER, IconNudgeProps, LEAVE, PRESS, SELECT, LightRibbonsProps, pull() (+20 more)

### Community 145 - "success"
Cohesion: 0.29
Nodes (7): quick_actions, update, update, update, failure, invalid, success

### Community 148 - "ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova"
Cohesion: 0.10
Nodes (21): ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova, Paleta com padrão ARIA de combobox com lista, Permissão de registros da paleta verificada no servidor, Entrega da paleta em dois PRs (páginas/ações; depois registros no servidor), 0.20.0-preview (#155): paleta de comandos, cmdk, CommandPalette, CommandPalette::Search (+13 more)

### Community 159 - "useKeyboardShortcuts.test.tsx"
Cohesion: 0.24
Nodes (7): ShortcutHintProps, ShortcutTarget, onNavigate, press(), Probe(), targets, type()

### Community 160 - "Select.tsx"
Cohesion: 0.32
Nodes (8): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, options

### Community 167 - "useRowDrawer"
Cohesion: 0.25
Nodes (4): RowKey, useRowDrawer(), Row, rows

### Community 168 - "GlassEntry.tsx"
Cohesion: 0.05
Nodes (37): DESIGN.md, channel(), compositeOver(), contrastRatio(), readColorTokens(), relativeLuminance(), toHex(), TokenMap (+29 more)

### Community 172 - "v0.19.0-preview: Atalhos de teclado"
Cohesion: 0.25
Nodes (9): Card Atalhos do dashboard, v0.19.0-preview: Atalhos de teclado, Interruptor Atalhos de teclado (WCAG 2.1.4), Entrada Atalhos de teclado na galeria de design, Dica da sequencia por 1,6s no canto inferior esquerdo, Selo da tecla nos botoes Novo admin e Novo papel, Atalhos nunca disparam em campo de texto, dialogo, Ctrl/Cmd/Alt ou tecla segurada, Prop compartilhada keyboard_shortcuts com pinned_keys (+1 more)

### Community 174 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 180 - "Admins/Edit.test.tsx"
Cohesion: 0.14
Nodes (8): renderDialog(), { routerDeleteMock }, admin, { routerPostMock, usePageMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }

### Community 193 - "graphify_sync_docs_test.py"
Cohesion: 0.14
Nodes (8): adr_graph(), AdrFilesTest, AdrProblemsTest, edge(), graph(), MergeFragmentsTest, node(), NormalizeAdrsTest

### Community 194 - "prism.test.tsx"
Cohesion: 0.21
Nodes (5): SceneBackground(), canvas(), FakeGl, host(), originalGetContext

### Community 214 - "Role"
Cohesion: 0.10
Nodes (7): Permission, GrantResetTwoFactorAndViewAuditLogToOwner, admin_with_audit_permission(), role_with(), admin_with(), admin_with(), admin_with()

### Community 220 - "useShortcutSequence.ts"
Cohesion: 0.43
Nodes (4): @inertiajs/core, InertiaConfig, FlashData, SharedProps

### Community 233 - "useAdminsEditForm.ts"
Cohesion: 0.08
Nodes (33): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, AdminsNewFormValues, adminsNewSchema, AdminsNewProps, AdminDraft (+25 more)

### Community 234 - "DesignSystem/Show.tsx"
Cohesion: 0.44
Nodes (5): Skeleton(), SkeletonProps, skeleton, DesignSystemGallery, DesignSystemShow()

### Community 235 - "DataTable.test.tsx"
Cohesion: 0.25
Nodes (8): columns, desktopTable(), firstRow(), renderTable(), Row, rows, Cartão mobile da DataTable aninhava div dentro de p, Drawer de detalhe da DataTable repetia a primeira coluna

### Community 238 - "`performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`"
Cohesion: 0.19
Nodes (14): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, AdminSession, authenticate_with_password_spec, AuthenticateWithPassword, BigDecimal (+6 more)

### Community 239 - "v0.26.0-preview: Atividade recente igual ao protótipo"
Cohesion: 0.12
Nodes (18): ActivityFilter, Timeline, ActivityList, v0.25.0-preview: Atividade recente do painel, docs/bugs/testing-and-tooling.md, v0.26.0-preview: Atividade recente igual ao protótipo, lib/activity (periodPreset, localTimestamp), Checklist: nenhum *.test.tsx em pages/ (+10 more)

### Community 240 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.40
Nodes (5): Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, AddRoleToAdmins, admin_rake_spec, schema, seeds_spec

### Community 241 - "react-i18next"
Cohesion: 0.09
Nodes (44): Button(), Spinner(), GalleryExample(), GalleryExampleProps, GalleryVariant(), GalleryVariantProps, AvatarEntry(), sizes (+36 more)

### Community 242 - "setup.ts"
Cohesion: 0.20
Nodes (8): Popover, ResizeObserverStub, window.matchMedia ausente no jsdom quebrava testes do Popover, Testing Library não limpava o DOM entre exemplos, afterEach cleanup global do Testing Library, jsdom sem HTMLCanvasElement.getContext, Gotcha: jsdom sem ResizeObserver/Pointer Events/scrollIntoView, polyfills no setup, Zod, React Hook Form, Radix UI e tailwind-variants

### Community 243 - "Trocar o papel de um admin não gerava nenhum registro de auditoria"
Cohesion: 0.22
Nodes (9): Trocar o papel de um admin não gerava nenhum registro de auditoria, Bug: atributos de Role sem tradução pt-BR, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, Banner, change_reason_required, Toast (+1 more)

### Community 244 - "Comentário ERB com tag de saída aninhada quebrava o script de tema"
Cohesion: 0.25
Nodes (7): AdminPanel::QuickActionsController, AdminPanel::SessionsController, CONTRIBUTING.md, app/views/layouts/application.html.erb, Namespace Admin:: colidia com o model Admin, Comentário ERB com tag de saída aninhada quebrava o script de tema, params com array vazio chega como [""] no controller

### Community 245 - "Current"
Cohesion: 0.08
Nodes (11): AdminPanel, AdminPanel::BaseController, AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, AdminPanel, AdminPanel::RequireTwoFactor (+3 more)

### Community 247 - "pr-self-review skill"
Cohesion: 0.15
Nodes (14): pr-self-review skill, Code Style and Architecture, Todo Tree (tags TODO/FIXME/PENDING-FRONTEND), Gotcha: Todo Tree sem vscode-ripgrep e chave todo-tree.ripgrep.ripgrep, Checklist: arquitetura, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas (+6 more)

### Community 249 - "Backend Conventions"
Cohesion: 0.17
Nodes (9): Um event_type de AuditEvent por fato, Namespace não colide com model (AdminPanel vs Admin), has_many through com dependent: :destroy para auditar revogação, desc de rake task nunca usa I18n.t, URL de entrada sem /new (scope em vez de namespace), Limite explícito de tamanho em coluna string, Backend Conventions, inherit_gem (+1 more)

### Community 250 - "vitest"
Cohesion: 0.05
Nodes (27): designSystemEntries, MockPage, usePageMock, Harness(), options, { visitMock, pageProps }, Harness(), defaultProps (+19 more)

### Community 252 - "i18n"
Cohesion: 0.17
Nodes (13): ptBR, i18next, CustomTypeOptions, docs/bugs/i18n-and-data-validation.md, auditEventTypes, cli.pt-BR, i18n, i18next.d (+5 more)

### Community 253 - "ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`"
Cohesion: 0.38
Nodes (4): ADR 0015 - Organização de registro de bugs e changelog, ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/`, Regra: PR com mudança visível ganha entrada em unreleased.md, Estrutura docs/bugs e docs/changelog

### Community 254 - "react"
Cohesion: 0.10
Nodes (30): ActivityFeed(), PageHeader(), PageHeaderMetric, PageHeaderProps, PageHeaderVariant, pageHeader, useBarAction(), withPanelLayout() (+22 more)

### Community 255 - "infrastructure"
Cohesion: 0.15
Nodes (13): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825) (+5 more)

### Community 256 - "DataTableHeaderCell.tsx"
Cohesion: 0.39
Nodes (5): aria-sort=none em coluna ordenável, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableSortDirection

### Community 257 - "Separator.tsx"
Cohesion: 0.39
Nodes (4): Separator(), SeparatorProps, separator, SeparatorEntry()

### Community 258 - "passwords"
Cohesion: 0.40
Nodes (5): passwords, instructions_sent, invalid_or_expired, create, edit

### Community 269 - "Banner.tsx"
Cohesion: 0.39
Nodes (4): Banner(), BannerProps, banner, BannerEntry()

### Community 271 - "rails_helper.rb"
Cohesion: 0.32
Nodes (3): center_of(), current_center_of(), wait_until()

### Community 272 - "destroy"
Cohesion: 0.33
Nodes (7): destroy, cannot_delete_last_owner, cannot_delete_self, invalid_password, success, destroy, destroy

### Community 274 - "vite.config.ts"
Cohesion: 0.17
Nodes (12): CSS novo testado com ?raw entra em test.css.include, Vitest devolve string vazia para import de .css; liberar em test.css.include, @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, version, @inertiajs/vite (+4 more)

### Community 275 - "security"
Cohesion: 0.06
Nodes (32): MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, ActiveRecord, config.filter_parameters (+24 more)

### Community 276 - "StoreSettingsEditForm.tsx"
Cohesion: 0.14
Nodes (15): FileDropzone role=presentation, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, FileDropzoneEntry(), StoreSettingsEditForm() (+7 more)

### Community 278 - "v0.20.0-preview: Paleta de comandos"
Cohesion: 0.29
Nodes (7): docs/bugs/testing-and-tooling.md, Paleta de comandos aberta por ⌘K / Ctrl K, filtrada pela permissão, Specs fine_pointer usam sessão própria do Capybara, Entrada Paleta de comandos na galeria de design, Busca da paleta sem acento/maiúscula, navegação só por teclado, aviso a leitor de tela, Botão de busca da barra lateral passa a abrir a paleta, v0.20.0-preview: Paleta de comandos

### Community 279 - "models"
Cohesion: 0.22
Nodes (9): errors, attributes, logo, shortcut_bindings, models, admin, store_setting, activerecord (+1 more)

### Community 280 - "DataTable.tsx"
Cohesion: 0.10
Nodes (24): AuthLayout(), AuthLayoutProps, authLayout, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemEffect, StaggerItemElement (+16 more)

### Community 281 - "ActivityFeed.test.tsx"
Cohesion: 0.11
Nodes (15): ActivityData, ActivityEvent, ActivityFeedProps, DashboardShowProps, DashboardStats, activity(), currentMonthDay(), event() (+7 more)

### Community 283 - "v0.8.0-preview: Acessibilidade e fechamento do painel admin"
Cohesion: 0.29
Nodes (7): Corrigido: rails -T com tradução ausente em admin:create, Foco no conteúdo ao trocar de página, Grafo de conhecimento graphify versionado, MCP server e CI, v0.8.0-preview: Acessibilidade e fechamento do painel admin, Busca das listas com debounce, Link Pular para o conteúdo, usePanelLayout

### Community 284 - "barAction.test.tsx"
Cohesion: 0.25
Nodes (4): Callback, FakeIntersectionObserver, observers, jsdom sem IntersectionObserver nem inert

### Community 311 - "attributes"
Cohesion: 0.12
Nodes (16): attributes, change_reason, email_address, first_name, last_name, password, password_confirmation, phone (+8 more)

### Community 319 - "v0.9.0-preview: Galeria de design e componentes do redesign"
Cohesion: 0.15
Nodes (13): Chip de filtro para listas, Corrigido: borda dos campos com contraste 3:1, Corrigido: barra de rolagem unificada, Tipografia Geist e Geist Mono, Superfícies de vidro em cartões, popovers e diálogos, Estados de carregamento (progresso, skeleton, spinner), Cartões de métrica e linha do tempo no dashboard, Efeitos de movimento com respeito a movimento reduzido (+5 more)

### Community 320 - "ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable"
Cohesion: 0.09
Nodes (27): AdminRowActionsButtons, AdminRowActionsMenu, DataTable, data-table-header-cell, Drawer, SlideFade, Telas Admins, Papéis e Auditoria, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile (+19 more)

### Community 322 - "Select (Radix) uncontrolled to controlled por falta de defaultValues"
Cohesion: 0.29
Nodes (5): Rascunho do autosave reaplicado por cima do Descartar, Formulário de editar admin ficava não salvo depois de Descartar, Select (Radix) uncontrolled to controlled por falta de defaultValues, useAdminsEditForm, useAdminsNewForm

### Community 323 - "v0.24.0-preview: Páginas 500 e sessão expirada"
Cohesion: 0.24
Nodes (10): v0.24.0-preview: Páginas 500 e sessão expirada, 500 passa da página estática para a página do painel, Entrada da página 500 na galeria de design, Página 500 em tela cheia com código de erro copiável, ErrorMeta, ErrorScreen, AdminPanel::ErrorsController, ExceptionsApp (+2 more)

### Community 324 - "Switch.tsx"
Cohesion: 0.52
Nodes (4): Switch(), SwitchProps, switchRoot, switchThumb

### Community 325 - "v0.4.0-preview: Painel de administração v1"
Cohesion: 0.12
Nodes (13): bin/rails admin:disable_two_factor, Componentes Input, Button, Label, FieldError, v0.4.0-preview: Painel de administração v1, Auditoria de acessibilidade e extrações (FormField), Dashboard e layout do painel autenticado, Correção: revisitar setup do 2FA sobrescrevia o secret, Correção: troca de papel exige motivo e gera versão, Tela de gerenciar papéis com motivo auditável (+5 more)

### Community 326 - "admin_tabs_and_segmented_spec.rb"
Cohesion: 0.29
Nodes (6): jsdom não calcula layout (offsetLeft/offsetWidth zero), Radix RadioGroup/Tabs marcam opção por seta só com tecla pressionada, System spec que mede após transição não usa sleep fixo, box(), wait_until_aligned(), useSlidingIndicator

### Community 328 - "AdminDrafts::Search"
Cohesion: 0.33
Nodes (3): AdminDrafts, AdminDrafts::Search, AdminDrafts::Search::Result

### Community 330 - "Páginas de erro do painel (ErrorPage)"
Cohesion: 0.18
Nodes (11): ErrorPage, ErrorScreen, Forbidden, NotFound, Parallax, useAutoFocus, useCopyToClipboard, useFocusOnPageChange (+3 more)

### Community 333 - "0017 - Motion para animações componentizadas no frontend"
Cohesion: 0.33
Nodes (5): 0017 - Motion para animações componentizadas no frontend, Consequências, Contexto, Decisão, Status

### Community 334 - "ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento"
Cohesion: 0.29
Nodes (7): ActivityFeed, Admins::Search, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, AuditEvents::RecentActivity, AuditEvents::Search, Roles::Search, useDataTable

### Community 339 - "ConfirmDialog.tsx"
Cohesion: 0.23
Nodes (10): BlurPop(), BlurPopSide, ENTER_EASE, EXIT_EASE, offsetFor(), ConfirmDialog(), ConfirmDialogProps, confirmDialogContent (+2 more)

### Community 340 - "0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`"
Cohesion: 0.33
Nodes (5): 0020 - Tema claro/escuro via classe, não só `prefers-color-scheme`, Consequências, Contexto, Decisão, Status

### Community 341 - "support/rack_attack.rb"
Cohesion: 0.33
Nodes (7): Spec de limite de requisições falhava por janela de relógio do Rack::Attack, rack-attack no-op em teste por null_store, Throttle de login do Rack::Attack acumulava entre system specs, cache_store null_store torna rack-attack no-op, Cache do Rack::Attack zerado antes de cada exemplo (request e system), Spec de throttle congela o relógio no começo da janela, spec/requests/searches_spec.rb

### Community 344 - ".call"
Cohesion: 0.32
Nodes (3): Roles, Roles::Search, Roles::Search::Result

### Community 345 - "v0.29.0-preview (changelog)"
Cohesion: 0.29
Nodes (7): Barra de salvar volta a Nenhuma alteração pendente após Descartar, Cabeçalho do editar com e-mail, nome e nota de própria conta, Dica do formato do celular nos formulários, Resetar 2FA fica visível e desabilitado com o motivo, Barra de salvar fixa nos formulários de admin, Seção Segurança no editar admin (Resetar 2FA e Excluir), v0.29.0-preview (changelog)

### Community 350 - "useAuditEventFilters.ts"
Cohesion: 0.60
Nodes (6): useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters()

### Community 356 - "CHANGELOG.md"
Cohesion: 0.07
Nodes (28): 0.11.0-preview (#143): cabeçalho de página, 0.12.0-preview (#144): fundo animado no cabeçalho, 0.13.0-preview (#145): layout persistente, 0.14.0-preview (#146): fundo do painel e vidro, 0.15.0-preview (#147): fundo 3D Prisma, 0.16.0-preview (#148-#150): cabeçalho do painel, v0.18.0-preview: Atalhos por conta, Mais páginas fixáveis no card: Painel, Admins, Papéis, Auditoria, Meu perfil, Novo admin, Novo papel, Configurações da loja (+20 more)

### Community 358 - "AuthBrand.tsx"
Cohesion: 0.53
Nodes (3): AuthBrand(), AuthBrandProps, authBrand

### Community 361 - "Label"
Cohesion: 0.07
Nodes (42): FormSection(), FormSectionProps, SaveBar(), Checkbox(), CheckboxProps, checkbox, FieldError(), FieldErrorProps (+34 more)

### Community 362 - "@hookform/resolvers"
Cohesion: 0.47
Nodes (4): ProfileShowFormValues, profileShowSchema, @hookform/resolvers@^7.0.1, @hookform/resolvers

### Community 363 - "v0.5.0-preview: Tokens de design e novo shell do painel"
Cohesion: 0.20
Nodes (10): Botões com nova identidade e variantes, Corrigido: comentário mal-formado vazava texto e causava flash de tema, Corrigido: tooltip do botão de recolher menu preso, Paleta renovada com contraste conferido por teste, v0.5.0-preview: Tokens de design e novo shell do painel, Segurança: Puma 8.0.4, Segurança: Ruby 4.0.10, net-ssh 7.3.10, Brakeman 8.1.1, Novo layout do painel: menu lateral recolhível, breadcrumb, menu da conta (+2 more)

### Community 364 - "v0.6.0-preview: Dashboard, auditoria completa e listas com busca"
Cohesion: 0.22
Nodes (10): Admin com nome, sobrenome e celular, Tela de log de auditoria completo (permissão view_audit_log), Dashboard com números, atividade recente e atalhos, Logo aceita só PNG, JPEG e SVG, Migração de ícones para lucide-react, v0.6.0-preview: Dashboard, auditoria completa e listas com busca, Busca e ordenação em Admins e Papéis, Mensagens de sucesso/erro como toast (+2 more)

### Community 365 - "AdminPanel::ErrorPages"
Cohesion: 0.15
Nodes (6): AdminPanel, AdminPanel::ErrorsController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel::ErrorPages

### Community 366 - "roles"
Cohesion: 0.33
Nodes (6): roles, create, success, create, owner_immutable, update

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

### Community 376 - "v0.21.0-preview: Busca de registros na paleta"
Cohesion: 0.47
Nodes (6): CommandPalette::Search, v0.21.0-preview: Busca de registros na paleta, Limite de 60 requisições por minuto por IP na busca da paleta, Busca de admins e papéis na paleta (2+ letras, 5 resultados por tipo, filtrada por permissão), Endpoint GET /admin/search, Estado de busca, falha tolerada, busca antiga descartada e cancelamento ao fechar

### Community 380 - "dataTableRow.ts"
Cohesion: 0.48
Nodes (5): isRowActivation(), isRowKeyActivation(), Row(), react-dom@^19.3.1, react-dom

### Community 382 - "ErrorPage.tsx"
Cohesion: 0.08
Nodes (27): ErrorCode(), ErrorMeta(), ErrorAction(), ErrorPage(), ErrorPageAction, ErrorPageMeta, ErrorPageProps, ErrorPageSuggestion (+19 more)

### Community 384 - "Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo"
Cohesion: 0.40
Nodes (5): Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, role, role_permission, RolePermission, roles_spec

### Community 389 - "ADR 0054 - Releases versionadas com tag no Git e release no GitHub"
Cohesion: 0.09
Nodes (29): ADR 0054 - Releases versionadas com tag no Git e release no GitHub, Todas as versões levam sufixo -preview e release de pré-lançamento, Histórico organizado retroativamente em 0.1.0 a 0.16.0-preview, Tag aponta para o commit de squash do último PR da versão, unreleased.md acumula e esvazia ao fechar versão, v0.17.0-preview: Cursor personalizado, Cursor personalizado de ponto e anel no painel (só mouse/caneta, fallbacks, fora das telas de acesso e erro), System specs com marcação fine_pointer: true (Chromium headless sem apontador) (+21 more)

### Community 398 - "Animação sempre por primitivo de components/motion"
Cohesion: 0.21
Nodes (12): BackdropFade, BlurPop, DirectionalSwap, DropdownMenu, IconNudge, PageTransition, Tooltip, Tooltip não animava a saída (+4 more)

### Community 403 - "Convenção dizia que layouts persistem, mas remontam a cada página"
Cohesion: 0.47
Nodes (5): Trocar de página leva foco ao main, Convenção dizia que layouts persistem, mas remontam a cada página, Espera de requisição por digitação precisa de wait: explícito, Ciclo de vida do Inertia exige system spec, não só unitário, useFocusOnPageChange

### Community 405 - "Bug: Drawer de detalhe não devolvia o foco (#139)"
Cohesion: 0.50
Nodes (3): Bug: Drawer de detalhe não devolvia o foco (#139), onCloseAutoFocus, useRowDrawer.restoreFocus

### Community 406 - "admin"
Cohesion: 0.40
Nodes (5): sessions, store_settings, invalid_credentials, admin, create

### Community 408 - "Busca da DataTable fazia requisição e histórico por tecla"
Cohesion: 0.50
Nodes (4): Admins, Roles, Busca da DataTable fazia requisição e histórico por tecla, useDataTable

### Community 409 - "0018 - js-routes para helpers de rota tipados no frontend"
Cohesion: 0.33
Nodes (5): 0018 - js-routes para helpers de rota tipados no frontend, Consequências, Contexto, Decisão, Status

### Community 412 - "PasswordsMailer"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 414 - "*.test.tsx em app/frontend/pages vazava pro build"
Cohesion: 0.50
Nodes (5): @inertiajs/vite, app/frontend/pages/, app/frontend/test/pages/, *.test.tsx em app/frontend/pages vazava pro build, Nunca colocar *.test.tsx em app/frontend/pages

### Community 415 - "update"
Cohesion: 0.50
Nodes (4): profiles, update, blank_password, invalid_current_password

### Community 417 - "markdownlint MD024 falso positivo no template de docs/bugs"
Cohesion: 1.00
Nodes (3): .markdownlint.json, markdownlint MD024 falso positivo no template de docs/bugs, Markdown: MD024 siblings_only para docs repetidos por seção

### Community 418 - "useRoleEditor.ts"
Cohesion: 0.43
Nodes (6): useUnsavedChangesGuard(), RoleFormValues, roleSchema, defaultsFor(), useRoleEditor(), discard()

### Community 419 - "Linha divisória do drawer mobile parava antes do botão de fechar"
Cohesion: 0.67
Nodes (3): MobileNav, SidebarBrand, Linha divisória do drawer mobile parava antes do botão de fechar

### Community 422 - "application.html.erb"
Cohesion: 0.67
Nodes (3): application.html.erb, Gotcha: tag ERB de saída dentro de comentário ERB, Bug: html sem atributo lang (#56)

### Community 423 - "Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos"
Cohesion: 0.67
Nodes (3): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, admin_spec, ChangeReasonRequired

### Community 432 - "admins"
Cohesion: 0.33
Nodes (6): admins, reset_two_factor, update, cannot_reset_self, not_enabled, success

## Knowledge Gaps
- **572 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `AdminsController` (+567 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1640 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **222 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `inertia.tsx`, `ADR 0054 - Releases versionadas com tag no Git e release no GitHub`, `QuickActions.tsx`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `eslint.config.mjs`, `ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `DESIGN.md`, `shortcuts.ts`, `CustomCursor.tsx`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `Animação sempre por primitivo de components/motion/`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `PanelLayout.tsx`, `Topbar.tsx`, `GlassEntry.tsx`, `ActivityFilter.tsx`, `docs/adr/README.md - Índice de ADRs`, `ADR 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação`, `Tooltip.tsx`, `Timeline.tsx`, `ActivityFeed.tsx`, `Reformulação do painel admin: plano de implementação`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `Select (Radix) uncontrolled to controlled por falta de defaultValues`, `v0.4.0-preview: Painel de administração v1`, `Páginas de erro do painel (ErrorPage)`, `auditEventColumns.tsx`, `CLAUDE.md`, `admin_responsive_layout_spec.rb`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `Hierarquia fixa de componente/arquivo no frontend`, `PasswordGenerator`, `RoleDetail.tsx`, `testing`, `quickActions.ts`, `Label`, `useActivityFeed.ts`, `navigation.types.ts`, `Trocar o papel de um admin não gerava nenhum registro de auditoria`, `pr-self-review skill`, `dataTableRow.ts`, `react`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Convenções de frontend (React/TypeScript)` (e.g. with `Changelog: Não lançado` and `testing`) actually correct?**
  _`Convenções de frontend (React/TypeScript)` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _572 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Badge` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._
- **Why does `docs/adr/README.md - Índice de ADRs` connect `docs/adr/README.md - Índice de ADRs` to `ADR 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados`, `ADR 0054 - Releases versionadas com tag no Git e release no GitHub`, `ADR 0052 - Versão da aplicação lida do package.json e exibida na barra superior`, `ADR 0060 - Rascunhos de admin guardados no servidor, sem a senha`, `Convenções de frontend (React/TypeScript)`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `docs/environment-setup.md`, `ADR 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova`, `DESIGN.md`, `0018 - js-routes para helpers de rota tipados no frontend`, `v0.8.0-preview: Acessibilidade e fechamento do painel admin`, `Admin`, `ADR 0061 - Editor de papel dentro da lista e `owner` imutável no servidor`, `ADR 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página`, `ADR 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação`, `useSidebarState.ts`, `docs/bugs/i18n-and-data-validation.md`, `Reformulação do painel admin: plano de implementação`, `ADR 0051 - Drawer de detalhe também no desktop, em toda DataTable`, `CLAUDE.md`, `0017 - Motion para animações componentizadas no frontend`, `ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento`, `ADR 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto`, `Hierarquia fixa de componente/arquivo no frontend`, `0020 - Tema claro/escuro via classe, não só `prefers-color-scheme``, `ADR 0040 - Obrigatoriedade do 2FA passa a bloquear também visualização`, `0019 - Hierarquia de componentes e organização de arquivo no frontend`, `testing`, `useAdminsEditForm.ts`, `Grafo de conhecimento (graphify) - guia`, `ADR 0016 - Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/``?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Separator.tsx`, `SaveBar.test.tsx`, `inertia.tsx`, `Sidebar.test.tsx`, `ErrorPage.tsx`, `QuickActions.tsx`, `CustomCursor.test.tsx`, `Badge`, `formatPhone.test.ts`, `package.json`, `Banner.tsx`, `UserMenu.tsx`, `LightRibbons.tsx`, `ADR 0053 - PanelLayout como layout persistente do Inertia`, `Convenções de frontend (React/TypeScript)`, `vite.config.ts`, `security`, `DESIGN.md`, `react`, `ActivityFeed.test.tsx`, `useDataTable.test.ts`, `barAction.test.tsx`, `CustomCursor.tsx`, `shortcuts.ts`, `CommandPalette.test.tsx`, `Select.tsx`, `useKeyboardShortcuts.test.tsx`, `PanelLayout.tsx`, `Topbar.tsx`, `useRowDrawer`, `GlassEntry.tsx`, `persistentLayout.test.tsx`, `customCursorEntry.test.tsx`, `SkipLink.tsx`, `Timeline.tsx`, `Admins/Edit.test.tsx`, `Card.test.tsx`, `records.ts`, `useCommandPaletteBody.ts`, `prism.test.tsx`, `useTwoFactorRecoveryCodes.ts`, `Roles/Index.test.tsx`, `useTheme.ts`, `auditEventColumns.tsx`, `Tabs.tsx`, `motion`, `ConfirmDialog.tsx`, `sparkline.ts`, `RoleDetail.tsx`, `Button.tsx`, `Drawer.tsx`, `quickActions.ts`, `Label`, `useActivityFeed.ts`, `DataTable.test.tsx`, `KeyboardShortcuts.tsx`, `navigation.types.ts`, `auditEventTypes.ts`, `useAdminsEditForm.ts`, `setup.ts`, `dataTableRow.ts`, `react`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._