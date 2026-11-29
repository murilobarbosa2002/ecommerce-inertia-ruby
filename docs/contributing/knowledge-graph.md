# Grafo de conhecimento (graphify)

Ver [`../../CONTRIBUTING.md`](../../CONTRIBUTING.md) para o índice completo e [`../adr/0043-graphify-knowledge-graph-versioned-in-repo.md`](../adr/0043-graphify-knowledge-graph-versioned-in-repo.md) para o porquê da ferramenta e do que é versionado. Instalação em [`../environment-setup.md`](../environment-setup.md), seção "graphify".

O repositório tem um grafo de conhecimento versionado em `graphify-out/`: `graph.json` (o grafo consultável) e `GRAPH_REPORT.md` (resumo legível — nós mais conectados, conexões entre áreas, pontos frágeis). Código, ADRs, bugs e convenções aparecem como nós ligados entre si.

## Antes de uma mudança não trivial: consulte o grafo

Use o grafo para descobrir o que a mudança atinge antes de ler arquivo por arquivo:

```bash
graphify affected "app/frontend/components/shared/data-table/DataTable.tsx"  # o que depende desse arquivo (impacto)
graphify explain "AdminsController"                                       # o nó e as conexões dele
graphify path "AdminsController" "AuditEvent" --undirected                # como duas peças se ligam
graphify query "como funciona a expiração de sessão"                      # busca ampla por assunto
```

Nome que existe em mais de um arquivo (ex. `DataTable` é o componente, o `.types.ts` e o `.variants.ts`) faz o comando sair com código 3 e listar os candidatos — passe o caminho do arquivo ou o `id` do nó listado. `path` segue a direção das arestas por padrão; `--undirected` encontra ligações que passam por docs (ex. controller → bug → ADR → model).

O grafo aponta onde olhar; a confirmação é sempre no código/ADR em si. Em divergência, vale o código/ADR, e o grafo é regenerado.

## Depois da mudança: mantenha o grafo atualizado

- **Código** (`.rb`, `.ts`, `.tsx`, configs): automático. O `pre-commit` roda `graphify update . --force` e adiciona `graphify-out/graph.json` e `graphify-out/GRAPH_REPORT.md` ao próprio commit. Nada a fazer manualmente, só não remover esses arquivos do commit.
- **Docs e imagens** (ADR, `docs/bugs/`, `docs/contributing/`, `README.md`, etc.): manual, porque a extração usa LLM. Num assistente de IA com a skill do graphify, rode `/graphify --update` antes de commitar a mudança de doc — só os arquivos alterados são reprocessados, o resto vem do cache versionado em `graphify-out/cache/semantic/`. Commite junto o `cache/semantic/` novo e o `graph.json`/`GRAPH_REPORT.md` resultantes.
- **`graphify update` (CLI, o mesmo do `pre-commit`) nunca incorpora extração semântica nova** — ele reconstrói o código e preserva os nós semânticos que já estão no `graph.json`, mas não lê o que acabou de entrar em `cache/semantic/`. Por isso doc novo/alterado só aparece no grafo via `/graphify --update`, que junta a extração nova ao grafo existente. Gotcha real encontrado ao adotar a ferramenta: o ADR novo entrou no cache mas, depois de um `graphify update`, só aparecia no grafo como os títulos do markdown, sem nenhuma das conexões extraídas.
- **Editar um doc deixa a versão antiga dele no cache** (a chave é o hash do conteúdo). Entradas que não batem com nenhum arquivo atual são removidas com `prune_semantic_cache` do pacote `graphify.cache`, passando os hashes (`file_hash`) de todos os arquivos detectados — nunca só dos docs, porque nós semânticos atribuídos a um arquivo de código (ex. um bug que cita um spec) ficam guardados na chave desse arquivo.
- **`graphify-out/` fica fora de todo formatador/linter** (`.prettierignore`, `.markdownlint-cli2.jsonc`) — é saída gerada, nunca editada à mão, e o formato dela é o da ferramenta. Gotcha real: o `pre-commit` adiciona o grafo depois do lint-staged, então o lint local nunca o via, e só o CI reprovava (`prettier --check` no `graph.json`, markdownlint no `GRAPH_REPORT.md`).
- **Sem graphify instalado**: o `pre-commit` avisa e segue. O próximo commit feito numa máquina com a ferramenta atualiza o grafo.

## Conflito em `graph.json`

Dois PRs abertos ao mesmo tempo alteram `graph.json` e conflitam nele. Nunca resolva o conflito do JSON à mão: depois do rebase, regenere com `graphify update . --force` e commite o resultado.

## Visualização (local, não versionada)

`graphify update` gera `graphify-out/graph.html` (abre direto no navegador; no WSL, `explorer.exe "$(wslpath -w graphify-out/graph.html)"`). O vault do Obsidian (`graphify-out/obsidian/`) só é gerado por um `/graphify` completo. Ambos ficam fora do git.
