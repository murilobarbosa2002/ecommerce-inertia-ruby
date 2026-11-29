# Graph Report - ecommerce-inertia-ruby  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2207 nodes · 4415 edges · 249 communities (103 shown, 146 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.68)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5995aaa8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- react
- lucide-react
- with
- ApplicationRecord
- admin
- PanelLayout.tsx
- cable
- Button
- Drawer.tsx
- vitest
- package.json
- code-structure
- backend-conventions
- UserMenu.tsx
- ADR 0013 Admin auth and audit logging
- steps
- ADR 0021 RBAC role and permission model
- pt-BR
- dependencies
- Current
- AdminPanel::AuditEventsController
- react-hook-form
- accessibility
- frontend-conventions
- QuickActions.tsx
- testing
- .call
- tailwind-variants
- admin
- compilerOptions
- Popover.tsx
- Admin
- testing-and-tooling
- QuickActions.tsx
- ADR 0020 Dark mode class strategy
- Obrigatoriedade do 2FA não bloqueava visualização, só mutação
- .call
- deploy.yml
- create
- Current
- AdminPanel::Authentication
- react-i18next
- workers
- AdminsNewForm.tsx
- .update
- eslint.config.mjs
- ActivityFeed.tsx
- auditEventColumns.tsx
- ADR 0026 FormField shared component
- AdminPanel::PasswordsController
- GradientBlob.test.tsx
- RolesNewForm.tsx
- PanelLayout
- auditEventTypes.ts
- useProfileShowForm.ts
- DateRangePicker.tsx
- production
- ThemeToggle.tsx
- .call
- ADR 0025 Page prop types own file
- AuditEventFilters.tsx
- Profile/Show.tsx
- AdminsEditForm.tsx
- infrastructure
- cache.yml
- Select.tsx
- useTwoFactorRecoveryCodes.ts
- Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`
- ADR 0018 js-routes typed path helpers
- compilerOptions
- AdminPanel::DashboardsController
- PasswordEditForm.tsx
- tokens.test.ts
- scripts
- Topbar.test.tsx
- useDisableTwoFactorForm.ts
- CardBody.tsx
- .mcp.json
- vite.config.ts
- FormField
- @hookform/resolvers
- DataTable.tsx
- updates
- CardFooter.tsx
- AdminPanel::TwoFactorAuthenticationsController
- Banner.tsx
- CardHeader.tsx
- ADR 0028 - Acessibilidade como baseline obrigatório
- i18next
- PanelLayout.tsx
- AuthLayout.tsx
- FormField.tsx
- .call
- local
- tailwind-variants
- AdminPanel::QuickActionsController
- usePasswordNewForm.ts
- ADR 0015 Bug tracking and changelog organization
- DropdownMenuLabel.tsx
- setup.ts
- clear_solid_queue_finished_jobs
- AdminAuthentication::RecordFailedLoginAttempt
- EcommerceInertiaRuby
- CreateActiveStorageTables
- Separator.tsx
- reset
- Scaffold padrão do Inertia Rails nunca foi removido, e `root_url`/`root_path` dependiam dele sem documentar essa dependê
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
- 400 error page
- 404 error page
- 406 unsupported browser page
- 422 error page
- 500 error page
- not_an_image fixture
- App icon: solid red circle (512x512)
- Default app icon: solid red circle on transparent background (512x512)
- Logo test fixture (1x1 grayscale PNG)
- useTwoFactorAuthenticationNewForm.ts
- ADR 0011: Tidewave MCP for debugging
- ADR 0010: Security practices as baseline
- development
- rails_helper
- code-style-and-architecture
- Commitizen commit convention
- commitlint
- frontend-conventions

## God Nodes (most connected - your core abstractions)
1. `vitest` - 87 edges
2. `@testing-library/react` - 76 edges
3. `react` - 64 edges
4. `Button()` - 57 edges
5. `react-i18next` - 57 edges
6. `@testing-library/user-event` - 48 edges
7. `lucide-react` - 48 edges
8. `@inertiajs/react` - 45 edges
9. `tailwind-variants` - 43 edges
10. `frontend-conventions` - 41 edges

## Surprising Connections (you probably didn't know these)
- `frontend-conventions` --references--> `tokens.test`  [EXTRACTED]
  docs/contributing/frontend-conventions.md → app/frontend/test/styles/tokens.test.ts
- `pt-BR` --references--> ``rails-i18n` não traduz a chave `password_too_long` do `has_secure_password``  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/bugs/i18n-and-data-validation.md
- `pt-BR` --references--> `backend-conventions`  [EXTRACTED]
  config/locales/pt-BR.yml → docs/contributing/backend-conventions.md
- `adminNavigation` --references--> `frontend-conventions`  [EXTRACTED]
  app/frontend/config/adminNavigation.ts → docs/contributing/frontend-conventions.md

## Import Cycles
- None detected.

## Communities (249 total, 146 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.05
Nodes (61): Adapting to a new niche, ADR 0001 - Record architecture decisions, ADR 0002: Single configurable store instance, not multi-tenant, ADR 0003: Fully custom admin, no page builder, ADR 0004 - Clean Architecture SOLID as baseline, ADR 0005: Native WSL dev environment (no Docker), ADR 0006: Open source MIT license, ADR 0007: Digital products only scope (+53 more)

### Community 1 - "react"
Cohesion: 0.20
Nodes (8): CheckboxProps, DropdownMenuContentProps, DropdownMenuSeparatorProps, dropdownMenuSeparator, DropdownMenuTriggerProps, DropdownMenuProps, radix-ui, react

### Community 2 - "lucide-react"
Cohesion: 0.10
Nodes (24): MobileNavProps, SidebarBrand(), SidebarBrandProps, sidebarBrand, SidebarItem(), SidebarItemProps, sidebarItem, SidebarNav() (+16 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (50): DEPENDENCIES_HASH, PGHOST, PGPASSWORD, PGUSER, POSTGRES_PASSWORD, RAILS_ENV, RUBOCOP_CACHE_ROOT, jobs (+42 more)

### Community 4 - "ApplicationRecord"
Cohesion: 0.06
Nodes (18): AdminPanel, AdminPanel::RolesController, AdminRecoveryCode, AdminSession, ApplicationRecord, Permission, RolePermission, Role (+10 more)

### Community 5 - "admin"
Cohesion: 0.05
Nodes (49): admins, authorization, passwords, profiles, quick_actions, roles, sessions, store_settings (+41 more)

### Community 6 - "PanelLayout.tsx"
Cohesion: 0.11
Nodes (24): PageHeader(), PageHeaderProps, PanelLayout(), directionOffset, Reveal(), RevealDirection, RevealElement, ResetTwoFactorButton() (+16 more)

### Community 7 - "cable"
Cohesion: 0.04
Nodes (46): adapter, database, encoding, max_connections, migrations_paths, password, username, adapter (+38 more)

### Community 8 - "Button"
Cohesion: 0.05
Nodes (47): MobileNav(), mobileNav, Pagination(), PaginationProps, Button(), ButtonProps, button, DataTableSearchInput() (+39 more)

### Community 9 - "Drawer.tsx"
Cohesion: 0.09
Nodes (25): ScaleFade(), directionOffset, SlideFade(), SlideFadeDirection, ConfirmDialog(), ConfirmDialogProps, confirmDialogContent, confirmDialogOverlay (+17 more)

### Community 10 - "vitest"
Cohesion: 0.09
Nodes (17): MockPage, usePageMock, { routerPatchMock }, mockUseReducedMotion, { routerReloadMock }, defaultProps, mockMobileViewport(), admin (+9 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (37): devDependencies, @commitlint/cli@^21.2.4, @commitlint/config-conventional@^21.2.4, eslint@9.39.5, husky@^9.1.7, @inertiajs/core@^3.11.0, jsdom@^30.1.3, lint-staged@^17.6.0 (+29 more)

### Community 12 - "code-structure"
Cohesion: 0.11
Nodes (19): Nav da sidebar desenhava uma barra de rolagem horizontal nativa por um instante ao expandir o menu, `Avatar` com `delayMs` fixo fazia as iniciais demorarem pra aparecer sem foto, Linha divisória do drawer mobile parava antes do botão de fechar, Ordenação por nome (duas colunas) só aplicava a direção na segunda coluna, Drawer de detalhe (DataTable, mobile) repetia a primeira coluna como título e na lista, Cartão mobile da DataTable aninhava `<div>` dentro de `<p>` (HTML inválido), `namespace` com `as:` explícito prefixa "admin\_" *antes* do nome dado, quebrando o nome de helper esperado, Namespace `Admin::` colidia com o model `Admin` (+11 more)

### Community 13 - "backend-conventions"
Cohesion: 0.09
Nodes (31): Exigir `change_reason` em todo update do `Admin` quebrava ~35 specs de serviços internos, PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão, Logout do admin não gerava evento de auditoria, `login_failed` reusado entre login normal e reautenticação pra desativar 2FA, `login_succeeded` disparado antes da conclusão real do login com 2FA pendente, Trocar o papel de um admin não gerava nenhum registro de auditoria, Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo, `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked` (+23 more)

### Community 14 - "UserMenu.tsx"
Cohesion: 0.33
Nodes (11): UserMenuProps, UserMenu(), DropdownMenuContent(), dropdownMenuContent, DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator(), DropdownMenuTrigger() (+3 more)

### Community 15 - "ADR 0013 Admin auth and audit logging"
Cohesion: 0.14
Nodes (6): ADR 0013 Admin auth and audit logging, ADR 0024 AuditEvent actor distinct from subject, ADR 0036 - Nome, sobrenome e celular na conta de admin, generatePassword, SecureRandom, security

### Community 16 - "steps"
Cohesion: 0.12
Nodes (17): runs-on, steps, AFTER_SHA, BASE_REF, BEFORE_SHA, HEAD_REF, PR_BODY, PR_TITLE (+9 more)

### Community 17 - "ADR 0021 RBAC role and permission model"
Cohesion: 0.18
Nodes (4): ADR 0021 RBAC role and permission model, ADR 0023 Require two-factor enforcement, ADR 0039 - Expiração de sessão do admin e "lembrar de mim", Admin session expiration and remember me

### Community 18 - "pt-BR"
Cohesion: 0.13
Nodes (18): `rails-i18n` não traduz a chave `password_too_long` do `has_secure_password`, Coluna `:string` do Postgres sem limite de tamanho (e-mail do Admin), Teste de tradução I18n tautológico com `I18n.t()` como esperado e atual, Dois campos de "senha atual" na mesma página com o mesmo label, Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês, Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo", auditEventTypes, auditEventTypes.test (+10 more)

### Community 19 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, date-fns@^4.4.0, @fontsource-variable/inter@^5.3.0, i18next@^26.7.2, @inertiajs/react@^3.11.0, lucide-react@^1.77.0, radix-ui@^1.8.1, react@^19.3.1 (+17 more)

### Community 20 - "Current"
Cohesion: 0.11
Nodes (7): AdminPanel, AdminPanel::ProfilesController, AdminPanel, AdminPanel::TwoFactorsController, Current, AdminTwoFactor, AdminTwoFactor::DisableTwoFactor

### Community 21 - "AdminPanel::AuditEventsController"
Cohesion: 0.10
Nodes (9): AdminPanel, AdminPanel::AuditEventsController, AuditEvent, AuditEvents, AuditEvents::RecentActivity, AuditEvents::RecentActivity::Result, AuditEvents, AuditEvents::Search (+1 more)

### Community 22 - "react-hook-form"
Cohesion: 0.33
Nodes (8): StoreSettingsEditForm(), ALLOWED_LOGO_TYPES, MAX_LOGO_SIZE, StoreSettingsEditFormValues, storeSettingsEditSchema, StoreSettingsEditProps, useStoreSettingsEditForm(), react-hook-form

### Community 23 - "accessibility"
Cohesion: 0.15
Nodes (16): `<html>` sem atributo `lang`, Borda de campo inválido com contraste insuficiente (WCAG 1.4.11), Opções do gerador de senha sem agrupamento semântico, `<label for>` apontando pro gatilho de um combobox sobrescrevia o nome acessível dele, Animações de entrada do dashboard ignoravam `prefers-reduced-motion`, Comentário ERB com tag de saída aninhada vazava texto cru pro HTML, quebrando o script de tema, `window.matchMedia` ausente no jsdom quebrava qualquer teste que monta `Popover`, application.html (+8 more)

### Community 24 - "frontend-conventions"
Cohesion: 0.12
Nodes (19): ADR 0031 - Tokens de design semânticos para o painel admin, ADR 0035 - react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário, Tooltip do botão de recolher/expandir a sidebar ficava preso na tela, ou reabria sozinho num flash, DateRangePicker, AnimatePresence, CardBody, CardFooter, CardHeader (+11 more)

### Community 25 - "QuickActions.tsx"
Cohesion: 0.13
Nodes (14): QuickActions(), QuickActionsProps, StatCard(), StatCardProps, StaggerGroup(), StaggerItem(), StaggerItemElement, Card() (+6 more)

### Community 26 - "testing"
Cohesion: 0.14
Nodes (17): Campo de quantidade de caracteres do gerador de senha não validava o valor digitado, `userEvent.setup()` substitui `navigator.clipboard` por um stub próprio, escondendo o mock de `writeText`, Rake task com `exit`/`abort` derrubava todo o processo RSpec, `rack-attack` é no-op silencioso em teste por causa de `:null_store`, admin_enable_two_factor_flow_spec, BaseController, MemoryStore, PasswordGenerator (+9 more)

### Community 27 - ".call"
Cohesion: 0.13
Nodes (6): AdminAuthentication, AdminAuthentication::AuthenticateWithPassword, AdminAuthentication, AdminAuthentication::ResetFailedLoginAttempts, AuditEvents, AuditEvents::RecordAuditEvent

### Community 28 - "tailwind-variants"
Cohesion: 0.40
Nodes (4): Avatar(), AvatarProps, avatarRoot, getInitials()

### Community 29 - "admin"
Cohesion: 0.09
Nodes (22): attributes, errors, change_reason, email_address, first_name, last_name, password, password_confirmation (+14 more)

### Community 30 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, composite, isolatedModules, jsx, lib, module, moduleDetection (+13 more)

### Community 31 - "Popover.tsx"
Cohesion: 0.16
Nodes (9): MultiSelect(), MultiSelectOption, MultiSelectProps, Popover(), PopoverProps, popoverContent, popoverScrollArea, useMediaQuery() (+1 more)

### Community 32 - "Admin"
Cohesion: 0.15
Nodes (4): AdminPanel, AdminPanel::AdminsController, Admin, AddNameAndPhoneToAdmins

### Community 33 - "testing-and-tooling"
Cohesion: 0.12
Nodes (16): Unicidade de e-mail do admin não era case-insensitive, Token de `generates_token_for` não-determinístico comparado entre chamadas diferentes no teste, `Rails.application.routes.append` num spec causava 404 inconsistente só em CI, nunca localmente, `params: { chave: [] }` chega no controller como `[""]`, não `[]`, Array vazio enviado via `router.reload` (Inertia, GET) nunca chegava nos params do Rails, `@testing-library/react` não limpava o DOM entre exemplos (`afterEach(cleanup)` ausente), `vi.mock` quebrava com `ReferenceError` ao referenciar variável externa direto no factory, `markdownlint` sinalizava falso positivo de heading duplicado no template de `docs/bugs/` (+8 more)

### Community 34 - "QuickActions.tsx"
Cohesion: 0.24
Nodes (8): RolesEditForm(), RolesEditFormValues, rolesEditSchema, RolesEditProps, RoleToEdit, RolesNewProps, PermissionOption, useRolesEditForm()

### Community 35 - "ADR 0020 Dark mode class strategy"
Cohesion: 0.14
Nodes (4): ADR 0017 Motion for component animations, ADR 0020 Dark mode class strategy, ADR 0034 - Shell do painel admin: navegação como dado e sidebar recolhível, adminNavigation

### Community 36 - "Obrigatoriedade do 2FA não bloqueava visualização, só mutação"
Cohesion: 0.11
Nodes (19): `request.get?` sozinho trata requisição HEAD como mutação, Trocar senha autenticado "passaria" sem trocar nada com um password em branco, Job `test` do CI não gerava `app/frontend/routes.js`, quebrando toda página que o importa, Verificação de 2FA não checava bloqueio de conta, Desativar 2FA com senha errada não tinha limite de tentativas, Revisitar a tela de setup do 2FA sobrescrevia o secret ativo, Código TOTP idêntico durante a mesma janela de 30s rejeitado como replay no teste, QR code de configuração do 2FA não aparecia na tela (+11 more)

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

### Community 42 - "react-i18next"
Cohesion: 0.23
Nodes (8): TwoFactorNewForm(), TwoFactorNewFormValues, twoFactorNewSchema, TwoFactorNew(), TwoFactorNewProps, useTwoFactorNewForm(), { routerPostMock }, react-i18next

### Community 43 - "workers"
Cohesion: 0.21
Nodes (18): default, dispatchers, workers, development, dispatchers, workers, batch_size, polling_interval (+10 more)

### Community 44 - "AdminsNewForm.tsx"
Cohesion: 0.24
Nodes (7): PasswordGeneratorProps, MAX_LENGTH, MIN_LENGTH, usePasswordGenerator(), handleGenerate(), generatePassword(), GeneratePasswordOptions

### Community 45 - ".update"
Cohesion: 0.13
Nodes (4): AdminPanel, AdminPanel::StoreSettingsController, ChangeReasonRequired, StoreSetting

### Community 46 - "eslint.config.mjs"
Cohesion: 0.12
Nodes (16): eslint-config-prettier@^10.1.8, @eslint/js@9.39.5, eslint-plugin-better-tailwindcss@^4.10.0, eslint-plugin-jsx-a11y@^6.10.2, eslint-plugin-react@^7.37.5, eslint-plugin-react-hooks@^7.1.1, globals@^17.14.0, typescript-eslint@^8.72.1 (+8 more)

### Community 47 - "ActivityFeed.tsx"
Cohesion: 0.15
Nodes (16): ActivityFeed(), changeEventTypes(), clearFilters(), reload(), FILTERABLE_EVENT_TYPES, toTimestamp(), ActivityData, ActivityEvent (+8 more)

### Community 48 - "auditEventColumns.tsx"
Cohesion: 0.20
Nodes (10): Badge(), AuditEventRecord, emailOrFallback(), getAuditEventDescription(), formatHappenedAt(), formatIpAddress(), getAuditEventColumns(), LOOPBACK_ADDRESSES (+2 more)

### Community 49 - "ADR 0026 FormField shared component"
Cohesion: 0.11
Nodes (5): ADR 0019 Frontend component hierarchy and file organization, ADR 0026 FormField shared component, ADR 0027 Icons grouped under icons folder, ADR 0033 - Partes de componente composto ficam na pasta do componente pai, CardHeader

### Community 50 - "AdminPanel::PasswordsController"
Cohesion: 0.13
Nodes (5): AdminPanel, AdminPanel::PasswordsController, AdminPanel, AdminPanel::PasswordsMailer, ApplicationMailer

### Community 51 - "GradientBlob.test.tsx"
Cohesion: 0.20
Nodes (9): GradientBackdrop(), GradientBlob(), GradientBlobProps, StaggerElement, mockUseReducedMotion, movement, mockUseReducedMotion, motion@^14.10.0 (+1 more)

### Community 52 - "RolesNewForm.tsx"
Cohesion: 0.26
Nodes (8): Checkbox(), checkbox, RolesNewForm(), RolesNewFormValues, rolesNewSchema, useRolesNewForm(), SessionNewForm(), useSessionNewForm()

### Community 53 - "PanelLayout"
Cohesion: 0.15
Nodes (14): `Dialog` não associava a descrição via `aria-describedby`, Nome/sobrenome do admin logado nunca chegavam ao menu da conta nem ao avatar, `usePage().props.flash` sempre retornava `undefined` — `flash` não é um prop compartilhado, `PanelLayout` não exibia nenhum flash de notice/alert, `react/prop-types` aponta falso positivo quando `usePage().props` é desestruturado como `props`, AdminsController, AuthLayout, dashboards_spec (+6 more)

### Community 54 - "auditEventTypes.ts"
Cohesion: 0.20
Nodes (13): AUDIT_EVENT_ICONS, AUDIT_EVENT_TONES, AUDIT_EVENT_TYPES, AuditEventBadgeTone, AuditEventType, getAuditEventBadgeTone(), getAuditEventIcon(), getAuditEventTone() (+5 more)

### Community 55 - "useProfileShowForm.ts"
Cohesion: 0.48
Nodes (4): ChangePasswordForm(), ProfileShowFormValues, profileShowSchema, useProfileShowForm()

### Community 56 - "DateRangePicker.tsx"
Cohesion: 0.19
Nodes (9): DateRangePicker(), toDate(), DateRangePickerProps, DateRangePickerValue, HOURS, MINUTES, parseValue(), TimeInput() (+1 more)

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
Cohesion: 0.14
Nodes (11): ADR 0025 Page prop types own file, ADR 0029 - Estado local de componente com lógica não-trivial vai pra hook próprio, ADR 0037 - DataTable responsiva: tabela no desktop, cartões + Drawer no mobile, ADR 0038 - Tela de auditoria completa e módulo compartilhado de tipo de evento, DataTable, PasswordGenerator, auditEventTypes, getAuditEventDescription (+3 more)

### Community 61 - "AuditEventFilters.tsx"
Cohesion: 0.24
Nodes (10): AuditEventFilters(), AuditEventFiltersProps, useAuditEventFilters(), buildExtra(), changeActors(), changeEventTypes(), changePeriod(), clearFilters() (+2 more)

### Community 62 - "Profile/Show.tsx"
Cohesion: 0.25
Nodes (11): Tabs, TabsContent(), TabsList(), TabsTrigger(), tabsContent, tabsList, tabsTrigger, ProfileShow() (+3 more)

### Community 63 - "AdminsEditForm.tsx"
Cohesion: 0.27
Nodes (7): AdminsEditFormValues, adminsEditSchema, AdminsEditProps, AdminToEdit, ResetTwoFactorButtonProps, AdminsNewProps, RoleOption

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

### Community 68 - "Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`"
Cohesion: 0.17
Nodes (12): ADR 0030 - `StoreSetting` como singleton garantido no banco, com Active Storage pro logo, ADR 0041 - Exclusão de conta de admin, ADR 0042, Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb`, StoreSetting, AddRoleToAdmins, admin_rake_spec, schema (+4 more)

### Community 69 - "ADR 0018 js-routes typed path helpers"
Cohesion: 0.18
Nodes (3): ADR 0018 js-routes typed path helpers, ADR 0022 Test environment credentials committed, PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY`

