---
version: 1.0
name: Painel admin
description: "Sistema de design do painel de administração: denso e técnico, escuro e claro de primeira classe, com um único acento violeta, superfícies em vidro sobre um fundo 3D sutil, tipografia Geist e movimento com intenção. Texto e bordas de campo passam WCAG nos dois temas, conferido por teste."

colors:
  dark:
    canvas: "#08090a"
    surface: "#0e0f11"
    surface-muted: "#131416"
    surface-strong: "#1a1b1e"
    line: "#1f2023"
    line-strong: "#2b2c31"
    field: "#686c76"
    fg: "#f2f3f5"
    fg-muted: "#a4a8b1"
    fg-subtle: "#9a9fa9"
    accent: "#6a5be6"
    accent-hover: "#5b4bd5"
    accent-fg: "#ffffff"
    accent-soft: "#1d1b33"
    accent-text: "#b1a8ff"
    focus-ring: "#8a7cf5"
    success-text: "#3fb86a"
    success-soft: "#15271d"
    success-solid: "#067647"
    warning-text: "#e0a93a"
    warning-soft: "#2b2517"
    danger-text: "#ec6a6a"
    danger-soft: "#2d1c1d"
    danger-solid: "#c93c3c"
  light:
    canvas: "#fafafa"
    surface: "#ffffff"
    surface-muted: "#f5f5f6"
    surface-strong: "#ececee"
    line: "#e6e6e9"
    line-strong: "#d4d4d9"
    field: "#7d808a"
    fg: "#111113"
    fg-muted: "#53555c"
    fg-subtle: "#5d616a"
    accent: "#5b4bd5"
    accent-hover: "#4a3bc0"
    accent-fg: "#ffffff"
    accent-soft: "#f0effb"
    accent-text: "#4a3bc0"
    focus-ring: "#5b4bd5"
    success-text: "#177a3c"
    success-soft: "#e8f2ec"
    success-solid: "#177a3c"
    warning-text: "#855a04"
    warning-soft: "#f3eee6"
    danger-text: "#bb3535"
    danger-soft: "#f9eded"
    danger-solid: "#bb3535"

typography:
  sans: "Geist, system-ui, sans-serif"
  mono: "Geist Mono, ui-monospace, monospace"
  body: { size: 13.5px, line-height: 1.5, letter-spacing: -0.005em, weight: 400 }
  page-title: { size: 26px, line-height: 1.15, letter-spacing: -0.02em, weight: 600 }
  hero-title: { size: 30px, line-height: 1.15, letter-spacing: -0.02em, weight: 600 }
  label-mono: { size: 11px, letter-spacing: 0.06em, weight: 500, transform: uppercase }
  metric: { size: 28px, line-height: 1.2, letter-spacing: -0.03em, weight: 500, family: mono, numerals: tabular }

rounded:
  control: 8px
  item: 7px
  card: 12px
  popover: 12px
  modal: 14px
  auth-card: 16px
  tile: 13px
  pill: 999px

spacing:
  unit: 4px
  page-padding: "24px 28px"
  section-gap: 14px
  header-padding: "22px"
---

# DESIGN.md: painel admin

Especificação oficial do visual e da interação do painel de administração. Toda tela e todo componente novo do painel segue este documento; mudar o sistema é mudar este arquivo (e o ADR correspondente) no mesmo trabalho.

Escopo: **somente o painel administrativo** (`/admin/...`), incluindo as telas de acesso dele (login, 2FA, recuperação de senha). O acesso dos clientes da loja será um fluxo separado, com identidade própria, e não reaproveita estes componentes.

O que ainda não tem implementação está em [`docs/roadmap/admin-redesign-pending-features.md`](docs/roadmap/admin-redesign-pending-features.md). Convenções de código continuam em [`docs/contributing/`](docs/contributing/README.md); decisões em [`docs/adr/`](docs/adr/README.md).

## 1. Direção

**Denso e técnico, premium sem ser decorativo.** A interface é de ferramenta de trabalho: informação em primeiro lugar, superfícies discretas, hierarquia por peso e tom, não por cor. O visual sofisticado vem de três coisas bem feitas: superfícies em vidro sobre um fundo 3D contido, números e rótulos técnicos em mono, e movimento curto e com mola.

Princípios, em ordem de prioridade:

1. **Legibilidade antes de efeito.** Nenhum efeito reduz o contraste de um texto. Contraste é medido sobre a cor composta (vidro sobre fundo), nunca só sobre o token.
2. **Um acento só.** O violeta aparece em foco, item ativo, ação principal e dado em destaque. Nunca como decoração solta.
3. **Escuro e claro de primeira classe.** Cada token, efeito e tela existe e foi conferido nos dois temas.
4. **Dado real ou nada.** Nenhuma tela exibe número, estado ou ação sem dado real por trás (ver a seção de pendências).
5. **Movimento com intenção.** Entra, responde, confirma; nunca anima por animar. Sempre respeita `prefers-reduced-motion`.
6. **Previsível.** O mesmo padrão resolve o mesmo problema em toda tela (lista, formulário, detalhe, erro).

## 2. Referências e o que foi aproveitado

As referências vêm de [awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/main/design-md). Esses arquivos descrevem **sites de marketing**, não painéis de produto; foram usados como vocabulário visual (superfície, borda, tipografia, acento), e a densidade de painel é decisão deste projeto.

| Referência | O que entrou | O que ficou de fora |
| --- | --- | --- |
| Linear | Superfícies em níveis, bordas finas (hairlines), acento lavanda usado com parcimônia, canvas quase preto. | Fonte própria (substituída por Geist). |
| Vercel | Geist e Geist Mono, rótulos técnicos em mono, rigor quase monocromático, gradiente como única decoração. | Ausência de cor de marca (o painel tem acento). |
| Stripe | Números tabulares, atmosfera em gradiente, sensação de produto financeiro. | Pesos leves (300) em texto pequeno. |
| Raycast | Elevação em tema escuro, paleta de comandos, brilho que segue o cursor. | Paleta quase sem cor. |
| Resend | Cartões sobre preto com bordas finas. | Marketing em tela cheia. |
| Supabase | Um único acento cromático em painel técnico denso. | Acento verde (conflitaria com o semântico de sucesso). |

Experimentos descartados: fundo de aurora em CSS e grade de pontos (genéricos), terreno topográfico em shader (pesado demais), "seda" e "fluxo" generativo (sem identidade). O fundo oficial é o **Prisma** (seção 8).

## 3. Cores

Cores vêm sempre de tokens semânticos em `app/frontend/styles/tokens.css`; nenhum componente usa cor fixa. Todo valor é hexadecimal de 6 dígitos (é o que o teste de contraste lê). Os tons suaves (`*-soft`) são o acento ou o estado a 9% a 16% sobre `surface`, já calculados como cor opaca.

### 3.1 Tokens

