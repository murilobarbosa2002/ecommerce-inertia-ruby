# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2354 nodes · 4628 edges · 249 communities (107 shown, 142 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.66)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2cb7991a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- useRolesEditForm.ts
- lucide-react
- with
- ApplicationRecord
- admin
- PanelLayout
- cable
- Admins/Index.tsx
- Drawer.tsx
- vitest
- package.json
- code-structure
- backend-conventions
- react
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0021 RBAC role and permission model
- pt-BR
- dependencies
- Current
- AdminPanel::AuditEventsController
- StoreSettingsEditForm.tsx
- accessibility
- frontend-conventions
- Convenções de frontend (React/TypeScript)
- testing
- .call
- auditEventColumns.tsx
- admin
- compilerOptions
- lucide-react
- Admin
- Grafo de conhecimento (graphify) - guia
- app_frontend_routes
- ADR 0020 Dark mode class strategy
- Obrigatoriedade do 2FA não bloqueava visualização, só mutação
- .call
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- AuditEventFilters.tsx
- workers
- usePasswordGenerator.ts
- .update
- eslint.config.mjs
- tailwind-variants
- ADR 0008: Docker allowed for auxiliary tooling
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- RecoveryCodes.tsx
- Corrigido
- react-i18next
- ActivityFeed.test.tsx
- Tema escuro via classe .dark e tokens semânticos
- DateRangePicker.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- on
- Profile/Show.tsx
- Gotcha: graphify-out fora de formatador/linter (CI reprovava)
- infrastructure
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- useAdminsEditForm.ts
- PanelLayout.test.tsx
- compilerOptions
- AdminPanel::DashboardsController
- Button
- tokens.test.ts
- scripts
- Layout renderiza Banner/Toast do flash desde a criação
- DeleteAdminDialog.tsx
- Card.test.tsx
- environment-setup
- vite.config.ts
- FormField
- react-hook-form
- Badge
- updates
- ADR 0027 Icons grouped under icons folder
- AdminPanel::TwoFactorAuthenticationsController
- useAuditEventFilters.ts
- DataTableHeaderCell.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- usePasswordNewForm.ts
- useSidebarState.ts
- AuthLayout.tsx
- SessionNewForm.tsx
- .call
- local
- Hierarquia fixa de componente/arquivo no frontend
- AdminPanel::QuickActionsController
- i18n.ts
- testing-and-tooling
- Formulário com Zod + zodResolver + RHF; UI com radix-ui; tv
- setup.ts
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- ADR 0033 - Partes de componente composto ficam na pasta do componente pai
- reset
- Banner.tsx
- Profile/Show.tsx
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
- inherit_gem
- Adicionado
- useRowDrawer
- RakeTaskExited
- tsconfig.json
- application_helper.rb
- bundler-audit.yml
- initializers/rack_attack.rb
- pnpm-workspace.yaml
- call
- call
- call
- admin_credentials.rb
- Skeleton.tsx
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- React 19: ref como prop, nunca forwardRef
- Alterado
- useTheme
- Dashboard
- ADR 0010: Security practices as baseline
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- commitlint

## God Nodes (most connected - your core abstractions)
1. `vitest` - 88 edges
2. `@testing-library/react` - 76 edges
3. `react` - 64 edges
4. `Button()` - 57 edges
5. `react-i18next` - 57 edges
6. `@testing-library/user-event` - 48 edges
7. `lucide-react` - 48 edges
8. `@inertiajs/react` - 45 edges
9. `tailwind-variants` - 43 edges
10. `testing` - 40 edges

## Surprising Connections (you probably didn't know these)
- `pt-BR` --references--> ``rails-i18n` não traduz a chave `password_too_long` do `has_secure_password``  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `backend-conventions`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/backend-conventions.md
- `authentication` --references--> `Scaffold padrão do Inertia Rails nunca foi removido, e `root_url`/`root_path` dependiam dele sem documentar essa dependê`  [EXTRACTED]
  app/controllers/concerns/admin_panel/authentication.rb → docs/bugs/code-structure.md