### Community 70 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 72 - "PasswordEditForm.tsx"
Cohesion: 0.31
Nodes (5): PasswordEditForm(), PasswordResetFormValues, passwordResetSchema, PasswordEditProps, usePasswordEditForm()

### Community 73 - "tokens.test.ts"
Cohesion: 0.31
Nodes (7): channel(), contrastRatio(), readColorTokens(), relativeLuminance(), TokenMap, REQUIRED_PAIRS, themes

### Community 74 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, check, format, format:check, lint, lint:fix, prepare, test (+2 more)

### Community 75 - "Topbar.test.tsx"
Cohesion: 0.42
Nodes (4): Breadcrumbs(), BreadcrumbsProps, Topbar(), TopbarProps

### Community 76 - "useDisableTwoFactorForm.ts"
Cohesion: 0.48
Nodes (4): DisableTwoFactorForm(), DisableTwoFactorFormValues, disableTwoFactorSchema, useDisableTwoFactorForm()

### Community 77 - "CardBody.tsx"
Cohesion: 0.53
Nodes (3): CardBody(), CardBodyProps, cardBody

### Community 78 - ".mcp.json"
Cohesion: 0.25
Nodes (8): GITHUB_PERSONAL_ACCESS_TOKEN, docker, pnpm, chrome-devtools, github, playwright, tidewave, @playwright/mcp

