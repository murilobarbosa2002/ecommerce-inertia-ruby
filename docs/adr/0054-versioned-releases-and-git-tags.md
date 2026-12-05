# 0054 - Releases versionadas com tag no Git e release no GitHub

## Status

Aceito. Substitui parte de `docs/adr/0052-app-version-from-package-json.md`: a regra de que as subidas de preview não ganham linha no índice do changelog.

## Contexto

`docs/adr/0016` fixou `CHANGELOG.md` como índice e `docs/changelog/` com um arquivo de detalhe por versão, mas, em mais de cem PRs, nenhuma versão foi fechada: todo o conteúdo acumulou em `docs/changelog/unreleased.md`, sem tag e sem release no GitHub. Esse arquivo ficou longo e sem a ordem em que as coisas aconteceram, e quem acompanha o projeto não tinha como apontar para "o que mudou da versão X para a Y".

Em paralelo, `docs/adr/0052` passou a mostrar a versão na barra superior e definiu que, durante a reformulação visual do painel, a versão sobe o menor a cada PR do plano (`0.10.0-preview` em diante), mas sem registrar essas subidas no índice. Com isso, o número exibido no painel não correspondia a nenhuma entrada do changelog.

## Decisão

- **Cada versão tem três coisas:** um arquivo `docs/changelog/vX.Y.Z-preview.md`, uma linha no índice de `CHANGELOG.md` (mais recente primeiro) e uma **tag** `vX.Y.Z-preview` no Git com uma **release no GitHub** de mesmo texto. **Todas as versões, de `0.1.0-preview` em diante, levam o sufixo `-preview`** e são marcadas como pré-lançamento no GitHub; a versão sem sufixo só existe quando a reformulação do painel estiver concluída e a release for fechada (`docs/adr/0052`).
- **Versionamento:** SemVer `0.x` até o lançamento estável. Durante a reformulação do painel (`docs/adr/0052`), **uma versão por PR do plano**, de `0.10.0-preview` em diante. Antes da reformulação, uma versão agrupa os PRs de um tema ou período.
- **A tag aponta para o commit de squash do último PR da versão**, de modo que ela representa o código exato daquela versão. A data da versão é a desse commit.
- **`docs/changelog/unreleased.md` acumula o que ainda não foi lançado**, nas seções Adicionado, Alterado, Corrigido e Segurança. Ao fechar uma versão, o conteúdo migra para o arquivo da versão e o `unreleased.md` volta a ficar vazio. Atualização de dependência por aviso de segurança entra em Segurança; manutenção sem efeito visível (tooling, docs, CI) entra, resumida, em Manutenção do arquivo da versão.
- **O histórico anterior foi organizado de forma retroativa** em `0.1.0-preview` a `0.9.0-preview`, agrupando os PRs #1 a #141 por tema e período, e `0.10.0-preview` a `0.16.0-preview`, uma por PR do plano de reformulação. As tags foram criadas nos commits correspondentes.
- **A versão do `package.json` é a fonte de tudo:** arquivo de changelog, tag e release derivam dela. `spec/docs/versions_spec.rb` reprova o CI se a versão do `package.json` não tiver arquivo em `docs/changelog/`, se o índice de `CHANGELOG.md` e os arquivos divergirem ou se existir arquivo de versão maior que a do `package.json`. A skill `release-version` conduz o fechamento (dentro do PR e depois do merge).
- **Fechar uma versão** atualiza o `package.json` quando a versão muda, cria o arquivo da versão, a linha do índice, a tag e a release (`gh release create vX.Y.Z-preview --target <commit> --prerelease`, que cria a tag sem passar pelo `pre-push`).

## Consequências

- Todo número de versão exibido no painel tem um arquivo de changelog, uma tag e uma release que o explicam.
- O índice de `CHANGELOG.md` cresce a cada versão, inclusive as de preview; é o custo de manter cada subida rastreável.
- A release pública avisa quem acompanha o repositório; por isso a criação de tag e release é uma ação de fechamento de versão, não de cada PR.
- Quando a reformulação do painel terminar, a política de versão do dia a dia (uma versão por PR, por tema ou por período) precisa ser decidida em ADR próprio.