| Token | Uso | Escuro | Claro |
| --- | --- | --- | --- |
| `canvas` | Fundo da página (atrás do vidro) | `#08090a` | `#fafafa` |
| `surface` | Cartões e painéis | `#0e0f11` | `#ffffff` |
| `surface-muted` | Cabeçalho de tabela, botão secundário, hover | `#131416` | `#f5f5f6` |
| `surface-strong` | Item ativo, tag neutra, trilho | `#1a1b1e` | `#ececee` |
| `line` | Divisores decorativos | `#1f2023` | `#e6e6e9` |
| `line-strong` | Bordas de cartão e botão (**decorativas**, não identificam controle) | `#2b2c31` | `#d4d4d9` |
| `field` | **Borda de campo e de controle** (informativa, 3:1) | `#686c76` | `#7d808a` |
| `fg` | Texto principal | `#f2f3f5` | `#111113` |
| `fg-muted` | Texto secundário | `#a4a8b1` | `#53555c` |
| `fg-subtle` | Texto terciário e rótulos | `#9a9fa9` | `#5d616a` |
| `accent` | **Preenchimento com texto branco** (botão primário), indicador, brilho e ponto de marca | `#6a5be6` | `#5b4bd5` |
| `accent-hover` | Hover do preenchimento (mais escuro nos dois temas) | `#5b4bd5` | `#4a3bc0` |
| `accent-fg` | Texto sobre `accent`, `danger-solid` e `success-solid` | `#ffffff` | `#ffffff` |
| `accent-soft` | Fundo suave de acento (cor opaca, calculada sobre `surface`) | `#1d1b33` | `#f0effb` |
| `accent-text` | Texto e link em cor de acento | `#b1a8ff` | `#4a3bc0` |
| `focus-ring` | Anel de foco | `#8a7cf5` | `#5b4bd5` |
| `success-text` | Texto e ícone de sucesso | `#3fb86a` | `#177a3c` |
| `success-soft` | Fundo suave de sucesso | `#15271d` | `#e8f2ec` |
| `success-solid` | Preenchimento de sucesso com texto branco | `#067647` | `#177a3c` |
| `warning-text` | Texto e ícone de alerta | `#e0a93a` | `#855a04` |
| `warning-soft` | Fundo suave de alerta | `#2b2517` | `#f3eee6` |
| `danger-text` | Texto e ícone de perigo | `#ec6a6a` | `#bb3535` |
| `danger-soft` | Fundo suave de perigo | `#2d1c1d` | `#f9eded` |
| `danger-solid` | Botão destrutivo com texto branco | `#c93c3c` | `#bb3535` |

Regras:

- **`accent` é preenchimento com texto branco; `accent-text` é texto em cor de acento.** Branco sobre `accent` passa 4,5:1 nos dois temas porque o `accent` do tema escuro (`#6a5be6`) é mais profundo que o violeta usado só como brilho nos primeiros desenhos (`#7c6cf0`, 3,99:1 com branco, reprovado).
- No tema escuro o hover de um preenchimento é **mais escuro**, nunca mais claro (branco sobre o claro cai abaixo de 4,5:1). Vale `docs/adr/0031`.
- **Borda de campo e de controle usa `field`**, não `line-strong`: `line-strong` é decorativa e tem cerca de 1,4:1, abaixo do mínimo de 3:1 para identificar um controle (WCAG 1.4.11). O teste `fieldBorder.test.ts` falha se um controle de formulário usar `border-line-strong`.
- Estados (sucesso, alerta, perigo) nunca dependem só de cor: sempre acompanham ícone ou texto.
- O ciano `#38bdf8` existe apenas como segunda cor de gradiente e do feixe de luz; não é token de texto.
- Os tons de sombra são por tema (`--shadow-card` e `--shadow-popover` são redefinidos em `.dark`).

### 3.2 Contraste medido

Calculado com a fórmula WCAG a partir dos valores da tabela acima e conferido pelo teste `app/frontend/test/styles/tokens.test.ts`, que lê o `tokens.css` e falha se qualquer par cair abaixo do mínimo (4,5:1 para texto, 3:1 para borda de campo e indicador de interface). Mudar um valor sem manter o contraste quebra o teste.

#### Tema escuro

| Par | Cores | Razão | Mínimo |
| --- | --- | --- | --- |
| Texto principal sobre `surface` | `#f2f3f5` em `#0e0f11` | 17,27:1 | 4,5:1 |
| `fg-muted` sobre `surface` | `#a4a8b1` em `#0e0f11` | 8,05:1 | 4,5:1 |
| `fg-subtle` sobre `surface` | `#9a9fa9` em `#0e0f11` | 7,22:1 | 4,5:1 |
| `fg-subtle` sobre `surface-strong` | `#9a9fa9` em `#1a1b1e` | 6,48:1 | 4,5:1 |
| `accent-fg` sobre `accent` | `#ffffff` em `#6a5be6` | 4,94:1 | 4,5:1 |
| `accent-fg` sobre `accent-hover` | `#ffffff` em `#5b4bd5` | 6,15:1 | 4,5:1 |
| `accent-text` sobre `surface` | `#b1a8ff` em `#0e0f11` | 9,05:1 | 4,5:1 |
| `accent-text` sobre `accent-soft` | `#b1a8ff` em `#1d1b33` | 7,89:1 | 4,5:1 |
| `success-text` sobre `surface` | `#3fb86a` em `#0e0f11` | 7,56:1 | 4,5:1 |
| `success-text` sobre `success-soft` | `#3fb86a` em `#15271d` | 6,18:1 | 4,5:1 |
| `warning-text` sobre `surface` | `#e0a93a` em `#0e0f11` | 9,05:1 | 4,5:1 |
| `warning-text` sobre `warning-soft` | `#e0a93a` em `#2b2517` | 7,18:1 | 4,5:1 |
| `danger-text` sobre `surface` | `#ec6a6a` em `#0e0f11` | 6,24:1 | 4,5:1 |
| `danger-text` sobre `danger-soft` | `#ec6a6a` em `#2d1c1d` | 5,28:1 | 4,5:1 |
| `accent-fg` sobre `danger-solid` | `#ffffff` em `#c93c3c` | 5,01:1 | 4,5:1 |
| `accent-fg` sobre `success-solid` | `#ffffff` em `#067647` | 5,69:1 | 4,5:1 |
| `field` sobre `surface` | `#686c76` em `#0e0f11` | 3,65:1 | 3:1 |
| `field` sobre `surface-muted` | `#686c76` em `#131416` | 3,51:1 | 3:1 |
| `focus-ring` sobre `canvas` | `#8a7cf5` em `#08090a` | 5,96:1 | 3:1 |
| `focus-ring` sobre `surface-strong` | `#8a7cf5` em `#1a1b1e` | 5,15:1 | 3:1 |
| `accent` (indicador) sobre `canvas` | `#6a5be6` em `#08090a` | 4,03:1 | 3:1 |

#### Tema claro

| Par | Cores | Razão | Mínimo |
| --- | --- | --- | --- |
| Texto principal sobre `surface` | `#111113` em `#ffffff` | 18,86:1 | 4,5:1 |
| `fg-muted` sobre `surface` | `#53555c` em `#ffffff` | 7,44:1 | 4,5:1 |
| `fg-subtle` sobre `surface` | `#5d616a` em `#ffffff` | 6,21:1 | 4,5:1 |
| `fg-subtle` sobre `surface-strong` | `#5d616a` em `#ececee` | 5,26:1 | 4,5:1 |
| `accent-fg` sobre `accent` | `#ffffff` em `#5b4bd5` | 6,15:1 | 4,5:1 |
| `accent-fg` sobre `accent-hover` | `#ffffff` em `#4a3bc0` | 7,84:1 | 4,5:1 |
| `accent-text` sobre `surface` | `#4a3bc0` em `#ffffff` | 7,84:1 | 4,5:1 |
| `accent-text` sobre `accent-soft` | `#4a3bc0` em `#f0effb` | 6,89:1 | 4,5:1 |
| `success-text` sobre `surface` | `#177a3c` em `#ffffff` | 5,40:1 | 4,5:1 |
| `success-text` sobre `success-soft` | `#177a3c` em `#e8f2ec` | 4,72:1 | 4,5:1 |
| `warning-text` sobre `surface` | `#855a04` em `#ffffff` | 6,07:1 | 4,5:1 |
| `warning-text` sobre `warning-soft` | `#855a04` em `#f3eee6` | 5,25:1 | 4,5:1 |
| `danger-text` sobre `surface` | `#bb3535` em `#ffffff` | 5,72:1 | 4,5:1 |
| `danger-text` sobre `danger-soft` | `#bb3535` em `#f9eded` | 5,00:1 | 4,5:1 |
| `accent-fg` sobre `danger-solid` | `#ffffff` em `#bb3535` | 5,72:1 | 4,5:1 |
| `accent-fg` sobre `success-solid` | `#ffffff` em `#177a3c` | 5,40:1 | 4,5:1 |
| `field` sobre `surface` | `#7d808a` em `#ffffff` | 3,94:1 | 3:1 |
| `field` sobre `surface-muted` | `#7d808a` em `#f5f5f6` | 3,62:1 | 3:1 |
| `focus-ring` sobre `canvas` | `#5b4bd5` em `#fafafa` | 5,90:1 | 3:1 |
| `focus-ring` sobre `surface-strong` | `#5b4bd5` em `#ececee` | 5,22:1 | 3:1 |
| `accent` (indicador) sobre `canvas` | `#5b4bd5` em `#fafafa` | 5,90:1 | 3:1 |

