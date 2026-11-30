# Convenções de código

Convenções do projeto organizadas por área, pra achar a regra certa sem ler um documento só gigante. Leia o(s) arquivo(s) da área que a mudança toca **antes** de implementar — não só depois, pra documentar. Processo de contribuição (fluxo de PR, git hooks, nome de branch): [`../../CONTRIBUTING.md`](../../CONTRIBUTING.md).

- [Estilo de código e arquitetura](code-style-and-architecture.md) — Clean Code/SOLID, nomes, valor mágico, namespace, comentários, tags de pendência (TODO/FIXME).
- [Backend (Ruby/Rails)](backend-conventions.md) — roteamento, PaperTrail/auditoria, `db/seeds.rb`, limites de coluna, gotcha de ERB.
- [Frontend (React/TypeScript)](frontend-conventions.md) — hierarquia de componente/arquivo, formulário/Radix, TypeScript, tema escuro e tokens (a especificação visual completa está em [`DESIGN.md`](../../DESIGN.md)), animação, React 19/hooks, `js-routes`, flash/Toast, ciclo de vida do layout.
- [Internacionalização (I18n)](i18n.md) — convenção de chave de tradução, backend e frontend.
- [Acessibilidade](accessibility.md) — checklist além do que o lint já cobre (foco, teclado, movimento reduzido, nome acessível).
- [Testes](testing.md) — convenção por tipo de teste, gotchas, comandos de verificação local.
- [Segurança](security.md) — prática de desenvolvimento (ver [`../../SECURITY.md`](../../SECURITY.md) para reportar uma vulnerabilidade).
- [Grafo de conhecimento (graphify)](knowledge-graph.md) — consultar o grafo antes de uma mudança não trivial, mantê-lo atualizado depois.

Arquivo novo nesta pasta entra nesta lista no mesmo commit — `spec/docs/indexes_spec.rb` falha se algum `.md` daqui não estiver listado. Quando uma convenção muda, um padrão novo é adotado ou um arquivo cresce demais, atualize os arquivos como parte do mesmo trabalho, nunca como tarefa à parte.
