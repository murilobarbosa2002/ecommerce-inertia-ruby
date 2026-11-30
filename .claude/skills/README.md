# Skills do projeto

Esta pasta guarda skills (`.claude/skills/*/SKILL.md`) específicas deste projeto.

- **`create-adr/`** — processo completo para criar ou atualizar um Architecture Decision Record (formato, numeração, e a exigência de ler todos os ADRs existentes antes de escrever um novo).
- **`close-step/`** — parte mecânica de fechar uma mudança já verificada: commit (com confirmação), PR com corpo detalhado, espera confiável do CI, merge, limpeza das branches e conferência final. Aponta pro `CLAUDE.md`/`pr-self-review` pras regras, sem repeti-las.
- **`browser-verification/`** — confirmar mudança de UI/comportamento no Chromium real (capturas nos dois temas e em várias larguras, foco, preferências do sistema) com os helpers de `spec/support/browser_helpers.rb`, sem tocar no banco de dev.
- **`graphify-docs-update/`** — manter a parte semântica do grafo de conhecimento em dia depois de mudar docs/imagens (`bin/graphify-sync-docs` + agent `graphify-extractor`), antes de commitar.
- **`pr-self-review/`** — checklist de autorrevisão de PR contra os padrões já fixados em `CONTRIBUTING.md` (arquitetura, segurança, convenção de teste, git/PR) — usada antes de qualquer PR, mesmo sem ser pedida.

Novas skills não são criadas antecipadamente "por si". Uma skill entra aqui quando existe um procedimento real e repetido a documentar — por exemplo, um passo a passo para "criar um novo tipo de página do CMS", seguindo os padrões arquiteturais fixados em `CONTRIBUTING.md` e em `docs/adr/`.

**Nome da pasta sempre em inglês** (`.claude/skills/<nome-em-ingles>/`), mesmo o conteúdo do `SKILL.md` sendo em português — mesma regra do resto do projeto (ver `CLAUDE.md`).
