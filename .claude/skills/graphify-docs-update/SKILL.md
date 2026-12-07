---
name: graphify-docs-update
description: Use esta skill sempre que um doc ou imagem do repositório mudar (ADR, docs/, README.md, CONTRIBUTING.md, CLAUDE.md, skills/agents) e antes de commitar essa mudança — mantém a parte semântica do grafo de conhecimento (graphify-out/) em dia, que o pre-commit não atualiza sozinho. Também quando `bin/graphify-sync-docs pending` listar algum arquivo.
---

# Atualizar o grafo depois de mudar docs (skill: graphify-docs-update)

O `pre-commit` atualiza o grafo do **código** sozinho. A parte de **docs e imagens** exige extração por IA e não é atualizada por ele — e o `graphify update` nunca incorpora extração semântica nova. Regra do projeto: nunca commitar mudança de doc com o grafo desatualizado (`CLAUDE.md`). O porquê e as pegadinhas estão em `docs/contributing/knowledge-graph.md`; leia antes da primeira vez.

## Passo 1 — o que precisa de extração

```bash
bin/graphify-sync-docs pending
```

Lista os docs/imagens sem extração em cache (os que mudaram) e sai com erro se houver algum — é o mesmo comando que o job `knowledge_graph` do CI roda pra bloquear o PR. Lista vazia: nada a fazer, pule pro passo 5.

## Passo 2 — reaproveitar o que não mudou de conteúdo

Se a mudança num arquivo não altera o que ele **diz** — só um link trocado, um caminho renomeado, uma formatação — reaproveite a extração da versão anterior em vez de pagar uma nova:

```bash
bin/graphify-sync-docs reuse docs/contributing/i18n.md docs/contributing/testing.md
```

Na dúvida se a mudança é semântica, extraia (passo 3). Reaproveitar uma mudança de conteúdo deixa o grafo desatualizado.

## Passo 3 — extrair o resto em paralelo

Rode `pending` de novo e divida o que sobrou em lotes de até ~6 docs (docs grandes como `frontend-conventions.md` ou `docs/bugs/*.md`: 2 a 3 por lote; cada imagem num lote próprio). Dispare **um agent `graphify-extractor` por lote, todos na mesma mensagem** (rodam em paralelo), cada um com a lista de arquivos e um caminho de saída próprio na pasta temporária da sessão (fora do repositório).

## Passo 4 — juntar ao grafo

```bash
bin/graphify-sync-docs merge <saida-1>.json <saida-2>.json ...
```

Grava os fragmentos no cache, poda entradas órfãs (versões antigas de docs editados), troca os nós antigos dos docs alterados pelos novos, roda `graphify update . --force` e `graphify cluster-only .`. Também roda `normalize` (ADRs canônicos, ver `docs/contributing/knowledge-graph.md`). Termina com erro se ainda sobrar doc sem extração — volte ao passo 3 pra eles.

## Passo 5 — conferir e commitar junto

- `bin/graphify-sync-docs pending` vazio.
- `bin/graphify-sync-docs pending` também confere os ADRs: nenhum faltando, rótulo igual ao H1 e sem id duplicado (`adr_NNNN`); se apontar problema, rode `bin/graphify-sync-docs normalize`.
- Um nó novo aparece onde deveria: `graphify explain "<rótulo>"` (ex. `graphify explain "ADR 0045"`). O `explain` procura pelo **rótulo**, não pelo id — e o id de um nó novo declarado por dois arquivos ao mesmo tempo pode ser prefixado pelo caminho no rebuild (ex. `skill_close_step` virou `claude_skills_close_step_skill_close_step`), mantendo as conexões dos dois arquivos no mesmo nó.
- No commit da mudança de doc entram junto `graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md` e o que mudou em `graphify-out/cache/semantic/`.
- Na mensagem de commit e na descrição do PR, diga quais arquivos foram extraídos e quais foram reaproveitados.