### Community 79 - "vite.config.ts"
Cohesion: 0.22
Nodes (8): @inertiajs/vite@^3.11.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.2.1, vite-plugin-ruby@^5.2.6, @inertiajs/vite, @tailwindcss/vite, vite-plugin-ruby, @vitejs/plugin-react

### Community 80 - "FormField"
Cohesion: 0.21
Nodes (12): FieldError(), FieldErrorProps, fieldError, FormField(), Label(), LabelProps, label, PasswordGenerator() (+4 more)

### Community 81 - "@hookform/resolvers"
Cohesion: 0.19
Nodes (10): DeleteAdminFormValues, deleteAdminSchema, AdminsNewFormValues, adminsNewSchema, LoginFormValues, loginSchema, @hookform/resolvers@^7.0.1, zod@^4.6.7 (+2 more)

### Community 82 - "DataTable.tsx"
Cohesion: 0.08
Nodes (23): DataTableHeaderCell(), DataTableHeaderCellProps, dataTableHeaderCell, DataTable(), DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection (+15 more)

### Community 83 - "updates"
Cohesion: 0.25
Nodes (7): interval, updates, directory, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 84 - "CardFooter.tsx"
Cohesion: 0.53
Nodes (3): CardFooter(), CardFooterProps, cardFooter

