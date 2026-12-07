import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

// Entrada de página do painel: a tela nova sobe 14px, desfoca e se firma.
// `pageKey` (nome do componente Inertia) remonta o bloco a cada tela nova,
// mas não em recarga de filtros/paginação da mesma tela. Só a entrada anima:
// o Inertia já troca o conteúdo antes de qualquer saída poder rodar. Reduced
// motion = fade sem duração.
export default function PageTransition({
  pageKey,
  children,
}: {
  pageKey: string;
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div key={pageKey}>{children}</div>;
  }

  return (
    <motion.div
      key={pageKey}
      data-page-transition=""
      initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.42, ease: EASE },
      }}
    >
      {children}
    </motion.div>
  );
}
