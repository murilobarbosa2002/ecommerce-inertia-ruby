# 0059 - Lista de admins com detalhe na URL e efeitos de abrir e fechar unificados

## Status

Aceito.

## Contexto

A lista de admins precisava do desenho do protótipo: busca, filtros, abas com contagem, colunas de 2FA e último acesso, e um drawer de detalhe com a atividade recente da conta. No mesmo trabalho, popovers, modais, tooltip e menu estavam com animações diferentes entre si (alguns sem saída animada), e a troca de página do painel não tinha efeito.

## Decisão

- **Filtros, abas e busca rodam no servidor** (`Admins::Search`): papel e 2FA como listas separadas por vírgula, status (`active`, `blocked`, `no_two_factor`) e busca. A contagem das abas é sobre **todos** os admins, não sobre o resultado filtrado, para a pessoa ver o tamanho de cada grupo sem mudar de aba.
- **O admin aberto no drawer vive na URL (`?admins_open=ID`)**, para o detalhe poder ser compartilhado e sobreviver a recarregar. O `DataTable` ganhou modo controlado (`selectedRowKey`).
- **A atividade recente do admin só é carregada e exibida para quem tem `view_audit_log`:** a permissão é verificada no backend e o dado nem sai do servidor sem ela.
- **"Último acesso" é derivado do último `login_succeeded`** por admin, em uma consulta agrupada, sem coluna nova.
- **Todo popover, modal, paleta de comandos, menu e tooltip abrem e fecham pelo `BlurPop`; o fundo escurecido, pelo `BackdropFade`** (desfoque que cresce e some). A saída é sempre animada (`forceMount` no `Portal` e no `Content`).
- **A troca de página do painel anima só a entrada** (`PageTransition`, chaveado pelo componente Inertia): o Inertia troca o conteúdo antes de qualquer saída poder rodar, e segurar a página antiga exigiria mudar a navegação. Dentro de um cartão com paginação (Atalhos) a troca é direcional (`DirectionalSwap`).
- Reduced motion desliga deslocamento, escala e desfoque em todos esses efeitos.

## Consequências

- O mesmo efeito em toda superfície flutuante; mudar o visual é mexer num primitivo.
- O menu de itens deixa de usar `glass-surface` (superfície própria por tema, como o tooltip).
- Um diálogo fechando continua no DOM durante a saída; código que pergunta se há modal aberto precisa ignorar `data-state="closed"`.
- A saída animada da troca de página fica fora do escopo e pode virar uma decisão futura.
