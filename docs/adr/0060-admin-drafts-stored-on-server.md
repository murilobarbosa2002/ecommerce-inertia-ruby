# 0060 - Rascunhos de admin guardados no servidor, sem a senha

## Status

Aceito.

## Contexto

Os formulários de novo admin e de editar admin perdiam tudo se a pessoa saísse da tela sem salvar. Para o fluxo "alguém começa, outra pessoa termina" (um admin prepara o cadastro e quem tem a decisão final o completa) o rascunho precisa existir fora do navegador e ser visível a quem administra admins. Guardar só no navegador (`localStorage`) não atende: some em outro computador e ninguém mais o vê. Também era preciso decidir o que fazer com a senha, que é um segredo.

## Decisão

- **O rascunho é uma linha da tabela `admin_drafts`**, no servidor. Campos: nome, sobrenome, e-mail, celular, papel e motivo. `admin_id` aponta para o admin existente (rascunho de **edição**) ou fica vazio (rascunho de **novo admin**); `author_id` é quem começou.
- **A senha nunca é guardada**, nem a confirmação. O formulário de novo admin volta sem senha quando o rascunho é retomado.
- **O celular do rascunho é criptografado** (`encrypts :phone`), como no `Admin`.
- **Um rascunho de edição por admin e um de novo admin por autor**, garantidos por índices únicos parciais; o servidor faz o upsert, então gravar várias vezes atualiza a mesma linha.
- **A gravação é automática depois de uma pausa na digitação** (1,5 s), por um _partial reload_ do Inertia que só atualiza a prop `draft`, sem recarregar a tela. Só roda com o formulário alterado.
- **Quem tem `manage_admins` vê, continua e descarta qualquer rascunho.** Um rascunho nunca altera o admin real: ele só vira dado de verdade quando o formulário é salvo, e então o rascunho é removido na mesma operação.
- **No editar, a tela abre com o rascunho aplicado** e mostra um aviso com o autor e a hora; "Descartar rascunho" apaga o rascunho e volta aos dados salvos.
- **Os rascunhos aparecem na lista de admins:** selo "Rascunho" na linha do admin que tem um, e aba "Rascunhos" (com contagem) que lista os rascunhos, com Continuar e Descartar (com confirmação).
- **Auditoria:** três tipos de evento novos, `admin_draft_created`, `admin_draft_discarded` e `admin_draft_published`. Gravar de novo um rascunho que já existe não gera evento (seria um por pausa na digitação); o evento de criação guarda só o id e o tipo, nunca o conteúdo.
- Quando o admin ou o autor é excluído: o rascunho de edição some junto (`on_delete: :cascade`) e o autor vira nulo (`on_delete: :nullify`), mantendo o rascunho de novo admin.

## Consequências

- O que foi digitado num formulário de admin passa a existir no banco antes de ser salvo, incluindo e-mail e celular de uma pessoa que ainda não tem conta. Por isso o celular é criptografado e a senha nunca entra.
- Um rascunho de novo admin é compartilhado (qualquer `manage_admins` o continua), mas só um por autor: quem começa um segundo substitui o primeiro.
- A lista de admins tem duas formas de linha (admin e rascunho), diferenciadas por `admins.kind` nas props.
- Um editor concorrente pode sobrescrever o rascunho do outro (vale o último a gravar); não há mesclagem. Pode ser revisitado se o uso simultâneo virar comum.
