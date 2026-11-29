# 0043 - Grafo de conhecimento do repositório com graphify, versionado no git

## Status

Aceito

## Contexto

O repositório já passa de 600 arquivos entre código (Ruby, TypeScript), ADRs, registro de bugs e convenções em `docs/contributing/`. Entender o impacto de uma mudança (quem usa um componente, que ADR fixou uma regra, que bug já aconteceu numa área) exige hoje reler muitos arquivos, tanto pra uma pessoa nova no projeto quanto pra um agente de IA, que paga em tokens cada arquivo lido.

O [graphify](https://pypi.org/project/graphifyy/) gera um grafo de conhecimento do repositório inteiro: análise estrutural (AST) do código, local, sem custo de API, e extração semântica de docs/imagens via LLM, com cada conexão marcada como `EXTRACTED`, `INFERRED` ou `AMBIGUOUS`. O resultado é um `graph.json` consultável (`graphify query`/`path`/`explain`/`affected`) e um relatório (`GRAPH_REPORT.md`) com os nós mais conectados, conexões entre áreas e pontos frágeis. No benchmark da própria ferramenta sobre este repositório, uma consulta ao grafo custa em média ~2 mil tokens contra ~198 mil de ler o corpus inteiro.

Duas alternativas foram consideradas para a saída: mantê-la só local (cada máquina gera o seu grafo) ou versioná-la. Só local obriga toda máquina nova a pagar de novo a extração semântica dos docs e deixa o grafo de cada pessoa num estado diferente. Versionar faz o grafo chegar junto com o código em qualquer clone, ao custo de crescimento do histórico e de conflito em `graph.json` entre PRs paralelos.

O comando `graphify hook install` não é usado: o projeto usa Husky (`core.hooksPath` aponta para `.husky/_`), e o hook do graphify seria instalado em `.git/hooks/`, que o git ignora nessa configuração.

## Decisão

- O graphify é a ferramenta de grafo de conhecimento do projeto. É opcional por máquina: quem não o tem instalado continua conseguindo commitar normalmente.
- **Versionado no git**: `graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md` e `graphify-out/cache/semantic/` (resultado da extração semântica, o único trecho que custa tokens pra refazer). **Fica local** (`.gitignore`): visualizações (`graph.html`, `obsidian/`), estado interno (`.graphify_*`), cache de AST (dependente da versão da ferramenta e regenerável em segundos, sem custo), manifesto e custo acumulado.
- **Atualização do código no `pre-commit`** (`.husky/pre-commit`, depois do lint-staged): roda `graphify update . --force` e adiciona `graph.json`/`GRAPH_REPORT.md` ao mesmo commit da mudança. `--force` porque remover código legitimamente encolhe o grafo, e a proteção contra encolhimento da ferramenta deixaria o grafo desatualizado em silêncio depois de uma refatoração. Falha do graphify nunca bloqueia o commit, só avisa.
- **Atualização de docs/imagens é manual** (`/graphify --update` num assistente de IA), porque exige LLM. Ela é incremental: só os arquivos alterados são reprocessados, o resto vem de `cache/semantic/`.
- O fluxo de uso (consultar antes de mudar, atualizar depois) fica em `docs/contributing/knowledge-graph.md`; a instalação, em `docs/environment-setup.md`.

## Consequências

- Todo commit fica uns 6 segundos mais lento em máquina com o graphify instalado (tempo medido do `graphify update` neste repositório).
- `graph.json` (~2 MB) muda a cada commit de código, então o histórico do git cresce mais rápido que antes. Se isso virar problema real (clone lento), a revisão natural é parar de versionar `graph.json` e manter só o cache semântico.
- Dois PRs abertos ao mesmo tempo conflitam em `graph.json`. A resolução é sempre regenerar (`graphify update . --force` depois do rebase), nunca resolver o conflito do JSON à mão.
- O grafo reflete a árvore de trabalho no momento do commit, não só o que está staged: um commit parcial com outras mudanças não commitadas gera um grafo levemente adiantado, corrigido no commit seguinte.
- Os nomes de comunidade do relatório são gerados automaticamente a cada atualização, a partir dos arquivos dominantes de cada grupo.
- O grafo é derivado, nunca fonte de verdade: em divergência entre o grafo e o código/ADR, vale o código/ADR, e o grafo é regenerado.
