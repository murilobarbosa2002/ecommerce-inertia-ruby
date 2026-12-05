# 0056 - Paleta de comandos própria sobre o Radix Dialog, sem biblioteca nova

## Status

Aceito.

## Contexto

O desenho do painel (`DESIGN.md`, seção 12) prevê uma paleta de comandos aberta por `⌘K`/`Ctrl K` e pelo botão de busca da barra lateral. O Radix UI não tem um primitivo de paleta de comandos, e a decisão estava em aberto no plano de reformulação: adotar uma biblioteca (a `cmdk` é a mais usada e se apoia no próprio Radix Dialog), o que exigiria uma exceção documentada como a do `docs/adr/0035`, ou construir a paleta sobre os primitivos que o projeto já tem.

`docs/adr/0012` fixa que componente de UI com comportamento parte de um primitivo do `radix-ui` e que outra biblioteca headless só entra como exceção, caso a caso, quando o Radix não cobre o caso. A paleta é pequena (uns poucos grupos e itens vindos de um catálogo que o app já tem) e o padrão de acessibilidade de combobox com lista é conhecido e bem especificado.

## Decisão

- **A paleta é própria, sobre o `Dialog` do `radix-ui`, sem dependência nova.** O Radix cuida do diálogo (portal, foco preso, Esc, `aria-modal`). O campo de busca segue o padrão ARIA de combobox com lista: `role="combobox"` com `aria-controls`, `aria-expanded` e `aria-activedescendant`, lista `role="listbox"` com grupos (`role="group"`) e itens `role="option"` com `aria-selected`; o foco fica no campo e as setas, Início, Fim, Enter e Esc são tratados nele. Uma região `role="status"` anuncia a quantidade de resultados.
- **O conteúdo vem do catálogo de páginas** (`config/quickActions.ts`, `docs/adr/0055`), com a permissão que cada item já exige, mais a troca de tema. A ordem e os grupos ("Ir para" e "Ações") ficam em `config/commandPalette.ts`. A busca não diferencia acento nem maiúscula e exige todas as palavras digitadas.
- **Entrega em dois PRs.** O primeiro cobre páginas e ações e liga o botão de busca da barra lateral e o atalho `⌘K`. O segundo acrescenta a busca de registros (admins e papéis) no servidor, com a permissão de cada tipo de registro verificada no backend.
- **Estrutura de arquivos no padrão do projeto:** casca do diálogo, corpo, grupo e item, cada um no seu arquivo e pasta, com a lógica no hook `useCommandPaletteBody` e o estado de abertura e o atalho em `useCommandPaletteState`.

## Consequências

- Nenhuma dependência nova nem exceção a `docs/adr/0012`: se um dia o Radix ganhar um primitivo de paleta, a troca é só de implementação.
- O projeto passa a manter o teclado da paleta (setas com volta nas pontas, Início, Fim, Enter) e seus testes, e abre mão do filtro por pontuação difusa de uma biblioteca; a busca por palavras contidas basta enquanto a paleta tiver poucas dezenas de itens.
- Com muitos itens ou com resultados de servidor, o filtro e a ordenação precisam ser revistos, e a `cmdk` pode ser reavaliada em ADR próprio.
- Quando a paleta ganhar registros de admins e papéis (segundo PR), a permissão é verificada no servidor para cada tipo, nunca só escondida no frontend.
