# 0052 - Versão da aplicação lida do package.json e exibida na barra superior

## Status

Aceito. A regra de que as subidas de preview não ganham linha no índice foi substituída por `docs/adr/0054-versioned-releases-and-git-tags.md`. O resto continua vigente, sem mudança.

## Contexto

A barra superior do painel mostra a versão da aplicação (por exemplo `v0.10.0`), para quem opera o painel saber qual versão está no ar. O projeto não tinha uma fonte única de versão: o `CHANGELOG.md` e `docs/changelog/` descrevem as versões, mas nenhum arquivo de código carregava o número.

## Decisão

- A fonte única é o campo `version` do `package.json`, em SemVer (`docs/adr/0016`). É o campo que as ferramentas de release do ecossistema já atualizam (`pnpm version`).
- O Vite lê esse campo na configuração e o injeta no front como constante de build (`__APP_VERSION__`, via `define`). A constante é a mesma no build de produção, no servidor de desenvolvimento e nos testes.
- A barra superior mostra `v` + a versão formatada (`formatVersion`): `0.10.0-preview` aparece como `v0.10 preview`, e o patch só aparece quando não é zero. Não há prop compartilhada nem endpoint: o backend não precisa conhecer o número.
- **Durante a reformulação visual do painel** (`docs/roadmap/admin-redesign-implementation-plan.md`), a versão é de pré-lançamento: começa em `0.10.0-preview` e sobe o menor a cada PR do plano que for mergeado (`0.11.0-preview`, `0.12.0-preview`, e assim por diante). A versão sem o sufixo `-preview` só existe quando a reformulação inteira estiver concluída e a release for fechada.
- Subir a versão é parte do PR: atualizar o `version` do `package.json`. Fechar uma release (tirar o `-preview`) atualiza também `CHANGELOG.md` e o arquivo de `docs/changelog/` (`docs/adr/0016`); as subidas de preview não ganham linha no índice.

## Consequências

- Uma única edição muda a versão exibida; não há risco de o front e o backend divergirem, porque só o front a usa.
- O número vem do build: um build antigo continua mostrando a versão com que foi gerado, o que é o comportamento desejado.
- Se o backend passar a precisar da versão (por exemplo, em cabeçalho de resposta ou relatório de erro), este ADR deve ser revisto para uma fonte que os dois lados leiam.
