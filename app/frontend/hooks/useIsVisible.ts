import { type RefObject, useEffect, useState } from "react";

// Verdadeiro enquanto o elemento está na tela, para pausar animação infinita
// fora dela. Sem IntersectionObserver (navegador muito antigo), assume
// visível: o efeito roda, mas nunca some.
export default function useIsVisible(ref: RefObject<Element | null>): boolean {
  const supported = typeof IntersectionObserver !== "undefined";
  const [visible, setVisible] = useState(!supported);

  useEffect(() => {
    const element = ref.current;
    if (!element || !supported) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, supported]);

  return visible;
}
