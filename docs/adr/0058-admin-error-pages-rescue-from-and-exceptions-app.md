# 0058 - Páginas de erro do painel: `rescue_from` por tipo e `exceptions_app` para o resto

## Status

Aceito.

## Contexto

O painel não tinha página de erro própria: registro inexistente e endereço desconhecido caíam na página estática `public/404.html` (e na tela de depuração do Rails em desenvolvimento), a permissão negada redirecionava ao dashboard com um aviso, o erro 500 era o `public/500.html` e o token CSRF vencido virava uma resposta 422 estática que o Inertia mostraria num modal. O `DESIGN.md` (seção 14) prevê páginas de erro no visual do painel: 404 e 403 dentro do painel, e 500 e sessão expirada em tela cheia. O Inertia renderiza uma resposta Inertia válida mesmo com status 4xx ou 5xx.

## Decisão

- **Erros que passam por um controller do painel viram páginas do Inertia com o status HTTP de verdade, por `rescue_from` por tipo** em `AdminPanel::BaseController` (concern `AdminPanel::ErrorPages`): `ActiveRecord::RecordNotFound` vira a página 404. O 403 também deixa de redirecionar: `require_permission` renderiza a página 403 com a chave da permissão exigida.
- **O 403 mostra só a chave da permissão e vem antes de qualquer busca de registro.** A resposta é a mesma com ou sem o registro, então a página nunca revela se ele existe; nada de nome, e-mail ou motivo além da permissão.
- **Endereço desconhecido sob `/admin` cai numa rota que captura tudo** (a última do escopo, sem nome), que renderiza a página 404 pelo mesmo caminho. Ela herda a autenticação do painel: quem não está logado vai para o login e quem está sem 2FA vai para a configuração, e nenhum dos dois vê o 404.
- **404 e 403 entram no layout do painel (menu e barra); 500 e sessão expirada ficam em tela cheia**, porque podem ocorrer sem sessão ou com o painel quebrado. O 500, a sessão expirada (token CSRF vencido) e os erros que o Rails trata antes de chegar a um controller (`config.exceptions_app`) vêm no segundo PR.
- **Em produção nenhuma página de erro mostra detalhe técnico:** nem a classe da exceção, nem caminho de arquivo, nem backtrace; só o título, a explicação e, no 403, a permissão, e, no 500, o código do erro (o `request_id`, que também vai no log).
- **O título da página de erro recebe o foco**, e o layout persistente não rouba o foco quando a página já o pôs dentro do conteúdo.
- **Entrega em dois PRs:** primeiro o 404 e o 403 no painel; depois o 500 e a sessão expirada em tela cheia, com `exceptions_app` e o `request_id`.

## Consequências

- O aviso "Você não tem permissão pra acessar essa página" (flash) deixa de existir; os specs de permissão passam a conferir o status 403 e a página.
- O que o Rails trata antes de um controller continua na página estática até o segundo PR.
- Uma página nova só precisa de `require_permission` para ganhar o 403, e de `find` para ganhar o 404, sem tratamento próprio.
- Exceções inesperadas só ganham a página própria depois do segundo PR; até lá, em produção, o 500 segue sendo o `public/500.html`.
