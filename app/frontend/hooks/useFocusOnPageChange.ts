import { usePage } from "@inertiajs/react";
import { type RefObject, useEffect, useRef } from "react";

// Navegação do Inertia troca a página sem recarregar: o foco cai no body e
// o leitor de tela não percebe a mudança. Este hook leva o foco ao alvo (o
// <main> do layout) quando o componente de página muda — numa visita ou no
// voltar/avançar do histórico.
//
// O layout (PanelLayout) é persistente (Page.layout do Inertia): fica montado
// entre as páginas, então o último componente visto vive num useRef.
// Carregamento inicial (nenhum componente anterior), visita na mesma página
// (busca/filtro/paginação via router.reload, que não muda o componente) e a
// montagem dupla do StrictMode em dev não movem o foco.
export default function useFocusOnPageChange(
  target: RefObject<HTMLElement | null>,
) {
  const { component } = usePage();
  const lastComponent = useRef<string | null>(null);

  useEffect(() => {
    if (lastComponent.current !== null && lastComponent.current !== component) {
      const element = target.current;
      if (element && !element.contains(document.activeElement)) {
        element.focus({ preventScroll: true });
      }
    }
    lastComponent.current = component;
  }, [component, target]);
}
