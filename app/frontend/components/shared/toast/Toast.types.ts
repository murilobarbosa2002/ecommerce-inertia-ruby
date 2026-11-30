import { type ReactNode } from "react";

export interface ToastProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tone: "notice" | "alert";
  // Quanto fica na tela, em ms. Padrão: 2,8s para aviso e 6s para erro (um erro
  // que some rápido demais não dá tempo de ler, WCAG 2.2.1).
  duration?: number;
  children: ReactNode;
}