### Community 86 - "Banner.tsx"
Cohesion: 0.48
Nodes (3): Banner(), BannerProps, banner

### Community 87 - "CardHeader.tsx"
Cohesion: 0.53
Nodes (3): CardHeader(), CardHeaderProps, cardHeader

### Community 88 - "ADR 0028 - Acessibilidade como baseline obrigatório"
Cohesion: 0.17
Nodes (9): ADR 0014 pt-BR default locale and I18n content separation, ADR 0028 - Acessibilidade como baseline obrigatório, Dialog, Input, PanelLayout, eslint.config, lucide-react, docs/bugs/accessibility (+1 more)

### Community 89 - "i18next"
Cohesion: 0.32
Nodes (4): ptBR, i18next, CustomTypeOptions, i18next

### Community 90 - "PanelLayout.tsx"
Cohesion: 0.18
Nodes (11): TWO_FACTOR_SETUP_PAGES, adminNavigation, listeners, readCollapsed(), subscribe(), useSidebarState(), writeCollapsed(), @inertiajs/core (+3 more)

### Community 91 - "AuthLayout.tsx"
Cohesion: 0.11
Nodes (15): AuthLayout(), Link(), LinkProps, link, PasswordEdit(), PasswordNew(), SessionNew(), TwoFactorAuthenticationNew() (+7 more)

