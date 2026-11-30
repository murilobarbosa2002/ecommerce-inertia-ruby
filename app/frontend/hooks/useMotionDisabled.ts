import { MotionConfigContext, useReducedMotion } from "motion/react";
import { useContext } from "react";

// Efeito decorativo de movimento fica desligado quando o sistema pede
// movimento reduzido ou quando o MotionConfig força "always" (o controle de
// movimento reduzido da galeria de design usa isso).
export default function useMotionDisabled(): boolean {
  const systemPrefersReduced = useReducedMotion();
  const { reducedMotion } = useContext(MotionConfigContext);

  return reducedMotion === "always" || Boolean(systemPrefersReduced);
}