Superfícies de vidro (seção 6) mudam o fundo real atrás do texto. A conta acima vale para a cor de superfície opaca de fallback; o teste de tokens deve conferir também o pior caso do fundo animado. Onde não houver `backdrop-filter`, a superfície usa a cor sólida.

## 4. Tipografia

- **Geist** para interface e **Geist Mono** para tudo que é técnico: identificadores, chaves de permissão, IPs, horários, números, rótulos de coluna, atalhos de teclado.
- As fontes são **hospedadas pelo projeto** (nunca carregadas de CDN), conforme `docs/contributing/frontend-conventions.md`. A troca da Inter pela Geist está registrada em `docs/adr/0046` e feita (PR-01 do plano).
- Números em métricas, tabelas e contadores usam algarismos tabulares (`font-feature-settings: "tnum"`) para alinhar.

| Papel | Tamanho / linha | Peso | Observação |
| --- | --- | --- | --- |
| Corpo | 13,5px / 1,5 | 400 | `letter-spacing: -0.005em` |
| Título de página | 26px / 1,15 | 600 | `-0.02em`, degradê vertical sutil de `fg` para `fg-muted` |
| Título do hero (dashboard) | 30px / 1,15 | 600 | idem |
| Título de seção de formulário | 15px | 500 | |
| Valor de métrica | 28px / 1,2, mono | 500 | `-0.03em`, tabular |
| Rótulo técnico (mono) | 11px | 500 | maiúsculas, `0.06em`; cabeçalho de coluna, grupo de menu, eyebrow |
| Texto de apoio / dica | 12,5px | 400 | `fg-subtle` |
| Código inline | 12,5px, mono | 500 | |

O título nunca é só decorativo: o texto de ação e de erro usa sempre corpo ou título reais, mesmo quando há um numeral gigante decorativo (`aria-hidden`).

## 5. Espaço, medidas e layout

Escala base de 4px. Medidas fixas:

| Elemento | Medida |
| --- | --- |
| Barra superior | 48px, fixa, vidro |
| Sidebar | 244px; recolhida 60px |
| Largura máxima do conteúdo | 1280px |
| Respiro da página | 24px vertical, 28px horizontal (16px no celular) |
| Espaço entre blocos | 14px (18px após o cabeçalho de página) |
| Altura de controle | 32px (botão, chip, busca, item de menu); 34px (campo de formulário); 40px (botão de largura total nas telas de acesso) |
| Linha de tabela | 48px; cabeçalho de coluna 9px de respiro vertical |
| Aba | 42px |
| Seção de formulário | grade de 240px (título e explicação) + 1fr, espaço 28px, respiro 22px 24px |
| Drawer de detalhe | 400px, entra pela direita |
| Modal | até 440px; paleta de comandos até 560px; popover de 240px a 340px |

### Estrutura do painel

- **Sidebar:** seletor de loja (nome), busca com `⌘K`, grupos com rótulo mono, itens com contador, usuário no rodapé (abre menu com Perfil, Configurar 2FA, Sair). Item ativo = pílula que **desliza** entre itens, com barra de acento à esquerda. Recolhível para só ícones, com a escolha persistida.
- **Barra superior:** botão de recolher, breadcrumb com `/` como separador (no celular só a página atual), selo de versão da aplicação com o ponto verde pulsando (`v0.10 preview`, do `package.json`, `docs/adr/0052`), tema e, quando o cabeçalho de página rola para fora, a **ação principal** da tela.
- **Conteúdo:** `PageHeader` e, abaixo, o corpo da tela. Nenhuma tela repete o título na barra superior.
- **Responsivo:** de 320px a telas largas, sem rolagem horizontal. Abaixo de 900px a sidebar vira navegação móvel, as grades colapsam para uma coluna e a tabela vira cartões (`docs/adr/0037`).

### PageHeader

Componente único com três variantes. Estrutura comum: **tile de ícone** (48px, gradiente do acento, brilho), **eyebrow** (seção + contexto, em mono), **título**, **descrição**, **ações** (secundária, principal com atalho, menu de overflow), **faixa de métricas** da própria tela e, opcionalmente, **abas**.

| Variante | Quando | Particularidades |
| --- | --- | --- |
| Hero | Dashboard | Título maior, controle segmentado de período, faixa de status, feixe de luz girando na borda. |
| Lista | Listas e telas de detalhe | Faixa de métricas da lista e abas com contagem e indicador deslizante. |
| Formulário | Novo/editar | Botão voltar no lugar do tile, selo de estado e, quando houver, passos. |

O fundo do cabeçalho tem aurora, grão e **fitas de luz** ondulantes só na metade direita (o texto fica sempre limpo), que se curvam na direção do cursor. A borda em feixe giratório é exclusiva da variante Hero.

### Padrões de tela

- **Lista:** busca + chips de filtro (popover com opções marcáveis, contagem no chip, "Limpar"), tabela densa em cartão de vidro, rodapé com "N de M". Clicar numa linha abre o **drawer de detalhe**, sem trocar de página. Estado vazio com ação "Limpar filtros".
- **Formulário:** seções em cartões de vidro (título e explicação à esquerda, campos à direita), **barra de salvar fixa** no rodapé com o estado ("Alterações não salvas"), campo de motivo quando a ação é auditada. A barra fixa nunca pode cobrir o último campo.
- **Detalhe em drawer:** cabeçalho com avatar e identificação, corpo em pares chave/valor e atividade, rodapé com as ações da entidade.
- **Mestre-detalhe (papéis):** lista à esquerda, detalhe à direita com as permissões agrupadas por área (Admins, Papéis, Auditoria, Loja, Outras), cada uma com a chave em mono, a descrição e o estado concedida ou não; abaixo, os admins do papel. Abaixo de 1024px o detalhe abre em Drawer. O papel aberto vive na URL (`?roles_open=ID`). Papel comum abre no editor (`docs/adr/0061`): nome, permissões em interruptores agrupados, motivo, barra de salvar fixa com "Alterações não salvas" e Descartar, os admins do papel e a seção "Excluir papel" (motivo obrigatório, desabilitada com explicação enquanto houver admins com o papel). "Novo papel" abre o mesmo editor vazio (`?roles_open=new`). Sair com alterações não salvas pede confirmação. Rascunho (`docs/adr/0062`): o editor grava sozinho 1,5 s depois da última tecla (a barra mostra "Salvando rascunho…" e "Rascunho salvo"); com rascunho existente, aparece o aviso "Rascunho não salvo" com autor, hora e "Descartar rascunho", e o papel ganha o selo "Rascunho" na lista. A lista tem as abas "Papéis" e "Rascunhos" (com contagem); a aba mostra um cartão por rascunho com tipo (papel novo ou edição), autor, hora, Continuar e Descartar (com confirmação). `owner` aparece com todas as permissões, selo "Imutável", sem campos e sem Excluir; o servidor também o recusa.
- **Linha do tempo (auditoria):** agrupada por dia, ícone por tipo de evento, tag com o tipo em mono, horário em mono. Na tela de auditoria a linha é um botão que abre o detalhe (`docs/adr/0063`): painel ao lado a partir de 1024 px, Drawer abaixo disso, com quando, quem, motivo, IP e navegador (só no detalhe) e o diff antes/depois em dois blocos (vermelho e verde suaves); valor sensível aparece só como "alterado".
- **Confirmação destrutiva:** modal com campos obrigatórios (senha e motivo quando a regra exige), botão perigo, guardas visíveis com explicação (nunca a própria conta, nunca o último `owner`).