### Community 92 - "FormField.tsx"
Cohesion: 0.26
Nodes (5): FormFieldProps, Input(), InputProps, input, fakeRegister

### Community 93 - ".call"
Cohesion: 0.33
Nodes (3): Admins, Admins::Search, Admins::Search::Result

### Community 94 - "local"
Cohesion: 0.29
Nodes (6): local, root, service, test, root, service

### Community 95 - "tailwind-variants"
Cohesion: 0.36
Nodes (5): BadgeProps, badge, DropdownMenuItemProps, dropdownMenuItem, tailwind-variants

### Community 97 - "usePasswordNewForm.ts"
Cohesion: 0.39
Nodes (4): PasswordNewForm(), PasswordRequestFormValues, passwordRequestSchema, usePasswordNewForm()

### Community 98 - "ADR 0015 Bug tracking and changelog organization"
Cohesion: 0.43
Nodes (3): ADR 0015 Bug tracking and changelog organization, ADR 0016 Changelog root index with release files, unreleased

### Community 101 - "clear_solid_queue_finished_jobs"
Cohesion: 0.40
Nodes (4): command, schedule, production, clear_solid_queue_finished_jobs

### Community 105 - "Separator.tsx"
Cohesion: 0.48
Nodes (3): Separator(), SeparatorProps, separator

