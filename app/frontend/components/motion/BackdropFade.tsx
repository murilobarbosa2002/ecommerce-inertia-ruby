import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;
const EXIT_EASE = [0.4, 0, 0.2, 1] as const;

// Fundo escurecido de modal/drawer: além do fade, o desfoque do que está
// atrás cresce de 0 até `blur` na abertura e volta a 0 no fechamento, em vez
// de aparecer de uma vez. Reduced motion = só opacidade, sem duração.
export default function BackdropFade({
  blur = 6,
  enterDuration = 0.3,
  exitDuration = 0.2,
  ref,
  ...props
}: HTMLMotionProps<"div"> & {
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

  const blurred = `blur(${String(blur)}px)`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
      animate={{
        opacity: 1,
        backdropFilter: blurred,
        transition: { duration: enterDuration, ease: ENTER_EASE },
      }}
      exit={{
        opacity: 0,
        backdropFilter: "blur(0px)",
        transition: { duration: exitDuration, ease: EXIT_EASE },
      }}
      {...props}
    />
  );
}