## 6. Superfícies, raios, elevação e vidro

- **Raios:** controle 8px, item de menu 7px, cartão e cabeçalho 12px, popover 12px, modal 14px, cartão de acesso 16px, tile de ícone 13px, avatar e tag em pílula.
- **Elevação:** cartões têm sombra curta e um filete interno claro no topo; popover e modal têm sombra profunda. Escuro: `0 1px 0 rgba(255,255,255,.03) inset, 0 8px 24px -12px rgba(0,0,0,.6)`. Claro: `0 1px 2px rgba(0,0,0,.04), 0 8px 24px -14px rgba(0,0,0,.14)`.
- **Vidro:** `surface` a 68% (escuro) ou 72% (claro) de opacidade, `backdrop-filter: blur(18px) saturate(150%)` em cartões e formulários e `blur(22px)` em sidebar e cartão de acesso. Aplicar vidro só nos contêineres principais, nunca em cada item de lista (custo de desempenho).
- **Borda viva:** ao passar o mouse, a borda do cartão acende só onde o cursor está (gradiente radial acento → ciano) e a sombra ganha um tom de acento. Cartões de métrica também inclinam em 3D (até 9 graus).

## 7. Componentes

Todo componente com comportamento parte de um primitivo do pacote `radix-ui` (`docs/contributing/frontend-conventions.md`), estilizado com os tokens; variante via `tv()`. Os existentes em `components/shared/` mantêm o contrato; abaixo, o que muda visualmente.

| Componente | Especificação |
| --- | --- |
| Botão primário | `accent`, texto branco, filete interno claro, sombra de acento; hover escurece; brilho que varre no hover; leve efeito magnético. Pressionado encolhe (`scale(.97)`). |
| Botão secundário | `surface-muted` com borda `line-strong`; destrutivo usa `danger-solid`. Botão só de ícone é `ghost` 30px; ação com texto nunca é `ghost`. |
| Chip de filtro | Tracejado quando inativo; ativo = borda sólida, `accent-soft`, ponto de acento e contagem em pílula `accent`. Abre popover. |
| Lista de opções (`Select`) | Abre em portal com `z-50`, acima do layout (`relative z-10`) e dos cartões de vidro, na largura do gatilho. |
| Popover | Vidro 12px, até 340px, rolagem interna com altura máxima, `Limpar` no cabeçalho, fecha com Esc e clique fora, devolve o foco ao gatilho. |
| Campo | Altura 34px, borda `field`, foco com anel de 3px em `accent-soft` e borda de acento; erro com borda de perigo, ícone/texto e `aria-describedby`. |
| Interruptor | Trilho com borda `field`; ligado = `accent`. Desabilitado a 55%. |
| Caixa de seleção | 16px, borda `field`, marcada = `accent` com brilho. |
| Tag | Pílula 20px; neutra, acento, sucesso, alerta, perigo, sempre com ponto ou ícone. |
| Tabela | Sem coluna de ações (nada de menu de três pontinhos): as ações da linha ficam no drawer aberto ao clicar nela. Cabeçalho mono em maiúsculas sobre `surface-muted` translúcido; linha 48px; hover com barra de acento à esquerda e seta que avança; entrada escalonada. |
| Abas | Indicador de 2px que desliza (mola), contagem em pílula. |
| Controle segmentado | Polegar que desliza, para períodos e modos. |
| Drawer | 400px, vidro; entra com mola e o conteúdo revela em etapas; foco preso, Esc, retorno de foco. |
| Modal | Vidro 14px, 384px de largura (512px na variante `wide`, usada em Configurar atalhos), entra com leve escala e mola; backdrop com blur; `Dialog` só fecha se `onOpenChange` for passado (`docs/contributing/frontend-conventions.md`). |
| Toast | Canto inferior direito, ícone de estado; o aviso some em ~2,8s e o erro fica 6s (um erro que some rápido demais não dá tempo de ler, WCAG 2.2.1). |
| Cartão de métrica | Rótulo, valor mono com odômetro, variação, mini-gráfico com área em gradiente e ponto pulsante no valor atual. |
| Estado vazio | Título curto, uma frase de orientação e a ação que resolve. |
| Menu de usuário / ações | Popover de itens de 36px; item destrutivo avermelha no hover; separador de 1px. |
| Tooltip | Superfície diferente por tema: no claro, vidro fosco branco (93%) com borda e sombra tingidas de acento; no escuro, vidro profundo (88%) com borda clara, brilho de acento, fio de luz de acento no topo e de ciano embaixo. Seta do mesmo tom, texto `fg`, máximo de `max-w-xs`. Entra do lado do gatilho (`BlurPop`): desliza 8px, cresce de 90% a 100% e o desfoque de 6px se dissipa em 280ms; sai em 200ms (o mesmo caminho de volta). Atraso de 200ms ao passar o mouse; abre também com foco e fecha com Esc. |
| Popovers e modais (efeito de abrir e fechar) | Todo popover (`Popover`, filtros, calendário), modal (`Dialog`, `ConfirmDialog`), paleta de comandos e menu de itens entram e saem pelo `BlurPop`: sobem a partir do gatilho (ou 12px a 14px, nos modais), crescem de ~94% a 100% e o desfoque de 6px a 8px se dissipa; a saída é o mesmo caminho de volta, mais curta. O fundo escurecido de modais e drawer (`BackdropFade`) ganha desfoque de 0 a 6px na abertura e volta a 0 ao fechar. O menu de itens entra com os itens em cascata. Reduced motion: só opacidade, sem duração. |
| Ícone do menu lateral (`IconNudge`) | Ao passar o mouse, o ícone cresce até ~1,28x balançando de -12° a 8° (520ms, mola) e fica a ~1,14x; ao sair volta em 260ms; ao pressionar encolhe a ~0,78x; ao virar o item selecionado dá um pulo (1,32x, -14° a 9°, 480ms). Só mouse e caneta (toque não tem hover); reduced motion: nenhum. |
| Troca de página do painel | A tela nova sobe 14px, desfoca (8px) e se firma em 420ms (`PageTransition`, chaveado pelo componente da tela, então filtrar ou paginar na mesma tela não repete). Menu lateral e barra superior ficam fixos. Só a entrada anima. |
| Troca de página dentro de um cartão (Atalhos) | A lista atual sai desfocando para o lado de onde veio (140ms) e a nova entra pelo lado oposto (320ms); voltar inverte o sentido (`DirectionalSwap`). |
| Lista de admins | Abas com contagem (Todos, Ativos, Bloqueados, Sem 2FA e Rascunhos, sobre todos os admins), busca, filtros de papel e 2FA, colunas Admin (selos Bloqueada e Rascunho), Papel, 2FA e Último acesso (mono); a aba Rascunhos troca as colunas por Admin (selo Novo admin ou Edição), Papel, Autor e Atualizado, sem filtros, e o detalhe tem Continuar e Descartar (com confirmação), rodapé "N de M" e vazio com "Limpar filtros". O detalhe abre em drawer, endereçável por `?admins_open=ID`, e mostra a atividade recente só para quem tem `view_audit_log`. |
| Formulário de admin (novo e editar) | Seções em cartões de duas colunas (título e descrição à esquerda, campos à direita): Identidade (nome e sobrenome lado a lado, e-mail, celular com a dica do formato), Acesso (papel; no novo, gerador e campos de senha), Motivo. Barra de salvar fixa embaixo com "Alterações não salvas" ou "Nenhuma alteração pendente", Descartar (no novo, Limpar) e o botão principal, desabilitado enquanto nada mudou. No editar, o eyebrow mostra o e-mail em mono e o subtítulo, o nome (com "esta é a sua conta"); a seção Segurança traz Resetar 2FA e Excluir, cada um com título, explicação e o botão, que fica desabilitado com o motivo escrito embaixo (própria conta, 2FA já pendente, último owner). Rascunho (`docs/adr/0060`): o formulário grava sozinho 1,5 s depois da última tecla e a barra de salvar mostra "Salvando rascunho…" e "Rascunho salvo"; com rascunho existente, o cabeçalho ganha o selo "Rascunho" (alerta) e, no editar, um aviso com autor, hora e "Descartar rascunho". |
| Lista de papéis | Cabeçalho com frase e totais reais (papéis, permissões); coluna da lista com um cartão por papel (nome, contagem de permissões em mono e de admins), o aberto com borda de acento; painel de detalhe fixo ao lado em telas largas (`lg:`), Drawer no celular. Os admins do papel só são listados para quem também tem `manage_admins`; sem isso, só a contagem. |
| Paleta de comandos | 560px, vidro, campo grande, grupos "Ir para" e "Ações", navegação por ↑ ↓ Enter, item ativo desliza. |

