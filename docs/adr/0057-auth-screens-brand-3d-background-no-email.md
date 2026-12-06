# 0057 - Telas de acesso: marca da loja, fundo 3D e nenhum dado da conta na página

## Status

Aceito.

## Contexto

As telas de login, verificação em duas etapas, esqueci minha senha e nova senha são exclusivas do painel (`docs/adr/0048`) e ganharam o visual novo (`DESIGN.md`, seção 13). Três pontos estavam em aberto no plano de reformulação: se o nome e o logo da loja podem aparecer antes de a pessoa entrar, se essas telas usam o fundo 3D (a primeira carga roda em qualquer dispositivo, e o fundo custa GPU e bateria) e se o formulário de nova senha leva um campo de usuário oculto com o e-mail da conta, que os gerenciadores de senha pedem.

## Decisão

- **A marca da loja (nome e logo) aparece nas telas de acesso.** É dado público de `StoreSetting` e já chegava a essas telas pela prop compartilhada `store`; a tela passa a mostrá-lo acima do cartão, com a inicial do nome no lugar de um logo ausente ou que falhou ao carregar, e a etiqueta "Painel administrativo" com o aviso de acesso restrito.
- **As telas de acesso usam o fundo 3D Prisma** (`SceneBackground`, `docs/adr/0047`), com todos os fallbacks já definidos: sem WebGL2, com movimento reduzido, perda de contexto e aba oculta, a cena cai para o desenho estático em CSS. O custo de GPU e de bateria na primeira carga é aceito em troca de uma tela de acesso igual ao resto do painel.
- **Nenhuma tela de acesso recebe ou exibe o e-mail de uma conta.** A tela de nova senha, aberta pelo link assinado, não leva campo de usuário oculto: o e-mail não é enviado à página. A mensagem de erro de login e a resposta de "esqueci minha senha" continuam genéricas (`docs/adr/0013`).
- **O cartão de vidro não fica dentro de um elemento com `filter`.** Um ancestral com `filter` (como o `blur(0px)` que `StaggerItem effect="blur"` deixa ao terminar) vira raiz de backdrop e desliga o `backdrop-filter` do vidro filho; o cartão e a etiqueta entram com a animação simples, sem desfoque.

## Consequências

- Quem tem a loja configurada vê o nome e o logo antes do login, e quem a não configurou vê o nome padrão do projeto; nada de dado de cliente ou de conta aparece.
- A primeira carga das telas de acesso inclui o código do fundo 3D; quem não quer esse custo pode voltar ao fundo estático (`data-scene-static`) trocando a cena em `AuthLayout`, sem outra mudança.
- Gerenciadores de senha não associam a nova senha a uma conta pela tela de nova senha, porque ela não tem o campo de usuário; o preço é a privacidade do e-mail. Se isso incomodar na prática, a decisão volta para revisão em ADR próprio.
