# 0062 - Rascunhos de papel guardados no servidor

## Status

Aceito. Segue o molde do `docs/adr/0060` (rascunhos de admin) para o editor de papel do `docs/adr/0061`.

## Contexto

O editor de papel (`docs/adr/0061`) perdia o que foi digitado se a pessoa saísse sem salvar. Como no cadastro de admin, o fluxo "alguém começa, outra pessoa termina" pede um rascunho fora do navegador e visível a quem administra papéis. Como o papel não tem segredo nem dado pessoal, não há o que excluir do rascunho, mas há duas regras próprias: o `owner` nunca é editado e a lista de permissões pode estar "intocada" ou "toda desmarcada".

## Decisão

- **O rascunho é uma linha da tabela `role_drafts`**: nome, lista de permissões (`bigint[]`) e motivo. `role_id` aponta para o papel existente (rascunho de **edição**) ou fica vazio (rascunho de **papel novo**); `author_id` é quem começou.
- **Lista de permissões nula quer dizer "ainda não mexeu"; vazia quer dizer "desmarcou todas".** Ao abrir, só o que o rascunho tem gravado vale por cima do papel salvo.
- **Um rascunho de edição por papel e um de papel novo por autor**, garantidos por índices únicos parciais; o servidor faz o upsert.
- **O `owner` não aceita rascunho de edição** (validação do modelo), coerente com a recusa do servidor em `docs/adr/0061`.
- **Mesmas regras de acesso e de gravação do `docs/adr/0060`:** quem tem `manage_roles` vê, continua e descarta qualquer rascunho; a gravação é automática 1,5 s depois da última tecla, por _partial reload_ da prop `draft`; um rascunho nunca altera o papel real, e salvar o papel (criar ou atualizar) remove o rascunho na mesma operação.
- **Autosave genérico:** `hooks/useDraftAutosave` recebe as rotas e o `baseline` e serve aos dois tipos de rascunho; o de admin virou uma camada fina sobre ele. A gravação do rascunho e o Descartar passam por `withoutGuard` para não disparar a pergunta de sair com alterações não salvas.
- **A lista de papéis ganha a aba "Rascunhos"** (com contagem), com Continuar e Descartar (com confirmação), e o papel com rascunho leva o selo "Rascunho". Continuar um rascunho de papel novo abre `?roles_open=new&draft=ID`.
- **Auditoria:** `role_draft_created`, `role_draft_discarded` e `role_draft_published`. Só a criação gera evento ao gravar; o `metadata` guarda o id do rascunho, "new" ou "edit" e o nome do papel (que sobrevive à exclusão do rascunho e do papel).
- Quando o papel é excluído, o rascunho de edição some junto (`on_delete: :cascade`); quando o autor é excluído, ele vira nulo (`on_delete: :nullify`).

## Consequências

- O que foi digitado no editor passa a existir no banco antes de ser salvo; por não haver dado pessoal nem segredo, nada é criptografado.
- Um editor concorrente pode sobrescrever o rascunho do outro (vale o último a gravar), como no `docs/adr/0060`.
- A tela de auditoria ganha três tipos de evento, com descrição própria para papel novo e para edição.