## 8. Fundo Prisma

Cena 3D em WebGL2 renderizada por shader (raymarching) numa camada fixa **atrás** de toda a interface: **7 objetos de vidro iridescente** de formas diferentes, em profundidades distintas, cada um girando ou flutuando no próprio ritmo.

- **Objetos:** dois conjuntos de esferas que se fundem e se separam, dois toros (um grande, um pequeno e distante), uma caixa arredondada que gira e duas esferas.
- **Material:** reflexo de estúdio (gradiente com duas fontes de luz), brilho de Fresnel e iridescência nas bordas.
- **Temas:** no escuro o vidro é azul-violeta sobre quase preto; no claro é perolado e luminoso sobre `canvas`. A mesma cena, com a paleta trocada.
- **Intensidade:** o vidro se mistura ao fundo a ~50% no escuro e ~62% no claro, e a cena nunca disputa com o conteúdo. A intensidade é um valor único (token); ajustar mais ou menos é trocar um número.
- **Interação:** o cursor desloca a câmera de leve (paralaxe).
- **Orçamento:** resolução interna a 85% (limitada a 1,5 de DPR), suavização de 0,5px no canvas, `powerPreference: low-power`, pausa com a aba oculta.
- **Camadas por cima:** vinheta suave, grão fino (sobreposição no escuro, multiplicação no claro) e linha de horizonte luminosa no topo.
- **Fallbacks obrigatórios:** sem WebGL2, fundo em CSS (aurora de três massas de cor desfocadas); com `prefers-reduced-motion`, um quadro estático; **com perda do contexto WebGL** (`webglcontextlost`: reinício da GPU, aba voltando do segundo plano, shader pesado demais), o componente cancela o evento padrão, cai para o fundo em CSS e, em `webglcontextrestored`, recria o programa e volta à cena. Sem esse tratamento o fundo congela no último quadro, inclusive no tema errado depois de uma troca de tema.
- **Nas telas de acesso** a cena é a mesma; avaliar o custo por ser a primeira carga (ver pendências).

O fundo é um componente isolado (`SceneBackground`), com o shader em arquivo próprio e testes de fallback e de movimento reduzido. O shader fica em `prism.frag.glsl` (e `prism.vert.glsl`), carregado como texto (`?raw`); `usePrismScene` cuida do contexto, do laço, do paralaxe, da pausa com a aba oculta, da troca de tema (redesenho síncrono) e da perda e restauração do contexto, e marca o componente com `data-scene-webgl` quando a cena está ativa. Sem esse atributo (sem WebGL2, shader que não compila, contexto perdido) vale a versão em CSS (massas de cor, feixes, filete de horizonte, grão e vinheta, tokens `--scene-*` e `styles/scene.css`); com ele, o canvas aparece e as massas e os feixes somem, ficando o filete, o grão e a vinheta por cima. A intensidade é o token `--scene-intensity` (0,5 no escuro, 0,62 no claro). O pior caso de contraste do vidro foi medido na cena real: pixel mais claro no escuro `#77758c`, mais escuro no claro `#d1d1d7` (`test/styles/glass.test.ts`).

## 9. Movimento

Animação sempre por primitivo de `components/motion/` (`docs/adr/0017`), nunca `motion.div` solto. Todo primitivo respeita `prefers-reduced-motion` (sem deslocamento, sem escala, duração zero).

| Uso | Duração | Curva |
| --- | --- | --- |
| Hover e foco | 120ms a 200ms | `ease` |
| Transição de superfície (cor, borda, sombra) | 250ms a 350ms | `cubic-bezier(.2,.8,.2,1)` |
| Entrada de página e de seção | 600ms a 700ms, escalonada de 70ms | `cubic-bezier(.2,.8,.2,1)`: sobe 14px, escala de .985 a 1, desfoque de 8px a 0 |
| Mola (pílula do menu, indicador de aba, polegar, modal) | 280ms a 450ms | `cubic-bezier(.3,1.35,.5,1)` (leve ultrapassagem) |
| Drawer | 500ms | `cubic-bezier(.16,1,.3,1)` |
| Modal e popover (`BlurPop`) | entra 280ms a 340ms, sai 160ms a 200ms | mesmas curvas do tooltip |
| Fundo de modal (`BackdropFade`) | entra 300ms, sai 200ms | mesmas curvas do tooltip |
| Troca de página (`PageTransition`) | 420ms | `cubic-bezier(.16,1,.3,1)` |
| Tooltip (`BlurPop`) | entra 280ms, sai 200ms | `cubic-bezier(.16,1,.3,1)` na entrada, `cubic-bezier(.4,0,.2,1)` na saída: desliza 8px do gatilho, escala de .9 a 1, desfoque de 6px a 0 |
| Odômetro | 1300ms, 90ms entre dígitos | `cubic-bezier(.16,1,.3,1)` |

Efeitos assinatura (todos como primitivos reutilizáveis, previstos): brilho que segue o cursor e borda acesa, inclinação 3D do cartão, botão magnético com brilho varrendo, odômetro, mini-gráfico que se revela com área e ponto pulsante, fitas de luz do cabeçalho, indicador deslizante, entrada escalonada.

Regras: listas que entram em cascata exigem `key` que muda com o conjunto de itens; nenhum efeito pesado em lista longa; efeito decorativo some com movimento reduzido, mas o conteúdo e o estado continuam completos.

### Troca de tema

A troca entre claro e escuro é uma **revelação circular** a partir do botão que a disparou, e não um corte seco nem um fundido genérico.

- **Efeito:** com a API de View Transitions, o tema novo é revelado por um círculo que cresce da origem até o canto mais distante da tela, em 720ms, curva `cubic-bezier(.2,.8,.2,1)`. Um **anel de luz de acento** (borda de 2px com brilho) acompanha a borda do círculo e se dissolve ao chegar.
- **Origem:** o centro do botão de tema; quando a troca vem do teclado ou da paleta de comandos, o centro do botão de tema na barra superior.
- **Fundo 3D:** é redesenhado de forma síncrona dentro da transição, para nenhum quadro mostrar o fundo no tema errado.
- **Fallbacks:** sem `document.startViewTransition`, ou com `prefers-reduced-motion`, a troca é direta. O `ThemeToggle` mantém o nome acessível e o estado; a persistência em `localStorage` e o script inline anti-flash (`docs/adr/0020`) não mudam.
- **Cuidado:** durante a transição o conteúdo é substituído por imagens estáticas; uma segunda troca disparada antes de a primeira terminar cancela a primeira, então o gatilho ignora cliques enquanto a transição corre.
- **Onde vive:** o efeito fica em `useTheme` (`toggleTheme` recebe a origem e envolve a aplicação do tema na transição) e em `ThemeToggle`; as regras de `::view-transition-*` ficam num único lugar do CSS global.

### Carregamento

Todo estado de espera usa o vocabulário visual do sistema (acento, gradiente, brilho), e a forma escolhida depende do tipo de espera.

