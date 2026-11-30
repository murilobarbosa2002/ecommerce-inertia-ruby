# 0045 - System specs pros testes de navegador, Playwright MCP pra verificação

## Status

Aceito

## Contexto

`docs/contributing/testing.md` previa Playwright como ferramenta de testes de ponta a ponta, "quando houver fluxo de UI real para testar". Esse momento chegou, mas os fluxos de UI acabaram cobertos por **system specs** (RSpec + Capybara + Cuprite, num Chromium real): login com 2FA, navegação por teclado, responsividade, helpers de verificação (`spec/support/browser_helpers.rb`). A convenção ficou desalinhada da prática.

Ao mesmo tempo, o projeto já usa o **Playwright MCP** (`.mcp.json`) — uma ferramenta do agente de IA pra abrir o navegador, clicar e capturar telas durante o desenvolvimento. Ela não gera teste versionado nem roda no CI; só compartilha o motor de navegador com o framework Playwright Test.

Adotar o Playwright Test como camada de testes exigiria, além de uma segunda pilha de teste de navegador (TypeScript, fora do Rails), um jeito próprio de preparar dados e limpar o banco pra cada teste — endpoint ou task só de teste —, que os system specs não precisam: eles usam as factories e o banco de teste transacional do Rails direto.

Pra o Playwright MCP ser útil na verificação, ele precisa entrar no app de dev, e a conta do mantenedor tem senha pessoal e 2FA obrigatório (`docs/adr/0040`).

## Decisão

- **Testes de navegador versionados e rodados no CI são system specs** (Capybara + Cuprite), usando os helpers de `spec/support/browser_helpers.rb`. O Playwright Test não entra no projeto.
- **O Playwright MCP é a ferramenta de verificação interativa** no app de dev em execução: conferir uma tela, um fluxo ou um ajuste visual com os dados reais do banco de dev. Verificação com dados controlados e descartáveis (banco de teste) continua pelos helpers do Capybara, num spec descartável (skill `browser-verification`).
- **Conta de verificação própria no app de dev**, separada da conta do mantenedor: `bin/rails dev:verification_admin` cria ou atualiza `verificacao@example.com` (papel `owner`, 2FA ativo), gera uma senha nova a cada execução e imprime junto com o código 2FA atual; `bin/rails dev:verification_otp` imprime só o código atual, sem trocar a senha. As duas tasks recusam rodar fora de development.

## Consequências

- Uma única pilha de teste de navegador (RSpec), integrada às factories e ao banco de teste; nada a manter em paralelo em TypeScript.
- O agente consegue verificar o app de dev sem a senha do mantenedor e sem mexer na conta dele; as ações da conta de verificação aparecem com nome próprio na auditoria.
- A senha da conta de verificação só existe no banco de dev e na saída da task, nunca em arquivo versionado. Papel `owner` dá acesso a todas as telas — necessário pra verificar papéis, auditoria e configurações da loja —, aceitável por existir só em development.
- Se um dia o projeto precisar de testes de navegador fora do Rails (ex. testar o front isolado contra outro backend), o Playwright Test volta à mesa num ADR novo.
