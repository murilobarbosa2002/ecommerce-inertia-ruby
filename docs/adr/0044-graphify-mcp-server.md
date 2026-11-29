# 0044 - graphify como MCP server do grafo de conhecimento

## Status

Aceito

## Contexto

`docs/adr/0043` adotou o grafo de conhecimento do graphify, versionado em `graphify-out/graph.json` e consultado por comandos de terminal (`graphify query`/`affected`/`explain`/`path`). Para um agente de IA, isso significa montar e rodar um comando de shell a cada consulta e ler a saída como texto livre — funciona, mas o grafo fica de fora das ferramentas que o agente enxerga nativamente (os MCP servers de `.mcp.json`, como Playwright, GitHub e Tidewave), o que torna menos provável que ele seja de fato consultado antes de cada mudança.

O pacote do graphify já traz um servidor MCP (`python3 -m graphify.serve`), atrás do extra opcional `graphifyy[mcp]`. Ele expõe o grafo como ferramentas tipadas — `query_graph`, `affected`, `get_node`, `get_neighbors`, `get_community`, `shortest_path`, `god_nodes`, `graph_stats`, `import_cycles`, entre outras — e relê o `graph.json` sozinho quando o arquivo muda (comparação de mtime e tamanho), sem precisar reiniciar.

## Decisão

O graphify entra em `.mcp.json` como MCP server via stdio:

```json
"graphify": {
  "command": "python3",
  "args": ["-m", "graphify.serve", "graphify-out/graph.json"]
}
```

- Instalação com o extra: `python3 -m pip install --user --break-system-packages "graphifyy[mcp]"` (`docs/environment-setup.md`).
- Para agente de IA, as ferramentas MCP passam a ser o caminho preferido de consulta ao grafo; os comandos de terminal continuam valendo como alternativa e para uso humano (`docs/contributing/knowledge-graph.md`).

## Consequências

- Superfície de risco mínima: o servidor só lê um arquivo local (`graph.json`) e responde por stdio — sem rede, sem acesso ao banco, sem executar código do projeto. Diferente do Tidewave (`docs/adr/0011`), não há equivalente a um `rails console` exposto.
- Recarga automática: como o `pre-commit` atualiza o `graph.json` a cada commit (`docs/adr/0043`), o MCP sempre serve o grafo do último commit, sem reinício da sessão.
- Máquina sem `graphifyy[mcp]` instalado fica com essa entrada de `.mcp.json` com conexão falha, sem travar o restante da sessão — mesmo comportamento já aceito para o Tidewave sem `bin/dev`.
- A entrada precisa ser habilitada por máquina (aprovação dos servidores de projeto do Claude Code, ou `enabledMcpjsonServers` em `.claude/settings.local.json`) e só aparece numa sessão nova.
