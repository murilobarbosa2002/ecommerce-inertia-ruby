# 0063 - Auditoria em linha do tempo unificada com as mudanças de registro

## Status

Aceito. Evolui o `docs/adr/0038` (tela de auditoria completa): a lista em tabela dá lugar à linha do tempo com detalhe, e a consulta passa a unir duas fontes.

## Contexto

A tela de auditoria só mostrava os eventos de negócio (`AuditEvent`: login, bloqueio, rascunhos, etc.). O que mudou em cada registro (admin, papel, permissão de papel, configuração da loja) já era gravado pelo PaperTrail, com quem fez e o motivo, mas só aparecia no banco. Para investigar "quem mudou o quê" era preciso juntar as duas fontes à mão, e o detalhe de um evento (IP, navegador, antes e depois) não tinha onde aparecer.

## Decisão

- **Uma linha do tempo só, com as duas fontes.** `AuditTimeline::Search` une `audit_events` e `versions` (de `Admin`, `Role`, `RolePermission` e `StoreSetting`) com `UNION ALL`, ordena, conta e pagina no banco, e só depois carrega os registros da página, cada um da sua tabela. Substitui `AuditEvents::Search`.
- **Três tipos novos de entrada**, para as mudanças de registro: `record_created`, `record_updated` e `record_destroyed`. Entram nos mesmos filtros de tipo, usuário (`whodunnit` = `performed_by_admin`) e período, e na busca por texto.
- **`AuditTimeline::Presenter`** monta o resumo da linha e o detalhe. A entrada de registro leva entidade, ação, rótulo (e-mail do admin, nome do papel, chave da permissão), o motivo (`change_reason`) e, no detalhe, o diff campo a campo (`antes`/`depois`). Campos técnicos (`id`, `created_at`, `updated_at`) ficam fora; `role_id` e `permission_id` viram o nome do papel e a chave da permissão.
- **O celular nunca aparece com valor**, só "adicionado", "alterado" ou "removido" (ele é criptografado em repouso, `docs/adr/0010`, e o PaperTrail guardaria o texto cifrado). A máscara é feita no servidor: o valor não chega ao navegador.
- **Detalhe na URL:** `?audit_open=event-ID` ou `?audit_open=change-ID`. É um painel ao lado a partir de 1024 px e um Drawer abaixo disso. A mudança de registro só abre se o item for de um dos quatro tipos acompanhados; chave inválida volta sem detalhe.
- **IP e navegador só no detalhe** (o IP também na linha só quando o evento não tem quem fez). A tela inteira continua exigindo `view_audit_log`.
- Os parâmetros de URL seguem com o prefixo `audit_events_*`; a ordenação por coluna sai (a linha do tempo é sempre da mais nova para a mais antiga, ou o inverso pelo parâmetro `direction`).

## Consequências

- Quem investiga vê tudo na mesma ordem e abre o diff de qualquer mudança sem sair da tela.
- A contagem total é a soma das duas fontes; a paginação por `OFFSET` sobre a união é suficiente no volume de um painel de administração.
- Um tipo novo de registro acompanhado precisa entrar em `TRACKED_ITEM_TYPES`, e o campo sensível novo, na máscara do apresentador.
