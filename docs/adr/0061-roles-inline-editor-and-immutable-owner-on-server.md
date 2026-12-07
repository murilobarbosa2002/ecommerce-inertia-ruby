# 0061 - Editor de papel dentro da lista e `owner` imutável no servidor

## Status

Aceito. Complementa `docs/adr/0042` (o `owner` sempre tem toda permissão) e `docs/adr/0059` (detalhe na URL).

## Contexto

A tela de papéis tinha a lista em mestre-detalhe só de leitura (`docs/adr/0059` descreve o molde) e, em páginas separadas, os formulários de novo e de editar papel. Faltava editar e excluir dentro da própria lista, e a regra de que o `owner` não pode ser editado nem excluído existia só na interface (o botão Editar sumia), não no servidor: um `PATCH` ou um `DELETE` direto no `owner` passava. Como `permission_ids=` grava na hora num registro já salvo, uma edição recusada tarde demais já teria alterado as permissões.

## Decisão

- **A edição e a criação acontecem no painel de detalhe** (ao lado em telas largas, no `Drawer` no celular): nome, permissões em interruptores agrupados por área, motivo e a barra de salvar com "Alterações não salvas" e Descartar. As páginas Novo e Editar saem, junto com as rotas `new` e `edit`.
- **O editor de papel novo abre por `?roles_open=new`** (prop `creating`), na mesma URL da lista. Depois de criar ou salvar, o servidor redireciona para `?roles_open=<id>` e o papel fica aberto.
- **O `owner` é imutável no servidor.** `RolesController#update` e `#destroy` recusam o `owner` antes de tocar no registro (redirecionam com o alerta "O papel owner não pode ser alterado nem excluído"), e `Role` bloqueia a exclusão do `owner` por um `before_destroy` (`Role#owner?`). A interface mostra o `owner` com todas as permissões marcadas, selo "Imutável", sem campos e sem Excluir; os dados enviados ganham `immutable` por papel.
- **Papel comum pode ser excluído** por quem tem `manage_roles` (sem permissão nova), com motivo obrigatório num diálogo e registro na auditoria (PaperTrail). A exclusão continua barrada enquanto algum admin tiver o papel (`restrict_with_error`); a interface desabilita Excluir e explica quantos admins ainda o têm.
- **Sair com alterações não salvas pede confirmação**: `useUnsavedChangesGuard` registra um listener `before` do Inertia e o `beforeunload` do navegador enquanto o formulário está alterado, e dispensa a pergunta no envio do próprio formulário.

## Consequências

- A regra do `owner` vale para qualquer cliente (formulário, requisição direta, console da interface), não depende de a tela esconder um botão.
- O `owner` do banco deve ter toda permissão (`docs/adr/0042`); a tela mostra todas marcadas mesmo que o banco esteja defasado, e o servidor não deixa alterá-lo.
- Um papel que ainda tem admins não é excluído: a pessoa troca o papel dos admins antes. Isso evita admin sem papel (`belongs_to` obrigatório).
- Rascunhos de papel ficam para um PR próprio (mesmo molde do `docs/adr/0060`).
