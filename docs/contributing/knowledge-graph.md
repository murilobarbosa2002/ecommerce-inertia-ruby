# Grafo de conhecimento (graphify)

Ver [`README.md`](README.md) para o índice completo e [`../adr/0043-graphify-knowledge-graph-versioned-in-repo.md`](../adr/0043-graphify-knowledge-graph-versioned-in-repo.md) para o porquê da ferramenta e do que é versionado. Instalação em [`../environment-setup.md`](../environment-setup.md), seção "graphify".

O repositório tem um grafo de conhecimento versionado em `graphify-out/`: `graph.json` (o grafo consultável) e `GRAPH_REPORT.md` (resumo legível — nós mais conectados, conexões entre áreas, pontos frágeis). Código, ADRs, bugs e convenções aparecem como nós ligados entre si.

## Antes de uma mudança não trivial: consulte o grafo

Use o grafo para descobrir o que a mudança atinge antes de ler arquivo por arquivo. **Agente de IA usa as ferramentas do MCP server `graphify`** (`docs/adr/0044`: `affected`, `query_graph`, `get_neighbors`, `shortest_path`, `get_node`, `god_nodes`) — mesmas consultas abaixo, sem montar comando de shell. No terminal (uso humano, ou se o MCP não estiver conectado):

```bash
graphify affected "app/frontend/components/shared/data-table/DataTable.tsx"  # o que depende desse arquivo (impacto)
graphify explain "AdminsController"                                       # o nó e as conexões dele
graphify path "AdminsController" "AuditEvent" --undirected                # como duas peças se ligam
graphify query "como funciona a expiração de sessão"                      # busca ampla por assunto
```

Nome que existe em mais de um arquivo (ex. `DataTable` é o componente, o `.types.ts` e o `.variants.ts`) faz o comando sair com código 3 e listar os candidatos — passe o caminho do arquivo ou o `id` do nó listado. `path` segue a direção das arestas por padrão; `--undirected` encontra ligações que passam por docs (ex. controller → bug → ADR → model).

O grafo aponta onde olhar; a confirmação é sempre no código/ADR em si. Em divergência, vale o código/ADR, e o grafo é regenerado.

## Depois da mudança: mantenha o grafo atualizado

