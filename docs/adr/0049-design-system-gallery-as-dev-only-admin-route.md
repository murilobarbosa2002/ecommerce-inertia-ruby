# 0049 - Galeria de design como rota própria do painel, só em desenvolvimento e teste

## Status

Aceito. A parte que limitava a galeria a desenvolvimento e teste foi substituída por `docs/adr/0050`. O restante (rota própria do painel, registro tipado, componentes reais, regra de manutenção) continua vigente.

## Contexto

O sistema de design do painel (`docs/adr/0046`) tem tokens, dezenas de componentes, estados, efeitos de movimento, estados de carregamento e telas de erro. Sem um lugar para ver e testar tudo isso junto, cada componente só é conferido dentro da tela que o usa, onde os estados raros (erro, vazio, carregando, foco, movimento reduzido, os dois temas) quase nunca aparecem. Falta uma referência viva que mostre o sistema como ele foi construído.

Duas formas foram consideradas. **Storybook** (ou ferramenta equivalente) é a solução padrão do mercado, mas é uma segunda aplicação: tem build, configuração e dependências próprias, e teria de reproduzir o que o painel já resolve (Tailwind e tokens, I18n, Inertia, o tema por classe, o fundo 3D, as fontes), com risco de divergir do painel real. **Uma rota própria dentro do painel** usa a mesma pilha, os mesmos componentes e os mesmos tokens que a produção, sem dependência nova.

## Decisão

A galeria é uma **rota própria do painel admin**, construída com os componentes reais, e não uma ferramenta separada.

- **Onde existe:** apenas em desenvolvimento e teste. A rota só é registrada nesses ambientes; em produção ela não existe (o Rails responde como a qualquer rota inexistente). O código da galeria não deve entrar no bundle de produção, o que o PR que a implementa confere.
- **Acesso:** continua dentro do namespace do painel, então exige admin autenticado, como o resto. Não ganha permissão própria, por existir só fora de produção.
- **Estrutura:** uma página em `pages/Admin/` que segue a hierarquia de `docs/adr/0019` e `docs/adr/0025`, alimentada por um **registro tipado de entradas**. Cada entrada declara título, grupo e a demonstração (variantes e estados), e renderiza o componente real. Entrada nova é uma linha no registro, sem mudar a página.
- **Conteúdo:** o descrito em `DESIGN.md` (seção 17): tokens com a razão de contraste calculada a partir do `tokens.css`, componentes com todas as variantes e estados, efeitos de movimento, estados de carregamento, telas de erro e o fundo 3D com controle de intensidade, mais controles para alternar o tema e simular movimento reduzido.
- **Regra de manutenção:** todo componente, efeito ou estado novo ou alterado ganha ou atualiza a sua entrada no mesmo PR.
- **Testes:** um teste de fumaça (Vitest) renderiza cada entrada do registro sem erro, e um system spec confere que a rota existe em teste e não existe em produção.

## Consequências

- Nenhuma dependência nova e nenhum segundo build; a galeria evolui junto com o painel e usa exatamente o que vai para a produção.
- Os estados raros ficam visíveis e testáveis num só lugar, e a galeria serve de base para as capturas de verificação visual (`docs/adr/0045`).
- Fica fora do que o Storybook traz de pronto (painel de controles genérico, addons, publicação como site estático); se a necessidade de compartilhar a galeria fora do ambiente de desenvolvimento aparecer, este ADR é revisto.
- A galeria é mais um conjunto de código a manter e a manter correto: o registro precisa acompanhar o sistema, e a regra de manutenção acima existe para isso.
- Garantir que o código da galeria fique fora do bundle de produção é um requisito do PR de implementação, com verificação do tamanho do bundle.
