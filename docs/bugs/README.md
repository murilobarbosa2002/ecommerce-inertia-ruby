# Registro de bugs

Registro completo e detalhado de todo bug real encontrado neste projeto, organizado por categoria. Ver `docs/adr/0015-bug-tracking-and-changelog-organization.md` para o porquê deste sistema existir e como ele se relaciona com `CONTRIBUTING.md` (lição curta e acionável, quando generaliza) e com ADRs/`docs/environment-setup.md` (decisão de arquitetura, pegadinha de ambiente).

**Leia este índice antes de qualquer trabalho não trivial.** O objetivo é não repetir um erro já catalogado aqui.

## Índice

| Data | Categoria | Título | Severidade | PR | Arquivo |
| --- | --- | --- | --- | --- | --- |
| 2026-11-03 | Testes e ferramentas | `*.test.tsx` dentro de `app/frontend/pages/` vazava pro build | Alta | #10 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-04 | I18n e validação | `rails-i18n` não traduz `password_too_long` | Baixa | #24 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-04 | I18n e validação | Coluna `:string` do Postgres sem limite de tamanho | Média | #24 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-04 | Testes e ferramentas | Rake task com `exit`/`abort` derrubava o RSpec | Alta | #24 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-04 | Autenticação | Unicidade de e-mail do admin não era case-insensitive | Média | #25 | [authentication.md](authentication.md) |
| 2026-11-04 | Estrutura de código | Namespace `Admin::` colidia com o model `Admin` | Média | #28 | [code-structure.md](code-structure.md) |
| 2026-11-04 | Testes e ferramentas | `rack-attack` é no-op por `:null_store` em teste | Alta | #28 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-04 | Testes e ferramentas | Todo Tree sem o binário `ripgrep` instalado | Baixa | #29 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-04 | Testes e ferramentas | Todo Tree configurado com chave errada | Baixa | #29 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-04 | Audit logging | Logout do admin não gerava evento de auditoria | Média | #30 | [audit-logging.md](audit-logging.md) |
| 2026-11-04 | Autenticação | Token de `generates_token_for` não-determinístico no teste | Média | #31 | [authentication.md](authentication.md) |
| 2026-11-04 | I18n e validação | Teste de tradução I18n tautológico com `I18n.t()` | Média | #31 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-04 | 2FA | Verificação de 2FA não checava bloqueio de conta | Crítica | #32 | [two-factor-authentication.md](two-factor-authentication.md) |
| 2026-11-04 | 2FA | Desativar 2FA com senha errada sem limite de tentativas | Alta | #32 | [two-factor-authentication.md](two-factor-authentication.md) |
| 2026-11-04 | 2FA | Revisitar setup do 2FA sobrescrevia o secret ativo | Alta | #32 | [two-factor-authentication.md](two-factor-authentication.md) |
| 2026-11-04 | 2FA | Código TOTP idêntico na mesma janela de 30s no teste | Baixa | #32 | [two-factor-authentication.md](two-factor-authentication.md) |
| 2026-11-04 | Audit logging | `login_failed` reusado entre login e reautenticação de 2FA | Média | #32 | [audit-logging.md](audit-logging.md) |
| 2026-11-04 | Audit logging | `login_succeeded` disparado antes do login terminar (2FA) | Média | #32 | [audit-logging.md](audit-logging.md) |
| 2026-11-04 | Infraestrutura | CI sem `RAILS_MASTER_KEY` pro job de teste | Alta | #33 | [infrastructure.md](infrastructure.md) |
| 2026-11-05 | Infraestrutura | CVEs do Rails 8.1.4 (um crítico) sinalizados pelo bundler-audit | Crítica | #36 | [infrastructure.md](infrastructure.md) |
| 2026-11-07 | Testes e ferramentas | `markdownlint` sinalizava falso positivo no template de `docs/bugs/` | Baixa | #37 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-07 | Audit logging | Exigir `change_reason` em todo update do `Admin` quebrava specs internos | Alta | #38 | [audit-logging.md](audit-logging.md) |
| 2026-11-07 | Audit logging | PaperTrail falhava com `Psych::DisallowedClass` ao reverter uma versão | Alta | #38 | [audit-logging.md](audit-logging.md) |
| 2026-11-07 | Estrutura de código | `namespace` com `as:` prefixa "admin_" antes do nome, quebrando helper | Alta | #39 | [code-structure.md](code-structure.md) |
| 2026-11-07 | Estrutura de código | `usePage().props.flash` sempre retornava `undefined` | Alta | #39 | [code-structure.md](code-structure.md) |
| 2026-11-07 | Testes e ferramentas | `@testing-library/react` não limpava o DOM entre exemplos | Média | #39 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-07 | Testes e ferramentas | `vi.mock` quebrava referenciando variável externa direto no factory | Baixa | #39 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-07 | Infraestrutura | Fonte do sistema ausente quebrava espaçamento entre palavras | Média | #39 | [infrastructure.md](infrastructure.md) |
| 2026-11-07 | Estrutura de código | Scaffold do Inertia Rails nunca removido, `root_url` dependia dele sem documentar | Média | #41 | [code-structure.md](code-structure.md) |
| 2026-11-07 | Infraestrutura | Gem de `:development` quebrava `bundle exec rspec` inteiro em `RAILS_ENV=test` | Alta | #42 | [infrastructure.md](infrastructure.md) |
| 2026-11-07 | Infraestrutura | Job `test` do CI não gerava `app/frontend/routes.js`, quebrando página que o importa | Alta | #42 | [infrastructure.md](infrastructure.md) |
| 2026-11-07 | Infraestrutura | Dado de bootstrap do RBAC só existia dentro de uma migration, nunca em `db/seeds.rb` | Alta | #45 | [infrastructure.md](infrastructure.md) |
| 2026-11-07 | Testes e ferramentas | `Rails.application.routes.append` num spec causava 404 inconsistente só em CI | Média | #45 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-09 | Estrutura de código | `PanelLayout` não exibia nenhum flash de notice/alert | Alta | #48 | [code-structure.md](code-structure.md) |
| 2026-11-09 | I18n e validação | Campo de quantidade de caracteres do gerador de senha não validava o valor digitado | Média | #48 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-09 | Estrutura de código | `Select` (Radix) avisava "changing from uncontrolled to controlled" por falta de `defaultValues` | Baixa | #48 | [code-structure.md](code-structure.md) |
| 2026-11-09 | Testes e ferramentas | `userEvent.setup()` substitui `navigator.clipboard` por um stub próprio | Média | #48 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-09 | Testes e ferramentas | `react/prop-types` aponta falso positivo quando `usePage().props` é desestruturado como `props` | Baixa | #48 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-09 | Infraestrutura | PR do Dependabot sempre falhava no job `test` por falta de `RAILS_MASTER_KEY` | Alta | #49 | [infrastructure.md](infrastructure.md) |
| 2026-11-09 | Audit logging | Trocar o papel de um admin não gerava nenhum registro de auditoria | Alta | #50 | [audit-logging.md](audit-logging.md) |
| 2026-11-09 | I18n e validação | Dois campos de "senha atual" na mesma página com o mesmo label | Baixa | #51 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-09 | I18n e validação | Trocar senha autenticado "passaria" sem trocar nada com um password em branco | Média | #51 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-09 | Estrutura de código | `request.get?` sozinho trata requisição HEAD como mutação | Baixa | #51 | [code-structure.md](code-structure.md) |
| 2026-11-09 | 2FA | QR code de configuração do 2FA não aparecia na tela | Alta | #51 | [two-factor-authentication.md](two-factor-authentication.md) |
| 2026-11-09 | I18n e validação | Atributos do model `Role` sem tradução pt-BR, erro de validação aparecia em inglês | Baixa | #52 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-09 | Audit logging | Revogar permissão de um papel não deixava rastro, e conceder perdia o motivo | Alta | #52 | [audit-logging.md](audit-logging.md) |
| 2026-11-09 | 2FA | Resetar o 2FA de outro admin não validava se o alvo já estava sem 2FA ativo | Baixa | #54 | [two-factor-authentication.md](two-factor-authentication.md) |
| 2026-11-09 | Acessibilidade | `<html>` sem atributo `lang` | Alta | #56 | [accessibility.md](accessibility.md) |
| 2026-11-09 | Acessibilidade | `Dialog` não associava a descrição via `aria-describedby` | Média | #56 | [accessibility.md](accessibility.md) |
| 2026-11-09 | Acessibilidade | Borda de campo inválido com contraste insuficiente (WCAG 1.4.11) | Média | #56 | [accessibility.md](accessibility.md) |
| 2026-11-09 | Acessibilidade | Opções do gerador de senha sem agrupamento semântico | Baixa | #56 | [accessibility.md](accessibility.md) |
| 2026-11-09 | Estrutura de código | Remoção do scaffold padrão (PR #41) não incluiu os assets estáticos | Baixa | #57 | [code-structure.md](code-structure.md) |
| 2026-11-10 | Infraestrutura | Job `test` travava indefinidamente instalando o Chromium, sem nenhum erro no log | Alta | #61 | [infrastructure.md](infrastructure.md) |
| 2026-11-10 | Estrutura de código | Comentário ERB com tag de saída aninhada vazava texto cru pro HTML, quebrando o script de tema | Alta | #62 | [code-structure.md](code-structure.md) |
| 2026-11-22 | Estrutura de código | Tooltip do botão de recolher/expandir a sidebar ficava preso na tela, ou reabria sozinho num flash | Média | #71 | [code-structure.md](code-structure.md) |
| 2026-11-22 | Estrutura de código | Nav da sidebar desenhava uma barra de rolagem horizontal nativa por um instante ao expandir o menu | Baixa | #71 | [code-structure.md](code-structure.md) |
| 2026-11-22 | Acessibilidade | `<label for>` apontando pro gatilho de um combobox sobrescrevia o nome acessível dele | Média | #72 | [accessibility.md](accessibility.md) |
| 2026-11-22 | Testes e ferramentas | Array vazio enviado via `router.reload` (Inertia, GET) nunca chegava nos params do Rails | Média | #72 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-22 | Testes e ferramentas | `params: { chave: [] }` chega no controller como `[""]`, não `[]` | Média | #72 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-22 | Infraestrutura | CVE crítico de execução remota de código no Ruby 4.0.9 (CVE-2026-132825) | Crítica | #66 | [infrastructure.md](infrastructure.md) |
| 2026-11-22 | Infraestrutura | Duas vulnerabilidades no `net-ssh` (dependência do Kamal) sinalizadas pelo `bundler-audit` | Alta | #66 | [infrastructure.md](infrastructure.md) |
| 2026-11-22 | Estrutura de código | `Avatar` com `delayMs` fixo fazia as iniciais demorarem pra aparecer sem foto | Baixa | #68 | [code-structure.md](code-structure.md) |
| 2026-11-22 | Estrutura de código | Linha divisória do drawer mobile parava antes do botão de fechar | Baixa | #69 | [code-structure.md](code-structure.md) |
| 2026-11-23 | Acessibilidade | Animações de entrada do dashboard ignoravam `prefers-reduced-motion` | Média | #76 | [accessibility.md](accessibility.md) |
| 2026-11-24 | Estrutura de código | Nome/sobrenome do admin logado nunca chegavam ao menu da conta nem ao avatar | Média | #80 | [code-structure.md](code-structure.md) |
| 2026-11-24 | Estrutura de código | Ordenação por nome (duas colunas) só aplicava a direção na segunda coluna | Média | #81 | [code-structure.md](code-structure.md) |
| 2026-11-24 | Estrutura de código | Drawer de detalhe (DataTable, mobile) repetia a primeira coluna como título e na lista | Baixa | #81 | [code-structure.md](code-structure.md) |
| 2026-11-24 | Estrutura de código | Cartão mobile da DataTable aninhava `<div>` dentro de `<p>` (HTML inválido) | Baixa | #81 | [code-structure.md](code-structure.md) |
| 2026-11-25 | Audit logging | `performed_by_admin` ficava sempre nulo em `password_verified`/`account_unlocked` | Média | #82 | [audit-logging.md](audit-logging.md) |
| 2026-11-25 | Testes e ferramentas | `window.matchMedia` ausente no jsdom quebrava qualquer teste que monta `Popover` | Alta | #82 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-25 | 2FA | Obrigatoriedade do 2FA não bloqueava visualização, só mutação | Alta | #94 | [two-factor-authentication.md](two-factor-authentication.md) |
| 2026-11-26 | I18n e validação | Novo `AuditEvent#event_type` ganhou ícone/tom/descrição mas não o rótulo do badge "Tipo" | Baixa | #97 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-29 | I18n e validação | Descrições das rake tasks de admin apareciam como "Translation missing" no `bin/rails -T` | Baixa | #117 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |
| 2026-11-29 | Estrutura de código | Busca da DataTable fazia uma requisição e empilhava uma entrada de histórico por tecla | Média | #116 | [code-structure.md](code-structure.md) |
| 2026-11-29 | Estrutura de código | E-mail longo no feed de atividade estourava a largura do Painel no celular | Média | #115 | [code-structure.md](code-structure.md) |
| 2026-11-29 | Testes e ferramentas | Throttle de login do Rack::Attack acumulava entre system specs e derrubava a suíte com "Retry later" | Média | #111 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-29 | Estrutura de código | Convenção afirmava que `PanelLayout`/`AuthLayout` persistem entre navegações, mas eles remontam a cada página | Média | #107 | [code-structure.md](code-structure.md) |
| 2026-11-30 | Testes e ferramentas | Chromium frio do CI estourava o `process_timeout` padrão de 10s do Ferrum | Média | #132 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-30 | Acessibilidade | Drawer de detalhe da tabela não devolvia o foco a quem o abriu | Média | #139 | [accessibility.md](accessibility.md) |
| 2026-11-30 | Estrutura de código | Id de entrada da galeria de design colidia com `#boot-screen` e cobria a página inteira | Baixa | #132 | [code-structure.md](code-structure.md) |
| 2026-11-30 | Testes e ferramentas | Teste da galeria de design estourava o limite de 5s só na suíte completa | Baixa | #128 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-11-30 | Estrutura de código | Barra de rolagem temática só valia em quatro contêineres e tinha regras mortas no Chromium | Baixa | #128 | [code-structure.md](code-structure.md) |
| 2026-11-30 | Acessibilidade | Borda de campo de formulário abaixo do contraste mínimo de 3:1 | Média | #120 | [accessibility.md](accessibility.md) |
| 2026-12-01 | Estrutura de código | Cartões do tema escuro usavam a sombra do tema claro (`--shadow-card` em `@theme`) | Baixa | #146 | [code-structure.md](code-structure.md) |
| 2026-12-05 | Testes e ferramentas | Specs do cursor falhavam na suíte completa: as flags do Chromium só valem na primeira sessão | Média | #155 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-06 | Testes e ferramentas | Login nos system specs estourava os 2s do Capybara quando a tela de acesso passou a rodar a cena WebGL | Alta | #157 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-06 | Testes e ferramentas | Spec de limite de requisições falhava só na suíte completa: o Rack::Attack conta por janela de relógio | Média | #158 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-06 | Testes e ferramentas | Specs de login feito à mão caíam no CI: só o helper `sign_in_as_admin` tinha o prazo largo | Média | #158 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-06 | Testes e ferramentas | Exemplo de CPU lenta estourava o timeout de 5s dos comandos do navegador | Baixa | #159 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-06 | Testes e ferramentas | System specs do CI estouravam o prazo do login por causa da cena WebGL em software | Baixa | #159 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-07 | Testes e ferramentas | Grafo com ADRs faltando, rótulos divergentes e ids duplicados | Média | #163 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-07 | Estrutura de código | Calendário do campo de data mudava de altura entre meses e o popover pulava de lado | Baixa | #162 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Estrutura de código | Tooltip não animava a saída e sumia de repente | Baixa | #164 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Estrutura de código | Ctrl+K era ignorado durante a animação de saída do diálogo | Baixa | #164 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Testes e ferramentas | Clique durante a animação de entrada errava o botão (spec instável só no CI) | Baixa | #170 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-07 | Estrutura de código | Rascunho gravado pelo autosave era reaplicado por cima do Descartar | Média | #170 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Estrutura de código | Lista de papéis estourava a largura a 320px | Baixa | #170 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Estrutura de código | Abrir um rascunho o regravava na hora, podendo chegar depois de Descartar | Média | #169 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Estrutura de código | Lista de papéis do formulário abria atrás dos cartões | Média | #169 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Estrutura de código | Formulário de editar admin ficava "não salvo" depois de Descartar | Baixa | #168 | [code-structure.md](code-structure.md) |
| 2026-12-07 | Testes e ferramentas | `find("body").send_keys` clicava no centro da página e desfazia o filtro do teste | Baixa | #161 | [testing-and-tooling.md](testing-and-tooling.md) |
| 2026-12-06 | I18n e validação | Filtro de período da atividade recente interpretava data e hora no fuso do servidor | Baixa | #160 | [i18n-and-data-validation.md](i18n-and-data-validation.md) |

## Categorias

- [authentication.md](authentication.md) — login, senha, sessão, bloqueio de conta, reset de senha.
- [two-factor-authentication.md](two-factor-authentication.md) — TOTP, códigos de recuperação, fluxo de verificação em duas etapas.
- [audit-logging.md](audit-logging.md) — `AuditEvent`, PaperTrail, precisão/cobertura de log de auditoria.
- [testing-and-tooling.md](testing-and-tooling.md) — RSpec, Vitest, CI, extensões de editor, ferramentas de desenvolvimento.
- [infrastructure.md](infrastructure.md) — banco de dados, cache, criptografia, variáveis de ambiente, deploy.
- [code-structure.md](code-structure.md) — organização de código, namespace, arquitetura, convenção de nomes.
- [i18n-and-data-validation.md](i18n-and-data-validation.md) — locale, tradução, validação de dado em fronteira de confiança.
- [accessibility.md](accessibility.md) — WCAG, ARIA, contraste, navegação por teclado, leitor de tela.

## Template de entrada

Toda entrada em um arquivo de categoria segue este formato:

```markdown
## Título curto do bug

- **Data:** AAAA-MM-DD
- **Severidade:** baixa | média | alta | crítica
- **PR:** #NN

### O que aconteceu

### Causa raiz

### Como foi encontrado

### Impacto

### Correção

### Verificação
```
