# Changelog

Índice de todas as mudanças notáveis deste projeto, versão a versão. O conteúdo detalhado de cada versão (o que foi adicionado/corrigido/alterado) vive em `docs/changelog/`, um arquivo por versão — este arquivo é só a tabela de navegação. Formato de conteúdo: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versionamento: [Semantic Versioning](https://semver.org/lang/pt-BR/), com versões `0.x` até o lançamento estável. Cada versão tem uma tag `vX.Y.Z` e uma release no GitHub com o mesmo texto do arquivo de detalhe. Ver `docs/adr/0016-changelog-root-index-with-release-files.md` para o porquê desta estrutura.

## Índice

| Versão | Data | PRs | Resumo |
| --- | --- | --- | --- |
| [Não lançado](docs/changelog/unreleased.md) | — | — | Mudanças desde a última versão |
| [0.34.0-preview](docs/changelog/v0.34.0-preview.md) | 2026-12-08 | #173 | auditoria em linha do tempo, com as mudanças de registro, o diff e o detalhe ao lado. |
| [0.33.0-preview](docs/changelog/v0.33.0-preview.md) | 2026-12-08 | #172 | rascunhos de papel: o editor grava sozinho, com aba Rascunhos na lista e selo no papel. |
| [0.32.0-preview](docs/changelog/v0.32.0-preview.md) | 2026-12-07 | #171 | papéis editados, criados e excluídos na própria lista, com o `owner` protegido também no servidor. |
| [0.31.0-preview](docs/changelog/v0.31.0-preview.md) | 2026-12-07 | #170 | lista de papéis com detalhe ao lado: permissões agrupadas, admins do papel e `owner` imutável. |
| [0.30.0-preview](docs/changelog/v0.30.0-preview.md) | 2026-12-07 | #169 | rascunhos de admin no servidor, com autosave, aba na lista e descartar; tabelas sem a coluna de três pontinhos. |
| [0.29.0-preview](docs/changelog/v0.29.0-preview.md) | 2026-12-07 | #168 | novo admin e editar admin em seções, com barra de salvar e a seção Segurança. |
| [0.28.0-preview](docs/changelog/v0.28.0-preview.md) | 2026-12-07 | #164 | lista de admins com busca, filtros, abas e detalhe, e efeitos de abrir e fechar em popovers, modais, menus, tooltips e troca de página. |
| [0.27.0-preview](docs/changelog/v0.27.0-preview.md) | 2026-12-07 | #162 | atividade recente com 6 eventos por página e paginação, e campo de data do design system no período personalizado. |
| [0.26.0-preview](docs/changelog/v0.26.0-preview.md) | 2026-12-07 | #161 | atividade recente igual ao protótipo: eventos em linha com a data em mono, filtros com 1 semana, 1 mês e datas personalizadas, e tipo em seleção múltipla. |
| [0.25.0-preview](docs/changelog/v0.25.0-preview.md) | 2026-12-06 | #160 | atividade recente do painel: filtros com "Hoje" e "Ontem", tipo de evento e intervalo, e vazio com "Limpar filtros". |
| [0.24.0-preview](docs/changelog/v0.24.0-preview.md) | 2026-12-06 | #159 | páginas 500 e sessão expirada: erro do servidor e token vencido em tela cheia, com o código do erro copiável. |
| [0.23.0-preview](docs/changelog/v0.23.0-preview.md) | 2026-12-06 | #158 | páginas 404 e 403: "não encontrado" e "sem permissão" no visual do painel, dentro do layout do painel. |
| [0.22.0-preview](docs/changelog/v0.22.0-preview.md) | 2026-12-05 | #157 | telas de acesso: login, verificação em duas etapas, esqueci minha senha e nova senha com o visual novo. |
| [0.21.0-preview](docs/changelog/v0.21.0-preview.md) | 2026-12-05 | #156 | busca de registros na paleta: admins e papéis achados pelo servidor, só para quem tem a permissão de cada tipo. |
| [0.20.0-preview](docs/changelog/v0.20.0-preview.md) | 2026-12-05 | #155 | paleta de comandos: ⌘K abre um diálogo com páginas e ações filtradas pela permissão da conta. |
| [0.19.0-preview](docs/changelog/v0.19.0-preview.md) | 2026-12-05 | #154 | atalhos de teclado: as teclas da conta funcionam em todo o painel, com dica da sequência e selo da tecla nos botões. |
| [0.18.0-preview](docs/changelog/v0.18.0-preview.md) | 2026-12-05 | #153 | atalhos por conta: páginas do card "Atalhos" e teclas escolhidas por cada conta, com interruptor geral. |
| [0.17.0-preview](docs/changelog/v0.17.0-preview.md) | 2026-12-05 | #152 | cursor personalizado: cursor de ponto e anel no painel admin, com os estados do desenho e todos os fallbacks. |
| [0.16.0-preview](docs/changelog/v0.16.0-preview.md) | 2026-12-05 | #148–#150 | Cabeçalho do Painel: saudação, data, logins com falha e botão de novo admin no cabeçalho do dashboard. |
| [0.15.0-preview](docs/changelog/v0.15.0-preview.md) | 2026-12-01 | #147 | Fundo 3D Prisma: fundo 3D em WebGL2 com todos os fallbacks. |
| [0.14.0-preview](docs/changelog/v0.14.0-preview.md) | 2026-12-01 | #146 | Fundo do painel e vidro: cena de fundo do painel em CSS, vidro na barra e cabeçalho como no protótipo. |
| [0.13.0-preview](docs/changelog/v0.13.0-preview.md) | 2026-12-01 | #145 | Layout persistente: menu lateral e barra superior permanecem entre as páginas. |
| [0.12.0-preview](docs/changelog/v0.12.0-preview.md) | 2026-11-30 | #144 | Fundo animado no cabeçalho: aurora, grão e fitas de luz no cabeçalho e ação condensada na barra. |
| [0.11.0-preview](docs/changelog/v0.11.0-preview.md) | 2026-11-30 | #143 | Cabeçalho de página: cabeçalho de página com três variantes. |
| [0.10.0-preview](docs/changelog/v0.10.0-preview.md) | 2026-11-30 | #142 | Barra superior com versão: primeira versão de pré-lançamento do redesign. |
| [0.9.0-preview](docs/changelog/v0.9.0-preview.md) | 2026-11-30 | #119–#141 | Galeria de design e componentes do redesign: especificação oficial do painel (`DESIGN.md`), a galeria de design e os componentes compartilhados do novo visual. |
| [0.8.0-preview](docs/changelog/v0.8.0-preview.md) | 2026-11-30 | #102–#118 | Acessibilidade e fechamento do painel admin: navegação por teclado, correções de celular e o fim do painel admin v1, com o grafo de conhecimento do projeto. |
| [0.7.0-preview](docs/changelog/v0.7.0-preview.md) | 2026-11-29 | #89–#101 | Acesso, sessão e entrada animada: telas de acesso em duas colunas, expiração de sessão, exclusão de admin e entrada animada nas telas. |
| [0.6.0-preview](docs/changelog/v0.6.0-preview.md) | 2026-11-25 | #72–#88 | Dashboard, auditoria completa e listas com busca: dashboard com números e atividade, nome do admin, busca e ordenação nas listas, log de auditoria e componentes de aviso. |
| [0.5.0-preview](docs/changelog/v0.5.0-preview.md) | 2026-11-22 | #62–#71 | Tokens de design e novo shell do painel: tokens semânticos com tema claro e escuro, primitivos de UI e o novo shell com menu lateral recolhível. |
| [0.4.0-preview](docs/changelog/v0.4.0-preview.md) | 2026-11-10 | #46–#61 | Painel de administração v1: layout do painel autenticado e as telas de admins, papéis, perfil, reset de 2FA e configurações da loja. |
| [0.3.0-preview](docs/changelog/v0.3.0-preview.md) | 2026-11-07 | #35, #37–#45 | Auditoria de alterações, telas de acesso e RBAC: histórico de alterações de registros, as primeiras telas reais do painel e o modelo de papéis e permissões. |
| [0.2.0-preview](docs/changelog/v0.2.0-preview.md) | 2026-11-05 | #25–#36 | Autenticação do admin: login, logout, reset de senha e autenticação de dois fatores, com limite de tentativas e auditoria de eventos. |
| [0.1.0-preview](docs/changelog/v0.1.0-preview.md) | 2026-11-03 | #1–#23 | Fundação do projeto e identidade do admin: ambiente, esqueleto da aplicação, qualidade (lint, testes, CI) e a conta de admin sem autocadastro. |
