import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export type SlideFadeDirection = "up" | "down" | "left" | "right";

const DISTANCE = 24;

function offsetFor(
  direction: SlideFadeDirection,
  distance: number,
): { x?: number; y?: number } {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
  }
}

// Irmão do ScaleFade (fade+escala) — aqui é fade+deslocamento, pro caso de
// painel ancorado numa borda da tela (ex. o Drawer de detalhe no mobile,
// que entra de baixo pra cima). Mesmo racional de reduced motion e de
// renderizar um motion.div de verdade (Radix asChild+forceMount precisa
// clonar as próprias props no elemento real).
export default function SlideFade({
  direction = "up",
  duration = 0.2,
  distance = DISTANCE,
  ref,
  ...props
}: HTMLMotionProps<"div"> & {
  direction?: SlideFadeDirection;
  duration?: number;
  distance?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const offset = shouldReduceMotion ? {} : offsetFor(direction, distance);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...offset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, ...offset }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...props}
    />
  );
}
