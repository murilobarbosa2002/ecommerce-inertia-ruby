# 0047 - Fundo 3D do painel em WebGL2 com shader próprio

## Status

Aceito

## Contexto

O painel precisa de um fundo moderno e diferente do padrão (aurora de gradientes, grade de pontos), que funcione nos dois temas, sem competir com o conteúdo. Foram testados, em protótipo, cinco caminhos: aurora em CSS e grade de pontos (genéricos), terreno topográfico em shader (pesado e dominante), tecido de luz em shader (sem identidade, quase invisível) e linhas generativas em canvas 2D (rastro insuficiente). O que funcionou foi uma cena de objetos de vidro iridescente em 3D, vários e de formas diferentes, atrás de uma interface translúcida.

Para renderizá-la há duas opções: uma biblioteca 3D (Three.js, OGL, react-three-fiber) ou um shader escrito para o caso. A cena é um único fragment shader de tela cheia (raymarching de poucas primitivas), sem malha, câmera interativa, carregamento de modelo nem pipeline de cena.

## Decisão

A cena é renderizada por **fragment shader próprio em WebGL2, pela API nativa do navegador, sem biblioteca 3D**, num componente isolado (`SceneBackground`) numa camada fixa atrás de toda a interface, com o shader em arquivo próprio.

- **Cena:** sete objetos de vidro iridescente (dois conjuntos de esferas que se fundem, dois toros, uma caixa arredondada, duas esferas), em profundidades diferentes, cada um girando ou flutuando no próprio ritmo. A mesma cena nos dois temas, com paleta própria de cada um.
- **Intensidade** é um valor único (token), e a cena nunca disputa com o conteúdo. A interface fica por cima em superfícies de vidro (`docs/adr/0046`).
- **Orçamento de desempenho:** resolução interna reduzida (85%, DPR limitado a 1,5), `powerPreference: low-power`, pausa com a aba oculta, nenhum custo de pointer (a camada não captura eventos).
- **Fallbacks obrigatórios:** sem WebGL2, fundo em CSS (massas de cor desfocadas); com `prefers-reduced-motion`, um quadro estático; e **com perda de contexto** (`webglcontextlost`), o componente cancela o evento padrão, volta ao fundo em CSS e, em `webglcontextrestored`, recria o programa e retoma a cena. Verificado no protótipo: sem esse tratamento o canvas congela no último quadro, inclusive no tema errado depois de uma troca de tema.
- **Acessibilidade:** a camada é `aria-hidden` e puramente decorativa; contraste de texto é calculado sobre a cor composta.

## Consequências

- Nenhuma dependência nova de bundle; o custo é manter um shader GLSL no projeto, em arquivo próprio e documentado.
- O fallback e o movimento reduzido são testáveis em Vitest (o jsdom não tem WebGL2 e cai no fallback); a perda e a restauração do contexto são simuladas no navegador real com a extensão `WEBGL_lose_context`; a compilação do shader e o visual também são verificados no navegador real.
- O custo real em GPU ainda precisa ser medido em hardware real na verificação final; o protótipo foi medido apenas em renderização por software. Se o custo for inaceitável em GPUs fracas, o orçamento (resolução, número de objetos) ou o padrão (fundo estático) é revisto por ADR novo.
- Usar a mesma cena nas telas de acesso é uma decisão em aberto, por ser a primeira carga numa página pública (`docs/roadmap/admin-redesign-pending-features.md`).
- Trocar o fundo (outra cena, outra técnica) fica restrito ao componente, sem tocar nas telas.
