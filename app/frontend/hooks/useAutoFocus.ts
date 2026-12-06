import { type RefObject, useEffect } from "react";

// Leva o foco ao elemento quando o componente monta: o título de uma página de
// erro recebe o foco para o leitor de tela anunciar o que aconteceu.
export default function useAutoFocus(target: RefObject<HTMLElement | null>) {
  useEffect(() => {
    target.current?.focus({ preventScroll: true });
  }, [target]);
}
