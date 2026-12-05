---
name: release-version
description: Use esta skill em todo PR que fecha uma versão deste projeto (e, no fim do PR, para conferir se a versão precisa subir) — sobe a versão do package.json, cria docs/changelog/vX.Y.Z-preview.md com o conteúdo do unreleased.md, atualiza o índice do CHANGELOG.md e, depois do merge, cria a tag e a release no GitHub com base na versão do app. Cobre a regra de docs/adr/0054.
---

# Fechar uma versão (skill: release-version)

A versão é sempre a do `package.json` (`docs/adr/0052`): arquivo de changelog, tag e release derivam dela, nunca de um número digitado à mão. Regra e porquê: `docs/adr/0054`. Enquanto o projeto estiver em `-preview`, toda versão leva o sufixo e toda release é pré-lançamento.

## Quando usar

- **PR do plano de reformulação** (`docs/roadmap/admin-redesign-implementation-plan.md`): cada PR fecha a sua própria versão (`0.17.0-preview`, `0.18.0-preview`, e assim por diante).
- **PR que não é do plano** (correção, dependência, tooling): só escreve em `docs/changelog/unreleased.md`; a mudança entra na versão do próximo PR do plano, como aconteceu com o #148 e o #150 na `0.16.0-preview`.
- Dúvida se a versão deve subir: pergunte ao mantenedor; nunca decida sozinho.

## Passo 1 — dentro do PR, antes do commit

1. Leia a versão atual: `grep '"version"' package.json`. A nova é a próxima menor (`0.16.0-preview` → `0.17.0-preview`); altere o `package.json`.
2. Crie `docs/changelog/v<nova versão>.md` no formato dos arquivos existentes (título `# vX.Y.Z-preview: <tema>`, uma frase de resumo, **Data**, **PRs**, **Tag**, **Pré-lançamento**, depois as seções Adicionado, Alterado, Corrigido, Segurança e Manutenção, só as que tiverem conteúdo). O conteúdo vem do `docs/changelog/unreleased.md`: mova tudo para o arquivo da versão e deixe o `unreleased.md` só com os títulos das seções. O número do PR vem da regra de `close-step` (próximo número livre).
3. Acrescente a linha da versão no índice de `CHANGELOG.md`, logo abaixo de "Não lançado" (mais recente primeiro): `| [X.Y.Z-preview](docs/changelog/vX.Y.Z-preview.md) | <data> | #<PR> | <tema>: <resumo em minúscula> |`.
4. Rode `bundle exec rspec spec/docs`: `spec/docs/versions_spec.rb` reprova se a versão do `package.json` não tiver arquivo, se o índice e os arquivos divergirem ou se existir arquivo de versão maior que a do `package.json`.
5. O grafo de conhecimento muda junto (skill `graphify-docs-update`), e a mensagem de commit e a descrição do PR citam a versão.

## Passo 2 — depois do merge (ação pública, só com confirmação do mantenedor)

A tag e a release avisam quem acompanha o repositório: peça a confirmação antes. Com a `main` atualizada:

```bash
VERSION=$(node -p "require('./package.json').version")
COMMIT=$(git rev-parse HEAD)   # o commit de squash do PR da versão
gh release create "v$VERSION" --target "$COMMIT" --title "v$VERSION" \
  --notes-file "docs/changelog/v$VERSION.md" --prerelease
```

`gh release create` cria a tag no GitHub sem passar pelo `pre-push`. O `--target` exige o **SHA completo de 40 caracteres**: com o hash curto de 7 (`git log --oneline`) a API responde HTTP 422 (`target_commitish` inválido) e nada é criado. Confira com `gh release list` e `git fetch --tags && git tag`. Release criada com versão errada se corrige com `gh release delete` mais `git push --delete origin <tag>` (só com confirmação) e nova criação; nunca reaproveite a tag em outro commit.
