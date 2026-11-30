# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- 635 files · ~162,082 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 43 file(s) not represented in the graph (top: (none) 24, .sample 9, .erb 6)

## Summary
- 2537 nodes · 5172 edges · 278 communities (133 shown, 145 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.66)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `05f79d4a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- PanelLayout
- ConfirmDialog.tsx
- with
- ApplicationRecord
- admin
- Convenções de frontend (React/TypeScript)
- cable
- usePanelLayout.ts
- lucide-react
- vitest
- package.json
- admin_routes_spec
- backend-conventions
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0010
- pt-BR
- dependencies
- Current
- AdminPanel::AuditEventsController
- StoreSettingsEditForm.tsx
- accessibility
- Bugs: estrutura de código
- Tema escuro via classe .dark e tokens semânticos
- testing
- .call
- FormField
- admin
- compilerOptions
- Card.test.tsx
- Admin
- Grafo de conhecimento (graphify) - guia
- useDataTable.ts
- Button
- audit-logging
- .call
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- react-i18next
- workers
- ADR 0021 RBAC role and permission model
- .update
- eslint.config.mjs
- Popover.tsx
- docs/adr/README.md - Índice de ADRs
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- vite.config.ts
- ADR 0018 js-routes typed path helpers
- useRowDrawer
- FormField.tsx
- Drawer.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- no-ai-attribution.yml
- Profile/Show.tsx
- Toast.tsx
- Scaffold do Inertia Rails nunca removido; root_url dependia dele
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- radix-ui
- useRolesEditForm.ts
- compilerOptions
- AdminPanel::DashboardsController
- Tooltip da sidebar preso na tela ou reabrindo em flash
- tokens.test.ts
- scripts
- SkipLink.tsx
- pr-self-review skill
- AuthLayout.tsx
- Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx
- DropdownMenuSeparator.tsx
- Avatar.tsx
- @hookform/resolvers
- Changelog: Não lançado
- updates
- Label
- AdminPanel::TwoFactorAuthenticationsController
- MobileNav.tsx
- navigation.types.ts
- ADR 0028 - Acessibilidade como baseline obrigatório
- DataTableSearchInput.tsx
- app_frontend_routes
- tailwind-variants
- ResetTwoFactorButton.tsx
- .call
- local
- reset
- AdminPanel::QuickActionsController
- PanelLayout
- ActivityFeed.tsx
- ResizeObserverStub
- clear_solid_queue_finished_jobs
- AuditEventFilters.tsx
- EcommerceInertiaRuby
- CreateActiveStorageTables
- usePasswordNewForm.ts
- Registro de bugs (README)
- graphify-sync-docs
- useDisableTwoFactorForm.ts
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
- PRs exigem testes e suíte completa
- BrowserHelpers
- Animação só via primitivos de components/motion e prefers-reduced-motion
- DataTable.types.ts
- EmptyState.tsx
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- useSidebarState.ts
- Ordenação por duas colunas só aplicava direção na segunda
- call
- call
- admin_credentials.rb
- PanelLayout/AuthLayout remontam a cada troca de página (gotcha)
- CLAUDE.md
- Dialog.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- SessionNewForm.tsx
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- docs/bugs/code-structure.md
- .call
- Link.tsx
- Admins/Index.tsx
- Animação só por primitivos de components/motion/
- useTheme
- Tooltip.tsx
- graph
- Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste
- usePasswordGenerator.ts
- PanelLayout.test.tsx
- Topbar.test.tsx
- useFocusOnPageChange.test.tsx
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- Reset de 2FA com diálogo do painel
- ADR 0044 - graphify como MCP server do grafo de conhecimento
- Namespace Admin:: colidia com o model Admin
- Contraste calculado (WCAG)
- infrastructure
- AdminAuthentication::ResetFailedLoginAttempts
- AdminTwoFactor::EnableTwoFactor
- Elemento visual nasce decorativo
- authentication
- dashboards_spec
- index
- search_spec
- sessions_spec
- two_factors_controller
- Skeleton.tsx
- PasswordGenerator
- browser-verification (skill)
- docs/bugs/testing-and-tooling.md
- tailwind-variants
- Roles/Index.tsx
- Verificação no navegador real (skill: browser-verification)

## God Nodes (most connected - your core abstractions)
1. `vitest` - 92 edges
2. `Convenções de frontend (React/TypeScript)` - 81 edges
3. `@testing-library/react` - 80 edges
4. `react` - 71 edges
5. `react-i18next` - 59 edges
6. `Button()` - 57 edges
7. `docs/adr/README.md - Índice de ADRs` - 50 edges
8. `@testing-library/user-event` - 49 edges
9. `lucide-react` - 49 edges
10. `@inertiajs/react` - 47 edges

## Surprising Connections (you probably didn't know these)
- `pt-BR` --references--> ``rails-i18n` não traduz a chave `password_too_long` do `has_secure_password``  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `backend-conventions`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/backend-conventions.md
- `admins_spec` --references--> `testing`  [EXTRACTED]
  spec/requests/admin/admins_spec.rb → docs/contributing/testing.md
- `audit_event` --references--> `backend-conventions`  [EXTRACTED]
  app/models/audit_event.rb → docs/contributing/backend-conventions.md

## Import Cycles
- None detected.

## Communities (278 total, 145 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.24
Nodes (10): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, docs-writer agent, Inertia Rails (+2 more)

### Community 1 - "PanelLayout"
Cohesion: 0.12
Nodes (16): AdminsController, ADR 0025, ADR 0029, ADR 0034, AuthLayout, Telas de auth com painel de marca, Novo layout do painel admin com sidebar recolhível, Mensagens de sucesso/erro viram toast (+8 more)

### Community 2 - "ConfirmDialog.tsx"
Cohesion: 0.42
Nodes (5): ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay, renderConfirmDialog()

### Community 3 - "with"
Cohesion: 0.06
Nodes (49): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+41 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.06
Nodes (18): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+10 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.10
Nodes (24): ActivityFeed, E-mail longo no feed de atividade estourava largura no celular, Select Radix uncontrolled to controlled sem defaultValues, docs/bugs/testing-and-tooling.md, Painel de filtros deslizante no celular, Linhas das listagens com entrada animada em cascata, Dashboard com números, feed de atividade e atalhos, Corrigido: rolagem horizontal no celular com e-mail longo no feed (+16 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "usePanelLayout.ts"
Cohesion: 0.25
Nodes (9): TWO_FACTOR_SETUP_PAGES, useFlashToast(), usePanelLayout(), useFocusOnPageChange(), filterNavigation(), findActiveNavItem(), matches(), pathOf() (+1 more)

### Community 9 - "lucide-react"
Cohesion: 0.23
Nodes (6): adminNavigation, quickActions, filterQuickActions(), QuickAction, actions, lucide-react

### Community 10 - "vitest"
Cohesion: 0.08
Nodes (17): { routerPatchMock }, mockUseReducedMotion, defaultProps, fakeRegister, options, mockMobileViewport(), actors, { routerReloadMock } (+9 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 13 - "backend-conventions"
Cohesion: 0.12
Nodes (16): PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo, admins_spec, AdminsController, audit_event, BigDecimal (+8 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.21
Nodes (14): UserMenuProps, UserMenu(), DropdownMenuContent(), DropdownMenuContentProps, dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator() (+6 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.17
Nodes (3): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0036 - Nome, sobrenome e celular na conta de admin

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0010"
Cohesion: 0.12
Nodes (17): Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela, Obrigatoriedade do 2FA não bloqueava visualização, só mutação (+9 more)

### Community 18 - "pt-BR"
Cohesion: 0.13
Nodes (18): `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo", auditEventTypes, auditEventTypes.test (+10 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+18 more)

