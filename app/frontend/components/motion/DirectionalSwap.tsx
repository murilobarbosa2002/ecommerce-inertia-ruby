import { type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;
const EXIT_EASE = [0.4, 0, 0.2, 1] as const;
const TRAVEL = 28;

// Troca de página dentro de um card (paginação): quem sai desliza e desfoca
// para o lado de onde veio, quem entra chega do lado oposto. `direction` 1 =
// avançou, -1 = voltou. A saída vai primeiro (mode="wait"), curta, para a
// lista nova não ficar esperando. Reduced motion = troca instantânea.
export default function DirectionalSwap({
  swapKey,
  direction,
  children,
}: {
  swapKey: string | number;
  direction: 1 | -1;
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div key={swapKey}>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait" initial={false} custom={direction}>
      <motion.div
        key={swapKey}
        custom={direction}
        initial={{ opacity: 0, x: direction * TRAVEL, filter: "blur(6px)" }}
        animate={{
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          transition: { duration: 0.32, ease: ENTER_EASE },
        }}
        exit={{
          opacity: 0,
          x: direction * -TRAVEL,
          filter: "blur(6px)",
          transition: { duration: 0.14, ease: EXIT_EASE },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
