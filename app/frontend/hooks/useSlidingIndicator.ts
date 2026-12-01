import { type RefObject, useLayoutEffect } from "react";

// Posiciona um indicador (traço da aba, polegar do controle segmentado) sobre
// o item ativo do contêiner e o acompanha quando o ativo muda (data-state ou
// aria-checked) ou quando o tamanho muda. Escreve direto no DOM do indicador,
// sem estado do React: nenhuma re-renderização a cada medição, e o indicador
// nasce já no lugar certo, sem deslizar de 0 (data-ready liga a transição só
// depois da primeira medição). Por padrão só acompanha a posição e a largura
// (o traço da aba tem a altura própria de 2px); matchHeight faz o indicador
// cobrir o item inteiro, como o polegar do controle segmentado.
export default function useSlidingIndicator(
  containerRef: RefObject<HTMLElement | null>,
  indicatorRef: RefObject<HTMLElement | null>,
  activeSelector: string,
  { matchHeight = false }: { matchHeight?: boolean } = {},
): void {
  useLayoutEffect(() => {
    const container = containerRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    const measure = () => {
      const active = container.querySelector<HTMLElement>(activeSelector);
      if (!active) {
        indicator.style.opacity = "0";
        return;
      }

      indicator.style.opacity = "1";
      indicator.style.width = `${String(active.offsetWidth)}px`;
      if (matchHeight) {
        indicator.style.height = `${String(active.offsetHeight)}px`;
        indicator.style.transform = `translate(${String(active.offsetLeft)}px, ${String(active.offsetTop)}px)`;
      } else {
        indicator.style.transform = `translateX(${String(active.offsetLeft)}px)`;
      }
    };

    measure();
    const ready = requestAnimationFrame(() => {
      indicator.setAttribute("data-ready", "true");
    });

    const mutations = new MutationObserver(measure);
    mutations.observe(container, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-state", "aria-checked", "aria-current"],
    });
    const resizes = new ResizeObserver(measure);
    resizes.observe(container);
    Array.from(container.children).forEach((child) => {
      resizes.observe(child);
    });

    return () => {
      cancelAnimationFrame(ready);
      mutations.disconnect();
      resizes.disconnect();
    };
  }, [containerRef, indicatorRef, activeSelector, matchHeight]);
}