- `dashboards_spec` --references--> `Nome/sobrenome do admin logado nunca chegavam ao menu da conta nem ao avatar`  [EXTRACTED]
  spec/requests/admin/dashboards_spec.rb → docs/bugs/code-structure.md

## Import Cycles
- None detected.

## Communities (249 total, 142 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.14
Nodes (17): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0006: Open source MIT license, ADR 0007: Digital products only scope, ADR 0009: pnpm as Node package manager (+9 more)

### Community 1 - "useRolesEditForm.ts"
Cohesion: 0.31
Nodes (6): RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption

### Community 2 - "lucide-react"
Cohesion: 0.09
Nodes (27): MobileNav(), MobileNavProps, mobileNav, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps (+19 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (50): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+42 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.06
Nodes (18): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+10 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "PanelLayout"
Cohesion: 0.16
Nodes (23): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, Card() (+15 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "Admins/Index.tsx"
Cohesion: 0.12
Nodes (22): Pagination(), PaginationProps, button, DataTableSearchInput(), DataTableSearchInputProps, DataTable(), DataTableSort, dataTable (+14 more)

### Community 9 - "Drawer.tsx"
Cohesion: 0.08
Nodes (29): ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+21 more)

### Community 10 - "vitest"
Cohesion: 0.07
Nodes (21): MockPage, usePageMock, sections, { routerPatchMock }, mockUseReducedMotion, { routerReloadMock }, defaultProps, fakeRegister (+13 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 12 - "code-structure"
Cohesion: 0.06
Nodes (40): `Dialog` não associava a descrição via `aria-describedby`, Scaffold padrão do Inertia Rails nunca foi removido, e `root_url`/`root_path` dependiam dele sem documentar essa dependê, Tooltip do botão de recolher/expandir a sidebar ficava preso na tela, ou reabria sozinho num flash, Nav da sidebar desenhava uma barra de rolagem horizontal nativa por um instante ao expandir o menu, `Avatar` com `delayMs` fixo fazia as iniciais demorarem pra aparecer sem foto, Linha divisória do drawer mobile parava antes do botão de fechar, Nome/sobrenome do admin logado nunca chegavam ao menu da conta nem ao avatar, Ordenação por nome (duas colunas) só aplicava a direção na segunda coluna (+32 more)

### Community 13 - "backend-conventions"
Cohesion: 0.07
Nodes (40): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked` (+32 more)

### Community 14 - "react"
Cohesion: 0.07
Nodes (35): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps, UserMenuProps, UserMenu(), Avatar(), AvatarProps (+27 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.09
Nodes (9): ADR 0013 Admin auth and audit logging, ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, ADR 0024 AuditEvent actor distinct from subject, ADR 0036 - Nome, sobrenome e celular na conta de admin, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`, generatePassword, SecureRandom (+1 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.09
Nodes (16): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting (+8 more)

### Community 18 - "pt-BR"
Cohesion: 0.13
Nodes (19): `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo", auditEventTypes, auditEventTypes.test (+11 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, motion@^14.10.0, radix-ui@^1.8.1 (+18 more)

### Community 20 - "Current"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "StoreSettingsEditForm.tsx"
Cohesion: 0.36
Nodes (7): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm()

### Community 23 - "accessibility"
Cohesion: 0.14
Nodes (16): ADR 0014 pt-BR default locale and I18n content separation, `<html>` sem atributo `lang`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11), `<label for>` apontando pro gatilho de um combobox sobrescrevia o nome acessível dele, Animações de entrada do dashboard ignoravam `prefers-reduced-motion`, Comentário ERB com tag de saída aninhada vazava texto cru pro HTML, quebrando o script de tema, `window.matchMedia` ausente no jsdom quebrava qualquer teste que monta `Popover`, application.html (+8 more)

### Community 24 - "frontend-conventions"
Cohesion: 0.29
Nodes (6): ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, DateRangePicker, tokens.test, vite.config, react-day-picker

### Community 25 - "Convenções de frontend (React/TypeScript)"
Cohesion: 0.08
Nodes (26): ADR 0017, ADR 0018, ADR 0025, ADR 0026, docs/bugs/testing-and-tooling.md, code-style-and-architecture.md, Convenções de frontend (React/TypeScript), Coluna Usuário da auditoria: e-mail/papel ou IP; loopback como localhost (+18 more)

### Community 26 - "testing"
Cohesion: 0.06
Nodes (39): Opções do gerador de senha sem agrupamento semântico, Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, `userEvent.setup()` substitui `navigator.clipboard` por um stub próprio, escondendo o mock de `writeText`, Rake task com `exit`/`abort` derrubava todo o processo RSpec, `rack-attack` é no-op silencioso em teste por causa de `:null_store`, Logo sem WebP, admin_enable_two_factor_flow_spec, MemoryStore (+31 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "auditEventColumns.tsx"
Cohesion: 0.15
Nodes (22): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES (+14 more)

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "lucide-react"
Cohesion: 0.13
Nodes (12): QuickActions(), QuickActionsProps, StatCard(), StatCardProps, EmptyState(), EmptyStateProps, emptyState, quickActions (+4 more)

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "Grafo de conhecimento (graphify) - guia"
Cohesion: 0.16
Nodes (25): ADR 0043 - Grafo de conhecimento com graphify versionado no git, graphify-out/cache/semantic, CONTRIBUTING.md, Lacuna: DSL do Rails nao vira conexao (has_many, validates, routes), Lacuna: arquivos que o graphify nao le (.erb, Gemfile, Dockerfile, .husky), .gitignore, Nome ambiguo faz comando sair com codigo 3, Conflito em graph.json: regenerar, nunca resolver a mao (+17 more)

### Community 34 - "app_frontend_routes"
Cohesion: 0.12
Nodes (11): AdminRowActionsButtons(), useAdminRowActions(), AdminRow, AdminsIndexProps, admin, { routerPostMock, usePageMock }, admin, defaultPageProps (+3 more)

### Community 35 - "ADR 0020 Dark mode class strategy"
Cohesion: 0.14
Nodes (4): ADR 0017 Motion for component animations, ADR 0020 Dark mode class strategy, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, adminNavigation

### Community 36 - "Obrigatoriedade do 2FA não bloqueava visualização, só mutação"
Cohesion: 0.20
Nodes (9): `request.get?` sozinho trata requisição HEAD como mutação, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Obrigatoriedade do 2FA não bloqueava visualização, só mutação, DashboardsController, profiles_spec, ProfilesController, require_two_factor_spec, VerbConfusion (+1 more)

### Community 37 - ".call"
Cohesion: 0.11
Nodes (7): AdminTwoFactor, AdminTwoFactor::EnableTwoFactor, AdminTwoFactor, AdminTwoFactor::GenerateRecoveryCodes, AdminTwoFactor, AdminTwoFactor::GenerateSecret, admin_with_two_factor()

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
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::SessionsController, AdminPanel, AdminPanel::Authentication

### Community 42 - "AuditEventFilters.tsx"
Cohesion: 0.11
Nodes (15): MultiSelect(), MultiSelectOption, MultiSelectProps, Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery() (+7 more)

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "usePasswordGenerator.ts"
Cohesion: 0.21
Nodes (8): ADR 0029, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions, Componente com lógica extrai hook use<Nome>.ts

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "tailwind-variants"
Cohesion: 0.20
Nodes (9): FieldError(), FieldErrorProps, fieldError, FileDropzone(), handleDrop(), handleFile(), FileDropzoneProps, dropzone (+1 more)

### Community 48 - "ADR 0008: Docker allowed for auxiliary tooling"
Cohesion: 1.00
Nodes (3): ADR 0005: Native WSL dev environment (no Docker), ADR 0008: Docker allowed for auxiliary tooling, Docker

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "RecoveryCodes.tsx"
Cohesion: 0.11
Nodes (15): GradientBackdrop(), GradientBlob(), GradientBlobProps, StaggerElement, StaggerGroup(), StaggerItem(), StaggerItemElement, RecoveryCodesProps (+7 more)

### Community 52 - "Corrigido"
Cohesion: 0.13
Nodes (16): docs/bugs/code-structure.md, Admin sem 2FA só vê dashboard e perfil, 2FA respeita bloqueio de conta, Corrigido, Correção da barra horizontal na sidebar, Puma 8.0.4, Rails 8.1.4.1, Respeito a movimento reduzido (+8 more)

### Community 53 - "react-i18next"
Cohesion: 0.30
Nodes (6): PasswordEditForm(), PasswordEdit(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 54 - "ActivityFeed.test.tsx"
Cohesion: 0.17
Nodes (12): ActivityData, ActivityEvent, ActivityFeedProps, AuditEventRecord, AuditEventsIndexProps, DashboardShowProps, DashboardStats, activity() (+4 more)

### Community 55 - "Tema escuro via classe .dark e tokens semânticos"
Cohesion: 0.18
Nodes (10): ADR 0020, ADR 0031, sources, Comentário mal-formado no layout vazava na página, Migração de cores fixas para tokens do tema, Tema escuro via classe .dark e tokens semânticos, application.html.erb, import.meta.glob (+2 more)

### Community 56 - "DateRangePicker.tsx"
Cohesion: 0.22
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+1 more)

### Community 57 - "production"
Cohesion: 0.14
Nodes (13): database, writing, development, adapter, production, adapter, connects_to, message_retention (+5 more)

### Community 58 - "ThemeToggle.tsx"
Cohesion: 0.26
Nodes (9): ThemeToggle(), themeToggle, applyTheme(), getSnapshot(), listeners, subscribe(), Theme, useTheme() (+1 more)

### Community 59 - ".call"
Cohesion: 0.19
Nodes (4): AdminAuthentication, AdminAuthentication::CompleteTwoFactorLogin, AdminAuthentication, AdminAuthentication::VerifyTwoFactorCode

### Community 60 - "ADR 0025 Page prop types own file"
Cohesion: 0.18
Nodes (8): ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, PasswordGenerator, auditEventTypes, getAuditEventDescription, useAuditEventFilters, usePasswordGenerator

### Community 61 - "on"
Cohesion: 0.29
Nodes (6): name, on, pull_request, push, types, branches

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.42
Nodes (9): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+1 more)

### Community 63 - "Gotcha: graphify-out fora de formatador/linter (CI reprovava)"
Cohesion: 0.50
Nodes (4): Gotcha: graphify-out fora de formatador/linter (CI reprovava), pre-commit, .markdownlint-cli2.jsonc, .prettierignore

### Community 64 - "infrastructure"
Cohesion: 0.17
Nodes (12): Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit`, Gem de ambiente `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test`, Fonte do sistema ausente quebrava visualmente o espaçamento entre palavras, CI sem `RAILS_MASTER_KEY` pro job de teste, CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit, Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log, CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825), deploy (+4 more)

### Community 65 - "cache.yml"
Cohesion: 0.26
Nodes (11): default, store_options, development, store_options, production, database, store_options, max_size (+3 more)

### Community 66 - "Select.tsx"
Cohesion: 0.33
Nodes (7): Select(), SelectOption, SelectProps, selectContent, selectItem, selectTrigger, options

### Community 67 - "useTwoFactorRecoveryCodes.ts"
Cohesion: 0.29
Nodes (5): downloadRecoveryCodesImage(), downloadTextFile(), useTwoFactorRecoveryCodes(), handleDownloadImage(), handleDownloadTxt()

### Community 68 - "useAdminsEditForm.ts"
Cohesion: 0.24
Nodes (9): AdminsEditForm(), AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption (+1 more)

### Community 69 - "PanelLayout.test.tsx"
Cohesion: 0.12
Nodes (7): adminNavigation, defaultPage, MockPage, { routerDeleteMock, usePageMock }, roles, { routerPostMock }, { routerPatchMock }

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "Button"
Cohesion: 0.18
Nodes (12): Button(), ButtonProps, ChangePasswordForm(), DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm(), useProfileShowForm() (+4 more)

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "Layout renderiza Banner/Toast do flash desde a criação"
Cohesion: 0.22
Nodes (10): AuthLayout, Notificações toast, eslint-plugin-react-hooks, Flash lido via usePage().flash, não props.flash, Layout renderiza Banner/Toast do flash desde a criação, PanelLayout/AuthLayout persistem; filhos com estado se fecham ao navegar, Proibido setState em useEffect e ref.current no render, usePage().flash (+2 more)

### Community 76 - "DeleteAdminDialog.tsx"
Cohesion: 0.31
Nodes (6): DeleteAdminDialog(), useDeleteAdminForm(), DeleteAdminFormValues, deleteAdminSchema, renderDialog(), { routerDeleteMock }

### Community 77 - "Card.test.tsx"
Cohesion: 0.18
Nodes (9): CardBody(), CardBodyProps, cardBody, CardFooter(), CardFooterProps, cardFooter, CardHeader(), CardHeaderProps (+1 more)

### Community 78 - "environment-setup"
Cohesion: 0.14
Nodes (17): ADR 0011: Tidewave MCP for debugging, ADR 0044 - graphify como MCP server do grafo de conhecimento, environment-setup, GITHUB_PERSONAL_ACCESS_TOKEN, graphifyy[mcp] extra, docker, pnpm, python3 (+9 more)

### Community 79 - "vite.config.ts"
Cohesion: 0.17
Nodes (11): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby, @vitejs/plugin-react (+3 more)

### Community 80 - "FormField"
Cohesion: 0.17
Nodes (17): Checkbox(), checkbox, FormField(), Input(), InputProps, input, Label(), LabelProps (+9 more)

### Community 81 - "react-hook-form"
Cohesion: 0.12
Nodes (16): FormFieldProps, AdminsNewFormValues, adminsNewSchema, ProfileShowFormValues, profileShowSchema, RolesNewFormValues, rolesNewSchema, TwoFactorNewFormValues (+8 more)

### Community 82 - "Badge"
Cohesion: 0.17
Nodes (11): Badge(), BadgeProps, badge, DataTableColumn, DataTableProps, formatPhone(), getAdminColumns(), getRoleColumns() (+3 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 86 - "useAuditEventFilters.ts"
Cohesion: 0.27
Nodes (10): ReloadFn, toTimestamp(), useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 87 - "DataTableHeaderCell.tsx"
Cohesion: 0.43
Nodes (4): DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTableSortDirection

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.20
Nodes (8): ADR 0028 - Acessibilidade como baseline obrigatório, Dialog, Input, PanelLayout, eslint.config, lucide-react, docs/bugs/accessibility, code-style-and-architecture

### Community 89 - "usePasswordNewForm.ts"
Cohesion: 0.39
Nodes (4): PasswordNewForm(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 90 - "useSidebarState.ts"
Cohesion: 0.48
Nodes (5): listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed()

### Community 91 - "AuthLayout.tsx"
Cohesion: 0.21
Nodes (11): AuthLayout(), TWO_FACTOR_SETUP_PAGES, PasswordNew(), SessionNew(), TwoFactorAuthenticationNew(), @inertiajs/core, InertiaConfig, FlashData (+3 more)

### Community 92 - "SessionNewForm.tsx"
Cohesion: 0.39
Nodes (4): SessionNewForm(), LoginFormValues, loginSchema, useSessionNewForm()

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "Hierarquia fixa de componente/arquivo no frontend"
Cohesion: 0.29
Nodes (7): ADR 0019, ADR 0027, ADR 0032, ADR 0033, ADR 0034, Hierarquia fixa de componente/arquivo no frontend, lucide-react

### Community 97 - "i18n.ts"
Cohesion: 0.24
Nodes (4): ptBR, t, i18next, CustomTypeOptions

### Community 98 - "testing-and-tooling"
Cohesion: 0.10
Nodes (18): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, `Rails.application.routes.append` num spec causava 404 inconsistente só em CI, nunca localmente, `params: { chave: [] }` chega no controller como `[""]`, não `[]`, Array vazio enviado via `router.reload` (Inertia, GET) nunca chegava nos params do Rails, `@testing-library/react` não limpava o DOM entre exemplos (`afterEach(cleanup)` ausente) (+10 more)

### Community 99 - "Formulário com Zod + zodResolver + RHF; UI com radix-ui; tv"
Cohesion: 0.24
Nodes (11): ADR 0012: Zod, React Hook Form, Radix UI, tailwind-variants stack, ADR 0035, react-day-picker, Campo Radix controlado via Controller exige defaultValues, Formulário com Zod + zodResolver + RHF; UI com radix-ui; tv(), Radix UI, React Hook Form, Select (+3 more)

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "ADR 0033 - Partes de componente composto ficam na pasta do componente pai"
Cohesion: 0.40
Nodes (5): ADR 0033 - Partes de componente composto ficam na pasta do componente pai, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, CardHeader, DataTable, docs/bugs/code-structure

### Community 106 - "reset"
Cohesion: 0.29
Nodes (7): passwords_mailer, reset, admin_panel, expires_in, intro, link_text, subject

### Community 107 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 108 - "Profile/Show.tsx"
Cohesion: 0.17
Nodes (5): LinkProps, link, ProfileShowProps, { routerPatchMock, routerDeleteMock }, { routerPostMock }

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 132 - "Adicionado"
Cohesion: 0.07
Nodes (26): 2FA TOTP obrigatório, Adicionado, bin/rails admin:create, Tela de gerenciar admins, Log de auditoria, Tela de log de auditoria completo, Dashboard do painel, Excluir admin (delete_admin) (+18 more)

### Community 135 - "useRowDrawer"
Cohesion: 0.33
Nodes (3): useRowDrawer(), Row, rows

### Community 174 - "Skeleton.tsx"
Cohesion: 0.57
Nodes (3): Skeleton(), SkeletonProps, skeleton

### Community 233 - "React 19: ref como prop, nunca forwardRef"
Cohesion: 0.67
Nodes (3): React 19: ref como prop, nunca forwardRef, forwardRef, Input

### Community 234 - "Alterado"
Cohesion: 0.14
Nodes (13): ADR 0016, Novo visual dos botões, Alterado, Entrada animada em cascata, Painel de filtros deslizante no celular, Novo layout do painel admin (sidebar), Botão de olho em campos de senha, Sessão 24h / Lembrar de mim 30 dias (+5 more)

## Ambiguous Edges - Review These
- `Log de auditoria` → `PaperTrail`  [AMBIGUOUS]
  docs/changelog/unreleased.md · relation: conceptually_related_to

## Knowledge Gaps
- **193 isolated node(s):** `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3`, `@playwright/mcp`, `ADR-0029` (+188 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 828 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **142 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `testing` connect `testing` to `testing-and-tooling`, `Adicionado`, `RakeTaskExited`, `Drawer.tsx`, `Alterado`, `Layout renderiza Banner/Toast do flash desde a criação`, `code-structure`, `backend-conventions`, `vite.config.ts`, `pt-BR`, `Corrigido`, `Tema escuro via classe .dark e tokens semânticos`, `accessibility`?**
  _High betweenness centrality (0.315) - this node is a cross-community bridge._
- **What connects `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `python3` to the rest of the system?**
  _193 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `README.md` be split into smaller, more focused modules?**
  _Cohesion score 0.13675213675213677 - nodes in this community are weakly interconnected._
- **Why does `backend-conventions` connect `backend-conventions` to `README.md`, `code-structure`, `ADR 0013 Admin auth and audit logging`, `ADR 0021 RBAC role and permission model`, `pt-BR`, `accessibility`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.09098639455782313 - nodes in this community are weakly interconnected._
- **Why does `ADR 0021 RBAC role and permission model` connect `ADR 0021 RBAC role and permission model` to `Current`, `backend-conventions`, `ADR 0013 Admin auth and audit logging`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Log de auditoria` and `PaperTrail`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._