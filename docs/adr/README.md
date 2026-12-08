# Decisões de arquitetura (ADRs)

Registro das decisões de arquitetura e produto do projeto e do porquê de cada uma, no formato Nygard (Status / Contexto / Decisão / Consequências). Por que registrar decisões assim: [0001](0001-record-architecture-decisions.md).

- Uma decisão nova vira um ADR novo, com o próximo número livre — nunca reescreva um ADR antigo pra mudar a decisão. A única edição permitida num ADR existente é a linha de Status, quando um ADR novo o substitui (todo ou em parte).
- **Todo ADR novo ou com Status alterado ganha (ou atualiza) a linha correspondente nesta tabela no mesmo commit.** `spec/docs/indexes_spec.rb` falha se algum arquivo `NNNN-*.md` desta pasta não aparecer aqui, ou se uma linha apontar pra um arquivo que não existe.
- Como escrever um ADR: skill `create-adr` (`.claude/skills/create-adr/SKILL.md`).

| ADR | Decisão | Status |
| --- | --- | --- |
| [0001](0001-record-architecture-decisions.md) | Registrar decisões de arquitetura em ADRs | Aceito |
| [0002](0002-single-store-instance-not-multitenant.md) | Instância única configurável, não multi-tenant | Aceito |
| [0003](0003-fully-custom-admin-no-page-builder.md) | Admin/CMS 100% codado, sem gem de scaffolding e sem page builder | Aceito |
| [0004](0004-clean-architecture-solid-as-baseline.md) | Clean Code, Clean Architecture e SOLID como baseline | Aceito |
| [0005](0005-native-wsl-dev-environment.md) | Ambiente de desenvolvimento nativo no WSL (sem Docker) | Aceito |
| [0006](0006-open-source-mit-license.md) | Licença open source MIT | Aceito |
| [0007](0007-digital-products-only-scope.md) | Escopo: e-commerce de produtos digitais apenas | Aceito |
| [0008](0008-docker-allowed-for-auxiliary-tooling.md) | Docker permitido para ferramentas auxiliares, fora do ambiente de dev da aplicação | Aceito |
| [0009](0009-pnpm-as-node-package-manager.md) | pnpm como gerenciador de pacotes Node | Aceito |
| [0010](0010-security-practices-as-baseline.md) | Práticas de segurança como baseline obrigatório | Aceito |
| [0011](0011-tidewave-mcp-for-debugging.md) | Tidewave como MCP server de debugging em desenvolvimento | Aceito |
| [0012](0012-form-validation-and-ui-primitives-stack.md) | Zod, React Hook Form, Radix UI e tailwind-variants como stack de formulário/UI | Aceito |
| [0013](0013-admin-authentication-and-audit-logging.md) | Autenticação de admin e audit logging | Aceito |
| [0014](0014-i18n-default-locale-and-content-separation.md) | pt-BR como locale padrão e separação de conteúdo de I18n | Aceito |
| [0015](0015-bug-tracking-and-changelog-organization.md) | Organização de registro de bugs e changelog | Aceito; a parte de changelog foi substituída por [0016](0016-changelog-root-index-with-release-files.md) |
| [0016](0016-changelog-root-index-with-release-files.md) | Índice de changelog na raiz (`CHANGELOG.md`), conteúdo por release em `docs/changelog/` | Aceito; substitui a parte de changelog do 0015 |
| [0017](0017-motion-for-component-animations.md) | Motion para animações componentizadas no frontend | Aceito |
| [0018](0018-js-routes-typed-path-helpers.md) | js-routes para helpers de rota tipados no frontend | Aceito |
| [0019](0019-frontend-component-hierarchy-and-file-organization.md) | Hierarquia de componentes e organização de arquivo no frontend | Aceito |
| [0020](0020-dark-mode-class-strategy.md) | Tema claro/escuro via classe, não só `prefers-color-scheme` | Aceito |
| [0021](0021-rbac-role-and-permission-model.md) | Modelo de RBAC: Role com permissões configuráveis | Aceito |
| [0022](0022-test-environment-credentials-committed.md) | Credentials do ambiente de teste comitadas, separadas das de produção | Aceito |
| [0023](0023-require-two-factor-enforcement.md) | Aplicação real da obrigatoriedade do 2FA | Aceito; a liberação de `GET`/`HEAD` sem 2FA foi substituída por [0040](0040-require-two-factor-blocks-viewing-not-just-mutation.md) |
| [0024](0024-audit-event-actor-distinct-from-subject.md) | AuditEvent distingue quem agiu de quem é o evento | Aceito |
| [0025](0025-page-prop-types-own-file-and-page-only-composes.md) | Tipo de prop de página em arquivo próprio, página só compõe | Aceito |
| [0026](0026-form-field-shared-component.md) | Componente `FormField` pro trio label/input/erro repetido | Aceito |
| [0027](0027-icon-components-grouped-under-icons-folder.md) | Ícones agrupados em `components/shared/icons/` | Aceito; ícone novo vem do `lucide-react` ([0032](0032-lucide-react-as-icon-source.md)), a pasta `icons/` fica só pra SVG próprio |
| [0028](0028-accessibility-as-baseline.md) | Acessibilidade como baseline obrigatório | Aceito |
| [0029](0029-component-local-state-extracted-to-sibling-hook.md) | Estado local de componente com lógica não-trivial vai pra hook próprio | Aceito |
| [0030](0030-store-setting-singleton-with-active-storage-logo.md) | `StoreSetting` como singleton garantido no banco, com Active Storage pro logo | Aceito |
| [0031](0031-semantic-design-tokens-for-admin-panel.md) | Tokens de design semânticos para o painel admin | Aceito; a paleta, a escala e a lista de tokens foram substituídas por [0046](0046-admin-design-system-and-design-md.md); a arquitetura em duas camadas continua |
| [0032](0032-lucide-react-as-icon-source.md) | lucide-react como fonte de ícones da interface | Aceito |
| [0033](0033-compound-component-parts-nested-in-parent-folder.md) | Partes de componente composto ficam na pasta do componente pai | Aceito |
| [0034](0034-admin-shell-navigation-as-data-with-collapsible-sidebar.md) | Shell do painel admin: navegação como dado e sidebar recolhível | Aceito |
| [0035](0035-react-day-picker-exception-for-calendar.md) | react-day-picker como exceção ao primitivo-sempre-radix-ui pro calendário | Aceito |
| [0036](0036-admin-first-name-last-name-and-phone-fields.md) | Nome, sobrenome e celular na conta de admin | Aceito |
| [0037](0037-data-table-responsive-as-cards-and-drawer-on-mobile.md) | DataTable responsiva: tabela no desktop, cartões + Drawer no mobile | Aceito; a parte do desktop foi substituída pelo 0051 |
| [0038](0038-audit-events-screen-shared-event-type-module.md) | Tela de auditoria completa e módulo compartilhado de tipo de evento | Aceito (evoluído pelo [0063](0063-unified-audit-timeline-with-record-changes.md)) |
| [0039](0039-admin-session-expiration-and-remember-me.md) | Expiração de sessão do admin e "lembrar de mim" | Aceito |
| [0040](0040-require-two-factor-blocks-viewing-not-just-mutation.md) | Obrigatoriedade do 2FA passa a bloquear também visualização | Aceito; substitui parte do 0023 |
| [0041](0041-admin-account-deletion.md) | Exclusão de conta de admin | Aceito |
| [0042](0042-owner-role-always-has-every-permission.md) | Papel owner sempre tem toda permissão existente | Aceito |
| [0043](0043-graphify-knowledge-graph-versioned-in-repo.md) | Grafo de conhecimento do repositório com graphify, versionado no git | Aceito |
| [0044](0044-graphify-mcp-server.md) | graphify como MCP server do grafo de conhecimento | Aceito |
| [0045](0045-system-specs-for-browser-tests-playwright-mcp-for-verification.md) | System specs pros testes de navegador, Playwright MCP pra verificação | Aceito |
| [0046](0046-admin-design-system-and-design-md.md) | Sistema de design do painel admin e `DESIGN.md` como especificação | Aceito |
| [0047](0047-webgl-scene-background-with-custom-shader.md) | Fundo 3D do painel em WebGL2 com shader próprio | Aceito |
| [0048](0048-admin-access-and-error-screens-scoped-to-admin-panel.md) | Telas de acesso e de erro do painel são exclusivas do admin | Aceito |
| [0049](0049-design-system-gallery-as-dev-only-admin-route.md) | Galeria de design como rota própria do painel, só em desenvolvimento e teste | Aceito; a parte de ambiente foi substituída pelo 0050 |
| [0050](0050-design-system-gallery-available-in-production.md) | Galeria de design disponível também em produção | Aceito |
| [0051](0051-detail-drawer-on-desktop-in-data-table.md) | Drawer de detalhe também no desktop, em toda DataTable | Aceito |
| [0052](0052-app-version-from-package-json.md) | Versão da aplicação lida do package.json e exibida na barra superior | Aceito; a regra do índice de changelog foi substituída pelo 0054 |
| [0053](0053-persistent-panel-layout.md) | PanelLayout como layout persistente do Inertia | Aceito |
| [0054](0054-versioned-releases-and-git-tags.md) | Releases versionadas com tag no Git e release no GitHub | Aceito |
| [0055](0055-per-account-keyboard-shortcuts.md) | Atalhos de teclado personalizados e guardados por conta | Aceito |
| [0056](0056-own-command-palette-on-radix-dialog.md) | Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova | Aceito |
| [0057](0057-auth-screens-brand-3d-background-no-email.md) | Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página | Aceito |
| [0058](0058-admin-error-pages-rescue-from-and-exceptions-app.md) | Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto | Aceito |
| [0059](0059-admins-list-url-detail-and-unified-overlay-motion.md) | Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados | Aceito |
| [0060](0060-admin-drafts-stored-on-server.md) | Rascunhos de admin guardados no servidor, sem a senha | Aceito |
| [0061](0061-roles-inline-editor-and-immutable-owner-on-server.md) | Editor de papel dentro da lista e `owner` imutável no servidor | Aceito |
| [0062](0062-role-drafts-stored-on-server.md) | Rascunhos de papel guardados no servidor | Aceito |
| [0063](0063-unified-audit-timeline-with-record-changes.md) | Auditoria em linha do tempo unificada com as mudanças de registro | Aceito |