### Community 106 - "reset"
Cohesion: 0.29
Nodes (7): passwords_mailer, reset, admin_panel, expires_in, intro, link_text, subject

### Community 107 - "Scaffold padrão do Inertia Rails nunca foi removido, e `root_url`/`root_path` dependiam dele sem documentar essa dependê"
Cohesion: 0.40
Nodes (5): Scaffold padrão do Inertia Rails nunca foi removido, e `root_url`/`root_path` dependiam dele sem documentar essa dependê, authentication, InertiaExampleController, sessions_spec, two_factors_controller

### Community 109 - "0001 - Registrar decisões de arquitetura em ADRs"
Cohesion: 0.33
Nodes (5): 0001 - Registrar decisões de arquitetura em ADRs, Consequências, Contexto, Decisão, Status

### Community 110 - "0004 - Clean Code, Clean Architecture e SOLID como baseline"
Cohesion: 0.33
Nodes (5): 0004 - Clean Code, Clean Architecture e SOLID como baseline, Consequências, Contexto, Decisão, Status

### Community 240 - "useTwoFactorAuthenticationNewForm.ts"
Cohesion: 0.39
Nodes (4): TwoFactorAuthenticationNewForm(), TwoFactorFormValues, twoFactorSchema, useTwoFactorAuthenticationNewForm()

