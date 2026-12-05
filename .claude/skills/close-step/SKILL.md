---
name: close-step
description: Use esta skill pra fechar uma mudança já implementada e verificada neste projeto — da mensagem de commit até o merge e a limpeza das branches. Cobre só a parte mecânica (commit, PR, espera confiável do CI, merge, limpeza, conferência); as regras de processo vêm do CLAUDE.md e da skill pr-self-review, que esta skill não repete.
---

# Fechar uma etapa (skill: close-step)

Use quando a implementação já passou pelo fluxo obrigatório do `CLAUDE.md` (planejar → implementar → lint/teste → revisar) e pela skill `pr-self-review`. Esta skill não substitui nenhuma regra de lá — só executa, sem erro, a sequência mecânica que vem depois. Cada passo abaixo existe porque já falhou na prática.

## Passo 1 — antes do commit

1. Se algum doc/imagem mudou: `bin/graphify-sync-docs pending` precisa estar vazio (senão, skill `graphify-docs-update`).
2. Se o doc cita o número do PR (ex. entrada em `docs/bugs/`): confira o próximo número livre, que é compartilhado entre issues e PRs —

   ```bash
   gh api "repos/<dono>/<repo>/issues?state=all&per_page=1&sort=created&direction=desc" -q '.[0].number'
   ```

   O PR será esse número + 1. Nunca cite número antes de confirmar (`CONTRIBUTING.md`, Processo de PR).
3. Mostre a mensagem de commit completa ao mantenedor e espere a confirmação (`CLAUDE.md`). Commit em português, Commitizen, sem atribuição de IA.

## Passo 2 — commit e push

```bash
git add <arquivos da mudança> && git commit -F <arquivo com a mensagem>
git push -u origin <branch>
```

O `pre-push` roda a suíte completa. **Se ele barrar, investigue a falha — nunca pule o hook.** Falha que só aparece na suíte completa (e não no spec sozinho) costuma ser estado compartilhado entre testes; já aconteceu (`docs/bugs/testing-and-tooling.md`, throttle do Rack::Attack). A correção vira um commit próprio na mesma branch, com entrada em `docs/bugs/`.

## Passo 3 — PR

`gh pr create --base main --title "<mesmo título do commit>" --body-file <arquivo>`. Corpo detalhado o suficiente pra revisão de verdade (`CONTRIBUTING.md`, item 3), com estas seções quando se aplicarem:

- **Resumo** — o quê e por quê, em duas ou três linhas.
- **Arquivos** — todo arquivo relevante e o porquê.
- **Bug real / decisão encontrada no caminho** — o que não estava no pedido original.
- **Changelog** — a entrada adicionada, ou por que não há (tooling, docs internos).
- **Verificações** — comando e resultado de cada lint/teste/verificação no navegador.

## Passo 4 — esperar o CI de verdade

`gh pr checks <n> --watch` logo depois de criar o PR responde "no checks reported" antes de o CI registrar os checks. Espere os checks **aparecerem e terminarem**:

```bash
until gh pr checks <n> 2>/dev/null | grep -q "pass\|fail" \
  && ! gh pr checks <n> 2>/dev/null | grep -qE "pending|queued|in_progress"; do sleep 15; done
gh pr checks <n>; gh pr view <n> --json mergeStateStatus -q .mergeStateStatus
```

Só siga com tudo `pass` e estado `CLEAN`. Check falhando: leia o log (`gh run view <run> --log-failed`), corrija, e volte ao passo 2. Falha de infraestrutura (ex. navegador que não subiu a tempo, sem nenhuma asserção falhando): confirme rodando o mesmo spec localmente e reexecute só o job (`gh run rerun <run> --failed`).

## Passo 5 — merge e limpeza

```bash
gh pr merge <n> --squash
git checkout main && git pull --ff-only && git branch -D <branch>
git fetch --prune
git ls-remote --heads origin   # só main
git branch                     # só main
```

A branch remota é apagada pelo próprio repositório no merge (configuração "Automatically delete head branches"); pode levar alguns segundos pra sumir do `ls-remote`. Pra apagar várias branches remotas antigas de uma vez, `gh api -X DELETE repos/<dono>/<repo>/git/refs/heads/<branch>` — `git push --delete` dispara o `pre-push` (suíte inteira) por branch.

## Passo 6 — reportar

Relato final ao mantenedor com tudo que foi feito (`CLAUDE.md`): número do PR, o que entrou, bugs encontrados, resultado das verificações, e o que fica pra próxima etapa. Em trabalho de várias etapas, pare aqui e espere a confirmação antes de começar a próxima.

## Versão e release

Todo PR do plano de reformulação fecha uma versão: antes do commit, siga a skill `release-version` (sobe o `package.json`, cria `docs/changelog/vX.Y.Z-preview.md`, atualiza o índice) e, depois do merge, ela cria a tag e a release no GitHub com a confirmação do mantenedor (`docs/adr/0054`). PR fora do plano só escreve em `docs/changelog/unreleased.md`.
