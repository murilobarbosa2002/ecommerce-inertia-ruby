# 0055 - Atalhos de teclado personalizados e guardados por conta

## Status

Aceito.

## Contexto

O desenho do painel (`DESIGN.md`, seção 12) prevê atalhos de teclado em sequência (`G` mais uma tecla leva a uma página, `N` mais uma tecla cria algo) e o card "Atalhos" do dashboard. Dois pontos estavam em aberto no plano de reformulação: onde guardar a preferência de desativar os atalhos (navegador ou conta) e se qualquer tela pode ser fixada no card, já que o catálogo só tinha ações de criação.

Atalho de uma tecla de caractere exige um jeito de desativar ou remapear (WCAG 2.1.4, `docs/contributing/accessibility.md`). O card já guardava por conta a lista de páginas escolhidas (`Admin#quick_action_keys`, `docs/adr/0030` e `PATCH /admin/quick_actions`), com o catálogo só no frontend.

## Decisão

- **Tudo é por conta.** A conta guarda as páginas fixadas no card (`quick_action_keys`), a tecla de cada uma (`shortcut_bindings`, JSON de página para sequência) e o interruptor geral (`keyboard_shortcuts_enabled`, ligado por padrão). A preferência acompanha a pessoa em qualquer aparelho; nada fica em `localStorage`.
- **Qualquer página do catálogo pode ser fixada.** O catálogo (`app/frontend/config/quickActions.ts`) passa a cobrir as telas do menu (painel, admins, papéis, auditoria, configurações da loja), o perfil e as criações (novo admin, novo papel). A galeria de design fica de fora, por ser referência de desenvolvimento. Cada item respeita a permissão que a página exige.
- **Prefixo fixo e uma tecla escolhida.** Páginas usam `G` mais uma tecla, criações usam `N` mais uma tecla; a tecla é uma letra ou um dígito. Não há atalho de uma tecla sozinha, o que evita conflito com leitor de tela, e a mesma letra pode existir nos dois prefixos (`G A` e `N A`). Cada item do catálogo tem uma tecla padrão (as do protótipo: `G D`, `G A`, `G P`, `G C`, `G U`, `N A`, `N P`).
- **A tecla pertence à página fixada.** Tirar a página do card tira a tecla dela; o backend descarta as teclas das páginas que não estão na lista salva.
- **O backend valida só o formato.** `Admin` exige a sequência `[gn] [a-z0-9]` (ou vazia, para "sem tecla"), nome de página no formato do catálogo, no máximo 30 páginas e nenhuma sequência repetida. O significado de cada página continua só no frontend; página desconhecida é inofensiva e ignorada.
- **Os atalhos são entregues a toda tela do painel** pela prop compartilhada `keyboard_shortcuts` (`enabled` e `bindings`), para o motor do teclado ler em qualquer página.
- **Entrega em dois PRs:** primeiro a preferência (colunas, endpoint, validações, catálogo, diálogo e card), depois o motor do teclado (registro das sequências, dica na tela e selos nos botões).

## Consequências

- A pessoa define quais páginas ficam no card e a tecla de cada uma, e pode desativar os atalhos de vez, o que atende a WCAG 2.1.4.
- Duas colunas novas em `admins` (`shortcut_bindings` e `keyboard_shortcuts_enabled`) e o endpoint do card passa a salvar tudo de uma vez.
- Sem as páginas padrão escolhidas, a conta vê as três ações que o card já mostrava (novo admin, novo papel, configurações da loja); as demais páginas só aparecem se forem fixadas.
- Adicionar uma página ao catálogo não exige mudança de backend, só uma tecla padrão que não repita a de outra página do mesmo prefixo.
- Se o catálogo ficar grande, o diálogo de configurar precisa de busca ou agrupamento.
