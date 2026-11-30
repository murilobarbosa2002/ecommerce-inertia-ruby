# 0050 - Galeria de design disponível também em produção

## Status

Aceito. Substitui a parte de `docs/adr/0049` que limitava a galeria a desenvolvimento e teste. O restante de `docs/adr/0049` (rota própria do painel, registro tipado, componentes reais, regra de manutenção) continua vigente.

## Contexto

`docs/adr/0049` decidiu que a galeria de design só existiria em desenvolvimento e teste, com a rota ausente em produção e o código fora do bundle. O motivo era evitar mais superfície em produção. Na prática, a galeria é a referência viva do sistema visual do painel e é útil também a quem mantém ou adapta o template (`docs/adapting-to-a-new-niche.md`) sem ter o ambiente de desenvolvimento rodando: conferir tokens, variantes e estados no próprio painel publicado.

A galeria só renderiza componentes e valores estáticos do front. Não lê dado da aplicação, não faz escrita e fica atrás do login e do 2FA do painel.

## Decisão

- A galeria existe em **todos os ambientes**, incluindo produção. A rota `GET /admin/design-system` é registrada sempre, sem condição de ambiente.
- **Acesso:** continua dentro do namespace do painel, exigindo admin autenticado com 2FA ativo. Não ganha permissão própria, por ser só leitura e não expor dado da aplicação.
- **Bundle:** o código da galeria é carregado sob demanda (`lazy`), num chunk à parte, que só baixa quando o admin abre a tela. Deixa de ser requisito mantê-lo fora do bundle de produção.
- **Menu:** a tela aparece no menu lateral, na seção "Referência".
- O que `docs/adr/0049` fixa sobre estrutura, conteúdo, regra de manutenção e teste de fumaça segue valendo. A verificação de "rota ausente em produção" deixa de existir.

## Consequências

- Qualquer admin com 2FA vê a galeria em produção; ela não revela nada além do que o próprio painel já mostra nas outras telas.
- Mais um chunk no build de produção, baixado só sob demanda; o custo para quem não abre a tela é zero.
- A regra de manutenção da galeria passa a valer também para o que vai a produção: um componente alterado sem atualizar a entrada deixa uma referência pública desatualizada.
- Se a galeria passar a exibir algo derivado de dado real, este ADR deve ser revisto.