| Estado | Quando usar | Especificação |
| --- | --- | --- |
| Barra de progresso de navegação | Troca de página (visita do Inertia) | 3px no topo, gradiente acento → ciano → rosa com brilho; sobe rápido até cerca de 85% e conclui quando a navegação termina; só aparece depois de um atraso mínimo (cerca de 120ms) para não piscar em navegação instantânea. |
| Skeleton | Carga de lista, cartão ou formulário cuja forma é conhecida | Blocos com a altura e a largura do conteúdo real em `surface-strong`, com uma varredura de luz de acento de 1,5s; o contêiner leva `aria-busy="true"` até o conteúdo chegar. |
| Spinner | Espera curta sem forma conhecida, dentro de um controle | Anel em gradiente cônico na cor corrente, 14, 20 ou 32px, volta em 0,8s; acompanhado de texto (`role="status"`). |
| Botão em carregamento | Envio de formulário e ação assíncrona | O botão mantém a largura, fica desabilitado com `aria-busy`, mostra o spinner e o verbo no gerúndio ("Salvando…"); nunca muda de tamanho. |
| Tela de carregamento | Primeira carga do painel e esperas longas | Vidro com desfoque sobre o fundo; a marca em tile pulsando, anel cônico orbitando (1,6s), rótulo mono em maiúsculas e barra indeterminada. A primeira carga é HTML e CSS puros, exibidos antes do bundle de JavaScript. |

Regras: lista de carga previsível usa skeleton, nunca spinner; todo texto de carregamento vem do I18n; com `prefers-reduced-motion` a varredura do skeleton some e os anéis giram mais devagar; spinner e skeleton são decorativos e o estado é comunicado por `aria-busy`, `role="status"` e texto, nunca só pela animação. A barra de progresso padrão do Inertia é desligada e substituída por componente próprio ligado aos eventos `start` e `finish` do roteador.

## 10. Cursor personalizado

Ponto de 6px com brilho de acento mais um **anel de 32px que segue com inércia**. Estados: normal; sobre elemento clicável (anel de 48px, fundo `accent-soft`, borda de acento, ponto menor); pressionado (anel encolhe); sobre campo de texto (cursor personalizado some e volta o cursor nativo de texto).

Regras: só com ponteiro fino (`pointer: fine`); desligado em `forced-colors`; com movimento reduzido o anel acompanha sem inércia; nunca esconde o cursor nativo em campo de texto; não interfere na navegação por teclado.

Como vale no painel (`components/motion/CustomCursor.tsx`, montado no `PanelLayout`, nunca nas telas de acesso e de erro): é **só do painel e não tem opção de desativar**, porque respeita o que o sistema já declara (ponteiro fino e contraste forçado). O cursor nativo só some depois do primeiro movimento do mouse, de modo que, se o JavaScript falhar, ele continua visível. "Clicável" é semântico (`a[href]`, `button`, `summary`, `select`, `label[for]`, `role` de botão, aba, rádio, caixa, interruptor, item de menu e opção, e `data-clickable`); campo de texto vence clicável, e elemento desabilitado (`disabled` ou `aria-disabled`) não acende o anel. O estado fica em atributos do `[data-cursor-host]` (`data-active`, `data-target`, `data-down`), sem re-render do React; o laço de animação só roda enquanto o anel não alcançou o ponto. Toque é ignorado. Com movimento reduzido as transições de tamanho também são zeradas.

## 11. Barras de rolagem

Toda área rolável usa a barra do painel: **fina (12px com 3px de respiro), arredondada, sem trilho visível**, polegar neutro com contraste suficiente (escuro `rgba(255,255,255,.35)`, claro `rgba(17,17,19,.45)`), que ganha o acento no hover e fica sólido ao arrastar. Vale para a página, popover, drawer, modal, abas e qualquer contêiner com `overflow`.

Pegadinha medida: no Chromium moderno (Chrome 156), declarar `scrollbar-width` ou `scrollbar-color` **desliga** o estilo `::-webkit-scrollbar`: com `::-webkit-scrollbar { width: 12px }` sozinho a barra tem 12px; somando `scrollbar-width: thin`, cai para 10px e o estilo do webkit é ignorado. O utilitário `themed-scrollbar` que existia em `tokens.css` declarava as duas formas e, por isso, tinha regras mortas no Chromium. Por isso o estilo é escolhido por `@supports`: `::-webkit-scrollbar` quando suportado e `scrollbar-width: thin` + `scrollbar-color` apenas no Firefox. Ao definir `overflow`, declarar os dois eixos (`docs/contributing/frontend-conventions.md`).

## 12. Teclado

- **Foco visível sempre**: anel de acento de 2px com deslocamento de 2px; ordem de foco segue a leitura; "Pular para o conteúdo" é o primeiro item.
- **Atalhos em sequência** (nunca em campo de texto, nunca com modificador): `G` depois de uma letra **vai para** uma tela (`D` painel, `A` admins, `P` papéis, `C` configurações, `U` auditoria); `N` depois de uma letra **cria** (`A` admin, `P` papel). Uma dica no canto mostra as opções durante 1,6s. `⌘K`/`Ctrl K` abre a paleta.
- **WCAG 2.1.4:** atalhos de uma tecla de caractere exigem um jeito de desativar ou remapear; implementar essa opção antes de liberar os atalhos.
- **Motor do teclado (`components/admin/keyboard-shortcuts/KeyboardShortcuts.tsx`, montado no `PanelLayout`):** o primeiro `G` ou `N` abre a dica e espera a segunda tecla por 1,6s; a segunda tecla da conta navega pelo Inertia (`router.visit`). Só vale para página fixada, com tecla e permissão. Nunca dispara com o foco num campo de digitação (`input` de texto, `textarea`, `select`, `contenteditable`, `role` caixa de texto ou combobox), com um diálogo aberto (`role=dialog` ou `aria-modal`), com `Ctrl`, `Cmd` ou `Alt`, com a tecla segurada ou durante composição de texto. A dica é uma região `role=status` fixa no canto inferior esquerdo (20px de margem, vidro, raio 12): tecla líder em acento mais as opções em mono de 11px com o nome da página. O selo da tecla nos botões (`ShortcutKey`) é mono de 10,5px sobre fundo preto a 24%, decorativo.
- **Paleta de comandos (`components/admin/command-palette`, `docs/adr/0056`):** abre por `⌘K`/`Ctrl K` (também com o foco num campo; com outro diálogo aberto o atalho não abre por cima) e pelo botão de busca da barra lateral, e fecha com o mesmo atalho ou Esc, devolvendo o foco ao elemento que estava focado. Diálogo de 560px (92vw no máximo) a 14vh do topo, superfície sólida, borda `line-strong`, raio 14, sombra funda com anel e brilho de acento, sobre uma cortina escura com desfoque de 6px. Campo de 50px com texto de 15px; grupos "Ir para" e "Ações" com título mono de 11px em maiúsculas; item de 13,5px com ícone de 15px, raio 8, e o ativo desliza 3px e ganha um degradê do acento. Lista só o que a permissão da conta abre, filtra sem diferenciar acento nem maiúscula, e é um combobox acessível (`aria-activedescendant`, setas com volta nas pontas, Início, Fim, Enter e Esc) com uma região de status que anuncia a quantidade de resultados. A busca de registros entra a partir de 2 letras, depois de uma pausa de 250ms na digitação, e mostra os grupos "Admins" (nome, com o e-mail em 12px à direita) e "Papéis" depois de "Ir para" e "Ações"; o que o servidor achou nunca é refiltrado pelo texto do item (a busca vale por e-mail e papel também), uma resposta antiga nunca sobrescreve uma mais nova, e a falha da busca é avisada sem tirar páginas e ações.
- **Atalhos por conta (`docs/adr/0055`):** cada conta escolhe as páginas do card "Atalhos" e a tecla de cada uma (prefixo fixo `G` para páginas e `N` para criações, mais uma letra ou dígito), e liga ou desliga os atalhos no diálogo "Configurar atalhos". Tirar a página do card tira a tecla. As teclas padrão são `G D`, `G A`, `G P`, `G C`, `G U`, `N A` e `N P`. O card segue o protótipo: cabeçalho em linha própria (padding 12/16, borda embaixo, título em peso 500), linhas de 8px de padding com raio 8, texto `fg-muted`, ícone de 16px e a tecla em mono de 11px, `fg-subtle`, sem borda, no canto direito.