## Knowledge Gaps
- **138 isolated node(s):** `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker`, `@playwright/mcp`, `ADR 0003: Fully custom admin, no page builder` (+133 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 773 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **146 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `frontend-conventions` connect `frontend-conventions` to `testing-and-tooling`, `ADR 0020 Dark mode class strategy`, `testing`, `ADR 0018 js-routes typed path helpers`, `code-structure`, `ADR 0026 FormField shared component`, `PanelLayout`, `accessibility`, `ADR 0028 - Acessibilidade como baseline obrigatório`, `PanelLayout.tsx`, `ADR 0025 Page prop types own file`?**
  _High betweenness centrality (0.332) - this node is a cross-community bridge._
- **What connects `ADR-0029`, `GITHUB_PERSONAL_ACCESS_TOKEN`, `docker` to the rest of the system?**
  _138 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `README.md` be split into smaller, more focused modules?**
  _Cohesion score 0.0547945205479452 - nodes in this community are weakly interconnected._
- **Why does `adminNavigation` connect `PanelLayout.tsx` to `frontend-conventions`?**
  _High betweenness centrality (0.315) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.09830866807610994 - nodes in this community are weakly interconnected._
- **Why does `backend-conventions` connect `backend-conventions` to `README.md`, `Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb``, `code-structure`, `ADR 0013 Admin auth and audit logging`, `ADR 0021 RBAC role and permission model`, `pt-BR`, `accessibility`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05176470588235294 - nodes in this community are weakly interconnected._