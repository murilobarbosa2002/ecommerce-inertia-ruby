import { type ReactNode, useEffect, useRef } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";
import { isHoverPointer, pointerRatio } from "@/lib/motion/pointer";

export interface ParallaxProps {
  children: ReactNode;
  className?: string;
}

// Escreve a posição do ponteiro relativa ao centro do contêiner (de -0,5 a
// 0,5) nas variáveis --px e --py; quem desenha (ex. o numeral das páginas de
// erro) as usa no CSS. Sem efeito com movimento reduzido ou toque.
export default function Parallax({ children, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const disabled = useMotionDisabled();

  useEffect(() => {
    const element = ref.current;
    if (!element || disabled) return;

    const follow = (event: PointerEvent) => {
      if (!isHoverPointer(event.pointerType)) return;

      const { x, y } = pointerRatio(
        event.clientX,
        event.clientY,
        element.getBoundingClientRect(),
      );
      element.style.setProperty("--px", x.toFixed(3));
      element.style.setProperty("--py", y.toFixed(3));
    };

    window.addEventListener("pointermove", follow, { passive: true });

    return () => {
      window.removeEventListener("pointermove", follow);
      element.style.removeProperty("--px");
      element.style.removeProperty("--py");
    };
  }, [disabled]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