### Community 20 - "Current"
Cohesion: 0.12
Nodes (6): AdminPanel, AdminPanel::ProfilesController, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "StoreSettingsEditForm.tsx"
Cohesion: 0.17
Nodes (12): FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone, StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE (+4 more)

### Community 23 - "accessibility"
Cohesion: 0.09
Nodes (23): DataTableHeaderCell, ADR 0028, `<html>` sem atributo `lang`, `Dialog` não associava a descrição via `aria-describedby`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11), `<label for>` apontando pro gatilho de um combobox sobrescrevia o nome acessível dele, Animações de entrada do dashboard ignoravam `prefers-reduced-motion`, application.html (+15 more)

### Community 24 - "Bugs: estrutura de código"
Cohesion: 0.10
Nodes (16): AdminsController, Avatar, DataTable, RequireTwoFactor, SharedProps, UserMenu, Avatar com delayMs fixo atrasava iniciais, Nome do admin logado não chegava ao menu da conta e avatar (+8 more)

### Community 25 - "Tema escuro via classe .dark e tokens semânticos"
Cohesion: 0.10
Nodes (14): ADR 0020, ADR 0031, ADR 0020 Dark mode class strategy, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, sources, Comentario ERB com tag aninhada vazava texto cru, Corrigido: comentário mal-formado no layout vazava texto, adminNavigation (+6 more)

