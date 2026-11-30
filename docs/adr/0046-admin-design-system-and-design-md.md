# 0046 - Sistema de design do painel admin e `DESIGN.md` como especificação

## Status

Aceito

## Contexto

O painel admin nasceu antes de existir uma direção visual: paleta, raios e sombras foram escolhidos para funcionar (`docs/adr/0031`), não para dar ao painel uma identidade. O objetivo agora é um painel profissional e premium, denso e técnico, com efeitos de qualidade, sem sair do padrão de arquitetura e de código do projeto.

Foram avaliados, como vocabulário visual, os `DESIGN.md` de [awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/main/design-md) (Linear, Vercel, Stripe, Raycast, Resend, Supabase, entre outros). Esses arquivos descrevem sites de marketing, não painéis de produto: serviram para extrair superfície, borda, tipografia e acento; a densidade de painel é decisão deste projeto. Uma direção híbrida foi validada num protótipo navegável nos dois temas: estrutura e superfícies do Linear, tipografia técnica do Vercel (Geist e Geist Mono), números tabulares do Stripe e efeitos de brilho e de paleta de comandos do Raycast.

A conta de contraste feita sobre o protótipo reprovou vários pares nas regras do projeto (`docs/adr/0028`): texto branco sobre o violeta de marca no tema escuro (3,99:1), hover claro do botão (3,05:1), borda de campo nos dois temas (cerca de 1,4:1) e as cores de sucesso e alerta do tema claro. Um sistema de design que não passa nas próprias regras de acessibilidade não serve como especificação.

Alternativas descartadas: adotar um sistema de design pronto (conflita com `docs/adr/0003`, admin 100% próprio, e com `docs/adr/0012`, Radix mais `tailwind-variants`); manter a paleta atual e apenas ajustar (não entrega a identidade pedida).

## Decisão

**`DESIGN.md`, na raiz do repositório, é a especificação oficial do visual e da interação do painel admin**, incluindo as telas de acesso do painel (`docs/adr/0048`). A raiz é deliberada: é a convenção do `DESIGN.md` adotada pelas ferramentas de IA e a posição mais descobrível. Toda tela e componente novo do painel segue o documento; mudar o sistema é mudar o `DESIGN.md` no mesmo trabalho, com ADR novo quando a mudança for arquitetural.

**Tokens.** A arquitetura em duas camadas do `docs/adr/0031` (escalas cruas em `@theme`, tokens semânticos em `:root` e `.dark` expostos por `@theme inline`) continua. Mudam a paleta, a escala de superfícies e os raios e sombras, que passam a ser os de `DESIGN.md`, com estas regras:

- `accent` é o preenchimento com texto branco (`accent-fg`) e o indicador de marca; os dois temas passam 4,5:1 com branco, e o hover do tema escuro é mais escuro.
- Entra `surface-strong` (terceiro nível de superfície) e `field`, o token da **borda de campo e de controle**, único com contraste de interface (3:1). `line` e `line-strong` passam a ser decorativos.
- Todo valor continua hexadecimal de 6 dígitos, e `app/frontend/test/styles/tokens.test.ts` calcula o contraste de cada par nos dois temas. Os controles de formulário usam `border-field`, o que um teste de código-fonte garante.

**Tipografia.** Geist e Geist Mono, hospedadas pelo projeto (nunca por CDN), substituem a Inter. A troca é feita na implementação do plano e fixa a convenção de fonte própria que já existia.

**Superfície e efeitos.** Contêineres principais usam vidro (superfície translúcida com desfoque do fundo), sempre com cor sólida de fallback e contraste calculado sobre o pior caso do fundo. Efeitos de movimento seguem `docs/adr/0017`: ficam como primitivos reutilizáveis em `components/motion/`, e o Motion continua a biblioteca de animação. Efeitos que ele não cobre (cursor personalizado, fundo 3D de `docs/adr/0047`) são componentes próprios. Barras de rolagem temáticas, cursor personalizado, **troca de tema por revelação circular** (View Transitions, com troca direta como fallback e em movimento reduzido) e **estados de carregamento próprios** (barra de progresso de navegação, skeleton com varredura de luz, spinner, botão em carregamento e tela de carregamento inicial) fazem parte do sistema; atalhos de teclado em sequência só são liberados com a opção de desativar exigida pela WCAG 2.1.4.

**O que não muda:** Radix e `tv()` (`docs/adr/0012`), hierarquia de arquivos (`docs/adr/0019`, `docs/adr/0025`), tema por classe `.dark` (`docs/adr/0020`), navegação como dado (`docs/adr/0034`), `DataTable` responsiva (`docs/adr/0037`, que ganha o drawer de detalhe também no desktop) e a regra de dado real (nenhuma tela mostra número ou ação sem dado real por trás; o que ainda não tem backend está em `docs/roadmap/admin-redesign-pending-features.md`).

## Consequências

- A migração é feita em fases, uma mudança por PR, conforme `docs/roadmap/admin-redesign-implementation-plan.md`. A paleta e os tokens entram primeiro e são compatíveis com os componentes existentes, então o painel continua coerente a cada PR.
- A paleta nova já altera a aparência de todo o painel e torna a borda de campo visível; o `docs/adr/0031` fica com o Status qualificado (a arquitetura em duas camadas continua, a paleta e a lista de tokens foram substituídas).
- O contraste passa a ser medido sobre a cor composta (vidro sobre fundo animado), e não só sobre o token isolado; isso torna o teste de contraste mais exigente.
- A fonte Geist é uma dependência nova (licença OFL, hospedada localmente); a migração remove a Inter.
- O `DESIGN.md` vira leitura obrigatória antes de qualquer mudança visual no painel, ao lado de `docs/contributing/`.
- Uma **galeria de design** (tela viva com tokens, componentes, efeitos e estados reais, só em desenvolvimento e teste) acompanha o sistema, e todo componente ou efeito novo ganha a sua entrada nela. O formato é uma rota própria do painel, só em desenvolvimento e teste (`docs/adr/0049`).
- Uma mudança de direção visual futura exige alterar o `DESIGN.md` e, se houver decisão arquitetural, um ADR novo.
