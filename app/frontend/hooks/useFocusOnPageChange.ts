import { usePage } from "@inertiajs/react";
import { type RefObject, useEffect } from "react";

// Navegação do Inertia troca a página sem recarregar: o foco cai no body e
// o leitor de tela não percebe a mudança. Este hook leva o foco ao alvo (o
// <main> do layout) quando o componente de página muda — numa visita ou no
// voltar/avançar do histórico.
//
// O layout (PanelLayout) é renderizado dentro de cada página, então remonta
// a cada troca de página: o último componente visto fica no módulo, não num
// useRef, pra sobreviver à remontagem. Carregamento inicial (nenhum
// componente anterior), visita na mesma página (busca/filtro/paginação via
// router.reload, que não muda o componente) e a montagem dupla do
// StrictMode em dev não movem o foco.
let lastComponent: string | null = null;

export default function useFocusOnPageChange(
  target: RefObject<HTMLElement | null>,
) {
  const { component } = usePage();

  useEffect(() => {
    if (lastComponent !== null && lastComponent !== component) {
      target.current?.focus({ preventScroll: true });
    }
    lastComponent = component;
  }, [component, target]);
}