- **Código** (`.rb`, `.ts`, `.tsx`, configs): automático. O `pre-commit` roda `graphify update . --force` e adiciona `graphify-out/graph.json` e `graphify-out/GRAPH_REPORT.md` ao próprio commit. Depois do update o hook roda `bin/graphify-sync-docs normalize` e `graphify cluster-only` (ver o item dos ADRs canônicos abaixo). Nada a fazer manualmente, só não remover esses arquivos do commit.
- **Docs e imagens** (ADR, `docs/bugs/`, `docs/contributing/`, `README.md`, etc.): manual, porque a extração usa LLM — antes de commitar a mudança de doc, rode o fluxo de `bin/graphify-sync-docs` (passo a passo na skill `graphify-docs-update`): `pending` lista o que mudou, `reuse` reaproveita a extração anterior quando a mudança não altera o conteúdo (ex. só um link trocado), o agent `graphify-extractor` extrai o resto em paralelo, e `merge` junta tudo ao grafo, poda o cache e reconstrói. Só os arquivos alterados são reprocessados; o resto vem do cache versionado em `graphify-out/cache/semantic/`. Commite junto o `cache/semantic/` e o `graph.json`/`GRAPH_REPORT.md` resultantes. (O `/graphify --update` genérico da skill global do graphify não poda o cache nem tira os nós antigos de um doc editado — use o fluxo do projeto.)
- **`graphify update` (CLI, o mesmo do `pre-commit`) nunca incorpora extração semântica nova** — ele reconstrói o código e preserva os nós semânticos que já estão no `graph.json`, mas não lê o que acabou de entrar em `cache/semantic/`. Por isso doc novo/alterado só aparece no grafo via `/graphify --update`, que junta a extração nova ao grafo existente. Gotcha real encontrado ao adotar a ferramenta: o ADR novo entrou no cache mas, depois de um `graphify update`, só aparecia no grafo como os títulos do markdown, sem nenhuma das conexões extraídas.
- **Editar um doc deixa a versão antiga dele no cache** (a chave é o hash do conteúdo). Entradas que não batem com nenhum arquivo atual são removidas com `prune_semantic_cache` do pacote `graphify.cache`, passando os hashes (`file_hash`) de todos os arquivos detectados — nunca só dos docs, porque nós semânticos atribuídos a um arquivo de código (ex. um bug que cita um spec) ficam guardados na chave desse arquivo.
- **Todo ADR tem um nó canônico `adrNNNN`, com rótulo `ADR NNNN - <título do H1>` e origem no próprio arquivo do ADR.** `bin/graphify-sync-docs normalize` garante isso (cria o que falta, corrige rótulo e origem a partir do arquivo e funde ids duplicados — `adr_NNNN`, `docref_adr_NNNN`, `doc_NNNN-...` — no canônico, redirecionando as arestas) e roda sozinho no `merge` e no `pre-commit`; `pending` falha, no CI também, se algum ADR estiver faltando, com rótulo divergente ou duplicado. Gotcha real (`docs/bugs/testing-and-tooling.md`): o `merge` mantém o rótulo de um nó que já existe, então rótulos em inglês ou só "ADR 0013" de extrações antigas nunca se corrigiam, 12 ADRs só existiam com ids duplicados, e o próprio `graphify update` recria `docref_adr_NNNN` a partir de menções "ADR-NNNN" nos docs.
- **`graphify-out/` fica fora de todo formatador/linter** (`.prettierignore`, `.markdownlint-cli2.jsonc`) — é saída gerada, nunca editada à mão, e o formato dela é o da ferramenta. Gotcha real: o `pre-commit` adiciona o grafo depois do lint-staged, então o lint local nunca o via, e só o CI reprovava (`prettier --check` no `graph.json`, markdownlint no `GRAPH_REPORT.md`).
- **O CI bloqueia PR com doc/imagem sem extração no grafo** (job `knowledge_graph` em `.github/workflows/ci.yml`, que roda `bin/graphify-sync-docs pending` — só confere o cache versionado, não chama IA). A versão do graphify é fixada no job igual à da máquina de desenvolvimento: atualizar o graphify localmente exige atualizar a versão do job no mesmo PR, porque o formato do cache pode mudar entre versões.
- **Sem graphify instalado**: o `pre-commit` avisa e segue. O próximo commit feito numa máquina com a ferramenta atualiza o grafo.

## O que o grafo não cobre

O grafo tem todos os ADRs, todas as docs e todo o código Ruby e TypeScript, mas tem duas lacunas conhecidas, por limitação da própria ferramenta. Não assuma que uma resposta do grafo inclui o que está abaixo — nesses casos, leia o arquivo direto.

- **Arquivos que o graphify não lê** (formato fora das listas fixas da ferramenta, sem opção de incluir extensões extras): as views `.erb` (`app/views/layouts/application.html.erb`, incluindo o script inline de tema, os templates de e-mail e `app/views/pwa/manifest.json.erb`), `Gemfile`, `Rakefile`, `Dockerfile`, `config.ru` e os hooks em `.husky/`. Vazios (`.keep`), exemplos (`.sample`) e credenciais ficam de fora de propósito.
- **Código entra só pela estrutura** (classes, métodos, imports, chamadas) — nenhum arquivo de código passa por extração semântica, só os docs e imagens. Por isso, **DSL do Rails não vira conexão**: associações (`has_many`, `belongs_to`), `validates`, `before_action` e o mapeamento de `config/routes.rb` para os controllers não aparecem no grafo. Ex.: `Role` tem `has_many :permissions`, mas no grafo não se liga a `Permission`. Chamada de método comum, sim (`RolesController#create` → `Role`).

## Conflito em `graph.json`

Dois PRs abertos ao mesmo tempo alteram `graph.json` e conflitam nele. Nunca resolva o conflito do JSON à mão: depois do rebase, regenere com `graphify update . --force` seguido de `bin/graphify-sync-docs normalize` e `graphify cluster-only .`, e commite o resultado.

## Visualização (local, não versionada)

`graphify update` gera `graphify-out/graph.html` (abre direto no navegador; no WSL, `explorer.exe "$(wslpath -w graphify-out/graph.html)"`). O vault do Obsidian (`graphify-out/obsidian/`) só é gerado por um `/graphify` completo. Ambos ficam fora do git.