### Community 26 - "testing"
Cohesion: 0.12
Nodes (14): Drawer.tsx, PanelLayout.tsx, Bug: react/prop-types falso positivo com usePage().props, Regra: todo comportamento novo tem teste e bug tem teste de regressão, admin_enable_two_factor_flow_spec, rack_attack, test, tokens.test (+6 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::RecordFailedLoginAttempt, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "FormField"
Cohesion: 0.23
Nodes (9): FormField(), ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm(), TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema (+1 more)

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.20
Nodes (28): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-extractor agent, graphify-out/cache/semantic, Regra: nunca commitar com grafo desatualizado, Gotcha: explain busca por rótulo; id novo pode ganhar prefixo de caminho, Passo 3: extração em paralelo com agents por lote, Passo 4: merge junta ao grafo, poda cache e reconstrói, Passo 5: conferir e commitar grafo junto (+20 more)

### Community 34 - "useDataTable.ts"
Cohesion: 0.23
Nodes (11): DataTableSort, ExtraParams, SEARCH_DEBOUNCE_MS, useDataTable(), cancelPendingSearch(), changePage(), changeSearch(), changeSort() (+3 more)

### Community 35 - "Button"
Cohesion: 0.28
Nodes (7): PaginationProps, Button(), PasswordGenerator(), AdminsNewForm(), AdminsNewFormValues, adminsNewSchema, useAdminsNewForm()

### Community 36 - "audit-logging"
Cohesion: 0.17
Nodes (15): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked`, admin_spec, AdminSession, authenticate_with_password_spec (+7 more)

### Community 37 - ".call"
Cohesion: 0.25
Nodes (3): AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

### Community 38 - "deploy.yml"
Cohesion: 0.10
Nodes (19): aliases, console, dbc, logs, shell, asset_path, builder, arch (+11 more)

### Community 39 - "create"
Cohesion: 0.10
Nodes (19): create, disable_two_factor, admin, description, missing_owner_role, prompt_change_reason, prompt_email, prompt_first_name (+11 more)

### Community 40 - "Current"
Cohesion: 0.11
Nodes (9): AdminPanel, AdminPanel::BaseController, ApplicationController, AdminPanel, AdminPanel::Authorization, require_permission(), AdminPanel, AdminPanel::RequireTwoFactor (+1 more)

### Community 41 - "AdminPanel::Authentication"
Cohesion: 0.16
Nodes (3): AdminPanel, AdminPanel::SessionsController, AdminPanel::Authentication

### Community 42 - "react-i18next"
Cohesion: 0.28
Nodes (7): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm(), react-i18next

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.20
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "Popover.tsx"
Cohesion: 0.16
Nodes (11): Popover(), PopoverProps, popoverContent, popoverScrollArea, HOURS, MINUTES, parseValue(), TimeInput() (+3 more)

### Community 48 - "docs/adr/README.md - Índice de ADRs"
Cohesion: 0.06
Nodes (35): ADR 0003: Fully custom admin, no page builder, ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, ADR 0009: pnpm as Node package manager, ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0014 - pt-BR como locale padrão e separação de conteúdo de I18n, ADR 0021 - Modelo de RBAC: Role com permissões configuráveis, ADR 0022 - Credentials do ambiente de teste comitadas, separadas das de produção (+27 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.10
Nodes (7): ADR 0019 Frontend component hierarchy and file organization, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, CardHeader, React 19: ref como prop, nunca forwardRef, Input

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.17
Nodes (12): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+4 more)

### Community 52 - "vite.config.ts"
Cohesion: 0.22
Nodes (8): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby, @vitejs/plugin-react

### Community 53 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.17
Nodes (5): ADR 0018, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, URLs via helpers tipados do js-routes

### Community 54 - "useRowDrawer"
Cohesion: 0.33
Nodes (3): useRowDrawer(), Row, rows

### Community 55 - "FormField.tsx"
Cohesion: 0.20
Nodes (10): FieldError(), FieldErrorProps, fieldError, FormFieldProps, AdminsEditForm(), AdminsEditFormValues, adminsEditSchema, AdminToEdit (+2 more)

### Community 56 - "Drawer.tsx"
Cohesion: 0.44
Nodes (5): Drawer(), shouldDismissOnDrag(), DrawerProps, drawerContent, drawerOverlay

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.29
Nodes (8): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme()

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0025 Page prop types own file"
Cohesion: 0.15
Nodes (10): ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, DataTable, PasswordGenerator, auditEventTypes, getAuditEventDescription (+2 more)

### Community 61 - "no-ai-attribution.yml"
Cohesion: 0.14
Nodes (14): Regra: nunca incluir atribuição de autoria de IA, commitlint, name, on, pull_request, push, types, branches (+6 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.27
Nodes (11): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+3 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.25
Nodes (9): directionOffset, SlideFade(), SlideFadeDirection, Toast(), ToastProvider(), ToastProps, toast, mockUseReducedMotion (+1 more)

### Community 64 - "Scaffold do Inertia Rails nunca removido; root_url dependia dele"
Cohesion: 0.18
Nodes (8): ADR 0013 - Autenticação de admin e audit logging, AdminPanel, AdminPanel, Scaffold do Inertia Rails nunca removido; root_url dependia dele, Remocao do scaffold nao incluiu assets estaticos, InertiaExampleController, root_spec.rb, app/frontend/assets/*.svg

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.32
Nodes (8): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, selectValue, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "radix-ui"
Cohesion: 0.20
Nodes (8): DropdownMenuItemProps, dropdownMenuItem, DropdownMenuLabelProps, dropdownMenuLabel, Separator(), SeparatorProps, separator, radix-ui

### Community 69 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Tooltip da sidebar preso na tela ou reabrindo em flash"
Cohesion: 0.24
Nodes (10): Sidebar, SidebarItem, SidebarNav, Tooltip, Nav da sidebar com barra de rolagem horizontal ao expandir, Tooltip da sidebar preso na tela ou reabrindo em flash, Corrigido: tooltip preso no menu lateral, Tooltip só complementa nome acessível (+2 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "SkipLink.tsx"
Cohesion: 0.36
Nodes (4): SkipLink(), SkipLinkProps, skipLink, renderWithTarget()

### Community 76 - "pr-self-review skill"
Cohesion: 0.14
Nodes (14): ADR 0010: Security practices as baseline, pr-self-review skill, generatePassword, SecureRandom, security, Checklist: bugs e changelog, Checklist: comentários, Checklist: nomes e strings mágicas (+6 more)

### Community 77 - "AuthLayout.tsx"
Cohesion: 0.09
Nodes (18): AuthLayout(), GradientBackdrop(), GradientBlob(), GradientBlobProps, PasswordNew(), SessionNew(), TwoFactorAuthenticationNew(), MockPage (+10 more)

### Community 78 - "Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx"
Cohesion: 0.29
Nodes (10): ADR 0019, ADR 0027, ADR 0032, ADR 0033, Ícones passam ao traço do lucide, Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx, Schema, hook e componente de formulário em arquivos separados, Componente específico de página em pages/<Segmento>/components (+2 more)

### Community 80 - "Avatar.tsx"
Cohesion: 0.27
Nodes (6): Avatar(), AvatarProps, avatarRoot, formatPhone(), getInitials(), getAdminColumns()

### Community 81 - "@hookform/resolvers"
Cohesion: 0.14
Nodes (13): useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, RolesNewFormValues, rolesNewSchema, TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema (+5 more)

### Community 82 - "Changelog: Não lançado"
Cohesion: 0.08
Nodes (27): ADR 0016 - Índice de changelog na raiz (CHANGELOG.md), conteúdo por release em docs/changelog/, Bug: userEvent.setup() sobrescreve navigator.clipboard, 2FA TOTP obrigatório com códigos de recuperação, Conta de admin login-only via CLI ou admin autenticado, Tela de gerenciar admins com gerador de senha, Log de auditoria de eventos de negócio e de mudança de registro, Tela de log de auditoria completo, Novo visual dos botões do painel (+19 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "Label"
Cohesion: 0.19
Nodes (13): Checkbox(), CheckboxProps, checkbox, Label(), LabelProps, label, MultiSelect(), MultiSelectOption (+5 more)

### Community 86 - "MobileNav.tsx"
Cohesion: 0.29
Nodes (7): MobileNav, SidebarBrand, MobileNav(), mobileNav, renderMobileNav(), sections, Linha divisoria do drawer mobile parava antes do botao

### Community 87 - "navigation.types.ts"
Cohesion: 0.33
Nodes (6): MobileNavProps, SidebarNavProps, SidebarProps, ActiveNavItem, NavItem, NavSection

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.11
Nodes (15): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, Dialog, Input, PanelLayout (+7 more)

### Community 89 - "DataTableSearchInput.tsx"
Cohesion: 0.33
Nodes (4): DataTableSearchInputProps, Input(), InputProps, input

### Community 90 - "app_frontend_routes"
Cohesion: 0.11
Nodes (11): renderDialog(), { routerDeleteMock }, admin, defaultPageProps, roles, { routerPatchMock, routerPostMock, usePageMock }, permissions, role (+3 more)

### Community 91 - "tailwind-variants"
Cohesion: 0.20
Nodes (12): SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem, SidebarNav(), Sidebar() (+4 more)

### Community 92 - "ResetTwoFactorButton.tsx"
Cohesion: 0.36
Nodes (5): ResetTwoFactorButton(), AdminsEditProps, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "reset"
Cohesion: 0.29
Nodes (7): passwords_mailer, reset, admin_panel, expires_in, intro, link_text, subject

### Community 97 - "PanelLayout"
Cohesion: 0.14
Nodes (28): PageHeader(), PageHeaderProps, Pagination(), PanelLayout(), QuickActions(), QuickActionsProps, StatCard(), StatCardProps (+20 more)

### Community 98 - "ActivityFeed.tsx"
Cohesion: 0.06
Nodes (51): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+43 more)

### Community 100 - "ResizeObserverStub"
Cohesion: 0.25
Nodes (4): ResizeObserverStub, Bug: window.matchMedia ausente no jsdom quebrava Popover, Bug: testing-library sem afterEach(cleanup), useMediaQuery

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 102 - "AuditEventFilters.tsx"
Cohesion: 0.33
Nodes (7): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, AuditEventFilters(), AuditEventFiltersProps, AuditActor

### Community 105 - "usePasswordNewForm.ts"
Cohesion: 0.39
Nodes (4): PasswordNewForm(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 107 - "graphify-sync-docs"
Cohesion: 0.13
Nodes (9): Job knowledge_graph (CI), Passo 1: bin/graphify-sync-docs pending, Passo 2: reuse para mudança sem alteração de conteúdo, name, on, pull_request, push, branches (+1 more)

### Community 108 - "useDisableTwoFactorForm.ts"
Cohesion: 0.39
Nodes (4): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm()

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 134 - "Animação só via primitivos de components/motion e prefers-reduced-motion"
Cohesion: 0.33
Nodes (7): ADR 0017, Corrigido: animações respeitam movimento reduzido, Animação só via primitivos de components/motion e prefers-reduced-motion, Zero comentário em página/componente de apresentação, Radix com animação de saída: open controlado e forceMount, components/motion/, MotionProvider

### Community 135 - "DataTable.types.ts"
Cohesion: 0.14
Nodes (14): StaggerItem(), StaggerItemElement, DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps (+6 more)

### Community 136 - "EmptyState.tsx"
Cohesion: 0.48
Nodes (3): EmptyState(), EmptyStateProps, emptyState

### Community 145 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 148 - "Ordenação por duas colunas só aplicava direção na segunda"
Cohesion: 0.40
Nodes (4): Admins::Search, Roles::Search, Ordenação por duas colunas só aplicava direção na segunda, call()

### Community 159 - "PanelLayout/AuthLayout remontam a cada troca de página (gotcha)"
Cohesion: 0.16
Nodes (12): SkipLink, admin_keyboard_navigation_spec, ADR 0017 Motion for component animations, Convenção errada: PanelLayout/AuthLayout persistem entre navegações, Foco no conteúdo ao trocar de página, Trocar de página leva o foco ao main, Layout com navegação começa com SkipLink, PanelLayout/AuthLayout remontam a cada troca de página (gotcha) (+4 more)

### Community 168 - "CLAUDE.md"
Cohesion: 0.08
Nodes (40): ADR 0015 - Organização de registro de bugs e changelog, Template de entrada de bug, Categoria de bugs: accessibility.md, Categoria de bugs: audit-logging.md, Categoria de bugs: authentication.md, Categoria de bugs: code-structure.md, Categoria de bugs: i18n-and-data-validation.md, Categoria de bugs: infrastructure.md (+32 more)

### Community 174 - "Dialog.tsx"
Cohesion: 0.32
Nodes (7): ScaleFade(), Dialog(), DialogProps, dialogContent, dialogOverlay, mockUseReducedMotion, motion

### Community 194 - "SessionNewForm.tsx"
Cohesion: 0.48
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 215 - "docs/bugs/code-structure.md"
Cohesion: 0.33
Nodes (7): Busca da DataTable: requisição e histórico por tecla, docs/bugs/code-structure.md, Busca das listas com debounce e voltar sem desfazer letra por letra, Corrigido: barra horizontal momentânea na sidebar, Declarar os dois eixos de overflow (gotcha), Busca com debounce e replace no histórico, useDataTable

### Community 234 - "Admins/Index.tsx"
Cohesion: 0.19
Nodes (10): AdminRowActionsButtons(), AdminRowActionsMenu(), DeleteAdminDialog(), useAdminRowActions(), AdminsIndex(), AdminRow, AdminsIndexProps, admin (+2 more)

### Community 235 - "Animação só por primitivos de components/motion/"
Cohesion: 0.19
Nodes (8): MotionProvider(), StaggerElement, StaggerGroup(), withApp(), mockUseReducedMotion, { createInertiaApp }, WithApp, react

### Community 240 - "graph"
Cohesion: 0.30
Nodes (4): edge(), graph(), MergeFragmentsTest, node()

### Community 241 - "Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste"
Cohesion: 0.50
Nodes (4): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, PasswordsMailer, authentication

### Community 242 - "usePasswordGenerator.ts"
Cohesion: 0.24
Nodes (7): PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 243 - "PanelLayout.test.tsx"
Cohesion: 0.15
Nodes (6): defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles, { routerPostMock }, {
  routerVisitMock,
  downloadTextFileMock,
  downloadRecoveryCodesImageMock,
}

### Community 244 - "Topbar.test.tsx"
Cohesion: 0.36
Nodes (5): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, Breadcrumb no celular mostra só a página atual

### Community 245 - "useFocusOnPageChange.test.tsx"
Cohesion: 0.40
Nodes (3): Hook, Layout(), { usePageMock }

### Community 250 - "Reset de 2FA com diálogo do painel"
Cohesion: 0.40
Nodes (5): Reset de 2FA com diálogo do painel, ConfirmDialog (RadixAlertDialog), Dialog (RadixDialog), ConfirmDialog só pra confirmação irreversível, Dialog sem onOpenChange é não-fechável

### Community 251 - "ADR 0044 - graphify como MCP server do grafo de conhecimento"
Cohesion: 0.13
Nodes (21): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, Regra: consultar o grafo antes de mudança não trivial, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, graphify MCP server / python3 -m graphify.serve, graphifyy[mcp] extra, Consultar o grafo antes de mudança não trivial (+13 more)

### Community 253 - "Namespace Admin:: colidia com o model Admin"
Cohesion: 0.22
Nodes (7): Admin (model), AuthorizationTestController, AdminPanel::SessionsController, authorization_spec.rb, Namespace Admin:: colidia com o model Admin, namespace com as: prefixa admin_ antes do nome, Bug: Rails.application.routes.append causava 404 flaky só em CI

### Community 254 - "Contraste calculado (WCAG)"
Cohesion: 0.50
Nodes (4): MultiSelect, Contraste calculado (WCAG), docs/bugs/accessibility.md, label for sobrescreve nome de botão/combobox custom

### Community 255 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 258 - "Elemento visual nasce decorativo"
Cohesion: 0.67
Nodes (3): Separator, Skeleton, Elemento visual nasce decorativo

### Community 266 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 267 - "PasswordGenerator"
Cohesion: 0.67
Nodes (3): Opções do gerador de senha sem agrupamento semântico, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, PasswordGenerator

### Community 268 - "browser-verification (skill)"
Cohesion: 0.27
Nodes (6): browser_helpers.rb, Bug: rack-attack no-op com :null_store em teste, Bug: throttle de login do Rack::Attack acumulava entre system specs, click_button nao encontra botao so com aria-label, browser-verification (skill), System specs usam helpers de browser_helpers

### Community 273 - "docs/bugs/testing-and-tooling.md"
Cohesion: 0.12
Nodes (16): .markdownlint.json, .vscode/settings.json, @inertiajs/vite, AuditEvents::RecentActivity, DashboardsController, QuickActionsController, Bug: params array vazio chega como [""] no Rails, Bug: array vazio no router.reload nunca chega nos params (+8 more)

### Community 275 - "tailwind-variants"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 277 - "Roles/Index.tsx"
Cohesion: 0.23
Nodes (9): ButtonProps, button, DataTableSearchInput(), RoleRowActionsButton(), RolesIndex(), RoleRow, RolesIndexProps, getRoleColumns() (+1 more)

### Community 281 - "Verificação no navegador real (skill: browser-verification)"
Cohesion: 0.33
Nodes (5): Passo 1 — spec descartável, fora do repositório, Passo 2 — olhar de verdade, Passo 3 — o que vira teste permanente, Quando usar, Verificação no navegador real (skill: browser-verification)

## Ambiguous Edges - Review These
- `Busca da DataTable: requisição e histórico por tecla` → `E-mail longo no feed de atividade estourava largura no celular`  [AMBIGUOUS]
  docs/bugs/code-structure.md · relation: conceptually_related_to

## Knowledge Gaps
- **204 isolated node(s):** `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `python3`, `ADR-0029` (+199 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 857 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **145 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Convenções de frontend (React/TypeScript)` connect `Convenções de frontend (React/TypeScript)` to `PanelLayout`, `Animação só via primitivos de components/motion e prefers-reduced-motion`, `lucide-react`, `accessibility`, `Bugs: estrutura de código`, `Tema escuro via classe .dark e tokens semânticos`, `testing`, `PanelLayout/AuthLayout remontam a cada troca de página (gotcha)`, `CLAUDE.md`, `ADR 0021 RBAC role and permission model`, `eslint.config.mjs`, `Popover.tsx`, `docs/adr/README.md - Índice de ADRs`, `ADR 0026 FormField shared component`, `ADR 0018 js-routes typed path helpers`, `Tooltip da sidebar preso na tela ou reabrindo em flash`, `tokens.test.ts`, `Hierarquia de componente/arquivo: shared/<nome> com types/variants/tsx`, `Changelog: Não lançado`, `Label`, `docs/bugs/code-structure.md`, `PanelLayout`, `Animação só por primitivos de components/motion/`, `Topbar.test.tsx`, `Reset de 2FA com diálogo do painel`?**
  _High betweenness centrality (0.257) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `docker`, `GITHUB_PERSONAL_ACCESS_TOKEN` to the rest of the system?**
  _204 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PanelLayout` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Bugs: estrutura de código` connect `Bugs: estrutura de código` to `Scaffold do Inertia Rails nunca removido; root_url dependia dele`, `Convenções de frontend (React/TypeScript)`, `CLAUDE.md`, `Tooltip da sidebar preso na tela ou reabrindo em flash`, `Ordenação por duas colunas só aplicava direção na segunda`, `MobileNav.tsx`, `docs/bugs/code-structure.md`, `Tema escuro via classe .dark e tokens semânticos`, `Namespace Admin:: colidia com o model Admin`, `PanelLayout/AuthLayout remontam a cada troca de página (gotcha)`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `Scaffold do Inertia Rails nunca removido; root_url dependia dele` connect `Scaffold do Inertia Rails nunca removido; root_url dependia dele` to `Bugs: estrutura de código`, `Namespace Admin:: colidia com o model Admin`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Busca da DataTable: requisição e histórico por tecla` and `E-mail longo no feed de atividade estourava largura no celular`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._