## 13. Telas de acesso do painel

Largura total, sem sidebar, fundo Prisma, cartão de vidro de 430px com feixe de luz na borda, marca da loja acima e a etiqueta **"Painel administrativo"** com aviso de acesso restrito. Como está implementado (`components/admin/auth-layout`, `docs/adr/0057`): o fundo é a cena 3D do painel (`SceneBackground`, com os fallbacks do ADR 0047); a marca da loja (34px, com a inicial do nome quando não há logo ou ele falha) fica acima da etiqueta "Painel administrativo" (mono de 11px em maiúsculas, com cadeado), e abaixo do cartão vai "Acesso restrito a administradores da loja."; o cartão tem 28px de padding, raio 16, vidro forte (desfoque de 22px) e o feixe girando em 6s, com o tile de ícone de 42px, o título de 22px e a descrição acima dos campos (14px entre eles); a entrada é em cascata, e o cartão e a etiqueta entram sem desfoque porque um ancestral com `filter` desliga o desfoque do vidro. Nenhuma tela de acesso recebe o e-mail da conta, então a tela de nova senha não tem campo de usuário oculto. Telas: login (com "Lembrar de mim" e o aviso de 24 horas ou 30 dias, verificação em duas etapas (campo único: código do app ou de recuperação), esqueci minha senha (mensagem sempre genérica), nova senha. Erros de autenticação são **sempre genéricos** ("E-mail ou senha inválidos."), nunca revelam se a conta existe ou está bloqueada. Botão de mostrar/ocultar senha com nome acessível. Estado de envio no próprio botão.

Dentro do painel (com sidebar): configurar 2FA (QR code, chave manual, passos numerados, código de confirmação), códigos de recuperação (grade de 10, copiar, baixar `.txt`, salvar como imagem, aviso de que não aparecem de novo) e perfil (abas "Dois fatores" e "Trocar senha").

## 14. Telas de erro

Numeral grande em gradiente de acento **acima** do conteúdo (nunca atrás do texto), com paralaxe leve ao mover o mouse; tile de ícone, título, explicação, ação principal e secundária.

| Erro | Onde | Conteúdo |
| --- | --- | --- |
| 404 | No painel (mantém menu e barra) | Sugestões de telas; "Voltar" e "Ir para o painel". |
| 403 | No painel | Mostra a chave da permissão exigida; nunca revela se o registro existe. |
| 500 | Tela cheia | Código do erro copiável (o `request_id`, o mesmo do log); "Tentar de novo". |
| Sessão expirada | Tela cheia | Explica a expiração por segurança; "Entrar de novo" preservando o destino. |

Em produção nenhuma página de erro mostra detalhe técnico além do código do erro.

O 500 e a sessão expirada (`components/admin/error-screen`, `docs/adr/0058`) usam a mesma `ErrorPage`, centralizada na tela e sem menu nem barra (`ErrorScreen`, largura máxima de 720px). O 500 responde com o status 500 e mostra o `request_id` num `code` com um botão de copiar (ícone `Copy`, que vira `Check` por 2s e avisa "Código copiado" por `role="status"`), com "Tentar de novo" (recarrega a página inteira) e "Ir para o painel". A sessão expirada responde 419, explica a expiração por segurança e tem só "Entrar de novo".

Como está implementado (`components/admin/error-page`, `docs/adr/0058`): o 404 e o 403 renderizam como páginas do Inertia com o status HTTP de verdade, dentro do layout do painel; o card é de vidro com borda, mínimo de `min(560px, 70vh)`, o numeral (`error-numeral`, em fonte mono de até 300px, com o gradiente do acento a 50% de opacidade e brilho) fica atrás do conteúdo e se desloca até 26px na horizontal e 18px na vertical com o ponteiro (primitivo `Parallax`, parado com movimento reduzido ou toque); o tile de ícone tem 48px, o título 28px, e as sugestões do 404 e a permissão do 403 (em `code`) ficam entre o texto e as ações. O título recebe o foco. O 403 vem antes de qualquer busca de registro, e o 404 de um endereço desconhecido só aparece para quem está logado.

## 15. Acessibilidade

Linha de base em `docs/adr/0028` e `docs/contributing/accessibility.md`, com estas exigências do sistema:

- Contraste conforme a seção 3.2, **medido sobre a cor composta**; token novo exige a conta e o teste.
- Todo controle tem nome acessível; ícone isolado tem `aria-label`; o numeral decorativo dos erros e o fundo são `aria-hidden`.
- Popover, drawer e modal: foco preso, Esc fecha, foco volta ao gatilho; `role` correto (`dialog`, `menu`, `status`, `alert`).
- Erro de campo associa o texto por `aria-describedby` e marca `aria-invalid`.
- Contador animado expõe só o valor final ao leitor de tela, nunca cada dígito.
- Estados de carregamento comunicam por `aria-busy`, `role="status"` e texto, nunca só por animação; a troca de tema não pode aprisionar o foco nem depender do movimento.
- `prefers-reduced-motion` desliga deslocamento, escala, paralaxe, fundo animado e fitas; o estado e o conteúdo continuam completos.
- `forced-colors` desliga o cursor personalizado e confia nas cores do sistema.
- Formulários com senha incluem campo de usuário oculto (`autocomplete="username"`) para gerenciadores de senha.

## 16. Do e Don't

| Faça | Não faça |
| --- | --- |
| Uma ação principal por tela, em `accent`. | Dois botões primários lado a lado. |
| Rótulos técnicos, IDs e números em Geist Mono. | Misturar fonte monoespaçada em texto corrido. |
| Borda de campo em `field`. | Usar `line-strong` para delimitar um campo. |
| Vidro nos contêineres principais. | Vidro em cada linha de lista. |
| Acento em foco, ativo e ação principal. | Acento decorativo ou como fundo de bloco grande. |
| Estado com cor **e** ícone ou texto. | Sinalizar só por cor. |
| Dado real por trás de todo número. | Número de exemplo numa tela real. |
| Efeito como primitivo reutilizável de `components/motion/`. | `motion.div` escrito direto numa página. |
| Cor sempre por token, com contraste medido. | Hex solto num componente. |

## 17. Galeria de design

Referência viva do sistema, dentro do painel: uma tela que lista tokens, componentes, efeitos e estados reais, para olhar, testar e comparar nos dois temas. O `DESIGN.md` é a especificação; a galeria é a prova de que ela foi construída.

- **Conteúdo:** tokens (cores dos dois temas com a razão de contraste calculada a partir do `tokens.css`, tipografia, raios, sombras, espaçamento e medidas); componentes compartilhados com todas as variantes e estados (padrão, hover, foco, desabilitado, erro, carregando, vazio); componentes do painel (cabeçalho nas três variantes, cartão de métrica, linha do tempo, tabela, drawer, filtros); efeitos e movimento (brilho e borda viva, inclinação, botão magnético, odômetro, mini-gráfico, fitas de luz, entrada escalonada, troca de tema, cursor, barra de rolagem); estados de carregamento; telas de erro; e o fundo 3D com controle de intensidade.
- **Controles da própria tela:** alternar o tema claro e escuro, simular movimento reduzido, disparar cada efeito e estado de carregamento sob demanda.
- **Regras:** renderiza os componentes **reais**, nunca cópias; existe em todos os ambientes, inclusive produção, atrás do login e do 2FA do painel (`docs/adr/0050`); toda mudança visual atualiza a galeria no mesmo PR; é a base das capturas de verificação visual e de um teste de fumaça que renderiza cada entrada sem erro.
- **Formato:** rota própria do painel, construída com os componentes reais e alimentada por um registro tipado de entradas; sem Storybook e sem dependência nova (`docs/adr/0049`).

## 18. Mapa para o código

| Peça do desenho | Onde vive / vai viver |
| --- | --- |
| Tokens de cor, raio, sombra | `app/frontend/styles/tokens.css` (paleta e escala deste documento, `surface-strong` e `field` novos) e `app/frontend/test/styles/tokens.test.ts` |
| Fontes Geist | Hospedadas localmente via `@fontsource-variable/geist` e `geist-mono`, em `app/frontend/entrypoints/application.css` (`docs/adr/0046`) |
| Shell, sidebar, barra superior | `components/admin/panel-layout`, `sidebar`, `topbar`, `user-menu`, `breadcrumbs` (dados de navegação em `config/adminNavigation.ts`, `docs/adr/0034`) |
| PageHeader (3 variantes) | `components/admin/page-header`: tile de ícone, eyebrow em mono, título em degradê, descrição, ações, faixa de métricas (só com dado real) e abas no pé; formulário troca o tile pelo botão voltar e aceita selo de estado. O fundo tem aurora de três massas de cor (acento, ciano e tom quente, tokens `--mesh-*`; mais suave fora do Hero), grão e cinco fitas de luz coloridas num canvas 2D, na metade direita, que se curvam com o cursor (com movimento reduzido, um quadro parado); o contexto do eyebrow é um selo de acento em mono e o `meta` (ex. a data do dashboard) é texto mono simples com ícone; o Hero ganha o feixe girando na borda e as demais variantes um filete fixo. A ação do cabeçalho (`action`) aparece também na barra superior quando o cabeçalho rola pra fora (`BarActionContext`) |
| Vidro | `styles/glass.css` (`@utility glass-surface`, cor sólida de fallback e `backdrop-filter` só onde existe) e o token `--glass-opacity` (72% claro, 68% escuro) em `tokens.css`; aplicado em cartão, popover, diálogo, drawer, menu suspenso e lista do select; contraste sobre o pior caso do fundo em `test/styles/glass.test.ts` |
| Formulário | `components/admin/form-section` (seção em cartão de vidro, 240px + 1fr) e `components/admin/save-bar` (barra `sticky` no fim do formulário, com o estado das alterações; nunca cobre o último campo); `ConfirmDialog` em vidro com raio de modal |
| Menu lateral | `components/admin/sidebar`, `sidebar-nav`, `sidebar-item`, `sidebar-search` e `user-menu`: marca (inicial da loja sobre o degradê quando não há logo, com o ambiente embaixo do nome), busca com `⌘K` (inerte, desabilitada, até a paleta de comandos existir), grupos com rótulo mono, contadores reais (`nav_counts`, só do que a permissão deixa ver), pílula que desliza até o item ativo e o usuário no rodapé; fundo `glass-surface-strong`, contador em mono sem fundo e botão de recolher na barra superior, não no menu (Perfil e Sair); o menu do usuário na barra superior fica só no celular |
| Cartão de métrica e linha do tempo | `components/admin/stat-card` (rótulo, valor com odômetro, variação e mini-gráfico opcionais, estados de vazio, carregando e erro, brilho e inclinação 3D) e `components/admin/timeline` (eventos agrupados por dia com Hoje e Ontem, usada pela atividade do dashboard; a auditoria a usa no PR-24) |
| Atividade recente (dashboard) | `components/admin/activity-feed`: cartão com cabeçalho (título e chip de filtros) e, abaixo, `activity-list` (sem agrupar por dia): cada evento é um círculo de 30px com o ícone de 13px, a frase com o e-mail que a abre em destaque (peso 500) e, embaixo, a data em mono ("Hoje · 07:54", "Ontem · 22:05", "4 de dez · 00:23"), ligados por uma linha vertical. Mostra 6 eventos por página, com `Pagination` (Anterior/Próxima) embaixo do card quando há mais de uma página; trocar filtro volta à página 1. O chip de filtros (`FilterChip` com ícone enquanto inativo, ponto e contagem quando ativo) abre um popover (gaveta no celular) com o título, "Limpar", Período (botões Hoje, Ontem, 1 semana e 1 mês, `aria-pressed`, um por vez), Período personalizado (dois `DateField`, De e Até, que anulam o botão; escolher uma data desmarca o período já selecionado) e Tipo de evento (campo de seleção múltipla com busca; nada marcado = todos os tipos). Sem eventos, o vazio explica (com filtro: "Nenhuma atividade com esses filtros" e o botão "Limpar filtros"). Os filtros rodam no servidor |
| Tabela e detalhe | `components/shared/data-table`: toda linha abre o drawer de detalhe (`docs/adr/0051`): painel lateral de 400px no desktop, folha de baixo no celular (`components/shared/drawer`); cabeçalho mono em maiúsculas, linha de 48px, barra de acento e seta no hover, linha aberta destacada |
| Filtros de lista | `components/admin/filter-chip` e `components/admin/filter-popover` (chip tracejado/sólido com contagem e popover de opções marcáveis com "Limpar"; o filtro em si continua no servidor, o componente só edita a lista de valores) |
| Componentes compartilhados | `components/shared/*` (botão, campo, tag, tabela, drawer, diálogo, popover, abas...); já reestilizados: botão, campo, select, caixa de seleção, tag, erro de campo, abas (traço deslizante e contagem) e os novos `switch` (interruptor) e `segmented-control`; o traço e o polegar usam `hooks/useSlidingIndicator` |
| Efeitos e movimento | `components/motion/*`: já existem `GlowSurface` (brilho e borda acesa), `TiltSurface` (inclinação 3D), `Magnetic` e `ShineSweep` (brilho varrendo), `Odometer`, `Sparkline` (mini-gráfico que se revela), `LightRibbons` (fitas de luz) e `StaggerItem effect="blur"` (entrada escalonada com desfoque), com o CSS em `styles/motion.css` e os tokens `--glow`/`--glow-edge`; `CustomCursor` (cursor de ponto e anel, `styles/cursor.css`) |
| Fundo Prisma | Componente `SceneBackground` com o shader em arquivo próprio |
| Telas de acesso | `components/admin/AuthLayout.tsx` e `pages/Admin/{Session,TwoFactorAuthentication,Password}` |
| Telas de erro | Página de erro do Inertia + tratamento de exceção no backend |
| Troca de tema | Já existe: `app/frontend/hooks/useTheme.ts` (`toggleTheme(origem)`), `lib/theme/themeTransition.ts` (revelação circular por View Transitions e anel de luz), `components/shared/theme-toggle` (passa o centro do botão como origem) e `styles/theme-transition.css` (todas as regras `::view-transition-*`); `docs/adr/0020` continua valendo |
| Carregamento | Já existem: `components/shared/skeleton` (com a varredura), `components/shared/spinner`, o botão em carregamento (largura travada, `aria-busy`), `components/admin/navigation-progress` (ligado aos eventos `start`/`finish` do roteador, com `progress: false` em `entrypoints/inertia.tsx`) e a tela de carregamento inicial (`app/views/layouts/_boot_screen.html.erb`, `styles/boot.css` e `lib/bootScreen.ts`) |
| Galeria de design | Rota própria no painel, em todos os ambientes, com o registro de entradas (`docs/adr/0049`, `docs/adr/0050`) |
| Plano de implementação | [`docs/roadmap/admin-redesign-implementation-plan.md`](docs/roadmap/admin-redesign-implementation-plan.md) |
| Pendências de implementação | [`docs/roadmap/admin-redesign-pending-features.md`](docs/roadmap/admin-redesign-pending-features.md) |

Convenções que continuam valendo: hierarquia de arquivos de `docs/adr/0019` e `docs/adr/0025`, formulário com Zod e React Hook Form, URL só por helper de `js-routes`, I18n sem string solta, zero comentário em componente de apresentação, tema escuro por classe `.dark` (`docs/adr/0020`).
