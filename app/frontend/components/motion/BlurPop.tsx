import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export type BlurPopSide = "top" | "right" | "bottom" | "left";

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;
const EXIT_EASE = [0.4, 0, 0.2, 1] as const;

function offsetFor(
  side: BlurPopSide,
  distance: number,
): { x?: number; y?: number } {
  switch (side) {
    case "top":
      return { y: distance };
    case "bottom":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
  }
}

// Entrada de elemento flutuante (tooltip, menu): desliza do gatilho para o
// lugar, cresce até 100% e o desfoque se dissipa; a saída faz o caminho
// inverso (volta ao gatilho encolhendo e desfocando), um pouco mais curta
// (ninguém espera um tooltip ir embora). `side` é o lado do gatilho onde o
// elemento aparece. Os padrões são os do tooltip; o menu usa uma escala,
// distância e duração maiores. Mesmo racional de reduced motion e de
// renderizar um motion.div de verdade que o ScaleFade e o SlideFade (Radix
// asChild + forceMount clona as próprias props no elemento real).
export default function BlurPop({
  side = "top",
  scale = 0.9,
  distance = 8,
  blur = 6,
  enterDuration = 0.28,
  exitDuration = 0.2,
  ref,
  ...props
}: HTMLMotionProps<"div"> & {
  side?: BlurPopSide;
  scale?: number;
  distance?: number;
  blur?: number;
  enterDuration?: number;
  exitDuration?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0 } }}
        exit={{ opacity: 0, transition: { duration: 0 } }}
        {...props}
      />
    );
  }

  const offset = offsetFor(side, distance);

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        scale,
        filter: `blur(${String(blur)}px)`,
        ...offset,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: enterDuration, ease: ENTER_EASE },
      }}
      exit={{
        opacity: 0,
        scale,
        filter: `blur(${String(blur)}px)`,
        ...offset,
        transition: { duration: exitDuration, ease: EXIT_EASE },
      }}
      {...props}
    />
  );
}
