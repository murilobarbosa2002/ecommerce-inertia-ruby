# 0051 - Drawer de detalhe também no desktop, em toda DataTable

## Status

Aceito. Substitui a parte de `docs/adr/0037` que mantinha o desktop como tabela simples, sem detalhe da linha. O restante de `docs/adr/0037` (cartões e Drawer de baixo no mobile, `rowActions` por contexto, as duas representações no DOM) continua vigente.

## Contexto

`docs/adr/0037` definiu a `DataTable` com duas representações: tabela no desktop e cartões com um Drawer de baixo (bottom sheet) no mobile. O detalhe completo de uma linha só existia no mobile; no desktop, ver as colunas que não cabem exigia abrir a tela de edição.

O redesenho do painel (`docs/adr/0046`, `DESIGN.md`) define o padrão de lista como "tabela densa em cartão de vidro; clicar numa linha abre o **drawer de detalhe**, sem trocar de página", e o protótipo de referência faz isso em qualquer largura: um painel lateral de 400px, com fundo escurecido, em que o conteúdo entra em etapas. Isso muda o contrato da `DataTable`: ela deixa de ser, no desktop, só uma tabela.

Duas formas foram consideradas: um recurso opt-in por tela (uma prop que cada lista liga) ou um comportamento padrão de toda `DataTable`. O padrão uniforme foi escolhido porque o detalhe em drawer é o padrão de lista do sistema de design, e um recurso opt-in deixaria as telas sem ele inconsistentes entre si.

## Decisão

Toda `DataTable` abre o Drawer de detalhe ao clicar numa linha, em qualquer largura:

- **Desktop (`lg:` e acima):** o Drawer é um painel lateral de 400px, ancorado à direita, em vidro, que entra pela direita com mola (500ms, `cubic-bezier(.16,1,.3,1)`) e cujo conteúdo revela em etapas. Não há arrasto para fechar.
- **Mobile (abaixo de `lg`):** continua o Drawer de baixo com arrasto, como em `docs/adr/0037`.
- **Linha clicável:** a linha da tabela abre o detalhe ao clicar e por teclado (foco, Enter e espaço); cliques em controles dentro da linha (ações da linha, links, campos) não abrem o detalhe. A linha aberta fica destacada enquanto o Drawer está aberto.
- **Acessibilidade:** o Drawer continua um diálogo (foco preso, Esc, retorno do foco à linha); a linha anuncia que abre um diálogo.
- O contrato de dados da `DataTable` não muda: o detalhe usa as mesmas colunas (a primeira é o título) e `rowActions(row, "drawer")` no rodapé.

## Consequências

- As telas que já usam `DataTable` (Admins, Papéis, Auditoria) ganham o detalhe lateral no desktop sem mudar de código, e linhas que só mostravam dados passam a ser interativas.
- O Drawer ganha dois posicionamentos (lateral e de baixo) escolhidos por `useMediaQuery` no mesmo ponto de quebra (`lg`) que a tabela e os cartões já usam, em vez de uma terceira representação.
- Uma linha de tabela focável e clicável é um padrão menos óbvio para leitor de tela que um botão; por isso a linha declara que abre um diálogo, e as ações por linha continuam acessíveis como botões na própria linha e no rodapé do Drawer.
- Se alguma lista precisar de linha não interativa, a decisão deve ser revista (por exemplo, com uma prop que desligue o detalhe).
